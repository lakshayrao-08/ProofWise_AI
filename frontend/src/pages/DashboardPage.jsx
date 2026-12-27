import { useMemo, useState } from 'react'
import { ClaimDetailsDrawer } from '../components/dashboard/ClaimDetailsDrawer'
import { DashboardHeader } from '../components/dashboard/DashboardHeader'
import { DashboardSidebar } from '../components/dashboard/DashboardSidebar'
import { PlaceholderView } from '../components/dashboard/PlaceholderView'
import { RecentActivityCard } from '../components/dashboard/RecentActivityCard'
import { RecentClaimsTable } from '../components/dashboard/RecentClaimsTable'
import { SummaryCards } from '../components/dashboard/SummaryCards'
import { VerificationWorkflow } from '../components/workflow/VerificationWorkflow'
import { useAuth } from '../hooks/useAuth'
import {
  DEMO_ACTIVITIES,
  DEMO_CLAIMS,
  DEMO_NOTIFICATIONS,
  PLACEHOLDER_PAGES,
  formatINR,
} from '../data/dashboardDemo'

const STATUS_FILTERS = ['All', 'Awaiting Verification', 'Approved', 'Under Review']

function generateClaimId() {
  const num = Math.floor(2000 + Math.random() * 7999)
  return `PW-2026-${num}`
}

function generateDemoCode() {
  return String(Math.floor(1000 + Math.random() * 9000))
}

function formatToday() {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date())
}

function outcomeToDashboardStatus(outcome) {
  if (outcome === 'approved') return 'Approved'
  if (outcome === 'rejected') return 'Rejected'
  return 'Under Review'
}

