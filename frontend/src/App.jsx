import { useCallback, useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { AuthProvider } from './context/AuthProvider'
import { useAuth } from './hooks/useAuth'
import { DashboardPage } from './pages/DashboardPage'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { MerchantDashboardPage } from './pages/MerchantDashboardPage'

const PROTECTED_PATHS = ['/customer', '/customer/submit', '/dashboard', '/merchant']
const LOGIN_PATHS = ['/login', '/login/customer', '/login/merchant']

function readCurrentPath() {
  const raw = window.location.pathname || '/'
  if (raw === '/' && window.location.hash === '#merchant') return '/merchant'
  if (raw === '/' && window.location.hash === '#dashboard') return '/customer'
  if (raw === '/' && window.location.hash === '#sample-claim') return '/customer/submit'
  return raw
}

function roleFromLoginPath(pathname) {
  if (pathname === '/login/customer') return 'customer'
  if (pathname === '/login/merchant') return 'merchant'
  return null
}

function AppRouter() {
  const { isAuthenticated, role, loading, authEvent, logout } = useAuth()
  const [path, setPath] = useState(readCurrentPath)
  const [explicitNotice, setExplicitNotice] = useState('')

  const isRecovery = authEvent === 'PASSWORD_RECOVERY'
  const isProtected = PROTECTED_PATHS.includes(path)
  const isLoginPath = LOGIN_PATHS.includes(path)
  const targetAppPath = role === 'merchant' ? '/merchant' : '/customer'

  const shouldRedirectToLogin =
    !loading && !isAuthenticated && !isLoginPath && path !== '/overview'
  const shouldRedirectToApp =
    !loading && isAuthenticated && !isRecovery && (path === '/' || isLoginPath)
  const isWrongRoleRoute =
    !loading &&
    isAuthenticated &&
    !isRecovery &&
    ((role === 'customer' && path === '/merchant') ||
      (role === 'merchant' &&
        (path === '/customer' ||
          path === '/customer/submit' ||
          path === '/dashboard')))

  const effectivePath = isRecovery
    ? '/login'
    : shouldRedirectToLogin
      ? '/login'
      : shouldRedirectToApp || isWrongRoleRoute
        ? targetAppPath
        : path

  const derivedNotice =
    explicitNotice ||
    (!loading && !isAuthenticated && isProtected
      ? 'Please sign in to access the dashboard.'
      : '')

  const navigate = useCallback((nextPath, { replace = false } = {}) => {
    if (window.location.pathname !== nextPath) {
      if (replace) {
        window.history.replaceState(null, '', nextPath)
      } else {
        window.history.pushState(null, '', nextPath)
      }
    }
    setPath(nextPath)
    window.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    const onPopState = () => {
      setExplicitNotice('')
      setPath(readCurrentPath())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (!loading && window.location.pathname !== effectivePath) {
      window.history.replaceState(null, '', effectivePath)
    }
  }, [loading, effectivePath])

  const handleSelectRole = (nextRole) => {
    setExplicitNotice('')
    if (nextRole === 'customer') {
      navigate('/login/customer')
    } else if (nextRole === 'merchant') {
      navigate('/login/merchant')
    } else {
      navigate('/login')
    }
  }

  const handleAuthSuccess = (nextRole) => {
    setExplicitNotice('')
    navigate(nextRole === 'merchant' ? '/merchant' : '/customer', { replace: true })
  }

  const handleLogout = async () => {
    await logout()
    setExplicitNotice('You have signed out.')
    navigate('/login', { replace: true })
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-forest">
        <Loader2 className="h-6 w-6 animate-spin" aria-label="Checking session" />
      </div>
    )
  }

  if (effectivePath === '/overview') {
    return (
      <LandingPage
        onOpenAuth={() => navigate('/login')}
        onEnterMerchant={() =>
          navigate(isAuthenticated ? '/merchant' : '/login/merchant')
        }
        onTrySampleClaim={() =>
          navigate(isAuthenticated ? '/customer/submit' : '/login/customer')
        }
      />
    )
  }

  if (!isAuthenticated || isRecovery || LOGIN_PATHS.includes(effectivePath)) {
    return (
      <LoginPage
        selectedRole={roleFromLoginPath(effectivePath)}
        onSelectRole={handleSelectRole}
        onAuthSuccess={handleAuthSuccess}
        notice={derivedNotice}
      />
    )
  }

  if (effectivePath === '/merchant') {
    return (
      <MerchantDashboardPage
        onBackToHome={() => navigate('/overview')}
        onLogout={handleLogout}
      />
    )
  }

  return (
    <DashboardPage
      key={effectivePath}
      initialPage={effectivePath === '/customer/submit' ? 'submit' : 'overview'}
      onBackToHome={() => navigate('/overview')}
      onLogout={handleLogout}
    />
  )
}

function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  )
}

export default App
