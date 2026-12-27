import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Info,
  MessageSquarePlus,
  Plus,
  Scale,
  UserCheck,
} from 'lucide-react'
import { formatINR } from '../../data/dashboardDemo'

const DECISION_STATES = {
  approved: {
    label: 'Approved',
    badge: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    headerBg: 'bg-emerald-950',
    iconBg: 'bg-emerald-500/20 text-emerald-300 ring-emerald-400/30',
    icon: CheckCircle2,
    title: 'Refund Approved (DEMO)',
    subtitle: 'Your simulated claim review outcome is Approved.',
    policyRef: 'Demo Policy §4.2 — Transit Damage Coverage',
    explanation:
      'For demonstration purposes, this claim meets illustrative policy criteria based on your submitted product details and damage description. No real refund payout has been initiated.',
  },
  rejected: {
    label: 'Rejected',
    badge: 'border-red-200 bg-red-50 text-red-800',
    headerBg: 'bg-navy-950',
    iconBg: 'bg-red-500/20 text-red-300 ring-red-400/30',
    icon: AlertCircle,
    title: 'Claim Not Approved (DEMO)',
    subtitle: 'Simulated decision with a sample policy explanation.',
    policyRef: 'Demo Policy §4.5 — Return Window & Evidence Requirements',
    explanation:
      'In this simulated example, the claim could not be approved under the sample policy clause because required packaging details were outside the illustrative return guidelines. This does not mean your photo was deemed fraudulent — you can submit an appeal for human review below.',
  },
  escalated: {
    label: 'Escalated',
    badge: 'border-amber-200 bg-amber-50 text-amber-800',
    headerBg: 'bg-navy-950',
    iconBg: 'bg-amber-500/20 text-amber-300 ring-amber-400/30',
    icon: UserCheck,
    title: 'Escalated for Human Review (DEMO)',
    subtitle: 'A support specialist will review your claim manually.',
    policyRef: 'Demo Policy §6.1 — Manual Specialist Review',
    explanation:
      'Instead of automatically rejecting this claim, the workflow escalates it for fair human review. No automated refusal has been recorded, and you can add extra context via the appeal note below if helpful.',
  },
}

export function FinalDecisionScreen({
  draft,
  decisionOutcome,
  onChangeOutcome,
  appealSubmitted,
  onSubmitAppeal,
  onViewClaims,
  onBackToOverview,
  onStartAnother,
}) {
  const [appealOpen, setAppealOpen] = useState(false)
  const [appealReason, setAppealReason] = useState('')
  const [appealError, setAppealError] = useState('')

  const state = DECISION_STATES[decisionOutcome] || DECISION_STATES.approved
  const StateIcon = state.icon

  const handleAppealSubmit = (e) => {
    e.preventDefault()
    if (appealReason.trim().length < 10) {
      setAppealError('Please share at least 10 characters explaining your appeal.')
      return
    }
    setAppealError('')
    onSubmitAppeal(appealReason.trim())
    setAppealOpen(false)
    setAppealReason('')
  }

  return (
    <div className="space-y-5">
      {/* Demo outcome switcher */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm font-semibold text-navy-900">
          DEMO preview — switch decision state:
        </p>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Demo decision state switcher">
          {[
            { id: 'approved', label: 'Approved' },
            { id: 'rejected', label: 'Rejected' },
            { id: 'escalated', label: 'Escalated for review' },
          ].map((option) => {
            const active = decisionOutcome === option.id
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeOutcome(option.id)}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-electric-600 bg-electric-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Decision Card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="bg-gradient-to-br from-forest to-charcoal px-5 py-7 text-white sm:px-8 sm:py-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ${state.iconBg}`}
              >
                <StateIcon className="h-6 w-6" />
              </span>
              <div>
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-sm font-semibold text-white">
                  Simulated Result · DEMO
                </span>
                <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  {state.title}
                </h1>
                <p className="mt-1.5 text-base text-slate-200">{state.subtitle}</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 text-left sm:text-right">
              <p className="text-sm text-slate-200">Claim Amount</p>
              <p className="mt-0.5 font-mono text-xl font-bold text-white tabular-nums">
                {formatINR(draft.amountINR)}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-8">
          <div className="flex items-start gap-2.5 rounded-xl border border-electric-200 bg-electric-50/70 px-4 py-3 text-sm text-electric-700">
            <Info className="mt-0.5 h-4.5 w-4.5 shrink-0" />
            <span>
              <strong className="font-semibold">DEMO disclaimer:</strong> This outcome is simulated locally for UI preview. No real AI decision, policy engine evaluation, or bank refund has occurred.
            </span>
          </div>

          {/* Policy Explanation */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-base font-bold text-navy-900">
                <Scale className="h-5 w-5 text-electric-600" />
                Decision &amp; Policy Explanation
              </h2>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-sm font-medium text-slate-700">
                {state.policyRef}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {state.explanation}
            </p>
          </div>

          {/* Summary details */}
          <dl className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 p-4">
              <dt className="text-sm text-slate-600">Claim ID</dt>
              <dd className="mt-1 font-mono text-sm font-bold text-navy-900">{draft.claimId}</dd>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <dt className="text-sm text-slate-600">Product</dt>
              <dd className="mt-1 text-sm font-bold text-navy-900">{draft.productName}</dd>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <dt className="text-sm text-slate-600">Outcome Status</dt>
              <dd className="mt-1.5">
                <span className={`inline-flex rounded-full border px-3 py-0.5 text-sm font-semibold ${state.badge}`}>
                  {state.label} (DEMO)
                </span>
              </dd>
            </div>
          </dl>

          {/* Appeal Section */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            {appealSubmitted ? (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    Appeal recorded (DEMO)
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Your appeal note (&ldquo;{appealSubmitted}&rdquo;) was saved in local demo state only. No backend team has received it yet.
                  </p>
                </div>
              </div>
            ) : appealOpen ? (
              <form onSubmit={handleAppealSubmit} className="space-y-4">
                <h3 className="text-base font-bold text-navy-900">
                  Submit an appeal (DEMO)
                </h3>
                <p className="text-sm text-slate-600">
                  Explain why this decision should be reviewed again or share any extra details.
                </p>
                <textarea
                  rows={3}
                  value={appealReason}
                  onChange={(e) => {
                    setAppealReason(e.target.value)
                    if (appealError) setAppealError('')
                  }}
                  placeholder="Share context for the human reviewer..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-500 focus:border-electric-500 focus:ring-2 focus:ring-electric-500/20 focus:outline-none"
                />
                {appealError && (
                  <p className="text-sm font-medium text-red-700" role="alert">
                    {appealError}
                  </p>
                )}
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-electric-700"
                  >
                    Submit Appeal (DEMO)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAppealOpen(false)
                      setAppealError('')
                    }}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    Disagree with this decision?
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    You can always request a manual appeal with additional explanation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAppealOpen(true)}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
                >
                  <MessageSquarePlus className="h-4.5 w-4.5 text-electric-600" />
                  Appeal Decision
                </button>
              </div>
            )}
          </div>

          {/* Navigation Actions */}
          <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onViewClaims}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
              >
                View in My Claims
              </button>
              <button
                type="button"
                onClick={onBackToOverview}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
              >
                Back to Overview
              </button>
            </div>

            <button
              type="button"
              onClick={onStartAnother}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              <Plus className="h-4.5 w-4.5" />
              Start Another Claim
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
