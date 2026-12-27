import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { Button } from '../common/Button'
import { HeroVisual } from './HeroVisual'

const HERO_PILLARS = [
  'What we checked in one view',
  'Ask for more proof before rejecting',
  'Clear policy-based explanations',
]

export function HeroSection({ onTrySampleClaim }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-950 pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16"
    >
      <div className="bg-grid-navy pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-[28rem] w-[52rem] -translate-x-1/2 rounded-full bg-electric-600/20 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left copy */}
        <div className="animate-fade-up lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/35 bg-electric-500/15 px-3.5 py-1.5 text-sm font-semibold text-electric-100">
            <Sparkles className="h-4 w-4 text-electric-300" />
            AI Refund Verification Platform
          </span>

          <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Better Evidence.
            <br />
            <span className="bg-gradient-to-r from-electric-400 via-sky-200 to-white bg-clip-text text-transparent">
              Fairer Decisions.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            ProofWise AI brings photos, receipts, and order details together,
            asks for more proof when something is unclear, and explains every
            refund decision against store policy.
          </p>

          {/* One clear primary CTA button */}
          <div className="mt-7">
            <Button
              variant="primary"
              size="lg"
              onClick={onTrySampleClaim}
              className="shadow-lg shadow-electric-600/30"
            >
              Try a Sample Claim
              <ArrowRight className="h-4.5 w-4.5" />
            </Button>
          </div>

          <ul className="mt-7 flex flex-col gap-2.5 border-t border-white/15 pt-5 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {HERO_PILLARS.map((pillar) => (
              <li
                key={pillar}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-200"
              >
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-electric-300" />
                {pillar}
              </li>
            ))}
          </ul>

          <p className="mt-4 text-sm text-slate-300">
            Preview uses simulated demo claims in ₹. No backend AI is connected yet.
          </p>
        </div>

        {/* Right visual */}
        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
