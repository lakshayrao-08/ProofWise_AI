
from __future__ import annotations

from fastapi import FastAPI, HTTPException

from app.forensics import run_forensics_batch
from app.graph import verification_graph
from app.models import (
    AppealRequest,
    ClaimRecord,
    ClaimStatus,
    CreateClaimRequest,
    MerchantOverrideRequest,
    SubmitChallengeRequest,
    utc_now,
)
from app.store import store

app = FastAPI(
    title="Adaptive Refund Claim Verification API",
    version="0.1.0",
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/claims", response_model=ClaimRecord, status_code=201)
async def create_claim(req: CreateClaimRequest) -> ClaimRecord:
    if not req.consent_given:
        raise HTTPException(status_code=400, detail="Verification consent is required.")

    claim = ClaimRecord(
        merchant_id=req.merchant_id,
        order_id=req.order_id,
        sku=req.sku,
        order_amount=req.order_amount,
        expected_serial=req.expected_serial,
        warehouse_pack_photo_hash=req.warehouse_pack_photo_hash,
        damage_description=req.damage_description,
        consent_given=req.consent_given,
    )
    store.append_audit(claim, "claim_created", {"order_id": req.order_id})

    if req.initial_evidence:
        evidence = run_forensics_batch(
            claim_id=claim.claim_id,
            turn=0,
            source="initial",
            inputs=req.initial_evidence,
        )
        claim.evidence_ledger.extend(evidence)

    store.save(claim)
    result = await verification_graph.ainvoke({"claim": claim, "next_route": ""})
    return result["claim"]


@app.get("/claims/{claim_id}", response_model=ClaimRecord)
def get_claim(claim_id: str) -> ClaimRecord:
    claim = store.get(claim_id)
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found.")
    return claim


@app.get("/claims", response_model=list[ClaimRecord])
def list_claims(merchant_id: str | None = None) -> list[ClaimRecord]:
    return store.list_claims(merchant_id=merchant_id)


@app.post("/claims/{claim_id}/challenge-response", response_model=ClaimRecord)
async def submit_challenge_response(
    claim_id: str,
    req: SubmitChallengeRequest,
) -> ClaimRecord:
    claim = store.get(claim_id)
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found.")

    challenge = next((c for c in claim.challenges if c.challenge_id == req.challenge_id), None)
    if not challenge:
        raise HTTPException(status_code=404, detail="Challenge not found.")

    if utc_now() > challenge.expires_at:
        challenge.status = "EXPIRED"
        claim.status = ClaimStatus.ESCALATED
        store.append_audit(claim, "challenge_expired", {"challenge_id": challenge.challenge_id})
        return store.save(claim)

    challenge.status = "SUBMITTED"
    challenge.submitted_at = utc_now()

    new_evidence = run_forensics_batch(
        claim_id=claim.claim_id,
        turn=challenge.turn,
        source="challenge_response",
        inputs=req.evidence,
    )
    claim.evidence_ledger.extend(new_evidence)
    store.append_audit(
        claim,
        "challenge_submitted",
        {
            "challenge_id": challenge.challenge_id,
            "nonce_matched": req.nonce_echoed.strip().upper() == challenge.nonce.upper(),
        },
    )

    result = await verification_graph.ainvoke({"claim": claim, "next_route": ""})
    return result["claim"]


@app.post("/claims/{claim_id}/override", response_model=ClaimRecord)
def merchant_override(claim_id: str, req: MerchantOverrideRequest) -> ClaimRecord:
    claim = store.get(claim_id)
    if not claim or not claim.decision:
        raise HTTPException(status_code=404, detail="Claim or decision not found.")

    status_map = {
        "APPROVE": ClaimStatus.APPROVED,
        "REJECT": ClaimStatus.REJECTED,
        "ESCALATE": ClaimStatus.ESCALATED,
    }
    claim.status = status_map[req.outcome]
    claim.decision.outcome = req.outcome
    claim.decision.overridden_by = req.reviewer_id
    claim.decision.override_reason = req.reason_code
    claim.decision.decided_at = utc_now()

    store.append_audit(
        claim,
        "merchant_override",
        {
            "reviewer_id": req.reviewer_id,
            "outcome": req.outcome,
            "reason_code": req.reason_code,
        },
    )
    return store.save(claim)


@app.post("/claims/{claim_id}/appeal", response_model=ClaimRecord)
async def appeal_claim(claim_id: str, req: AppealRequest) -> ClaimRecord:
    claim = store.get(claim_id)
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found.")

    claim.status = ClaimStatus.APPEALED
    claim.appeal_notes.append(req.reason)
    if req.additional_evidence:
        evidence = run_forensics_batch(
            claim_id=claim.claim_id,
            turn=claim.turn + 1,
            source="appeal",
            inputs=req.additional_evidence,
        )
        claim.evidence_ledger.extend(evidence)

    store.append_audit(claim, "appeal_submitted", {"reason": req.reason})
    result = await verification_graph.ainvoke({"claim": claim, "next_route": ""})
    return result["claim"]


@app.get("/merchants/{merchant_id}/metrics")
def merchant_metrics(merchant_id: str) -> dict[str, object]:
    claims = store.list_claims(merchant_id=merchant_id)
    total = len(claims)
    approved = sum(1 for c in claims if c.status == ClaimStatus.APPROVED)
    rejected = sum(1 for c in claims if c.status == ClaimStatus.REJECTED)
    escalated = sum(1 for c in claims if c.status == ClaimStatus.ESCALATED)
    awaiting = sum(1 for c in claims if c.status == ClaimStatus.AWAITING_CHALLENGE)
    duplicates = sum(
        1 for c in claims if any(e.duplicate_of_claim_id for e in c.evidence_ledger)
    )
    overrides = sum(1 for c in claims if c.decision and c.decision.overridden_by)

    return {
        "merchant_id": merchant_id,
        "total_claims": total,
        "approved": approved,
        "rejected": rejected,
        "escalated": escalated,
        "awaiting_challenge": awaiting,
        "duplicate_evidence_claims": duplicates,
        "merchant_overrides": overrides,
    }