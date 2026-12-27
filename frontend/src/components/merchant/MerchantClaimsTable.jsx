import { SearchCheck } from 'lucide-react'
import { formatINR } from '../../data/dashboardDemo'
import { StatusBadge } from '../dashboard/StatusBadge'

export function MerchantClaimsTable({
  claims,
  title = 'Claims Queue',
  subtitle = 'Sample incoming refund claims (demo data).',
  searchQuery,
  onClearSearch,
  onViewClaim,
  headerAction = null,
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-navy-900">{title}</h2>
          <p className="mt-0.5 text-sm text-slate-600">{subtitle}</p>
        </div>
        {headerAction}
      </div>

      {claims.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-base font-semibold text-navy-900">No matching claims found</p>
          <p className="mt-1.5 text-sm text-slate-600">
            {searchQuery
              ? `No demo claims matched "${searchQuery}".`
              : 'No claims match the selected status filter.'}
          </p>
          {searchQuery && onClearSearch && (
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-4 cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-slate-50"
            >
              Clear search
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th scope="col" className="px-5 py-3.5 text-sm font-semibold text-slate-700">
                    Claim ID
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-sm font-semibold text-slate-700">
                    Customer
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-sm font-semibold text-slate-700">
                    Product
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-right text-sm font-semibold text-slate-700"
                  >
                    Claim Amount
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-sm font-semibold text-slate-700">
                    Submission Date
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-sm font-semibold text-slate-700">
                    Verification Status
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-right text-sm font-semibold text-slate-700"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {claims.map((claim) => (
                  <tr key={claim.id} className="transition-colors hover:bg-slate-50/80">
                    <td className="px-5 py-4 font-mono text-sm font-semibold whitespace-nowrap text-navy-900">
                      {claim.id}
                    </td>
                    <td className="px-5 py-4 text-sm font-medium whitespace-nowrap text-navy-900">
                      {claim.customer}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-navy-900">{claim.product}</p>
                      <p className="mt-0.5 text-sm text-slate-600">{claim.category}</p>
                    </td>
                    <td className="px-5 py-4 text-right font-mono text-sm font-semibold whitespace-nowrap text-navy-900 tabular-nums">
                      {formatINR(claim.amountINR)}
                    </td>
                    <td className="px-5 py-4 text-sm whitespace-nowrap text-slate-700">
                      {claim.submittedDate}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={claim.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onViewClaim(claim.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-electric-700 transition-colors hover:border-electric-300 hover:bg-electric-50"
                      >
                        <SearchCheck className="h-4 w-4" />
                        View Claim
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tablet / Mobile Cards */}
          <ul className="divide-y divide-slate-200 lg:hidden">
            {claims.map((claim) => (
              <li key={claim.id} className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-sm font-semibold text-electric-700">
                      {claim.id}
                    </p>
                    <p className="mt-0.5 text-base font-bold text-navy-900">{claim.product}</p>
                    <p className="mt-0.5 text-sm text-slate-600">
                      Customer: <span className="font-medium text-navy-900">{claim.customer}</span>
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-base font-bold text-navy-900 tabular-nums">
                    {formatINR(claim.amountINR)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="text-sm text-slate-600">{claim.submittedDate}</span>
                  <StatusBadge status={claim.status} />
                </div>

                <button
                  type="button"
                  onClick={() => onViewClaim(claim.id)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-electric-700 transition-colors hover:border-electric-300 hover:bg-electric-50"
                >
                  <SearchCheck className="h-4.5 w-4.5" />
                  View Claim
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
