// cafesaas/app/lib/supabase.ts

// cafesaas/app/lib/supabase.ts

import { createBrowserClient } from '@supabase/ssr'
import { createClient } from '@supabase/supabase-js'

// Validate environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Check if required environment variables are present
if (!supabaseUrl || !anonKey) {
  console.warn(
    'Supabase environment variables are missing. ' +
    'Please check your .env.local file. ' +
    'Using placeholder values for development.'
  )
}

// Client-side client with cookie auth
export const supabase = createBrowserClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  anonKey || 'placeholder-anon-key'
)

// Admin client (for server-side) - only create if we have the service role key
export const supabaseAdmin = serviceRoleKey 
  ? createClient(supabaseUrl || 'https://placeholder.supabase.co', serviceRoleKey)
  : null

// Helper function to check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return !!(supabaseUrl && anonKey && serviceRoleKey)
}

// Helper function to get admin client with error handling
export const getSupabaseAdmin = () => {
  if (!supabaseAdmin) {
    throw new Error(
      'Supabase service role key is not configured. ' +
      'Please check your SUPABASE_SERVICE_ROLE_KEY environment variable.'
    )
  }
  return supabaseAdmin
}