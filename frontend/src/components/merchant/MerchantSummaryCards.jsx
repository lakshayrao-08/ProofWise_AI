export function MerchantSummaryCards({ claims }) {
  const totalIncoming = claims.length
  const pendingVerification = claims.filter((c) => c.status === 'Pending Verification').length
  const awaitingHumanReview = claims.filter((c) => c.status === 'Awaiting Human Review').length
  const resolved = claims.filter(
    (c) => c.status === 'Approved' || c.status === 'Rejected'
  ).length

  const metrics = [
    { label: 'Incoming Claims', value: totalIncoming },
    { label: 'Pending Verification', value: pendingVerification },
    { label: 'Awaiting Review', value: awaitingHumanReview },
    { label: 'Resolved', value: resolved },
  ]

  return (
    <section
      aria-label="Merchant claim summary"
      className="grid grid-cols-2 divide-y divide-stone-line overflow-hidden rounded-xl border border-stone-line bg-white md:grid-cols-4 md:divide-x md:divide-y-0"
    >
      {metrics.map(({ label, value }) => (
        <div key={label} className="px-6 py-5 sm:px-7 sm:py-6">
          <p className="text-sm font-medium text-muted-light">{label}</p>
          <p className="mt-2.5 font-mono text-3xl font-semibold tracking-tight text-charcoal tabular-nums">
            {value}
          </p>
        </div>
      ))}
    </section>
  )
}