export function DashboardPage({
  initialPage = 'overview',
  onSwitchToMerchant,
  onLogout,
}) {
  const { user } = useAuth()
  const firstName = (user?.name || 'there').trim().split(/\s+/)[0]
  const [activePage, setActivePage] = useState(initialPage)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedClaim, setSelectedClaim] = useState(null)
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS)

  const [claims, setClaims] = useState(DEMO_CLAIMS)
  const [activities, setActivities] = useState(DEMO_ACTIVITIES)

  const [workflowStep, setWorkflowStep] = useState(1)
  const [workflowDraft, setWorkflowDraft] = useState(null)
  const [decisionOutcome, setDecisionOutcome] = useState('approved')
  const [appealSubmitted, setAppealSubmitted] = useState('')

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })))
  }

  const pushActivity = (type, title, description) => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}-${prev.length}`,
        type,
        title,
        description,
        time: 'Just now',
      },
      ...prev,
    ])
  }

  const updateClaimStatus = (claimId, nextStatus, summary) => {
    setClaims((prev) =>
      prev.map((claim) =>
        claim.id === claimId
          ? { ...claim, status: nextStatus, summary: summary || claim.summary }
          : claim
      )
    )
  }

  const openFreshSubmission = () => {
    setWorkflowDraft(null)
    setWorkflowStep(1)
    setDecisionOutcome('approved')
    setAppealSubmitted('')
    setActivePage('submit')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openVerificationForClaim = (claim = null) => {
    const source =
      claim ||
      claims.find((c) => c.status === 'Awaiting Verification') ||
      claims[0]

    if (source && (!workflowDraft || workflowDraft.claimId !== source.id || workflowStep === 1)) {
      setWorkflowDraft({
        claimId: source.id,
        orderId: source.orderId,
        productName: source.product,
        category: source.category,
        amountINR: source.amountINR,
        description: source.reason,
        verificationCode: generateDemoCode(),
        productPhoto: null,
        packagingPhoto: null,
        challengePhoto: null,
      })
      setWorkflowStep(3)
      setDecisionOutcome('approved')
      setAppealSubmitted('')
    }

    setActivePage('verification')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectPage = (pageId) => {
    if (pageId === 'submit') {
      openFreshSubmission()
      return
    }
    if (pageId === 'verification' && (!workflowDraft || workflowStep === 1)) {
      openVerificationForClaim()
      return
    }
    setActivePage(pageId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleWorkflowSubmitClaim = (formData) => {
    const claimId = generateClaimId()
    const verificationCode = generateDemoCode()
    const draft = {
      claimId,
      verificationCode,
      ...formData,
      challengePhoto: null,
    }

    const newClaim = {
      id: claimId,
      orderId: formData.orderId,
      product: formData.productName,
      category: formData.category,
      reason: formData.description,
      submittedDate: formatToday(),
      amountINR: formData.amountINR,
      status: 'Under Verification',
      summary: 'Submitted in demo mode.',
      evidence: [
        { label: formData.productPhoto.name, status: 'Uploaded' },
        { label: formData.packagingPhoto.name, status: 'Uploaded' },
      ],
    }

    setClaims((prev) => [newClaim, ...prev])
    pushActivity(
      'submitted',
      'Claim submitted',
      `${claimId} · ${formData.productName} (${formatINR(formData.amountINR)})`
    )
    setWorkflowDraft(draft)
    setDecisionOutcome('approved')
    setAppealSubmitted('')
    setWorkflowStep(2)
    setActivePage('verification')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleGoToStep = (nextStep) => {
    if (workflowDraft && nextStep === 3) {
      updateClaimStatus(
        workflowDraft.claimId,
        'Awaiting Verification',
        `Follow-up photo requested (demo code ${workflowDraft.verificationCode}).`
      )
      pushActivity(
        'evidence_requested',
        'Additional evidence requested',
        `${workflowDraft.claimId} · demo code ${workflowDraft.verificationCode}`
      )
    }

    if (workflowDraft && nextStep === 5) {
      const nextStatus = outcomeToDashboardStatus(decisionOutcome)
      updateClaimStatus(
        workflowDraft.claimId,
        nextStatus,
        `Simulated demo decision: ${nextStatus}.`
      )
      pushActivity(
        'decision_updated',
        'Decision updated',
        `${workflowDraft.claimId} marked ${nextStatus} (demo)`
      )
    }

    setWorkflowStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmitEvidence = (challengePhoto) => {
    if (!workflowDraft) return
    setWorkflowDraft((prev) => ({ ...prev, challengePhoto }))
    setClaims((prev) =>
      prev.map((claim) =>
        claim.id === workflowDraft.claimId
          ? {
              ...claim,
              status: 'Under Review',
              summary: 'Follow-up photo uploaded locally (demo).',
              evidence: [
                ...claim.evidence,
                { label: `Verification photo (${workflowDraft.verificationCode})`, status: 'Uploaded' },
              ],
            }
          : claim
      )
    )
    pushActivity(
      'evidence_uploaded',
      'Evidence uploaded',
      `${workflowDraft.claimId} · ${challengePhoto.name}`
    )
    setWorkflowStep(4)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleRequestHumanReview = () => {
    if (!workflowDraft) return
    setDecisionOutcome('escalated')
    updateClaimStatus(
      workflowDraft.claimId,
      'Under Review',
      'Escalated for human review (demo).'
    )
    pushActivity(
      'decision_updated',
      'Escalated for human review',
      `${workflowDraft.claimId} moved to manual review (demo)`
    )
    setWorkflowStep(5)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleRefreshCode = () => {
    const newCode = generateDemoCode()
    setWorkflowDraft((prev) => (prev ? { ...prev, verificationCode: newCode } : prev))
  }

  const handleChangeOutcome = (outcome) => {
    setDecisionOutcome(outcome)
    setAppealSubmitted('')
    if (workflowDraft) {
      updateClaimStatus(
        workflowDraft.claimId,
        outcomeToDashboardStatus(outcome),
        `Simulated demo decision: ${outcomeToDashboardStatus(outcome)}.`
      )
    }
  }

  const handleSubmitAppeal = (reason) => {
    setAppealSubmitted(reason)
    if (workflowDraft) {
      pushActivity('submitted', 'Appeal recorded', `${workflowDraft.claimId} (demo)`)
    }
  }

  const filteredClaims = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return claims.filter((claim) => {
      const matchesStatus =
        activePage !== 'claims' ||
        statusFilter === 'All' ||
        claim.status === statusFilter ||
        (statusFilter === 'Under Review' && claim.status === 'Under Verification')
      const matchesQuery =
        !query ||
        claim.id.toLowerCase().includes(query) ||
        claim.product.toLowerCase().includes(query) ||
        claim.category.toLowerCase().includes(query) ||
        claim.status.toLowerCase().includes(query)
      return matchesStatus && matchesQuery
    })
  }, [activePage, claims, searchQuery, statusFilter])

  const placeholderConfig =
    activePage === 'settings' || activePage === 'profile'
      ? PLACEHOLDER_PAGES[activePage]
      : null

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <DashboardSidebar
        activePage={activePage}
        onSelectPage={handleSelectPage}
        onLogout={onLogout}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-56">
        <DashboardHeader
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val)
            if (activePage !== 'overview' && activePage !== 'claims') {
              setActivePage('claims')
            }
          }}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onSelectPage={handleSelectPage}
          onSwitchToMerchant={onSwitchToMerchant}
          onLogout={onLogout}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          {activePage === 'overview' && (
            <>
              {/* One clear welcome heading + one prominent Submit Claim button */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                    Welcome back, {firstName}
                  </h1>
                  <p className="mt-2 text-base text-muted-light">
                    Your refund claims at a glance · Demo data
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openFreshSubmission}
                  className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
                >
                  Submit Claim
                </button>
              </div>

              {/* Four compact summary metrics */}
              <SummaryCards claims={claims} />

              {/* One large Recent Claims table */}
              <RecentClaimsTable
                claims={filteredClaims.slice(0, 5)}
                title="Recent Claims"
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onViewDetails={setSelectedClaim}
                headerAction={
                  <button
                    type="button"
                    onClick={() => handleSelectPage('claims')}
                    className="cursor-pointer text-sm font-medium text-forest underline decoration-stone-line underline-offset-4 hover:decoration-forest"
                  >
                    View all
                  </button>
                }
              />

              {/* One small Recent Activity section */}
              <RecentActivityCard activities={activities.slice(0, 4)} />
            </>
          )}

          {activePage === 'claims' && (
            <>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-charcoal">
                    My Claims
                  </h1>
                  <p className="mt-1.5 text-base text-muted-light">
                    Demo records in this workspace.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openFreshSubmission}
                  className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
                >
                  Submit Claim
                </button>
              </div>

              <div
                className="flex flex-wrap gap-6 border-b border-stone-line"
                role="tablist"
                aria-label="Filter claims by status"
              >
                {STATUS_FILTERS.map((status) => {
                  const isActive = statusFilter === status
                  return (
                    <button
                      key={status}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setStatusFilter(status)}
                      className={`-mb-px cursor-pointer border-b-2 pb-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-forest text-charcoal'
                          : 'border-transparent text-muted-light hover:text-charcoal'
                      }`}
                    >
                      {status}
                    </button>
                  )
                })}
              </div>

              <RecentClaimsTable
                claims={filteredClaims}
                title={`All Claims (${filteredClaims.length})`}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onViewDetails={setSelectedClaim}
              />
            </>
          )}

          {(activePage === 'submit' || activePage === 'verification') && (
            <VerificationWorkflow
              step={activePage === 'submit' ? 1 : workflowStep}
              draft={workflowDraft}
              decisionOutcome={decisionOutcome}
              appealSubmitted={appealSubmitted}
              onSubmitClaim={handleWorkflowSubmitClaim}
              onGoToStep={handleGoToStep}
              onSubmitEvidence={handleSubmitEvidence}
              onRequestHumanReview={handleRequestHumanReview}
              onRefreshCode={handleRefreshCode}
              onChangeOutcome={handleChangeOutcome}
              onSubmitAppeal={handleSubmitAppeal}
              onViewClaims={() => handleSelectPage('claims')}
              onBackToOverview={() => handleSelectPage('overview')}
              onStartAnother={openFreshSubmission}
            />
          )}

          {placeholderConfig && (
            <PlaceholderView
              config={placeholderConfig}
              onBackToOverview={() => handleSelectPage('overview')}
            />
          )}
        </main>
      </div>

      <ClaimDetailsDrawer
        claim={selectedClaim}
        onClose={() => setSelectedClaim(null)}
        onGoToVerification={(claim) => openVerificationForClaim(claim)}
      />
    </div>
  )
}
