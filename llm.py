

from __future__ import annotations

import json
from typing import Any

import httpx

from app.config import settings
from app.models import ChallengeType, ClaimRecord


async def reconcile_with_vlm(claim: ClaimRecord) -> dict[str, Any]:
    """Returns structured reconciliation output grounded in ledger + policy."""
    if settings.llm_provider == "gemini" and settings.gemini_api_key:
        return await _call_gemini(claim)
    return _mock_reconcile(claim)


def _mock_reconcile(claim: ClaimRecord) -> dict[str, Any]:
    verified_facts = [f"Order {claim.order_id} verified for SKU {claim.sku}."]
    contradictions: list[str] = []
    missing: list[str] = []

    if not claim.evidence_ledger:
        missing.append("No damage photographs submitted.")

    for ev in claim.evidence_ledger:
        if ev.duplicate_of_claim_id:
            contradictions.append(
                f"Evidence {ev.evidence_id} matches prior claim {ev.duplicate_of_claim_id}."
            )
        if ev.ai_risk_signal >= 0.85:
            contradictions.append(
                f"High AI-generation risk signal ({ev.ai_risk_signal:.2f}) on {ev.evidence_id}; treat as non-conclusive."
            )
        if claim.expected_serial and ev.ocr_text:
            if claim.expected_serial.lower() not in ev.ocr_text.lower():
                contradictions.append("OCR serial text does not match expected dispatch serial.")
            else:
                verified_facts.append("Serial number matched dispatch record.")

    # Check if latest challenge nonce was echoed
    latest_challenge = claim.challenges[-1] if claim.challenges else None
    if latest_challenge and latest_challenge.status == "SUBMITTED":
        matched_nonce = any(
            ev.turn == latest_challenge.turn
            and ev.ocr_text
            and latest_challenge.nonce.lower() in ev.ocr_text.lower()
            for ev in claim.evidence_ledger
        )
        if matched_nonce:
            verified_facts.append(
                f"Nonce {latest_challenge.nonce} co-located in turn {latest_challenge.turn} evidence."
            )
        else:
            missing.append(
                f"Time-limited challenge code {latest_challenge.nonce} not clearly verified."
            )

    # Uncertainty scoring
    if contradictions:
        uncertainty = 0.65 if len(contradictions) == 1 else 0.88
    elif not claim.evidence_ledger:
        uncertainty = 0.95
    elif claim.turn == 0 and claim.order_amount >= 150:
        uncertainty = 0.62
        missing.append("Secondary angle or serial/packaging proof for high-value claim.")
    else:
        uncertainty = 0.18

    # Pick next adaptive challenge if needed
    suggested_challenge = ChallengeType.NONCE_DAMAGE_PHOTO.value
    instructions = (
        f"Capture the damaged area of {claim.sku} next to verification code "
        f"{'{NONCE}'} in one uncropped photo."
    )
    if claim.expected_serial and not any("Serial number matched" in f for f in verified_facts):
        suggested_challenge = ChallengeType.SERIAL_OR_LABEL.value
        instructions = "Photograph the product serial number or identifying label clearly."
    elif claim.turn >= 1:
        suggested_challenge = ChallengeType.PACKAGING_AND_SHIPPING_LABEL.value
        instructions = "Photograph the original box and shipping label side by side."

    return {
        "verified_facts": verified_facts,
        "contradictions": contradictions,
        "missing_evidence": missing,
        "uncertainty_score": uncertainty,
        "policy_clauses": ["DAMAGE_CLAIM_WINDOW_14D", "EVIDENCE_CONSISTENCY_RULE"],
        "suggested_challenge_type": suggested_challenge,
        "challenge_instructions": instructions,
    }


async def _call_gemini(claim: ClaimRecord) -> dict[str, Any]:
    prompt = {
        "task": "Reconcile e-commerce refund damage claim against evidence ledger and policy.",
        "order_id": claim.order_id,
        "sku": claim.sku,
        "order_amount": claim.order_amount,
        "expected_serial": claim.expected_serial,
        "damage_description": claim.damage_description,
        "turn": claim.turn,
        "evidence_ledger": [e.model_dump(mode="json") for e in claim.evidence_ledger],
        "policy_version": claim.policy_version,
    }
    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{settings.gemini_model}:generateContent?key={settings.gemini_api_key}"
    )
    payload = {
        "contents": [{"parts": [{"text": json.dumps(prompt)}]}],
        "generationConfig": {"responseMimeType": "application/json"},
    }
    async with httpx.AsyncClient(timeout=20.0) as client:
        resp = await client.post(url, json=payload)
        resp.raise_for_status()
        data = resp.json()
        text = data["candidates"][0]["content"]["parts"][0]["text"]
        return json.loads(text)