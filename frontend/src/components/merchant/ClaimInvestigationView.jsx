import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileWarning,
  HelpCircle,
  Image as ImageIcon,
  Info,
  Scale,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { formatINR } from '../../data/dashboardDemo'
import { StatusBadge } from '../dashboard/StatusBadge'
import { DecisionExplanationCard } from './DecisionExplanationCard'
import { DecisionPanel } from './DecisionPanel'

const CONDITION_BADGES = {
  met: { label: 'Met', icon: CheckCircle2, style: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  pending: { label: 'Pending', icon: Clock, style: 'bg-amber-50 text-amber-800 border-amber-200' },
  not_met: { label: 'Not met', icon: XCircle, style: 'bg-red-50 text-red-800 border-red-200' },
}

export function ClaimInvestigationView({ claim, onBack, onSaveDecision }) {
  const { orderInfo, originalEvidence, challenge, investigationSummary, policy } = claim

  return (
    <div className="space-y-6">
      {/* Back button + claim header */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
          Back to Claims
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-sm font-bold text-electric-700">{claim.id}</span>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-0.5 text-sm font-medium text-slate-700">
                  Demo Record
                </span>
              </div>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                {claim.product}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Customer: <strong className="text-navy-900">{claim.customer}</strong> ({claim.customerEmail}) · Submitted {claim.submittedDate}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
              <StatusBadge status={claim.status} />
              <p className="font-mono text-2xl font-bold text-navy-900 tabular-nums">
                {formatINR(claim.amountINR)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* A. Original Evidence + B. Verification Challenge */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* A. Original evidence */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold tracking-tight text-navy-900">
            A. Original Evidence
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Initial photograph, customer damage description, and order details.
          </p>

          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <div className="aspect-[16/10] bg-slate-100">
              <img
                src={originalEvidence.url}
                alt={originalEvidence.label}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-3 text-sm">
              <span className="font-semibold text-navy-900">{originalEvidence.label}</span>
              <span className="text-slate-600">{originalEvidence.uploadedAt}</span>
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-bold text-navy-900">Product damage description</h3>
            <p className="mt-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
              {claim.damageDescription}
            </p>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-bold text-navy-900">Order information</h3>
            <dl className="mt-2.5 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-slate-600">Order ID</dt>
                <dd className="mt-0.5 font-mono text-sm font-semibold text-navy-900">
                  {orderInfo.orderId}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate-600">Payment Method</dt>
                <dd className="mt-0.5 text-sm font-semibold text-navy-900">
                  {orderInfo.paymentMethod}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate-600">Purchase Date</dt>
                <dd className="mt-0.5 text-sm font-semibold text-navy-900">
                  {orderInfo.purchaseDate}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate-600">Delivery Date</dt>
                <dd className="mt-0.5 text-sm font-semibold text-navy-900">
                  {orderInfo.deliveryDate}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* B. Verification challenge */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold tracking-tight text-navy-900">
            B. Ask for More Proof (Verification Challenge)
          </h2>
          <p className="mt-0.5 text-sm text-slate-700">
            Requested follow-up check and customer submission status.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-electric-200 bg-navy-950 p-4 text-white">
            <div>
              <p className="text-sm text-electric-200">Requested Verification Code (DEMO)</p>
              <p className="mt-1 font-mono text-3xl font-extrabold tracking-[0.2em]">
                {challenge.code}
              </p>
            </div>
            <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white">
              {challenge.status}
            </span>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-bold text-navy-900">Challenge instructions</h3>
            <p className="mt-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
              {challenge.instructions}
            </p>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-bold text-navy-900">
              Customer-submitted follow-up photograph
            </h3>
            {challenge.followUpUrl ? (
              <div className="mt-2.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <div className="aspect-[16/10] bg-slate-100">
                  <img
                    src={challenge.followUpUrl}
                    alt={challenge.followUpLabel}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-3 text-sm">
                  <span className="font-semibold text-navy-900">{challenge.followUpLabel}</span>
                  <span className="text-slate-600">{challenge.followUpUploadedAt}</span>
                </div>
              </div>
            ) : (
              <div className="mt-2.5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
                <ImageIcon className="h-8 w-8 text-slate-400" />
                <p className="mt-3 text-base font-semibold text-navy-900">
                  Follow-up photograph not submitted yet
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Status: {challenge.status}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* C. Side-by-side Evidence Comparison */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-navy-900">
              C. Evidence Comparison
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Side-by-side view of the initial photograph and the follow-up verification photograph.
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            DEMO placeholder visuals
          </span>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 text-sm">
              <span className="font-bold text-navy-900">Original Photograph</span>
              <span className="text-slate-600">{originalEvidence.uploadedAt}</span>
            </div>
            <div className="aspect-[16/10] bg-slate-100">
              <img
                src={originalEvidence.url}
                alt="Original submitted evidence"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>

          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 text-sm">
              <span className="font-bold text-navy-900">
                New Photograph (Code {challenge.code})
              </span>
              <span className="text-slate-600">
                {challenge.followUpUploadedAt || 'Pending'}
              </span>
            </div>
            {challenge.followUpUrl ? (
              <div className="aspect-[16/10] bg-slate-100">
                <img
                  src={challenge.followUpUrl}
                  alt="Follow-up challenge evidence"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] flex-col items-center justify-center bg-slate-100 px-6 text-center">
                <Clock className="h-7 w-7 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-navy-900">
                  Awaiting follow-up upload
                </p>
                <p className="mt-0.5 text-sm text-slate-600">
                  No new photo available for comparison yet.
                </p>
              </div>
            )}
          </figure>
        </div>
      </section>

      {/* D. AI Investigation Summary (clearly marked DEMO) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-navy-900">
              D. AI Investigation Summary (DEMO)
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Structured summary layout preview — sample notes only.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-electric-200 bg-electric-50 px-3 py-1 text-sm font-semibold text-electric-700">
            <Info className="h-4 w-4" />
            Simulated DEMO Findings
          </span>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-electric-200 bg-electric-50/70 px-4 py-3 text-sm text-electric-700">
          <Info className="mt-0.5 h-4.5 w-4.5 shrink-0" />
          <span>
            <strong className="font-semibold">Important distinction:</strong> The notes below are pre-written DEMO sample findings to preview the seller workflow — they were <strong>not</strong> generated by live backend AI or photo-authentication models.
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
            <h3 className="inline-flex items-center gap-2 text-sm font-bold text-navy-900">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-700" />
              Verified facts (demo)
            </h3>
            <ul className="mt-3 space-y-2">
              {investigationSummary.verifiedFacts.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="inline-flex items-center gap-2 text-sm font-bold text-navy-900">
              <FileWarning className="h-4.5 w-4.5 text-electric-700" />
              Missing information
            </h3>
            {investigationSummary.missingInfo.length === 0 ? (
              <p className="mt-3 text-sm text-slate-600">None noted in this demo record.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {investigationSummary.missingInfo.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-slate-700">
                    • {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50/40 p-4">
            <h3 className="inline-flex items-center gap-2 text-sm font-bold text-navy-900">
              <AlertTriangle className="h-4.5 w-4.5 text-red-700" />
              Contradictions
            </h3>
            {investigationSummary.contradictions.length === 0 ? (
              <p className="mt-3 text-sm text-slate-600">None noted in this demo record.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {investigationSummary.contradictions.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-slate-700">
                    • {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
            <h3 className="inline-flex items-center gap-2 text-sm font-bold text-navy-900">
              <HelpCircle className="h-4.5 w-4.5 text-amber-700" />
              Unresolved uncertainties
            </h3>
            {investigationSummary.uncertainties.length === 0 ? (
              <p className="mt-3 text-sm text-slate-600">None noted in this demo record.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {investigationSummary.uncertainties.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-slate-700">
                    • {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* E. Refund Policy */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-navy-900">
              <Scale className="h-5 w-5 text-electric-600" />
              E. Refund Policy
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Relevant sample policy clause and eligibility conditions.
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-sm font-semibold text-navy-900">
            {policy.clause}
          </span>
        </div>

        <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
          {policy.summary}
        </p>

        <ul className="mt-4 space-y-2.5">
          {policy.conditions.map((cond) => {
            const badge = CONDITION_BADGES[cond.state] || CONDITION_BADGES.pending
            const CondIcon = badge.icon
            return (
              <li
                key={cond.label}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3"
              >
                <span className="text-sm font-medium text-navy-900">{cond.label}</span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-sm font-semibold ${badge.style}`}
                >
                  <CondIcon className="h-4 w-4" />
                  {badge.label}
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      {/* 4. Decision Panel */}
      <DecisionPanel claim={claim} onSaveDecision={onSaveDecision} />

      {/* 5. Decision Explanation */}
      <DecisionExplanationCard decision={claim.decision} />
    </div>
  )
}
