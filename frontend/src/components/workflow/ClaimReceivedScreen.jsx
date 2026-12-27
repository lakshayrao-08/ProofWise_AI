import { useState } from 'react'
import { ArrowRight, Check, CheckCircle2, Clock, Copy } from 'lucide-react'
import { formatINR } from '../../data/dashboardDemo'

export function ClaimReceivedScreen({ draft, onContinue, onBackToClaims }) {
  const [copied, setCopied] = useState(false)

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(draft.claimId)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Top confirmation header */}
      <div className="bg-gradient-to-br from-forest to-charcoal px-5 py-7 text-white sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div>
            <span className="inline-flex rounded-full border border-electric-400/30 bg-electric-500/15 px-3 py-0.5 text-sm font-semibold text-electric-200">
              DEMO · Claim Received
            </span>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
              Your refund claim has been received
            </h1>
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          Your submitted details and photographs are currently being reviewed in this simulated verification workflow.
        </p>

        {/* Generated Demo Claim ID + Status */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5">
            <div>
              <p className="text-sm text-slate-300">Generated Claim ID (DEMO)</p>
              <p className="mt-1 font-mono text-lg font-bold tracking-wide text-white">
                {draft.claimId}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyId}
              aria-label="Copy demo claim ID"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-electric-400/30 bg-electric-500/12 px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric-500/25 text-electric-200">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-electric-100">Current Status</p>
              <p className="mt-0.5 text-lg font-bold text-white">Under Verification</p>
            </div>
          </div>
        </div>
      </div>

      {/* Claim details + evidence summary */}
      <div className="space-y-6 p-5 sm:p-8">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-base font-bold text-navy-900">What happens next?</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            In this ProofWise AI demo, initial evidence checks simulate asking for one clearer photo so you can experience the{' '}
            <strong className="font-semibold text-navy-900">Ask for more proof</strong>{' '}
            step instead of facing an automatic rejection. No real AI image authentication is running.
          </p>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <dt className="text-sm text-slate-600">Order ID</dt>
            <dd className="mt-1 font-mono text-sm font-bold text-navy-900">{draft.orderId}</dd>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <dt className="text-sm text-slate-600">Category</dt>
            <dd className="mt-1 text-sm font-bold text-navy-900">{draft.category}</dd>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <dt className="text-sm text-slate-600">Product</dt>
            <dd className="mt-1 text-sm font-bold text-navy-900">{draft.productName}</dd>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <dt className="text-sm text-slate-600">Refund Amount</dt>
            <dd className="mt-1 font-mono text-sm font-bold text-navy-900 tabular-nums">
              {formatINR(draft.amountINR)}
            </dd>
          </div>
        </dl>

        {/* Uploaded photo thumbnails */}
        <div>
          <h2 className="text-base font-bold text-navy-900">Submitted Evidence</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Product photograph', photo: draft.productPhoto },
              { title: 'Packaging photograph', photo: draft.packagingPhoto },
            ].map(({ title, photo }) => (
              <div
                key={title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                {photo && (
                  <div className="aspect-[16/10] bg-slate-100">
                    {photo.mediaType === 'video' ? (
                      <video
                        src={photo.url}
                        controls
                        playsInline
                        className="h-full w-full bg-charcoal object-contain"
                      />
                    ) : (
                      <img
                        src={photo.url}
                        alt={title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                )}
                <div className="px-4 py-3">
                  <p className="text-sm font-semibold text-navy-900">{title}</p>
                  <p className="truncate text-sm text-slate-600">{photo?.name || 'Local photo'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBackToClaims}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
          >
            View in My Claims
          </button>

          <button
            type="button"
            onClick={onContinue}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
          >
            Continue to Verification Challenge
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
