import {
  CheckCircle2,
  FileCheck2,
  MessageSquareCheck,
  ScanSearch,
  Upload,
} from 'lucide-react'
import { WORKFLOW_AND_FEATURES } from '../../constants/landing'
import { useReveal } from '../../hooks/useReveal'
import { SectionHeader } from '../common/SectionHeader'

const STEP_ICONS = {
  Upload,
  ScanSearch,
  MessageSquareCheck,
  FileCheck2,
}

const CORE_HIGHLIGHTS = [
  {
    title: 'Check evidence together',
    detail: 'Photos, receipts, and order records sit side by side.',
  },
  {
    title: 'Ask for more proof',
    detail: 'Request one follow-up photo instead of rejecting unfairly.',
  },
  {
    title: 'Policy-grounded outcomes',
    detail: 'Every decision points to the store policy clause used.',
  },
]

export function HowItWorksAndFeaturesSection() {
  const [ref, isVisible] = useReveal()

  return (
    <section
      id="how-it-works"
      className="relative bg-white py-12 sm:py-14 lg:py-16"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="How it Works & Features"
          title="Four clear steps from claim to decision"
          description="No bloated menus or hidden black-box scores — every feature maps directly to a step in the refund review flow."
        />

        {/* Merged 4-step workflow & capability cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_AND_FEATURES.map((item) => {
            const Icon = STEP_ICONS[item.iconName] || Upload
            return (
              <article
                key={item.step}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-electric-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-50 text-electric-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-sm font-semibold text-slate-600">
                    Step {item.step}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-electric-700">
                  {item.capability}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>

        {/* Anchor for the #features nav link: concise 3-point summary strip */}
        <div
          id="features"
          className="mt-8 scroll-mt-24 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 md:grid-cols-3"
        >
          {CORE_HIGHLIGHTS.map((highlight) => (
            <div key={highlight.title} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-electric-600" />
              <div>
                <h3 className="text-sm font-bold text-navy-900">{highlight.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {highlight.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
