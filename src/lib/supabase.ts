import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface AgendaDocument {
  id: string;
  name: string;
  type: string;
  date: string;
  file_url: string | null;
  file_name: string | null;
  created_at: string;
  updated_at: string;
}
