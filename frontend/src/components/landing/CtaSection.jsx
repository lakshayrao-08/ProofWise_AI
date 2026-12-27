import { ArrowRight, ShieldCheck } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../common/Button'

export function CtaSection({ onTrySampleClaim, onOpenAuth }) {
  const [ref, isVisible] = useReveal()

  return (
    <section className="relative bg-slate-50 py-12 sm:py-14">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-center shadow-xl shadow-navy-950/15 sm:px-10 sm:py-14">
          <div className="bg-grid-navy pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-electric-600/25 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/35 bg-electric-500/15 px-3.5 py-1.5 text-sm font-semibold text-electric-100">
              <ShieldCheck className="h-4 w-4 text-electric-300" />
              Interactive Demo Available
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Bring clarity and fairness to every refund claim
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-200">
              Walk through the customer submission flow or inspect sample claims
              inside the merchant investigation dashboard.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={onTrySampleClaim}
                className="shadow-lg shadow-electric-600/30"
              >
                Try a Sample Claim
                <ArrowRight className="h-4.5 w-4.5" />
              </Button>
              <Button
                variant="ghostDark"
                size="lg"
                onClick={() => onOpenAuth('login')}
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
