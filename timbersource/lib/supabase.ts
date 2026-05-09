import { createClient, SupabaseClient } from '@supabase/supabase-js'

function getEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !anon) {
    throw new Error(
      'Missing Supabase environment variables. ' +
      'Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.'
    )
  }
  return { url, anon }
}

// Browser singleton — lazy
let _browserClient: SupabaseClient | null = null
export function getBrowserClient(): SupabaseClient {
  if (!_browserClient) {
    const { url, anon } = getEnv()
    _browserClient = createClient(url, anon)
  }
  return _browserClient
}

// Keep the named export for backwards-compat with auth/login
export { getBrowserClient as supabase }

// Server client (API routes and Server Components) — created fresh per request
export function createServerClient(): SupabaseClient {
  const { url, anon } = getEnv()
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (serviceKey) {
    return createClient(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  }
  return createClient(url, anon)
}
