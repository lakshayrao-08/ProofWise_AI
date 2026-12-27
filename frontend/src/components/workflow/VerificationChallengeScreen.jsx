import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Info,
  RefreshCw,
  ShieldAlert,
  UserCheck,
} from 'lucide-react'
import { ImageUploadField } from './ImageUploadField'

const DEMO_TIMER_SECONDS = 15 * 60

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function VerificationChallengeScreen({
  draft,
  onSubmitEvidence,
  onRequestHumanReview,
  onRefreshCode,
}) {
  const [secondsLeft, setSecondsLeft] = useState(DEMO_TIMER_SECONDS)
  const [challengePhoto, setChallengePhoto] = useState(draft.challengePhoto || null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (secondsLeft <= 0) return
    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => window.clearInterval(timerId)
  }, [secondsLeft])

  const isExpired = secondsLeft === 0

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(draft.verificationCode)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleRestartDemoTimer = () => {
    onRefreshCode()
    setSecondsLeft(DEMO_TIMER_SECONDS)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!challengePhoto) {
      setError('Please capture or upload the new photograph showing your verification code.')
      return
    }
    setError('')
    onSubmitEvidence(challengePhoto)
  }

  return (
    <section className="overflow-hidden rounded-xl border border-stone-line bg-white">
      {/* Prominent verification challenge header */}
      <div className="bg-gradient-to-br from-forest to-charcoal px-5 py-7 text-white sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/35 bg-electric-500/20 px-3 py-1 text-sm font-semibold text-electric-100">
              <ShieldAlert className="h-4 w-4 text-electric-300" />
              Ask for more proof · DEMO
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              We need one more piece of evidence.
            </h1>
            <p className="mt-2 text-base leading-relaxed text-slate-300">
              Take a new photograph of the damaged area with your verification code visible.
            </p>
          </div>

          {/* Demo countdown timer */}
          <div
            className={`shrink-0 rounded-2xl border px-4 py-3 text-left sm:text-right ${
              isExpired
                ? 'border-amber-400/40 bg-amber-500/15'
                : 'border-white/15 bg-white/[0.06]'
            }`}
          >
            <p className="flex items-center gap-1.5 text-sm font-medium text-slate-200 sm:justify-end">
              <Clock className="h-4 w-4 text-electric-300" />
              Demo Timer
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-white tabular-nums">
              {formatTime(secondsLeft)}
            </p>
            <p className="mt-0.5 text-sm text-slate-300">
              No auto-rejection
            </p>
          </div>
        </div>

        {/* Randomly generated demo verification code */}
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-white/15 bg-charcoal/50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-lime">
              Your Verification Code (DEMO)
            </p>
            <p
              className="mt-1 font-mono text-4xl font-bold tracking-[0.22em] text-white sm:text-5xl"
              aria-label={`Verification code ${draft.verificationCode.split('').join(' ')}`}
            >
              {draft.verificationCode}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              {copied ? <Check className="h-4.5 w-4.5 text-emerald-300" /> : <Copy className="h-4.5 w-4.5" />}
              {copied ? 'Code copied' : 'Copy code'}
            </button>
            <button
              type="button"
              onClick={handleRestartDemoTimer}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <RefreshCw className="h-4 w-4" />
              New demo code
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-8" noValidate>
        {isExpired && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-bold">Demo timer ended — your claim was NOT rejected.</p>
            <p className="mt-1 leading-relaxed">
              In ProofWise AI, missing or expired challenges never automatically reject a buyer. You can generate a new demo code or request human review instead.
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleRestartDemoTimer}
                className="cursor-pointer rounded-lg bg-navy-900 px-3.5 py-2 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Generate new demo code
              </button>
              <button
                type="button"
                onClick={onRequestHumanReview}
                className="cursor-pointer rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100/60"
              >
                Request human review
              </button>
            </div>
          </div>
        )}

        {/* Numbered Instructions */}
        <div>
          <h2 className="text-base font-bold text-navy-900">How to complete this step</h2>
          <ol className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              { num: '1', text: 'Place the code beside the damaged product.' },
              { num: '2', text: 'Photograph the product from the requested angle.' },
              { num: '3', text: 'Upload the new photograph.' },
            ].map((item) => (
              <li
                key={item.num}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-electric-600 text-sm font-bold text-white">
                  {item.num}
                </span>
                <span className="text-sm font-medium leading-snug text-navy-900">
                  {item.text}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Camera / Upload input with preview */}
        <ImageUploadField
          id="upload-challenge-photo"
          label="Verification photograph"
          helperText={`Write or display "${draft.verificationCode}" clearly beside the damaged area of ${draft.productName}.`}
          value={challengePhoto}
          error={error}
          onChange={(val) => {
            setChallengePhoto(val)
            if (val) setError('')
          }}
          onError={setError}
          showCameraButton
          required
        />

        <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-electric-600" />
          <span>
            <strong className="font-semibold text-charcoal">Demo notice:</strong> Uploaded images stay in your browser preview. A verification code does not prove when a photo was taken or guarantee authenticity.
          </span>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onRequestHumanReview}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
          >
            <UserCheck className="h-4.5 w-4.5 text-slate-600" />
            Can&apos;t complete? Request human review
          </button>

          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
          >
            Submit Evidence
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </form>
    </section>
  )
}
