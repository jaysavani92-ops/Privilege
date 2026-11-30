import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

export const isSupabaseConfigured = () => {
  return (
    Boolean(supabaseUrl) &&
    Boolean(supabaseAnonKey) &&
    !supabaseUrl.includes('placeholder') &&
    !supabaseAnonKey.includes('placeholder')
  )
}

let supabaseClient = null
let supabaseAdminClient = null

if (isSupabaseConfigured()) {
  try {
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey)
    if (supabaseServiceKey && !supabaseServiceKey.includes('placeholder')) {
      supabaseAdminClient = createClient(supabaseUrl, supabaseServiceKey)
    }
    console.log('✅ Supabase Client initialized successfully')
  } catch (err) {
    console.warn('⚠️ Failed to initialize Supabase client:', err.message)
  }
} else {
  console.info('ℹ️ Supabase credentials not set or using placeholders. Running with built-in in-memory fallback.')
}

export const getSupabase = () => supabaseClient
export const getSupabaseAdmin = () => supabaseAdminClient || supabaseClient
