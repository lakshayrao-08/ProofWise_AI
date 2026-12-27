export function SummaryCards({ claims }) {
  const total = claims.length
  const awaiting = claims.filter((c) => c.status === 'Awaiting Verification').length
  const approved = claims.filter((c) => c.status === 'Approved').length
  const underReview = claims.filter(
    (c) => c.status === 'Under Review' || c.status === 'Under Verification'
  ).length

  const metrics = [
    { label: 'Total Claims', value: total },
    { label: 'Awaiting Verification', value: awaiting },
    { label: 'Approved', value: approved },
    { label: 'Under Review', value: underReview },
  ]

  return (
    <section
      aria-label="Claim summary"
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
