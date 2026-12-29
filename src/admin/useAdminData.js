import { useCallback, useEffect, useState } from "react";
import { supabaseConfig } from "../lib/supabaseConfig.js";

const initialState = {
  loading: true,
  error: "",
  settings: null,
  facilities: [],
  stories: [],
  packages: [],
};

export function useAdminData() {
  const [state, setState] = useState(initialState);

  const reload = useCallback(async () => {
    if (!supabaseConfig.isConfigured) {
      setState({
        ...initialState,
        loading: false,
        error: "Supabase belum dikonfigurasi. Isi .env.local lalu jalankan ulang aplikasi.",
      });
      return;
    }

    setState((current) => ({ ...current, loading: true, error: "" }));

    try {
      const { supabase } = await import("../lib/supabase.js");
      const [settingsRes, facilitiesRes, storiesRes, packagesRes] = await Promise.all([
        supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
        supabase.from("facilities").select("*").order("sort_order", { ascending: true }),
        supabase.from("stories").select("*").order("step_order", { ascending: true }),
        supabase.from("packages").select("*").order("sort_order", { ascending: true }),
      ]);

      const firstError =
        facilitiesRes.error || storiesRes.error || packagesRes.error || settingsRes.error;

      if (firstError) {
        setState((current) => ({
          ...current,
          loading: false,
          error: `Gagal memuat data: ${firstError.message}`,
        }));
        return;
      }

      setState({
        loading: false,
        error: "",
        settings: settingsRes.data,
        facilities: facilitiesRes.data ?? [],
        stories: storiesRes.data ?? [],
        packages: packagesRes.data ?? [],
      });
    } catch (error) {
      setState((current) => ({
        ...current,
        loading: false,
        error: `Gagal memuat data: ${error?.message ?? "kesalahan tidak diketahui"}`,
      }));
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { ...state, reload };
}
