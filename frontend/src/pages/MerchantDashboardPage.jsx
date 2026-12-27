import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Info } from 'lucide-react'
import { PlaceholderView } from '../components/dashboard/PlaceholderView'
import { StatusBadge } from '../components/dashboard/StatusBadge'
import { ClaimInvestigationView } from '../components/merchant/ClaimInvestigationView'
import { MerchantClaimsTable } from '../components/merchant/MerchantClaimsTable'
import { MerchantHeader } from '../components/merchant/MerchantHeader'
import { MerchantSidebar } from '../components/merchant/MerchantSidebar'
import { MerchantSummaryCards } from '../components/merchant/MerchantSummaryCards'
import { formatINR } from '../data/dashboardDemo'
import {
  INITIAL_MERCHANT_CLAIMS,
  MERCHANT_STATUS_FILTERS,
  MERCHANT_USER,
} from '../data/merchantDemo'
import { useAuth } from '../hooks/useAuth'

const MERCHANT_SETTINGS_CONFIG = {
  title: 'Settings',
  statusLabel: 'Appearance active · Backend preferences pending',
  description:
    'Switch between Light Mode and Dark Mode below. Additional store policy and notification controls will connect once backend APIs are integrated.',
  plannedItems: [
    'Custom return-window rules and policy clauses',
    'Team reviewer roles and escalation routing',
    'Email alert preferences for incoming claims',
  ],
}

const MERCHANT_PROFILE_CONFIG = {
  title: 'Profile',
  statusLabel: 'Connected via Supabase Auth',
  description:
    'Your signed-in merchant account details are loaded directly from Supabase Auth. Profile editing will be enabled once the backend database is connected.',
  plannedItems: [
    'Store display name and business verification details',
    'Linked team accounts and audit log identity',
    'Password and session security controls',
  ],
}

