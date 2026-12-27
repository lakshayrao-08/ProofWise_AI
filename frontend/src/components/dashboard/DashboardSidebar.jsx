import {
  FileText,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Settings,
  ShieldCheck,
  User,
  X,
} from 'lucide-react'
import { DASHBOARD_NAV_ITEMS } from '../../data/dashboardDemo'
import { Logo } from '../common/Logo'

const NAV_ICONS = {
  LayoutDashboard,
  FileText,
  PlusCircle,
  ShieldCheck,
  Settings,
  User,
}

function SidebarContent({
  activePage,
  onSelectPage,
  onLogout,
  onCloseMobile,
}) {
  return (
    <div className="flex h-full flex-col bg-charcoal text-white/80">
      <div className="flex h-16 items-center justify-between px-5">
        <button
          type="button"
          onClick={() => onSelectPage('overview')}
          className="cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
          aria-label="Go to dashboard overview"
        >
          <Logo dark />
        </button>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="mt-6 flex-1 space-y-1 px-3" aria-label="Dashboard navigation">
        {DASHBOARD_NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.icon] || LayoutDashboard
          const isActive = activePage === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectPage(item.id)
                if (onCloseMobile) onCloseMobile()
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white/[0.08] text-white'
                  : 'text-white/65 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              {isActive && (
                <span
                  className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-lime"
                  aria-hidden="true"
                />
              )}
              <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'text-lime' : ''}`} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {onLogout && (
        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={() => {
              if (onCloseMobile) onCloseMobile()
              onLogout()
            }}
            className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/65 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <LogOut className="h-4.5 w-4.5 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  )
}

export function DashboardSidebar({
  activePage,
  onSelectPage,
  onLogout,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      <aside className="hidden w-56 shrink-0 lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block">
        <SidebarContent
          activePage={activePage}
          onSelectPage={onSelectPage}
          onLogout={onLogout}
        />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
          <div
            className="absolute inset-0 bg-charcoal/55"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full w-60 max-w-[82vw]">
            <SidebarContent
              activePage={activePage}
              onSelectPage={onSelectPage}
              onLogout={onLogout}
              onCloseMobile={onCloseMobile}
            />
          </div>
        </div>
      )}
    </>
  )
}
