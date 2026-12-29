import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TapButton from "../components/TapButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { LOGO_SRC, SITE_NAME } from "../data/wisataData.js";

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  return (
    <main className="min-h-screen bg-paper paper-texture">
      <header className="border-b border-charcoal/10 bg-paper-light">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              width="44"
              height="44"
              className="rounded-full bg-paper object-contain p-1"
              style={{ width: 44, height: 44 }}
            />
            <div>
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-brick">
                Panel Pengelola
              </p>
              <p className="font-heading text-lg font-extrabold leading-tight">
                {SITE_NAME}
              </p>
            </div>
          </div>
          <TapButton type="button" onClick={handleLogout} className="btn-outline !px-4 !py-2.5">
            <LogOut size={16} aria-hidden="true" />
            Logout
          </TapButton>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-sm text-charcoal-muted">
          Masuk sebagai <span className="font-semibold text-charcoal">{user?.email}</span>.
        </p>
        <div className="mt-6 rounded-2xl border border-charcoal/10 bg-paper-light p-6 shadow-card">
          <h1 className="font-heading text-2xl font-extrabold">Dashboard Admin</h1>
          <p className="mt-2 text-sm text-charcoal-muted">
            Pengelolaan konten akan tersedia di sini.
          </p>
        </div>
      </section>
    </main>
  );
}
