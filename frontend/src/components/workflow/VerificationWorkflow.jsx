import { ClaimReceivedScreen } from './ClaimReceivedScreen'
import { EvidenceSubmittedScreen } from './EvidenceSubmittedScreen'
import { FinalDecisionScreen } from './FinalDecisionScreen'
import { SubmitClaimScreen } from './SubmitClaimScreen'
import { VerificationChallengeScreen } from './VerificationChallengeScreen'
import { WorkflowStepper } from './WorkflowStepper'

export function VerificationWorkflow({
  step,
  draft,
  decisionOutcome,
  appealSubmitted,
  onSubmitClaim,
  onGoToStep,
  onSubmitEvidence,
  onRequestHumanReview,
  onRefreshCode,
  onChangeOutcome,
  onSubmitAppeal,
  onViewClaims,
  onBackToOverview,
  onStartAnother,
}) {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-5">
      <WorkflowStepper currentStep={step} />

      {step === 1 && <SubmitClaimScreen onSubmit={onSubmitClaim} />}

      {step === 2 && draft && (
        <ClaimReceivedScreen
          draft={draft}
          onContinue={() => onGoToStep(3)}
          onBackToClaims={onViewClaims}
        />
      )}

      {step === 3 && draft && (
        <VerificationChallengeScreen
          draft={draft}
          onSubmitEvidence={onSubmitEvidence}
          onRequestHumanReview={onRequestHumanReview}
          onRefreshCode={onRefreshCode}
        />
      )}

      {step === 4 && draft && (
        <EvidenceSubmittedScreen
          draft={draft}
          onViewDecision={() => onGoToStep(5)}
        />
      )}

      {step === 5 && draft && (
        <FinalDecisionScreen
          draft={draft}
          decisionOutcome={decisionOutcome}
          onChangeOutcome={onChangeOutcome}
          appealSubmitted={appealSubmitted}
          onSubmitAppeal={onSubmitAppeal}
          onViewClaims={onViewClaims}
          onBackToOverview={onBackToOverview}
          onStartAnother={onStartAnother}
        />
      )}
    </div>
  )
}
