import { Suspense, lazy, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShoppingBag,
  Store,
  User,
} from 'lucide-react'
import { RoleSelectionView } from '../components/auth/RoleSelectionView'
import { VerificationArtwork } from '../components/auth/VerificationArtwork'
import { Logo } from '../components/common/Logo'
import { ThemeToggle } from '../components/common/ThemeToggle'
import { useAuth } from '../hooks/useAuth'

const VerificationScene3D = lazy(() =>
  import('../components/auth/VerificationScene3D').then((m) => ({
    default: m.VerificationScene3D,
  }))
)

const ROLE_COPY = {
  customer: {
    badge: 'Customer Portal',
    icon: ShoppingBag,
    loginHeading: 'Welcome back, Customer',
    loginSubtext:
      'Sign in to submit refund claims, upload evidence, and track your status.',
    signupHeading: 'Create customer account',
    signupSubtext:
      'Register to start submitting and tracking refund verification claims.',
    createLinkLabel: 'Create customer account',
    emailPlaceholder: 'you@example.com',
  },
  merchant: {
    badge: 'Merchant Portal',
    icon: Store,
    loginHeading: 'Welcome back, Merchant',
    loginSubtext:
      'Sign in to review incoming claims, inspect evidence, and record decisions.',
    signupHeading: 'Create merchant account',
    signupSubtext:
      'Register your seller workspace to investigate and resolve refund claims.',
    createLinkLabel: 'Create merchant account',
    emailPlaceholder: 'seller@store.com',
  },
}

