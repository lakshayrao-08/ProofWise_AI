import { Moon, Sun } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useTheme } from '../../hooks/useTheme'
import { ThemeToggle } from '../common/ThemeToggle'

export function PlaceholderView({ config, onBackToOverview }) {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()
  const isSettings = config.title === 'Settings'
  const isProfile = config.title === 'Profile'

  return (
    <section className="max-w-xl space-y-8 py-6">
      <div>
        <p className="text-sm font-medium text-muted-light">{config.statusLabel}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal">
          {config.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {config.description}
        </p>
      </div>

      {/* Authenticated Supabase account details inside Profile */}
      {isProfile && user && (
        <div className="rounded-xl border border-stone-line bg-white p-5 sm:p-6">
          <h2 className="text-base font-semibold text-charcoal">Account Details</h2>
          <dl className="mt-4 divide-y divide-stone-line">
            <div className="flex flex-wrap justify-between gap-2 py-3 text-sm">
              <dt className="text-muted-light">Name</dt>
              <dd className="font-medium text-charcoal">{user.name}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3 text-sm">
              <dt className="text-muted-light">Email</dt>
              <dd className="font-medium text-charcoal">{user.email}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3 text-sm">
              <dt className="text-muted-light">Role</dt>
              <dd className="font-medium capitalize text-charcoal">{user.role}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3 text-sm">
              <dt className="text-muted-light">Email Verification</dt>
              <dd className="font-medium text-forest">
                {user.emailVerified ? 'Verified' : 'Pending verification'}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {/* Live Appearance preference inside Settings */}
      {isSettings && (
        <div className="rounded-xl border border-stone-line bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-charcoal">Appearance</h2>
              <p className="mt-1 text-sm text-muted">
                Choose between Light Mode and Dark Mode. Your preference is saved locally.
              </p>
            </div>
            <ThemeToggle showLabel />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Theme preference">
            {[
              { id: 'light', label: 'Light Mode', icon: Sun },
              { id: 'dark', label: 'Dark Mode', icon: Moon },
            ].map(({ id, label, icon: Icon }) => {
              const active = theme === id
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTheme(id)}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-forest bg-forest text-white'
                      : 'border-stone-line bg-ivory/60 text-charcoal hover:border-forest/40 hover:bg-ivory'
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 ${active ? 'text-lime' : 'text-forest'}`} />
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <ul className="divide-y divide-stone-line border-t border-b border-stone-line">
        {config.plannedItems.map((item) => (
          <li key={item} className="py-3 text-sm text-charcoal">
            {item}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onBackToOverview}
        className="cursor-pointer rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
      >
        Back to Overview
      </button>
    </section>
  )
}
