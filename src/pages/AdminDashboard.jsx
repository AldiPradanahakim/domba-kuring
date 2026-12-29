import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Building2, ExternalLink, FileText, LayoutDashboard, LogOut, Package, Settings } from "lucide-react";
import TapButton from "../components/TapButton.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useAdminData } from "../admin/useAdminData.js";
import SettingsTab from "../admin/tabs/SettingsTab.jsx";
import FacilitiesTab from "../admin/tabs/FacilitiesTab.jsx";
import StoriesTab from "../admin/tabs/StoriesTab.jsx";
import PackagesTab from "../admin/tabs/PackagesTab.jsx";
import { LOGO_SRC, SITE_NAME } from "../data/wisataData.js";

const TABS = [
  { id: "settings", label: "Pengaturan Umum", Icon: Settings },
  { id: "facilities", label: "Fasilitas & Harga", Icon: Building2 },
  { id: "stories", label: "Cerita", Icon: FileText },
  { id: "packages", label: "Paket", Icon: Package },
];

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("settings");
  const { loading, error, settings, facilities, stories, packages, reload } = useAdminData();

  useEffect(() => {
    document.title = `Admin — ${SITE_NAME}`;
    return () => {
      document.title = `${SITE_NAME} — Jurnal Petualangan Sunda di Sumedang`;
    };
  }, []);

  const handleLogout = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-paper paper-texture">
      <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              width="44"
              height="44"
              className="object-contain"
              style={{ width: 44, height: 44 }}
            />
            <div className="min-w-0">
              <p className="hidden items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-leaf sm:flex">
                <LayoutDashboard size={13} aria-hidden="true" />
                Panel Pengelola
              </p>
              <p className="truncate font-heading text-base font-extrabold leading-tight sm:text-lg">
                {SITE_NAME}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/"
              aria-label="Lihat Situs"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal/15 px-3 py-2 font-heading text-xs font-bold text-charcoal transition-colors hover:bg-charcoal hover:text-paper sm:px-4"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Lihat Situs</span>
            </Link>
            <TapButton type="button" onClick={handleLogout} className="btn bg-charcoal text-paper hover:bg-charcoal-soft !px-3 !py-2.5 text-xs sm:!px-4">
              <LogOut size={15} aria-hidden="true" />
              Logout
            </TapButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              Dashboard Admin
            </h1>
            <p className="mt-1 break-words text-sm text-charcoal-muted">
              Masuk sebagai <span className="font-semibold text-charcoal break-all">{user?.email}</span>
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Menu pengelolaan"
          className="-mx-1 mt-6 flex gap-2 overflow-x-auto rounded-2xl border border-charcoal/10 bg-paper-light p-1.5 px-1 shadow-card sm:mx-0"
        >
          {TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                id={`admin-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`admin-panel-${id}`}
                onClick={() => setActiveTab(id)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 font-heading text-sm font-bold transition-colors ${
                  isActive ? "bg-charcoal text-paper" : "text-charcoal hover:bg-charcoal/5"
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>

        <section
          id={`admin-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`admin-tab-${activeTab}`}
          className="mt-6"
        >
          {loading ? (
            <div className="flex items-center justify-center rounded-[1.5rem] bg-paper-light p-10 shadow-card">
              <span
                aria-hidden="true"
                className="h-9 w-9 animate-spin rounded-full border-4 border-charcoal/15 border-t-leaf"
              />
              <span className="sr-only">Memuat data admin...</span>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-[1.5rem] border border-brick/30 bg-brick/10 p-6 text-sm text-brick-dark"
            >
              <p className="font-semibold">{error}</p>
              <button type="button" onClick={reload} className="btn-outline mt-4 !px-5 !py-2.5">
                Coba Muat Ulang
              </button>
            </div>
          ) : (
            <>
              {activeTab === "settings" && <SettingsTab settings={settings} onSaved={reload} />}
              {activeTab === "facilities" && (
                <FacilitiesTab facilities={facilities} onReload={reload} />
              )}
              {activeTab === "stories" && <StoriesTab stories={stories} onReload={reload} />}
              {activeTab === "packages" && <PackagesTab packages={packages} onReload={reload} />}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
