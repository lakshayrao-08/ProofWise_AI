import { Check } from 'lucide-react'

const STEPS = [
  { id: 1, label: 'Submit' },
  { id: 2, label: 'Received' },
  { id: 3, label: 'Verification' },
  { id: 4, label: 'Submitted' },
  { id: 5, label: 'Decision' },
]

export function WorkflowStepper({ currentStep }) {
  return (
    <nav aria-label="Refund verification steps" className="border-b border-stone-line pb-5">
      <ol className="flex items-center justify-between gap-2 overflow-x-auto">
        {STEPS.map((step, index) => {
          const isComplete = step.id < currentStep
          const isCurrent = step.id === currentStep

          return (
            <li key={step.id} className="flex flex-1 items-center gap-2 last:flex-none">
              <div className="flex items-center gap-2.5 whitespace-nowrap">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    isComplete
                      ? 'bg-forest text-white'
                      : isCurrent
                        ? 'bg-lime text-forest-deep ring-1 ring-forest/25'
                        : 'bg-ivory-muted text-muted-light'
                  }`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {isComplete ? <Check className="h-4 w-4" /> : step.id}
                </span>
                <span
                  className={`hidden text-sm font-medium sm:inline ${
                    isCurrent
                      ? 'font-semibold text-charcoal'
                      : isComplete
                        ? 'text-forest'
                        : 'text-muted-light'
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  className={`h-px min-w-4 flex-1 ${
                    isComplete ? 'bg-forest/50' : 'bg-stone-line'
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-3 text-sm text-muted-light sm:hidden">
        Step {currentStep} of 5 · <span className="font-semibold text-charcoal">{STEPS[currentStep - 1]?.label}</span>
      </p>
    </nav>
  )
}
