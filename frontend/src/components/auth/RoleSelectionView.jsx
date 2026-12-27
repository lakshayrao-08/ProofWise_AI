import { ArrowRight, ShoppingBag, Store } from 'lucide-react'
import { Logo } from '../common/Logo'

const ROLE_CARDS = [
  {
    id: 'customer',
    badge: 'Buyer Portal',
    heading: "I'm a Customer",
    description:
      'Submit refund claims, provide evidence and track your claim status.',
    cta: 'Continue as Customer',
    icon: ShoppingBag,
    cardTone:
      'border-stone-line bg-white hover:border-forest/50 hover:shadow-[0_14px_34px_-18px_rgba(23,61,43,0.28)]',
    iconWrap:
      'bg-forest text-lime ring-1 ring-forest/10 group-hover:scale-105',
    btnTone:
      'bg-forest text-white group-hover:bg-forest-mid',
  },
  {
    id: 'merchant',
    badge: 'Seller Console',
    heading: "I'm a Merchant",
    description:
      'Review claims, investigate evidence and manage refund decisions.',
    cta: 'Continue as Merchant',
    icon: Store,
    cardTone:
      'border-stone-line bg-white hover:border-charcoal/50 hover:shadow-[0_14px_34px_-18px_rgba(23,26,24,0.28)]',
    iconWrap:
      'bg-charcoal text-lime ring-1 ring-charcoal/10 group-hover:scale-105',
    btnTone:
      'bg-charcoal text-white group-hover:bg-forest',
  },
]

export function RoleSelectionView({ onSelectRole }) {
  return (
    <div className="animate-fade-up w-full max-w-[460px]">
      <Logo className="mb-7" />

      <h2 className="text-3xl font-semibold tracking-tight text-charcoal sm:text-[2.15rem]">
        Welcome to ProofWise AI
      </h2>
      <p className="mt-2.5 text-base leading-relaxed text-muted">
        Choose the workspace you would like to sign in to.
      </p>

      <div className="mt-8 space-y-4">
        {ROLE_CARDS.map(
          ({ id, badge, heading, description, cta, icon: Icon, cardTone, iconWrap, btnTone }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectRole(id)}
              className={`group flex w-full cursor-pointer flex-col rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:p-6 ${cardTone}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 ${iconWrap}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-line bg-ivory px-3 py-1 text-sm font-medium text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
                  {badge}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-charcoal">
                {heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {description}
              </p>

              <span
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${btnTone}`}
              >
                {cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </button>
          )
        )}
      </div>
    </div>
  )
}
