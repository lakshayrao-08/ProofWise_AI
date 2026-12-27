
from __future__ import annotations

import hashlib
import json
from datetime import timedelta
from typing import TypedDict
from uuid import uuid4

from langgraph.graph import END, StateGraph

from app.config import settings
from app.llm import reconcile_with_vlm
from app.models import (
    ChallengeSpec,
    ChallengeType,
    ClaimRecord,
    ClaimStatus,
    DecisionPacket,
    utc_now,
)
from app.store import store


class GraphState(TypedDict):
    claim: ClaimRecord
    next_route: str


def _make_decision_hash(claim: ClaimRecord, outcome: str, clauses: list[str]) -> str:
    body = json.dumps(
        {
            "claim_id": claim.claim_id,
            "turn": claim.turn,
            "outcome": outcome,
            "clauses": clauses,
            "evidence_ids": [e.evidence_id for e in claim.evidence_ledger],
        },
        sort_keys=True,
    )
    return hashlib.sha256(body.encode("utf-8")).hexdigest()


async def reconcile_node(state: GraphState) -> GraphState:
    claim = state["claim"]
    claim.status = ClaimStatus.INVESTIGATING

    result = await reconcile_with_vlm(claim)
    claim.verified_facts = result.get("verified_facts", [])
    claim.contradictions = result.get("contradictions", [])
    claim.missing_evidence = result.get("missing_evidence", [])
    claim.uncertainty_score = float(result.get("uncertainty_score", 0.5))

    store.append_audit(
        claim,
        "reconciled",
        {
            "turn": claim.turn,
            "uncertainty_score": claim.uncertainty_score,
            "contradictions": claim.contradictions,
        },
    )

    # Policy & friction-budget routing
    has_duplicate = any(e.duplicate_of_claim_id for e in claim.evidence_ledger)
    if has_duplicate and claim.turn >= 1:
        route = "reject"
    elif claim.uncertainty_score <= 0.30 and not claim.contradictions:
        route = "approve"
    elif claim.turn < settings.max_challenge_turns and claim.uncertainty_score > 0.30:
        route = "challenge"
    else:
        route = "escalate"

    # Store suggested challenge metadata on audit trail
    if route == "challenge":
        claim.audit_log[-1]["payload"]["suggested_challenge"] = result

    return {"claim": claim, "next_route": route}


def issue_challenge_node(state: GraphState) -> GraphState:
    claim = state["claim"]
    claim.turn += 1
    nonce = uuid4().hex[:6].upper()

    last_audit = claim.audit_log[-1]["payload"].get("suggested_challenge", {})
    raw_type = last_audit.get("suggested_challenge_type", ChallengeType.NONCE_DAMAGE_PHOTO.value)
    try:
        ch_type = ChallengeType(raw_type)
    except ValueError:
        ch_type = ChallengeType.NONCE_DAMAGE_PHOTO

    template = last_audit.get(
        "challenge_instructions",
        "Submit a clear photo of the damage with code {NONCE}.",
    )
    challenge = ChallengeSpec(
        turn=claim.turn,
        challenge_type=ch_type,
        nonce=nonce,
        instructions=template.replace("{NONCE}", nonce),
        expires_at=utc_now() + timedelta(hours=settings.challenge_ttl_hours),
    )
    claim.challenges.append(challenge)
    claim.status = ClaimStatus.AWAITING_CHALLENGE

    store.append_audit(
        claim,
        "challenge_issued",
        {"challenge_id": challenge.challenge_id, "type": challenge.challenge_type.value},
    )
    store.save(claim)
    return {"claim": claim, "next_route": "end"}


def finalize_node(outcome: str):
    def _node(state: GraphState) -> GraphState:
        claim = state["claim"]
        clauses = ["DAMAGE_CLAIM_WINDOW_14D", "EVIDENCE_CONSISTENCY_RULE"]
        if outcome == "APPROVE":
            status = ClaimStatus.APPROVED
            action = "Issue full or policy-eligible refund and notify buyer."
        elif outcome == "REJECT":
            status = ClaimStatus.REJECTED
            action = "Deny refund with policy clause reference; allow appeal window."
        else:
            status = ClaimStatus.ESCALATED
            action = "Route packet to merchant human review queue."

        claim.status = status
        claim.decision = DecisionPacket(
            outcome=outcome,  # type: ignore[arg-type]
            confidence=round(1.0 - claim.uncertainty_score, 3),
            policy_clauses=clauses,
            supporting_evidence_ids=[e.evidence_id for e in claim.evidence_ledger],
            contradictions=claim.contradictions,
            unresolved_uncertainties=claim.missing_evidence,
            recommended_next_action=action,
            decision_hash=_make_decision_hash(claim, outcome, clauses),
        )
        store.append_audit(claim, "decision_emitted", {"outcome": outcome})
        store.save(claim)
        return {"claim": claim, "next_route": "end"}

    return _node


def _route_after_reconcile(state: GraphState) -> str:
    return state["next_route"]


def build_verification_graph():
    builder = StateGraph(GraphState)
    builder.add_node("reconcile", reconcile_node)
    builder.add_node("issue_challenge", issue_challenge_node)
    builder.add_node("approve", finalize_node("APPROVE"))
    builder.add_node("reject", finalize_node("REJECT"))
    builder.add_node("escalate", finalize_node("ESCALATE"))

    builder.set_entry_point("reconcile")
    builder.add_conditional_edges(
        "reconcile",
        _route_after_reconcile,
        {
            "challenge": "issue_challenge",
            "approve": "approve",
            "reject": "reject",
            "escalate": "escalate",
        },
    )
    builder.add_edge("issue_challenge", END)
    builder.add_edge("approve", END)
    builder.add_edge("reject", END)
    builder.add_edge("escalate", END)
    return builder.compile()


verification_graph = build_verification_graph()