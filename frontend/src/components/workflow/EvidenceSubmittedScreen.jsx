import { ArrowRight, CheckCircle2, Clock, Info } from 'lucide-react'

export function EvidenceSubmittedScreen({ draft, onViewDecision }) {
  const timeline = [
    {
      title: 'Claim submitted',
      detail: `Claim ${draft.claimId} created for ${draft.productName}.`,
      state: 'done',
    },
    {
      title: 'Initial evidence received',
      detail: 'Product and packaging photos attached locally (DEMO).',
      state: 'done',
    },
    {
      title: 'Extra proof uploaded',
      detail: `Follow-up photo submitted with demo code ${draft.verificationCode}.`,
      state: 'done',
    },
    {
      title: 'Simulated review & decision',
      detail: 'Ready to preview possible final decision outcomes (DEMO).',
      state: 'active',
    },
  ]

  const photos = [
    { title: 'Verification challenge photo', badge: `Code ${draft.verificationCode}`, photo: draft.challengePhoto },
    { title: 'Product photograph', badge: 'Initial upload', photo: draft.productPhoto },
    { title: 'Packaging photograph', badge: 'Initial upload', photo: draft.packagingPhoto },
  ].filter((item) => item.photo)

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-electric-200 bg-electric-50 px-3 py-1 text-sm font-semibold text-electric-700">
              DEMO · Step 4 of 5
            </span>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Evidence submitted
            </h1>
            <p className="mt-1.5 text-base text-slate-600">
              All demo photographs for <span className="font-mono font-semibold text-navy-900">{draft.claimId}</span> are attached and queued for simulated review.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-sm font-semibold text-amber-800">
            <Clock className="h-4 w-4" />
            Pending Demo Review
          </span>
        </div>
      </div>

      <div className="space-y-7 p-5 sm:p-8">
        <div className="flex items-start gap-2.5 rounded-xl border border-electric-200 bg-electric-50/70 px-4 py-3 text-sm text-electric-700">
          <Info className="mt-0.5 h-4.5 w-4.5 shrink-0" />
          <span>
            <strong className="font-semibold">Simulated verification notice:</strong> No real AI photo authentication has been performed. The status and next decision are DEMO states only.
          </span>
        </div>

        {/* Uploaded Evidence Gallery */}
        <div>
          <h2 className="text-base font-bold text-navy-900">Uploaded Evidence</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map(({ title, badge, photo }) => (
              <article
                key={title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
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
                <div className="space-y-1 p-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-sm font-medium text-slate-700">
                    {badge}
                  </span>
                  <h3 className="text-sm font-bold text-navy-900">{title}</h3>
                  <p className="truncate text-sm text-slate-600">{photo.name}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Progress Timeline */}
        <div>
          <h2 className="text-base font-bold text-navy-900">Verification Progress Timeline</h2>
          <ol className="mt-4 space-y-4">
            {timeline.map((item, idx) => {
              const isDone = item.state === 'done'
              return (
                <li key={item.title} className="relative flex items-start gap-4">
                  {idx < timeline.length - 1 && (
                    <span
                      className={`absolute top-9 left-4.5 h-full w-0.5 ${
                        isDone ? 'bg-emerald-300' : 'bg-slate-200'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : 'border-2 border-electric-600 bg-electric-50 text-electric-700'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="h-5 w-5" /> : <Clock className="h-4.5 w-4.5" />}
                  </span>
                  <div className="pb-2">
                    <p className="text-sm font-bold text-navy-900">{item.title}</p>
                    <p className="mt-0.5 text-sm text-slate-600">{item.detail}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-5">
          <button
            type="button"
            onClick={onViewDecision}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid sm:w-auto"
          >
            View Final Decision (DEMO)
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
