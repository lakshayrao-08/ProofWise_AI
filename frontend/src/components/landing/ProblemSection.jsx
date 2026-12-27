import {
  AlertOctagon,
  EyeOff,
  FileWarning,
  SlidersHorizontal,
} from 'lucide-react'
import { PROBLEM_POINTS } from '../../constants/landing'
import { useReveal } from '../../hooks/useReveal'
import { SectionHeader } from '../common/SectionHeader'

const PROBLEM_ICONS = {
  'tampered-media': FileWarning,
  'inconsistent-proof': EyeOff,
  'binary-rules': SlidersHorizontal,
  'black-box': AlertOctagon,
}

export function ProblemSection() {
  const [ref, isVisible] = useReveal()

  return (
    <section id="problem" className="relative bg-slate-50 py-12 sm:py-14 lg:py-16">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="The Problem"
          title="Refund verification breaks when evidence can't be trusted"
          description="Sellers struggle to stop bad claims while keeping the process fair and fast for honest customers."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEM_POINTS.map((point) => {
            const Icon = PROBLEM_ICONS[point.id] || AlertOctagon
            return (
              <article
                key={point.id}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-electric-200 hover:shadow-md"
              >
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900/6 text-navy-900 transition-colors group-hover:bg-electric-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    {point.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold tracking-tight text-navy-900">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {point.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
