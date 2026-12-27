

from __future__ import annotations

from threading import Lock
from typing import Any

from app.models import ClaimRecord, utc_now


class InMemoryClaimStore:
    """Drop-in replacement for PostgreSQL repository in MVPs and tests."""

    def __init__(self) -> None:
        self._lock = Lock()
        self._claims: dict[str, ClaimRecord] = {}
        self._phash_index: dict[str, str] = {}  # phash -> first claim_id

    def get(self, claim_id: str) -> ClaimRecord | None:
        with self._lock:
            record = self._claims.get(claim_id)
            return record.model_copy(deep=True) if record else None

    def save(self, claim: ClaimRecord) -> ClaimRecord:
        with self._lock:
            claim.updated_at = utc_now()
            self._claims[claim.claim_id] = claim.model_copy(deep=True)
            return claim

    def list_claims(self, merchant_id: str | None = None) -> list[ClaimRecord]:
        with self._lock:
            items = list(self._claims.values())
            if merchant_id:
                items = [c for c in items if c.merchant_id == merchant_id]
            return [c.model_copy(deep=True) for c in items]

    def find_duplicate_phash(self, phash: str, current_claim_id: str) -> str | None:
        with self._lock:
            owner = self._phash_index.get(phash)
            if owner and owner != current_claim_id:
                return owner
            return None

    def register_phash(self, phash: str, claim_id: str) -> None:
        with self._lock:
            self._phash_index.setdefault(phash, claim_id)

    @staticmethod
    def append_audit(claim: ClaimRecord, event: str, payload: dict[str, Any]) -> None:
        claim.audit_log.append(
            {
                "timestamp": utc_now().isoformat(),
                "event": event,
                "payload": payload,
            }
        )


store = InMemoryClaimStore()