export function LoginPage({
  selectedRole = null,
  onSelectRole,
  onAuthSuccess,
  notice = '',
}) {
  const {
    isSupabaseConfigured,
    authEvent,
    defaultRemember,
    signInWithEmail,
    signUpWithEmail,
    requestPasswordReset,
    updatePassword,
    clearAuthEvent,
  } = useAuth()

  const [mode, setMode] = useState('signin') // 'signin' | 'signup' | 'forgot'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(defaultRemember)

  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [wrongRoleTarget, setWrongRoleTarget] = useState(null)
  const [successInfo, setSuccessInfo] = useState('')

  const activeView = authEvent === 'PASSWORD_RECOVERY' ? 'recovery' : mode
  const roleCopy = selectedRole ? ROLE_COPY[selectedRole] : null
  const RoleIcon = roleCopy?.icon || ShoppingBag

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setFormError('')
    setWrongRoleTarget(null)
    setSuccessInfo('')
    setPassword('')
    setConfirmPassword('')
  }

  const handleChangeRole = (nextRole) => {
    setFormError('')
    setWrongRoleTarget(null)
    setSuccessInfo('')
    setMode('signin')
    setPassword('')
    setConfirmPassword('')
    if (onSelectRole) onSelectRole(nextRole)
  }

  const handleEmailSignIn = async (e) => {
    e.preventDefault()
    setFormError('')
    setWrongRoleTarget(null)
    setSuccessInfo('')

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.')
      return
    }
    if (!password) {
      setFormError('Please enter your password.')
      return
    }

    setSubmitting(true)
    const { user, error, wrongRole } = await signInWithEmail({
      email,
      password,
      remember: rememberMe,
      expectedRole: selectedRole,
    })
    setSubmitting(false)

    if (error) {
      setFormError(error)
      if (wrongRole) setWrongRoleTarget(wrongRole)
      return
    }
    if (user && onAuthSuccess) {
      onAuthSuccess(user.role)
    }
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    setFormError('')
    setWrongRoleTarget(null)
    setSuccessInfo('')

    if (name.trim().length < 2) {
      setFormError('Please enter your full name.')
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.')
      return
    }
    if (password.length < 8) {
      setFormError('Password must be at least 8 characters.')
      return
    }

    setSubmitting(true)
    const { user, needsEmailVerification, error } = await signUpWithEmail({
      name,
      email,
      password,
      role: selectedRole || 'customer',
    })
    setSubmitting(false)

    if (error) {
      setFormError(error)
      return
    }
    if (needsEmailVerification) {
      const label = selectedRole === 'merchant' ? 'merchant' : 'customer'
      setSuccessInfo(
        `Verification email sent to ${email.trim()}. Confirm your email to activate your ${label} account.`
      )
      setPassword('')
      return
    }
    if (user && onAuthSuccess) {
      onAuthSuccess(user.role)
    }
  }

  const handleForgotPassword = async (e) => {
    e.preventDefault()
    setFormError('')
    setWrongRoleTarget(null)
    setSuccessInfo('')

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter the email address for your account.')
      return
    }

    setSubmitting(true)
    const { error } = await requestPasswordReset({ email })
    setSubmitting(false)

    if (error) {
      setFormError(error)
      return
    }
    setSuccessInfo(
      `If an account exists for ${email.trim()}, a password reset link has been sent to that email.`
    )
  }

  const handlePasswordUpdate = async (e) => {
    e.preventDefault()
    setFormError('')
    setWrongRoleTarget(null)
    setSuccessInfo('')

    if (password.length < 8) {
      setFormError('New password must be at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setFormError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    const { error } = await updatePassword({ password })
    setSubmitting(false)

    if (error) {
      setFormError(error)
      return
    }
    setPassword('')
    setConfirmPassword('')
    setMode('signin')
    setSuccessInfo('Your password has been updated. You can now sign in.')
  }

  const inputClass =
    'w-full rounded-xl border border-stone-line bg-ivory/40 py-3 pr-4 pl-11 text-base text-charcoal placeholder:text-muted-light transition-all duration-150 hover:border-forest/35 focus:border-forest focus:bg-white focus:ring-3 focus:ring-forest/10 focus:outline-none'

  return (
    <div className="min-h-screen bg-ivory lg:grid lg:grid-cols-12">
      {/* Left side: Deep forest / charcoal panel with interactive 3D verification scene */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_60%_38%,_#1e4b36_0%,_#173d2b_42%,_#131715_100%)] px-8 py-10 text-white sm:px-12 lg:col-span-6 lg:min-h-screen lg:px-14 lg:py-12">
        <div
          className="bg-grid-forest pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Logo dark />
        </div>

        <div className="relative z-10 my-8 flex flex-col items-start lg:my-0">
          <div className="w-full">
            <Suspense fallback={<VerificationArtwork />}>
              <VerificationScene3D />
            </Suspense>
          </div>

          <h1 className="mt-4 max-w-md text-3xl leading-[1.14] font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Better evidence.
            <br />
            Fairer decisions.
          </h1>
        </div>

        <p className="relative z-10 text-sm text-white/60">
          Intelligent Evidence Verification
        </p>
      </aside>

      {/* Right side: Refined role selection & role-specific authentication panel */}
      <main className="relative flex items-center justify-center overflow-hidden bg-ivory px-6 py-16 sm:px-12 lg:col-span-6 lg:px-16">
        {/* Login page header theme toggle */}
        <div className="absolute top-5 right-5 z-20 sm:top-6 sm:right-6">
          <ThemeToggle />
        </div>

        {/* Soft architectural background shapes */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-lime/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-forest/[0.06] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-10 right-10 hidden h-28 w-28 rounded-full border border-forest/10 sm:block"
          aria-hidden="true"
        />

        <div className="relative z-10 flex w-full justify-center">
          {/* Step 1: Role Selection Screen */}
          {!selectedRole && activeView !== 'recovery' ? (
            <div className="w-full max-w-[460px]">
              {!isSupabaseConfigured && (
                <div
                  role="status"
                  className="mb-6 rounded-xl border border-[#E3D3A6] bg-[#F7F1DF] px-4 py-3 text-sm leading-relaxed text-[#5C4914]"
                >
                  Supabase Auth is not configured yet. Add{' '}
                  <code className="font-mono text-sm">VITE_SUPABASE_URL</code> and{' '}
                  <code className="font-mono text-sm">VITE_SUPABASE_ANON_KEY</code>{' '}
                  in <code className="font-mono text-sm">frontend/.env</code>.
                </div>
              )}

              {notice && (
                <p className="mb-6 rounded-xl border border-forest/15 bg-lime-soft/60 px-4 py-3 text-sm font-medium text-forest-deep">
                  {notice}
                </p>
              )}

              <RoleSelectionView onSelectRole={handleChangeRole} />
            </div>
          ) : (
            /* Step 2: Role-Specific Authentication Card */
            <div
              key={selectedRole || 'recovery'}
              className="animate-fade-up w-full max-w-[430px] rounded-3xl border border-stone-line bg-white p-7 shadow-[0_18px_48px_-28px_rgba(23,26,24,0.22)] sm:p-9"
            >
              {/* Top brand mark + role pill + switch role */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Logo />

                {activeView !== 'recovery' && roleCopy && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${
                      selectedRole === 'merchant'
                        ? 'bg-charcoal text-lime'
                        : 'bg-forest text-lime'
                    }`}
                  >
                    <RoleIcon className="h-3.5 w-3.5" />
                    {roleCopy.badge}
                  </span>
                )}
              </div>

              {activeView !== 'recovery' && (
                <button
                  type="button"
                  onClick={() => handleChangeRole(null)}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-charcoal"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Switch role
                </button>
              )}

              {!isSupabaseConfigured && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#E3D3A6] bg-[#F7F1DF] px-4 py-3 text-sm leading-relaxed text-[#5C4914]"
                >
                  Supabase Auth is not configured yet. Add{' '}
                  <code className="font-mono text-sm">VITE_SUPABASE_URL</code> and{' '}
                  <code className="font-mono text-sm">VITE_SUPABASE_ANON_KEY</code>{' '}
                  in <code className="font-mono text-sm">frontend/.env</code>.
                </div>
              )}

              {notice && !successInfo && !formError && (
                <p className="mt-5 rounded-xl border border-forest/15 bg-lime-soft/60 px-4 py-3 text-sm font-medium text-forest-deep">
                  {notice}
                </p>
              )}

              {successInfo && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-forest/20 bg-lime-soft/75 px-4 py-3 text-sm leading-relaxed text-forest-deep"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest" />
                  <span>{successInfo}</span>
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-[#E4C2BC] bg-[#F7E8E5] px-4 py-3 text-sm leading-relaxed text-[#7F3226]"
                >
                  <p className="font-medium">{formError}</p>
                  {wrongRoleTarget && (
                    <button
                      type="button"
                      onClick={() => handleChangeRole(wrongRoleTarget)}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 font-semibold text-charcoal underline underline-offset-4 hover:text-forest"
                    >
                      Go to {wrongRoleTarget === 'merchant' ? 'Merchant' : 'Customer'} login
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}

              {/* View 1: Role-specific Sign in */}
              {activeView === 'signin' && roleCopy && (
                <div className="mt-5">
                  <h2 className="text-2xl font-semibold tracking-tight text-charcoal sm:text-[1.75rem]">
                    {roleCopy.loginHeading}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {roleCopy.loginSubtext}
                  </p>

                  <form onSubmit={handleEmailSignIn} className="mt-6 space-y-4" noValidate>
                    <div>
                      <label htmlFor="signin-email" className="block text-sm font-medium text-charcoal">
                        Email address
                      </label>
                      <div className="relative mt-1.5">
                        <Mail
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted-light"
                          aria-hidden="true"
                        />
                        <input
                          id="signin-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={roleCopy.emailPlaceholder}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="signin-password" className="block text-sm font-medium text-charcoal">
                        Password
                      </label>
                      <div className="relative mt-1.5">
                        <Lock
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted-light"
                          aria-hidden="true"
                        />
                        <input
                          id="signin-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-stone-line bg-ivory/40 py-3 pr-11 pl-11 text-base text-charcoal placeholder:text-muted-light transition-all duration-150 hover:border-forest/35 focus:border-forest focus:bg-white focus:ring-3 focus:ring-forest/10 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted-light transition-colors hover:bg-ivory hover:text-charcoal"
                        >
                          {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-charcoal">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="h-4 w-4 rounded border-stone-line accent-forest"
                        />
                        Remember me
                      </label>

                      <button
                        type="button"
                        onClick={() => switchMode('forgot')}
                        className="cursor-pointer text-sm font-medium text-forest hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-forest/20 transition-all duration-150 hover:bg-forest-mid hover:shadow-md hover:shadow-forest/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {submitting ? (
                        <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      ) : (
                        <>
                          Sign in
                          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </form>

                  <div className="my-6 flex items-center gap-3">
                    <span className="h-px flex-1 bg-stone-line" />
                    <span className="text-sm text-muted-light">New here?</span>
                    <span className="h-px flex-1 bg-stone-line" />
                  </div>

                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="w-full cursor-pointer rounded-xl border border-stone-line bg-ivory/60 px-4 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-forest/40 hover:bg-ivory"
                  >
                    {roleCopy.createLinkLabel}
                  </button>
                </div>
              )}

              {/* View 2: Role-specific Account Creation */}
              {activeView === 'signup' && roleCopy && (
                <div className="mt-5">
                  <h2 className="text-2xl font-semibold tracking-tight text-charcoal sm:text-[1.75rem]">
                    {roleCopy.signupHeading}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {roleCopy.signupSubtext}
                  </p>

                  <form onSubmit={handleSignUp} className="mt-6 space-y-4" noValidate>
                    <div>
                      <label htmlFor="signup-name" className="block text-sm font-medium text-charcoal">
                        Full name
                      </label>
                      <div className="relative mt-1.5">
                        <User
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted-light"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={selectedRole === 'merchant' ? 'Store Operations' : 'Ragashree V.'}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="signup-email" className="block text-sm font-medium text-charcoal">
                        Email address
                      </label>
                      <div className="relative mt-1.5">
                        <Mail
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted-light"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={roleCopy.emailPlaceholder}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="signup-password" className="block text-sm font-medium text-charcoal">
                        Password
                      </label>
                      <div className="relative mt-1.5">
                        <Lock
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted-light"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="At least 8 characters"
                          className="w-full rounded-xl border border-stone-line bg-ivory/40 py-3 pr-11 pl-11 text-base text-charcoal placeholder:text-muted-light transition-all duration-150 hover:border-forest/35 focus:border-forest focus:bg-white focus:ring-3 focus:ring-forest/10 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted-light transition-colors hover:bg-ivory hover:text-charcoal"
                        >
                          {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-forest/20 transition-all duration-150 hover:bg-forest-mid hover:shadow-md hover:shadow-forest/25 disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {submitting && <Loader2 className="h-4.5 w-4.5 animate-spin" />}
                      {roleCopy.createLinkLabel}
                    </button>
                  </form>

                  <p className="mt-4 text-center text-sm text-muted">
                    We will send a verification email to confirm your account.
                  </p>

                  <div className="my-5 flex items-center gap-3">
                    <span className="h-px flex-1 bg-stone-line" />
                    <span className="text-sm text-muted-light">or</span>
                    <span className="h-px flex-1 bg-stone-line" />
                  </div>

                  <p className="text-center text-sm text-muted">
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className="cursor-pointer font-semibold text-forest underline decoration-stone-line underline-offset-4 hover:decoration-forest"
                    >
                      Sign in
                    </button>
                  </p>
                </div>
              )}

              {/* View 3: Password recovery */}
              {activeView === 'forgot' && (
                <div className="mt-5">
                  <h2 className="text-2xl font-semibold tracking-tight text-charcoal sm:text-[1.75rem]">
                    Reset password
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Enter your account email and we will send a password reset link.
                  </p>

                  <form onSubmit={handleForgotPassword} className="mt-6 space-y-4" noValidate>
                    <div>
                      <label htmlFor="reset-email" className="block text-sm font-medium text-charcoal">
                        Email address
                      </label>
                      <div className="relative mt-1.5">
                        <Mail
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted-light"
                          aria-hidden="true"
                        />
                        <input
                          id="reset-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={roleCopy?.emailPlaceholder || 'you@example.com'}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-forest/20 transition-all hover:bg-forest-mid disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {submitting && <Loader2 className="h-4.5 w-4.5 animate-spin" />}
                      Send reset link
                    </button>
                  </form>

                  <p className="mt-6 text-center text-sm text-muted">
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className="cursor-pointer font-semibold text-forest underline decoration-stone-line underline-offset-4 hover:decoration-forest"
                    >
                      Back to sign in
                    </button>
                  </p>
                </div>
              )}

              {/* View 4: Update password after Supabase recovery link */}
              {activeView === 'recovery' && (
                <div className="mt-5">
                  <h2 className="text-2xl font-semibold tracking-tight text-charcoal sm:text-[1.75rem]">
                    Set new password
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Choose a strong password for your ProofWise AI account.
                  </p>

                  <form onSubmit={handlePasswordUpdate} className="mt-6 space-y-4" noValidate>
                    <div>
                      <label htmlFor="new-password" className="block text-sm font-medium text-charcoal">
                        New password
                      </label>
                      <div className="relative mt-1.5">
                        <Lock
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted-light"
                          aria-hidden="true"
                        />
                        <input
                          id="new-password"
                          type="password"
                          autoComplete="new-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="At least 8 characters"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="confirm-password" className="block text-sm font-medium text-charcoal">
                        Confirm password
                      </label>
                      <div className="relative mt-1.5">
                        <Lock
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-muted-light"
                          aria-hidden="true"
                        />
                        <input
                          id="confirm-password"
                          type="password"
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter password"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-forest/20 transition-all hover:bg-forest-mid disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {submitting && <Loader2 className="h-4.5 w-4.5 animate-spin" />}
                      Update password
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        clearAuthEvent()
                        switchMode('signin')
                      }}
                      className="w-full cursor-pointer py-2 text-sm font-medium text-muted hover:text-charcoal"
                    >
                      Cancel
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
