import { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  Image as ImageIcon,
  MessageSquareMore,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'
import { SAMPLE_CLAIMS } from '../../data/sampleClaims'

const TONE_STYLES = {
  emerald: {
    badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
    decisionBox: 'border-emerald-400/30 bg-emerald-500/12 text-emerald-100',
    dot: 'bg-emerald-400',
    icon: ShieldCheck,
  },
  blue: {
    badge: 'bg-electric-500/20 text-electric-100 border-electric-400/35',
    decisionBox: 'border-electric-400/30 bg-electric-500/12 text-electric-100',
    dot: 'bg-electric-300',
    icon: MessageSquareMore,
  },
  amber: {
    badge: 'bg-amber-500/20 text-amber-100 border-amber-400/35',
    decisionBox: 'border-amber-400/30 bg-amber-500/12 text-amber-100',
    dot: 'bg-amber-300',
    icon: ShieldAlert,
  },
}

const EVIDENCE_ICON = {
  Photo: ImageIcon,
  Order: FileText,
  Date: Clock,
}

export function HeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0)
  const claim = SAMPLE_CLAIMS[activeIndex]
  const tone = TONE_STYLES[claim.statusTone]
  const StatusIcon = tone.icon

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-electric-600/20 via-sky-400/10 to-indigo-500/15 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-900/95 shadow-2xl shadow-navy-950/60">
        {/* Window header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-navy-950/70 px-4 py-3">
          <span className="font-mono text-sm font-medium text-slate-200">
            Sample Claim Preview
          </span>
          <span className="inline-flex items-center rounded-full border border-electric-400/35 bg-electric-500/15 px-3 py-0.5 text-sm font-semibold text-electric-100">
            DEMO DATA
          </span>
        </div>

        {/* Sample claim selector tabs */}
        <div
          className="flex flex-wrap gap-1.5 border-b border-white/10 bg-navy-950/40 p-2.5 sm:flex-nowrap"
          role="tablist"
          aria-label="Sample refund claims"
        >
          {SAMPLE_CLAIMS.map((sample, idx) => {
            const selected = idx === activeIndex
            return (
              <button
                key={sample.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`flex-1 cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  selected
                    ? 'bg-electric-600 text-white'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                {sample.tabLabel}
              </button>
            )
          })}
        </div>

        {/* Active sample body */}
        <div key={claim.id} className="space-y-4 p-5 animate-fade-up">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-sm font-semibold text-electric-200">
                #{claim.id} · {claim.submittedAgo}
              </p>
              <h3 className="mt-1 text-lg font-bold text-white">{claim.item}</h3>
            </div>

            <div className="text-left sm:text-right">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold ${tone.badge}`}
              >
                <span className={`h-2 w-2 rounded-full ${tone.dot}`} />
                {claim.status}
              </span>
              <p className="mt-1.5 font-mono text-base font-bold text-white tabular-nums">
                {claim.amount}
              </p>
            </div>
          </div>

          {/* Simplified terminology: "What we checked" */}
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-200">What we checked</p>
            {claim.evidence.map((ev) => {
              const EvIcon = EVIDENCE_ICON[ev.type] || FileText
              return (
                <div
                  key={ev.label}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-electric-200 ring-1 ring-white/10">
                      <EvIcon className="h-4 w-4" />
                    </span>
                    <p className="truncate text-sm font-medium text-white">{ev.label}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 text-sm font-medium">
                    <span className={ev.passed ? 'text-emerald-200' : 'text-amber-200'}>
                      {ev.note}
                    </span>
                    {ev.passed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-300" />
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Follow-up note */}
          <p className="rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3 text-sm leading-relaxed text-slate-200">
            {claim.followUpNote}
          </p>

          {/* Decision output */}
          <div className={`rounded-xl border p-4 ${tone.decisionBox}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                <StatusIcon className="h-4.5 w-4.5 shrink-0" />
                {claim.decision}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                <Scale className="h-4 w-4 shrink-0" />
                {claim.policyRef}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed">{claim.explanation}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
