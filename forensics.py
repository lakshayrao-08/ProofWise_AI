

from __future__ import annotations

import hashlib

from app.models import EvidenceItem, InitialEvidenceInput
from app.store import store


def compute_hashes(media_url: str) -> tuple[str, str]:
    """Deterministic stub; replace phash with imagehash.phash over downloaded bytes."""
    digest = hashlib.sha256(media_url.encode("utf-8")).hexdigest()
    phash = digest[:16]
    return digest, phash


def run_forensics_batch(
    claim_id: str,
    turn: int,
    source: str,
    inputs: list[InitialEvidenceInput],
) -> list[EvidenceItem]:
    items: list[EvidenceItem] = []
    for raw in inputs:
        sha256, phash = compute_hashes(raw.media_url)
        dup_claim = store.find_duplicate_phash(phash, claim_id)
        store.register_phash(phash, claim_id)

        item = EvidenceItem(
            turn=turn,
            source=source,  # type: ignore[arg-type]
            media_url=raw.media_url,
            sha256=sha256,
            phash=phash,
            exif_present=raw.exif_present,
            ai_risk_signal=raw.ai_risk_signal,
            ocr_text=raw.ocr_text,
            duplicate_of_claim_id=dup_claim,
        )
        items.append(item)
    return items