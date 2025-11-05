import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://cvgkfmywfryqmhlizfdo.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN2Z2tmbXl3ZnJ5cW1obGl6ZmRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxODc2NzYsImV4cCI6MjA3Nzc2MzY3Nn0.G_2yz0Wt079qbTZNV8gH6qKX75ss6r4r-BDkmf3bZFM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

