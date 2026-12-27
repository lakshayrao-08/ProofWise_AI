import { formatINR } from '../../data/dashboardDemo'
import { StatusBadge } from './StatusBadge'

export function RecentClaimsTable({
  claims,
  title = 'Recent Claims',
  onViewDetails,
  onClearSearch,
  searchQuery,
  headerAction = null,
}) {
  return (
    <section aria-label={title}>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight text-charcoal">{title}</h2>
        {headerAction}
      </div>

      {claims.length === 0 ? (
        <div className="border-t border-b border-stone-line py-12 text-center">
          <p className="text-base font-medium text-charcoal">No matching claims</p>
          {searchQuery && onClearSearch && (
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-3 cursor-pointer text-sm font-medium text-forest underline underline-offset-4"
            >
              Clear search
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop / Tablet Table — calm hairline rows */}
          <div className="hidden overflow-x-auto rounded-xl border border-stone-line bg-white md:block">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-stone-line">
                  <th scope="col" className="px-6 py-4 text-sm font-medium text-muted-light">
                    Claim ID
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-medium text-muted-light">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-medium text-muted-light">
                    Date
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-right text-sm font-medium text-muted-light"
                  >
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-medium text-muted-light">
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-right text-sm font-medium text-muted-light"
                  >
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-line">
                {claims.map((claim) => (
                  <tr
                    key={claim.id}
                    className="transition-colors hover:bg-ivory/60"
                  >
                    <td className="px-6 py-4.5 font-mono text-sm font-medium whitespace-nowrap text-charcoal">
                      {claim.id}
                    </td>
                    <td className="px-6 py-4.5 text-sm font-medium text-charcoal">
                      {claim.product}
                    </td>
                    <td className="px-6 py-4.5 text-sm whitespace-nowrap text-muted-light">
                      {claim.submittedDate}
                    </td>
                    <td className="px-6 py-4.5 text-right font-mono text-sm font-medium whitespace-nowrap text-charcoal tabular-nums">
                      {formatINR(claim.amountINR)}
                    </td>
                    <td className="px-6 py-4.5">
                      <StatusBadge status={claim.status} />
                    </td>
                    <td className="px-6 py-4.5 text-right">
                      <button
                        type="button"
                        onClick={() => onViewDetails(claim)}
                        className="cursor-pointer text-sm font-semibold text-forest underline decoration-stone-line underline-offset-4 transition-colors hover:decoration-forest"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile List — unboxed hairline rows */}
          <ul className="divide-y divide-stone-line rounded-xl border border-stone-line bg-white md:hidden">
            {claims.map((claim) => (
              <li key={claim.id} className="space-y-2.5 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-sm text-muted-light">{claim.id}</p>
                    <p className="mt-0.5 text-base font-medium text-charcoal">{claim.product}</p>
                  </div>
                  <p className="shrink-0 font-mono text-base font-medium text-charcoal tabular-nums">
                    {formatINR(claim.amountINR)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <StatusBadge status={claim.status} />
                  <button
                    type="button"
                    onClick={() => onViewDetails(claim)}
                    className="cursor-pointer text-sm font-semibold text-forest underline underline-offset-4"
                  >
                    View details
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
