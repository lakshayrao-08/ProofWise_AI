
from __future__ import annotations

from datetime import datetime, timezone
from enum import Enum
from typing import Any, Literal
from uuid import uuid4

from pydantic import BaseModel, Field


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class ClaimStatus(str, Enum):
    INTAKE = "INTAKE"
    INVESTIGATING = "INVESTIGATING"
    AWAITING_CHALLENGE = "AWAITING_CHALLENGE"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"
    ESCALATED = "ESCALATED"
    APPEALED = "APPEALED"


class ChallengeType(str, Enum):
    RANDOM_ANGLE = "RANDOM_ANGLE"
    NONCE_DAMAGE_PHOTO = "NONCE_DAMAGE_PHOTO"
    SERIAL_OR_LABEL = "SERIAL_OR_LABEL"
    PACKAGING_AND_SHIPPING_LABEL = "PACKAGING_AND_SHIPPING_LABEL"
    GUIDED_VIDEO = "GUIDED_VIDEO"


class EvidenceItem(BaseModel):
    evidence_id: str = Field(default_factory=lambda: f"ev_{uuid4().hex[:10]}")
    turn: int
    source: Literal["initial", "challenge_response", "appeal", "wms_record"]
    media_url: str
    sha256: str
    phash: str
    exif_present: bool
    ai_risk_signal: float = Field(ge=0.0, le=1.0)
    ocr_text: str | None = None
    duplicate_of_claim_id: str | None = None
    created_at: datetime = Field(default_factory=utc_now)


class ChallengeSpec(BaseModel):
    challenge_id: str = Field(default_factory=lambda: f"ch_{uuid4().hex[:10]}")
    turn: int
    challenge_type: ChallengeType
    nonce: str
    instructions: str
    expires_at: datetime
    submitted_at: datetime | None = None
    status: Literal["PENDING", "SUBMITTED", "EXPIRED"] = "PENDING"


class DecisionPacket(BaseModel):
    outcome: Literal["APPROVE", "REJECT", "ESCALATE"]
    confidence: float = Field(ge=0.0, le=1.0)
    policy_clauses: list[str]
    supporting_evidence_ids: list[str]
    contradictions: list[str]
    unresolved_uncertainties: list[str]
    recommended_next_action: str
    decision_hash: str
    overridden_by: str | None = None
    override_reason: str | None = None
    decided_at: datetime = Field(default_factory=utc_now)


class ClaimRecord(BaseModel):
    claim_id: str = Field(default_factory=lambda: f"clm_{uuid4().hex[:10]}")
    merchant_id: str
    order_id: str
    sku: str
    order_amount: float
    expected_serial: str | None = None
    warehouse_pack_photo_hash: str | None = None
    damage_description: str
    policy_version: str = "v2026.1"
    consent_given: bool = True
    status: ClaimStatus = ClaimStatus.INTAKE
    turn: int = 0
    uncertainty_score: float = 1.0
    verified_facts: list[str] = Field(default_factory=list)
    contradictions: list[str] = Field(default_factory=list)
    missing_evidence: list[str] = Field(default_factory=list)
    evidence_ledger: list[EvidenceItem] = Field(default_factory=list)
    challenges: list[ChallengeSpec] = Field(default_factory=list)
    decision: DecisionPacket | None = None
    appeal_notes: list[str] = Field(default_factory=list)
    audit_log: list[dict[str, Any]] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)





class InitialEvidenceInput(BaseModel):
    media_url: str
    ocr_text: str | None = None
    exif_present: bool = False
    ai_risk_signal: float = Field(default=0.1, ge=0.0, le=1.0)


class CreateClaimRequest(BaseModel):
    merchant_id: str
    order_id: str
    sku: str
    order_amount: float = Field(gt=0)
    expected_serial: str | None = None
    warehouse_pack_photo_hash: str | None = None
    damage_description: str
    consent_given: bool = True
    initial_evidence: list[InitialEvidenceInput] = Field(default_factory=list)


class SubmitChallengeRequest(BaseModel):
    challenge_id: str
    nonce_echoed: str
    evidence: list[InitialEvidenceInput]


class MerchantOverrideRequest(BaseModel):
    reviewer_id: str
    outcome: Literal["APPROVE", "REJECT", "ESCALATE"]
    reason_code: str


class AppealRequest(BaseModel):
    reason: str
    additional_evidence: list[InitialEvidenceInput] = Field(default_factory=list)