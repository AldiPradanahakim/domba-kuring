import { createClient } from "@supabase/supabase-js";
import { supabaseConfig } from "./supabaseConfig.js";

export { supabaseConfig };

export const supabase = supabaseConfig.isConfigured
  ? createClient(supabaseConfig.url, supabaseConfig.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;

export const STORAGE_BUCKET = "wisata-images";
