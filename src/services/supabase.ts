import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://wnesjhtnajyvpplbikvd.supabase.co';
const supabasePublicKey = import.meta.env.VITE_SUPABASE_PUBLIC_KEY || 'your-public-key';

export const supabase = createClient(supabaseUrl, supabasePublicKey);