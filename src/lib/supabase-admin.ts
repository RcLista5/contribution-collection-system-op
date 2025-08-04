import { createClient } from '@supabase/supabase-js';

import { CONFIG } from 'src/global-config';

export const supabaseServerClient = createClient(CONFIG.supabase.url, CONFIG.supabase.serviceKey);
