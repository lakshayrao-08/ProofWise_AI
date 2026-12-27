import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

export function ThemeToggle({ className = '', showLabel = false }) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-stone-line bg-white px-2.5 py-2 text-sm font-medium text-charcoal transition-colors hover:border-forest/40 hover:bg-ivory-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${className}`}
    >
      {isDark ? (
        <Sun className="h-4.5 w-4.5 shrink-0 text-lime" />
      ) : (
        <Moon className="h-4.5 w-4.5 shrink-0 text-forest" />
      )}
      {showLabel && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
    </button>
  )
}
