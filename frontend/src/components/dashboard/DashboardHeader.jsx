import { useEffect, useRef, useState } from 'react'
import { Bell, Menu, Search, X } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { ThemeToggle } from '../common/ThemeToggle'

function getInitials(name, fallback = 'PW') {
  if (!name) return fallback
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function DashboardHeader({
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  onSelectPage,
  onSwitchToMerchant,
  onLogout,
  onOpenMobileMenu,
}) {
  const { user } = useAuth()
  const displayName = user?.name || 'ProofWise User'
  const displayEmail = user?.email || 'No email available'
  const initials = getInitials(displayName, 'CU')
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const unreadCount = notifications.filter((item) => item.unread).length

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  return (
    <header className="sticky top-0 z-20 border-b border-stone-line bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: mobile menu + quiet search */}
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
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
              placeholder="Search claims..."
              aria-label="Search claims by ID or product"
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

        {/* Right: theme toggle + notifications + avatar menu */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((open) => !open)
                setProfileOpen(false)
              }}
              aria-label={`Notifications (${unreadCount} unread)`}
              aria-expanded={notifOpen}
              className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-charcoal transition-colors hover:bg-ivory-muted"
            >
              <Bell className="h-4.5 w-4.5" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-forest" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-stone-line bg-white shadow-lg shadow-charcoal/5">
                <div className="flex items-center justify-between border-b border-stone-line px-4 py-3">
                  <span className="text-sm font-semibold text-charcoal">Notifications</span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="cursor-pointer text-sm font-medium text-forest hover:underline"
                    >
                      Mark read
                    </button>
                  )}
                </div>
                <ul className="divide-y divide-stone-line">
                  {notifications.map((item) => (
                    <li
                      key={item.id}
                      className={`px-4 py-3 ${item.unread ? 'bg-ivory/70' : 'bg-white'}`}
                    >
                      <p className="text-sm font-medium text-charcoal">{item.title}</p>
                      <p className="mt-0.5 text-sm text-muted-light">{item.time}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((open) => !open)
                setNotifOpen(false)
              }}
              aria-expanded={profileOpen}
              aria-label="Open profile menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-forest text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
            >
              {initials}
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-stone-line bg-white shadow-lg shadow-charcoal/5">
                <div className="border-b border-stone-line px-4 py-3">
                  <p className="truncate text-sm font-semibold text-charcoal">{displayName}</p>
                  <p className="truncate text-sm text-muted-light">{displayEmail}</p>
                </div>
                <div className="p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false)
                      onSelectPage('profile')
                    }}
                    className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm text-charcoal hover:bg-ivory"
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false)
                      onSelectPage('settings')
                    }}
                    className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm text-charcoal hover:bg-ivory"
                  >
                    Settings
                  </button>
                  {onSwitchToMerchant && (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false)
                        onSwitchToMerchant()
                      }}
                      className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm text-charcoal hover:bg-ivory"
                    >
                      Merchant console
                    </button>
                  )}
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
