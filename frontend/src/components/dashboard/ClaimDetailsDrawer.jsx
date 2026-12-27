import { useEffect } from 'react'
import { X } from 'lucide-react'
import { formatINR } from '../../data/dashboardDemo'
import { StatusBadge } from './StatusBadge'

export function ClaimDetailsDrawer({ claim, onClose, onGoToVerification }) {
  useEffect(() => {
    if (!claim) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [claim, onClose])

  if (!claim) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="claim-drawer-title"
    >
      <div
        className="absolute inset-0 bg-charcoal/45"
        onClick={onClose}
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-stone-line px-6 py-5">
          <div>
            <p className="font-mono text-sm text-muted-light">{claim.id}</p>
            <h2
              id="claim-drawer-title"
              className="mt-1 text-xl font-semibold tracking-tight text-charcoal"
            >
              {claim.product}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close claim details"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-light hover:bg-ivory-muted hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <div className="flex items-center justify-between gap-3 border-b border-stone-line pb-5">
            <StatusBadge status={claim.status} />
            <p className="font-mono text-xl font-semibold text-charcoal tabular-nums">
              {formatINR(claim.amountINR)}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-muted-light">Order</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-charcoal">
                {claim.orderId}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-light">Submitted</dt>
              <dd className="mt-1 text-sm font-medium text-charcoal">
                {claim.submittedDate}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm text-muted-light">Reason</dt>
              <dd className="mt-1 text-sm font-medium text-charcoal">{claim.reason}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm text-muted-light">Summary (Demo)</dt>
              <dd className="mt-1 text-sm leading-relaxed text-charcoal">
                {claim.summary}
              </dd>
            </div>
          </dl>

          <div>
            <h3 className="text-sm font-semibold text-charcoal">Evidence</h3>
            <ul className="mt-2 divide-y divide-stone-line border-t border-b border-stone-line">
              {claim.evidence.map((ev) => (
                <li
                  key={ev.label}
                  className="flex items-center justify-between gap-3 py-3 text-sm"
                >
                  <span className="text-charcoal">{ev.label}</span>
                  <span className="shrink-0 text-muted-light">{ev.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-stone-line px-6 py-4">
          {claim.status === 'Awaiting Verification' && (
            <button
              type="button"
              onClick={() => {
                const target = claim
                onClose()
                onGoToVerification(target)
              }}
              className="cursor-pointer rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
            >
              Open Verification
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-stone-line bg-white px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-ivory-muted"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
