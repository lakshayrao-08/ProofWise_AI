import { useEffect, useState } from 'react'
import { CheckCircle2, Info, UserCheck, X, XCircle } from 'lucide-react'
import { formatINR } from '../../data/dashboardDemo'

const ACTION_CONFIG = {
  approve: {
    outcome: 'Approved',
    label: 'Approve Refund',
    confirmTitle: 'Confirm Refund Approval (DEMO)',
    confirmBtn: 'Confirm & Approve (DEMO)',
    btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    reasonLabel: 'Approval note (optional)',
    reasonPlaceholder: 'e.g. Initial and follow-up photos meet sample return policy.',
    requireReason: false,
    defaultReason: 'Approved after reviewing submitted demo evidence against sample policy.',
    icon: CheckCircle2,
  },
  reject: {
    outcome: 'Rejected',
    label: 'Reject with Reason',
    confirmTitle: 'Confirm Rejection (DEMO)',
    confirmBtn: 'Confirm & Reject (DEMO)',
    btnClass: 'bg-red-600 hover:bg-red-700 text-white',
    reasonLabel: 'Reason for rejection (required)',
    reasonPlaceholder: 'Clearly cite the policy condition or missing requirement...',
    requireReason: true,
    defaultReason: '',
    icon: XCircle,
  },
  escalate: {
    outcome: 'Awaiting Human Review',
    label: 'Escalate to Human Review',
    confirmTitle: 'Confirm Escalation to Specialist Review (DEMO)',
    confirmBtn: 'Confirm & Escalate (DEMO)',
    btnClass: 'bg-amber-600 hover:bg-amber-700 text-white',
    reasonLabel: 'Escalation note (optional)',
    reasonPlaceholder: 'Note any contradiction or uncertainty requiring specialist review...',
    requireReason: false,
    defaultReason: 'Escalated for specialist review due to unresolved uncertainties.',
    icon: UserCheck,
  },
}

export function DecisionPanel({ claim, onSaveDecision }) {
  const [pendingAction, setPendingAction] = useState(null)
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!pendingAction) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setPendingAction(null)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [pendingAction])

  const openConfirmation = (actionKey) => {
    setPendingAction(actionKey)
    setReason('')
    setError('')
  }

  const handleConfirm = (e) => {
    e.preventDefault()
    if (!pendingAction) return
    const config = ACTION_CONFIG[pendingAction]
    const trimmed = reason.trim()

    if (config.requireReason && trimmed.length < 10) {
      setError('Please enter a clear policy-based reason (at least 10 characters).')
      return
    }

    onSaveDecision({
      outcome: config.outcome,
      reason: trimmed || config.defaultReason,
    })
    setPendingAction(null)
    setReason('')
    setError('')
  }

  const activeConfig = pendingAction ? ACTION_CONFIG[pendingAction] : null

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-navy-900">
            Decision Panel
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Select an outcome below. Confirmation is required before saving to demo state.
          </p>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
          DEMO Action
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => openConfirmation('approve')}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          <CheckCircle2 className="h-5 w-5" />
          Approve Refund
        </button>

        <button
          type="button"
          onClick={() => openConfirmation('reject')}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
        >
          <XCircle className="h-5 w-5" />
          Reject with Reason
        </button>

        <button
          type="button"
          onClick={() => openConfirmation('escalate')}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100"
        >
          <UserCheck className="h-5 w-5" />
          Escalate to Human Review
        </button>
      </div>

      {/* Confirmation Modal */}
      {activeConfig && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="decision-confirm-title"
        >
          <div
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-xs"
            onClick={() => setPendingAction(null)}
          />

          <form
            onSubmit={handleConfirm}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <h3
                  id="decision-confirm-title"
                  className="text-lg font-bold text-navy-900"
                >
                  {activeConfig.confirmTitle}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  {claim.id} · {claim.customer} · {formatINR(claim.amountINR)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPendingAction(null)}
                aria-label="Close confirmation dialog"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-navy-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div className="flex items-start gap-2.5 rounded-xl border border-electric-200 bg-electric-50/70 px-4 py-3 text-sm text-electric-700">
                <Info className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                <span>
                  Saves to local demo state only — no backend record is changed and no real refund payout occurs.
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                <p className="text-slate-600">Policy reference</p>
                <p className="mt-0.5 font-semibold text-navy-900">{claim.policy.clause}</p>
              </div>

              <div>
                <label
                  htmlFor="decision-reason-input"
                  className="block text-sm font-semibold text-navy-900"
                >
                  {activeConfig.reasonLabel}
                </label>
                <textarea
                  id="decision-reason-input"
                  rows={3}
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder={activeConfig.reasonPlaceholder}
                  className={`mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-500 focus:ring-2 focus:outline-none ${
                    error
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                      : 'border-slate-300 focus:border-electric-500 focus:ring-electric-500/20'
                  }`}
                />
                {error && (
                  <p className="mt-1.5 text-sm font-medium text-red-700" role="alert">
                    {error}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2.5 border-t border-slate-200 bg-slate-50 px-6 py-4">
              <button
                type="button"
                onClick={() => setPendingAction(null)}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${activeConfig.btnClass}`}
              >
                {activeConfig.confirmBtn}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
