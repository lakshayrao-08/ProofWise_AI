import { createClient } from '@supabase/supabase-js'

const REMEMBER_FLAG_KEY = 'proofwise_auth_remember'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || ''

export const isSupabaseConfigured =
  Boolean(supabaseUrl) &&
  Boolean(supabaseAnonKey) &&
  !supabaseUrl.includes('your-project-ref') &&
  !supabaseAnonKey.includes('your-supabase-anon')

export function setRememberPreference(remember) {
  try {
    window.localStorage.setItem(REMEMBER_FLAG_KEY, remember ? '1' : '0')
  } catch {
    // Ignore storage errors in restricted browser modes
  }
}

export function getRememberPreference() {
  try {
    const val = window.localStorage.getItem(REMEMBER_FLAG_KEY)
    return val === null ? true : val === '1'
  } catch {
    return true
  }
}

// Dynamic storage adapter so "Remember me" uses localStorage when enabled
// and sessionStorage when disabled.
const adaptiveStorage = {
  getItem(key) {
    try {
      return window.localStorage.getItem(key) ?? window.sessionStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem(key, value) {
    try {
      if (getRememberPreference()) {
        window.sessionStorage.removeItem(key)
        window.localStorage.setItem(key, value)
      } else {
        window.localStorage.removeItem(key)
        window.sessionStorage.setItem(key, value)
      }
    } catch {
      // Ignore storage errors
    }
  },
  removeItem(key) {
    try {
      window.localStorage.removeItem(key)
      window.sessionStorage.removeItem(key)
    } catch {
      // Ignore storage errors
    }
  },
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: adaptiveStorage,
      },
    })
  : null