function formatNow() {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

export function MerchantDashboardPage({ onLogout }) {
  const { user } = useAuth()
  const [activeView, setActiveView] = useState('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [claims, setClaims] = useState(INITIAL_MERCHANT_CLAIMS)
  const [selectedClaimId, setSelectedClaimId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [toast, setToast] = useState('')

  const selectedClaim = useMemo(
    () => claims.find((c) => c.id === selectedClaimId) || null,
    [claims, selectedClaimId]
  )

  const resolvedDecisions = useMemo(
    () => claims.filter((c) => Boolean(c.decision)),
    [claims]
  )

  const filteredClaims = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return claims.filter((claim) => {
      let matchesQueue = true
      if (activeView === 'claims' && statusFilter !== 'All') {
        matchesQueue = claim.status === statusFilter
      } else if (activeView === 'pending') {
        matchesQueue = claim.status === 'Pending Verification'
      } else if (activeView === 'human-review') {
        matchesQueue = claim.status === 'Awaiting Human Review'
      } else if (activeView === 'resolved') {
        matchesQueue = claim.status === 'Approved' || claim.status === 'Rejected'
      }

      const matchesQuery =
        !query ||
        claim.id.toLowerCase().includes(query) ||
        claim.customer.toLowerCase().includes(query) ||
        claim.product.toLowerCase().includes(query) ||
        claim.orderInfo.orderId.toLowerCase().includes(query) ||
        claim.status.toLowerCase().includes(query)
      return matchesQueue && matchesQuery
    })
  }, [activeView, claims, searchQuery, statusFilter])

  const openClaim = (claimId) => {
    setSelectedClaimId(claimId)
    setActiveView('investigation')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectView = (view) => {
    setActiveView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSaveDecision = ({ outcome, reason }) => {
    if (!selectedClaim) return
    const decidedAt = formatNow()
    const reviewer = user?.name || `${MERCHANT_USER.name} (Demo)`
    const supportingEvidence = [
      selectedClaim.originalEvidence.label,
      selectedClaim.challenge.followUpLabel || 'Follow-up challenge photo not yet submitted',
      `Order record ${selectedClaim.orderInfo.orderId}`,
    ]
    const remainingUncertainties =
      selectedClaim.investigationSummary.uncertainties.length > 0
        ? selectedClaim.investigationSummary.uncertainties.join(' ')
        : 'None noted in this demo record.'

    setClaims((prev) =>
      prev.map((claim) =>
        claim.id === selectedClaim.id
          ? {
              ...claim,
              status: outcome,
              decision: {
                outcome,
                decidedAt,
                reviewer,
                reason,
                supportingEvidence,
                policyReference: claim.policy.clause,
                remainingUncertainties,
              },
            }
          : claim
      )
    )

    setToast(`Demo decision saved for ${selectedClaim.id}: ${outcome}.`)
    window.setTimeout(() => setToast(''), 4000)
  }

  const queueMeta = {
    pending: {
      heading: 'Pending Verification',
      subtitle: 'Claims awaiting a follow-up evidence photo from the customer.',
    },
    'human-review': {
      heading: 'Human Review Queue',
      subtitle: 'Claims ready for manual seller inspection and transparent decision.',
    },
    resolved: {
      heading: 'Resolved Claims',
      subtitle: 'Claims marked Approved or Rejected in local demo state.',
    },
  }[activeView]

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <MerchantSidebar
        activeView={activeView}
        hasOpenClaim={Boolean(selectedClaim)}
        onSelectView={handleSelectView}
        onLogout={onLogout}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-56">
        <MerchantHeader
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val)
            if (activeView === 'investigation' || activeView === 'settings' || activeView === 'profile' || activeView === 'history') {
              setActiveView('claims')
            }
          }}
          onSelectView={handleSelectView}
          onLogout={onLogout}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-5 py-7 sm:px-8 lg:py-9">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-line bg-white px-5 py-3">
            <div className="flex items-start gap-2.5 text-sm text-muted sm:items-center">
              <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest sm:mt-0" />
              <span>
                <strong className="font-semibold text-charcoal">Demo Data Mode:</strong>{' '}
                Investigation notes, placeholder photos, and saved decisions are local browser state only — no backend AI or payout API is connected.
              </span>
            </div>
          </div>

          {toast && (
            <div
              role="status"
              className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              {toast}
            </div>
          )}

          {activeView === 'overview' && (
            <>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-charcoal">
                  Merchant Overview
                </h1>
                <p className="mt-1.5 text-base text-muted-light">
                  Investigate incoming refund claims and make transparent, policy-referenced decisions.
                </p>
              </div>

              <MerchantSummaryCards claims={claims} />

              <MerchantClaimsTable
                claims={filteredClaims}
                title="Incoming Claims"
                subtitle="Select View Claim to inspect evidence, demo summary notes, and record a decision."
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onViewClaim={openClaim}
                headerAction={
                  <button
                    type="button"
                    onClick={() => handleSelectView('claims')}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
                  >
                    All claims
                    <ArrowRight className="h-4 w-4" />
                  </button>
                }
              />
            </>
          )}

          {activeView === 'claims' && (
            <>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-charcoal">
                  All Claims
                </h1>
                <p className="mt-1.5 text-base text-muted-light">
                  Search and filter incoming claims by verification status (demo data).
                </p>
              </div>

              <div
                className="flex flex-wrap gap-5 border-b border-stone-line"
                role="tablist"
                aria-label="Filter merchant claims by status"
              >
                {MERCHANT_STATUS_FILTERS.map((status) => {
                  const active = statusFilter === status
                  return (
                    <button
                      key={status}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStatusFilter(status)}
                      className={`-mb-px cursor-pointer border-b-2 pb-3 text-sm font-medium transition-colors ${
                        active
                          ? 'border-forest text-charcoal'
                          : 'border-transparent text-muted-light hover:text-charcoal'
                      }`}
                    >
                      {status}
                    </button>
                  )
                })}
              </div>

              <MerchantClaimsTable
                claims={filteredClaims}
                title={`Claims (${filteredClaims.length})`}
                subtitle="Use the search bar above to find claims by ID, customer, order ID, or product."
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onViewClaim={openClaim}
              />
            </>
          )}

          {queueMeta && (
            <>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-charcoal">
                  {queueMeta.heading}
                </h1>
                <p className="mt-1.5 text-base text-muted-light">{queueMeta.subtitle}</p>
              </div>

              <MerchantClaimsTable
                claims={filteredClaims}
                title={`${queueMeta.heading} (${filteredClaims.length})`}
                subtitle="Filtered view of demo claims."
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onViewClaim={openClaim}
              />
            </>
          )}

          {activeView === 'history' && (
            <section className="space-y-5">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-charcoal">
                  Decision History
                </h1>
                <p className="mt-1.5 text-base text-muted-light">
                  Audit log of recorded decisions in this demo session.
                </p>
              </div>

              {resolvedDecisions.length === 0 ? (
                <div className="rounded-xl border border-stone-line bg-white p-10 text-center text-sm text-muted">
                  No decisions recorded yet.
                </div>
              ) : (
                <ul className="divide-y divide-stone-line overflow-hidden rounded-xl border border-stone-line bg-white">
                  {resolvedDecisions.map((claim) => (
                    <li
                      key={claim.id}
                      className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-semibold text-charcoal">
                            {claim.id}
                          </span>
                          <StatusBadge status={claim.decision.outcome} />
                          <span className="font-mono text-sm text-muted-light">
                            {formatINR(claim.amountINR)}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-charcoal">
                          {claim.product} · {claim.customer}
                        </p>
                        <p className="text-sm text-muted">{claim.decision.reason}</p>
                        <p className="text-sm text-muted-light">
                          {claim.decision.policyReference} · {claim.decision.reviewer} · {claim.decision.decidedAt}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openClaim(claim.id)}
                        className="shrink-0 cursor-pointer text-sm font-semibold text-forest underline decoration-stone-line underline-offset-4 hover:decoration-forest"
                      >
                        View claim
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {activeView === 'investigation' && selectedClaim && (
            <ClaimInvestigationView
              claim={selectedClaim}
              onBack={() => handleSelectView('claims')}
              onSaveDecision={handleSaveDecision}
            />
          )}

          {activeView === 'settings' && (
            <PlaceholderView
              config={MERCHANT_SETTINGS_CONFIG}
              onBackToOverview={() => handleSelectView('overview')}
            />
          )}

          {activeView === 'profile' && (
            <PlaceholderView
              config={MERCHANT_PROFILE_CONFIG}
              onBackToOverview={() => handleSelectView('overview')}
            />
          )}
        </main>
      </div>
    </div>
  )
}
