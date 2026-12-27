import { useEffect, useRef, useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { MERCHANT_USER } from '../../data/merchantDemo'
import { useAuth } from '../../hooks/useAuth'
import { ThemeToggle } from '../common/ThemeToggle'

function getInitials(name, fallback = 'MO') {
  if (!name) return fallback
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function MerchantHeader({
  searchQuery,
  onSearchChange,
  onSelectView,
  onLogout,
  onOpenMobileMenu,
}) {
  const { user } = useAuth()
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  const displayName = user?.name || MERCHANT_USER.name
  const displayEmail = user?.email || MERCHANT_USER.email
  const initials = getInitials(displayName, MERCHANT_USER.initials)

  useEffect(() => {
    const handleOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  return (
    <header className="sticky top-0 z-20 border-b border-stone-line bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open merchant navigation menu"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-charcoal hover:bg-ivory-muted lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative w-full max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-muted-light"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search ID, customer, product..."
              aria-label="Search merchant claims"
              className="w-full border-b border-transparent bg-transparent py-2 pr-7 pl-6 text-sm text-charcoal placeholder:text-muted-light transition-colors focus:border-forest focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer p-1 text-muted-light hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((open) => !open)}
              aria-expanded={profileOpen}
              aria-label="Open merchant profile menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-forest text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
            >
              {initials}
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-stone-line bg-white shadow-lg shadow-charcoal/5">
                <div className="border-b border-stone-line px-4 py-3">
                  <p className="truncate text-sm font-semibold text-charcoal">{displayName}</p>
                  <p className="truncate text-sm text-muted-light">{displayEmail}</p>
                </div>
                <div className="p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false)
                      if (onSelectView) onSelectView('profile')
                    }}
                    className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm text-charcoal hover:bg-ivory"
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false)
                      if (onSelectView) onSelectView('settings')
                    }}
                    className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm text-charcoal hover:bg-ivory"
                  >
                    Settings
                  </button>
                  {onLogout && (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false)
                        onLogout()
                      }}
                      className="mt-1 block w-full cursor-pointer rounded-lg border-t border-stone-line px-3 pt-2.5 pb-2 text-left text-sm text-[#7F3226] hover:bg-ivory"
                    >
                      Logout
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
