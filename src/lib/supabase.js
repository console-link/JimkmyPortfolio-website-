import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? ''

function isValidSupabaseUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.hostname === 'localhost'
  } catch {
    return false
  }
}

export const supabaseConfigError =
  !supabaseUrl && !supabaseAnonKey
    ? ''
    : !supabaseUrl || !supabaseAnonKey
      ? 'Set both VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable project publishing.'
      : !isValidSupabaseUrl(supabaseUrl)
        ? 'VITE_SUPABASE_URL must be a valid HTTPS Supabase project URL.'
        : ''

export const supabase =
  !supabaseConfigError && supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null
