import { AlertTriangle, CheckCircle2, FileText, Scale } from 'lucide-react'
import { StatusBadge } from '../dashboard/StatusBadge'

export function DecisionExplanationCard({ decision }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-navy-900">
            Decision Explanation
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Transparent audit summary (local demo record).
          </p>
        </div>
        {decision && <StatusBadge status={decision.outcome} />}
      </div>

      {!decision ? (
        <p className="mt-5 text-sm leading-relaxed text-slate-600">
          No decision has been recorded for this demo claim yet. Choose an action in the Decision Panel above to generate a decision explanation.
        </p>
      ) : (
        <div className="mt-5 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-600">Decision taken</p>
              <p className="mt-1 text-base font-bold text-navy-900">
                {decision.outcome} (DEMO)
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {decision.reviewer} · {decision.decidedAt}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
                <Scale className="h-4 w-4 text-electric-600" />
                Policy reference
              </p>
              <p className="mt-1 text-base font-bold text-navy-900">
                {decision.policyReference}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-sm font-semibold text-navy-900">Decision rationale</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {decision.reason}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4">
              <h3 className="inline-flex items-center gap-2 text-sm font-bold text-navy-900">
                <FileText className="h-4.5 w-4.5 text-electric-600" />
                Supporting evidence
              </h3>
              <ul className="mt-3 space-y-2">
                {decision.supportingEvidence.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <h3 className="inline-flex items-center gap-2 text-sm font-bold text-navy-900">
                <AlertTriangle className="h-4.5 w-4.5 text-amber-700" />
                Remaining uncertainties
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {decision.remainingUncertainties}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
