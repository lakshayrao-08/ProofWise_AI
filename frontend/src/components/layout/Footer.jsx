import { FOOTER_COLUMNS } from '../../constants/landing'
import { Logo } from '../common/Logo'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ onOpenAuth, onTrySampleClaim, onOpenMerchant }) {
  const handleLinkClick = (e, link) => {
    if (link.action === 'sample') {
      e.preventDefault()
      onTrySampleClaim()
      return
    }
    if (link.action === 'merchant') {
      e.preventDefault()
      onOpenMerchant()
      return
    }
    if (link.action) {
      e.preventDefault()
      onOpenAuth(link.action)
      return
    }
    if (link.href?.startsWith('#')) {
      e.preventDefault()
      const target = document.querySelector(link.href)
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo dark />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              Refund verification built for clarity and fairness. Check evidence,
              ask for more proof when needed, and explain every decision clearly.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-sm font-medium text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Frontend preview · Demo data only
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold text-white">{column.title}</h3>
                <ul className="mt-3 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.action ? (
                        <button
                          type="button"
                          onClick={(e) => handleLinkClick(e, link)}
                          className="cursor-pointer text-sm text-slate-300 transition-colors hover:text-white"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          onClick={(e) => handleLinkClick(e, link)}
                          className="text-sm text-slate-300 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-sm text-slate-300 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} ProofWise AI. All rights reserved.</p>
          <p>Better Evidence. Fairer Decisions.</p>
        </div>
      </div>
    </footer>
  )
}
