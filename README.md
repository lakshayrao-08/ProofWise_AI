# ProofWise_AI
# Agentic AI for Adaptive Refund Claim Verification

> **Better evidence. Fairer decisions.**

An autonomous, multimodal refund verification system that turns passive claim checks into a closed-loop investigation: **Observe → Identify uncertainty → Generate challenge → Collect evidence → Reassess → Decide**.

## Why This Exists
E-commerce teams lose money to reused, edited, or synthetic damage photos while honest buyers face slow reviews or unfair rejections. Instead of stopping at fraud scores, the agent asks for targeted proof (angles, time-limited verification codes, serial labels, packaging, or short videos) and outputs explainable `APPROVE`, `REJECT`, or `ESCALATE` decisions.

## Architecture
- **Backend (`backend/main.py`)**: FastAPI service with cross-claim duplicate hash indexing, bounded verification rounds, soft synthetic-media signals, policy-grounded decisions, appeals, merchant overrides, and dashboard metrics.
- **Frontend (`frontend/src/App.tsx`)**: React + TypeScript workspace with a **Customer Portal** (claim intake, proof challenges, appeals) and **Merchant Dashboard** (KPIs, duplicate alerts, review queue, overrides).

```text
adaptive-refund-agent/
├── backend/
│   ├── requirements.txt
│   └── main.py
└── frontend/
    ├── package.json
    └── src/
        └── App.tsx
```

## Quick Start

### Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
fastapi dev main.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints
- `POST /api/claims` — Submit claim and run initial evidence evaluation
- `GET /api/claims` — List claims ordered by latest update
- `POST /api/claims/{claim_id}/challenge-response` — Submit adaptive proof and reassess
- `POST /api/claims/{claim_id}/appeal` — Escalate a decision for human appeal review
- `POST /api/claims/{claim_id}/override` — Record audited merchant override
- `GET /api/dashboard/metrics` — Aggregate claim counts, duplicates, and exposure

## Fairness & Guardrails
- Soft synthetic-media signals never auto-reject on their own.
- Missing proof triggers bounded challenges or `ESCALATE`, not automatic denial.
- All decisions, appeals, and overrides remain auditable.

## Roadmap to Production
- Replace in-memory stores with PostgreSQL + `pgvector`.
- Add presigned object storage, `pHash` / visual similarity checks, and structured-output vision LLM evaluation.
- Wire Shopify/WooCommerce webhooks, consent TTLs, and SLA timers.
