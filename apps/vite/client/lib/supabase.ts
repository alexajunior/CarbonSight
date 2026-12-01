import { createClient, type SupabaseClient } from "@supabase/supabase-js"

/**
 * Public Supabase credentials only (project URL + anon/publishable key).
 * Set them in apps/vite/.env as VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.
 * Never put a service_role key here — it would be shipped to every browser.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase: SupabaseClient | null = url && anonKey ? createClient(url, anonKey) : null

export const cloudEnabled = Boolean(supabase)
