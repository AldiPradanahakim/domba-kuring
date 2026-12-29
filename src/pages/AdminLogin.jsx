import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, LogIn, Mail } from "lucide-react";
import TapButton from "../components/TapButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { LOGO_SRC, SITE_NAME } from "../data/wisataData.js";

export default function AdminLogin() {
  const { isAuthenticated, loading, configured, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from || "/admin";

  useEffect(() => {
    document.title = `Masuk Admin — ${SITE_NAME}`;
    return () => {
      document.title = `${SITE_NAME} — Jurnal Petualangan Sunda di Sumedang`;
    };
  }, []);

  if (!loading && isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }
    setSubmitting(true);
    const result = await signIn(email, password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    navigate(redirectTo, { replace: true });
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-paper px-4 py-10 paper-texture sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-leaf/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-leaf-light/20 blur-3xl"
      />

      <div className="relative min-w-0 w-full max-w-md">
        <Link
          to="/"
          className="mb-5 inline-flex max-w-full items-center gap-1.5 font-heading text-sm font-semibold text-charcoal-muted transition-colors hover:text-leaf"
        >
          <ArrowLeft size={16} aria-hidden="true" className="shrink-0" />
          <span className="break-words">Kembali ke landing page</span>
        </Link>

        <div className="rounded-[1.75rem] border border-charcoal/10 bg-paper-light p-5 shadow-lift sm:p-8">
          <div className="flex items-center gap-3">
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              width="52"
              height="52"
              className="shrink-0 object-contain"
              style={{ width: 52, height: 52 }}
            />
            <div className="min-w-0">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-leaf">
                Panel Pengelola
              </p>
              <h1 className="break-words font-heading text-2xl font-extrabold leading-tight tracking-tight">
                Masuk Admin
              </h1>
            </div>
          </div>

          <p className="mt-4 break-words text-sm leading-relaxed text-charcoal-muted">
            Masuk untuk mengubah konten landing page, harga, fasilitas, cerita, dan paket {SITE_NAME}.
          </p>

          {!configured && (
            <div
              role="alert"
              className="mt-4 break-words rounded-2xl border border-leaf/30 bg-leaf/10 p-4 text-sm leading-relaxed text-charcoal"
            >
              Supabase belum dikonfigurasi. Salin <code>.env.example</code> menjadi{" "}
              <code>.env.local</code>, isi URL dan anon key, lalu jalankan ulang
              aplikasi.
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <label className="block">
              <span className="flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                <Mail size={14} aria-hidden="true" />
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                required
                placeholder="admin@contoh.com"
                className="mt-2 w-full min-w-0 max-w-full rounded-xl border-2 border-charcoal/15 bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-leaf"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                <LockKeyhole size={14} aria-hidden="true" />
                Password
              </span>
              <div className="relative mt-2">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  className="w-full min-w-0 max-w-full rounded-xl border-2 border-charcoal/15 bg-paper px-4 py-3 pr-12 text-sm outline-none transition-colors focus:border-leaf"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-charcoal-muted transition-colors hover:bg-charcoal/5 hover:text-charcoal"
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-brick/30 bg-brick/10 px-4 py-3 text-sm font-medium text-brick-dark"
              >
                {error}
              </p>
            )}

            <TapButton
              type="submit"
              disabled={submitting || !configured}
              className="btn-primary mt-1 w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogIn size={18} aria-hidden="true" />
              {submitting ? "Memeriksa..." : "Masuk ke Dashboard"}
            </TapButton>
          </form>

          <p className="mt-5 text-center text-xs leading-relaxed text-charcoal-muted">
            Lupa password? Atur ulang lewat Supabase Dashboard → Authentication →
            Users.
          </p>
        </div>
      </div>
    </main>
  );
}
