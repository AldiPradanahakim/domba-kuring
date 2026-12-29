import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { supabaseConfig } from "../lib/supabaseConfig.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(supabaseConfig.isConfigured);

  useEffect(() => {
    if (!supabaseConfig.isConfigured) {
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    let subscription;

    import("../lib/supabase.js")
      .then(({ supabase }) => {
        if (cancelled) return;
        supabase.auth.getSession().then(({ data }) => {
          if (cancelled) return;
          setSession(data.session ?? null);
          setLoading(false);
        });
        const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
          setSession(nextSession ?? null);
          setLoading(false);
        });
        subscription = data.subscription;
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      subscription?.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email, password) => {
    if (!supabaseConfig.isConfigured) {
      return { error: "Supabase belum dikonfigurasi. Isi .env.local terlebih dahulu." };
    }
    const { supabase } = await import("../lib/supabase.js");
    const { data, error } = await supabase.auth.signInWithPassword({
      email: String(email ?? "").trim(),
      password: String(password ?? ""),
    });
    if (error) {
      return { error: "Email atau password salah. Silakan coba lagi." };
    }
    setSession(data.session ?? null);
    return { error: null };
  }, []);

  const signOut = useCallback(async () => {
    if (supabaseConfig.isConfigured) {
      const { supabase } = await import("../lib/supabase.js");
      await supabase.auth.signOut();
    }
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      isAuthenticated: Boolean(session),
      loading,
      configured: supabaseConfig.isConfigured,
      signIn,
      signOut,
    }),
    [session, loading, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus dipakai di dalam AuthProvider");
  }
  return context;
}
