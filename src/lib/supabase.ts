import type { SupabaseClient } from '@supabase/supabase-js';

import { createClient } from '@supabase/supabase-js';

import { CONFIG } from 'src/global-config';

// ----------------------------------------------------------------------

const isSupabase = CONFIG.auth.method === 'supabase';
console.log("CONFIG.auth.method",CONFIG.auth.method)
const supabaseUrl = CONFIG.supabase.url;
const supabaseKey = CONFIG.supabase.key;
console.log("supabaseUrla",supabaseUrl)
console.log("supabaseKey",supabaseKey)
console.log("isSupabase",isSupabase);
export const supabase = isSupabase
  ? createClient(supabaseUrl, supabaseKey)
  : ({} as SupabaseClient<any, 'public', any>);
