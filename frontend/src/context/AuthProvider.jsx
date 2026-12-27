import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  getRememberPreference,
  isSupabaseConfigured,
  setRememberPreference,
  supabase,
} from '../lib/supabaseClient'
import { AuthContext } from './authContext'

const NOT_CONFIGURED_ERROR =
  'Supabase Auth is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to frontend/.env and restart the dev server.'

function mapSupabaseUser(supaUser) {
  if (!supaUser) return null
  const meta = supaUser.user_metadata || {}
  const resolvedRole = meta.role === 'merchant' ? 'merchant' : 'customer'

  return {
    id: supaUser.id,
    email: supaUser.email || '',
    name:
      meta.full_name ||
      meta.name ||
      (supaUser.email ? supaUser.email.split('@')[0] : 'ProofWise User'),
    avatarUrl: meta.avatar_url || null,
    role: resolvedRole,
    emailVerified: Boolean(supaUser.email_confirmed_at),
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [authEvent, setAuthEvent] = useState(null)

  useEffect(() => {
    if (!supabase) return undefined

    let active = true

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return
        setUser(mapSupabaseUser(data?.session?.user || null))
        setLoading(false)
      })
      .catch(() => {
        if (active) setLoading(false)
      })

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return

      if (event === 'PASSWORD_RECOVERY') {
        setAuthEvent('PASSWORD_RECOVERY')
      } else if (event === 'SIGNED_OUT') {
        setAuthEvent(null)
        setUser(null)
        setLoading(false)
        return
      }

      setUser(mapSupabaseUser(session?.user || null))
      setLoading(false)
    })

    return () => {
      active = false
      listener?.subscription?.unsubscribe()
    }
  }, [])

  const signInWithEmail = useCallback(
    async ({ email, password, remember = true, expectedRole = null }) => {
      if (!supabase) {
        return { error: NOT_CONFIGURED_ERROR }
      }
      setRememberPreference(remember)
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (error) {
        return { error: error.message }
      }
      const mapped = mapSupabaseUser(data.user)

      // Prevent signing into the wrong portal with a mismatched account role
      if (expectedRole && mapped.role !== expectedRole) {
        await supabase.auth.signOut().catch(() => {})
        setUser(null)
        const actualLabel = mapped.role === 'merchant' ? 'Merchant' : 'Customer'
        return {
          error: `This account is registered as a ${actualLabel}. Please sign in through the ${actualLabel} portal.`,
          wrongRole: mapped.role,
        }
      }

      setUser(mapped)
      return { user: mapped, error: null }
    },
    []
  )

  const signUpWithEmail = useCallback(async ({ name, email, password, role = 'customer' }) => {
    if (!supabase) {
      return { error: NOT_CONFIGURED_ERROR }
    }
    const normalizedRole = role === 'merchant' ? 'merchant' : 'customer'
    const redirectTo = `${window.location.origin}/login/${normalizedRole}`
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: {
          full_name: name.trim(),
          role: normalizedRole,
        },
      },
    })
    if (error) {
      return { error: error.message }
    }
    const needsEmailVerification = !data.session
    if (data.session?.user) {
      setUser(mapSupabaseUser(data.session.user))
    }
    return {
      user: mapSupabaseUser(data.user),
      needsEmailVerification,
      error: null,
    }
  }, [])

  const requestPasswordReset = useCallback(async ({ email }) => {
    if (!supabase) {
      return { error: NOT_CONFIGURED_ERROR }
    }
    const redirectTo = `${window.location.origin}/login`
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    })
    if (error) {
      return { error: error.message }
    }
    return { error: null }
  }, [])

  const updatePassword = useCallback(async ({ password }) => {
    if (!supabase) {
      return { error: NOT_CONFIGURED_ERROR }
    }
    const { error } = await supabase.auth.updateUser({ password })
    if (error) {
      return { error: error.message }
    }
    setAuthEvent(null)
    return { error: null }
  }, [])

  const logout = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut().catch(() => {})
    }
    setAuthEvent(null)
    setUser(null)
  }, [])

  const clearAuthEvent = useCallback(() => setAuthEvent(null), [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      role: user?.role || null,
      loading,
      isSupabaseConfigured,
      authEvent,
      defaultRemember: getRememberPreference(),
      signInWithEmail,
      signUpWithEmail,
      requestPasswordReset,
      updatePassword,
      clearAuthEvent,
      logout,
    }),
    [
      user,
      loading,
      authEvent,
      signInWithEmail,
      signUpWithEmail,
      requestPasswordReset,
      updatePassword,
      clearAuthEvent,
      logout,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
