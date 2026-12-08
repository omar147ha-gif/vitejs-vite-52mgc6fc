import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://lzftaxqhwtbynwbjtuza.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_y2XiWbBRMNdlJ_vYxI-6IQ_Buxyaimg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
