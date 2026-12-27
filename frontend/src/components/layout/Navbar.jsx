import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../constants/landing'
import { Button } from '../common/Button'
import { Logo } from '../common/Logo'

export function Navbar({ onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-slate-200/90 bg-white/95 shadow-xs backdrop-blur-lg'
          : 'border-b border-white/10 bg-navy-950/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-500"
        >
          <Logo dark={!scrolled && !mobileOpen} />
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Login as a secondary navigation link */}
        <div className="hidden items-center md:flex">
          <Button
            variant={scrolled ? 'secondary' : 'ghostDark'}
            size="sm"
            onClick={() => onOpenAuth('login')}
          >
            Login
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-colors md:hidden ${
            scrolled || mobileOpen
              ? 'text-navy-900 hover:bg-slate-100'
              : 'text-white hover:bg-white/10'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 border-t border-slate-100 pt-3">
            <Button
              variant="secondary"
              size="md"
              className="w-full"
              onClick={() => {
                setMobileOpen(false)
                onOpenAuth('login')
              }}
            >
              Login
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
