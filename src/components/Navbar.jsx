import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import TapButton from "./TapButton.jsx";
import { useWhatsApp } from "../lib/useWhatsApp.js";
import { LOGO_SRC, NAV_LINKS, SITE_NAME } from "../data/wisataData.js";

const MENU_ID = "mobile-nav-menu";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const openWhatsApp = useWhatsApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleWhatsApp = () => {
    setOpen(false);
    openWhatsApp(
      "Halo Bukit Domba Kuring, saya ingin bertanya tentang kunjungan ke Bukit Domba Kuring."
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-charcoal/10 bg-paper/95 shadow-card backdrop-blur-md"
          : "border-transparent bg-paper/80 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <a
          href="#beranda"
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${SITE_NAME} — kembali ke atas`}
          onClick={() => setOpen(false)}
        >
          <img
            src={LOGO_SRC}
            alt=""
            aria-hidden="true"
            width="44"
            height="44"
            className="h-11 w-11 rounded-full bg-paper-light object-contain p-0.5"
          />
          <span className="font-heading text-base font-extrabold leading-tight tracking-tight sm:text-lg">
            Bukit Domba <span className="text-brick">Kuring</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 font-heading text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal/5 hover:text-brick"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <TapButton
            type="button"
            onClick={handleWhatsApp}
            className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
          >
            Pesan via WA
          </TapButton>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-charcoal/15 text-charcoal transition-colors hover:bg-charcoal/5 lg:hidden"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id={MENU_ID}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-charcoal/10 bg-paper lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-heading text-base font-semibold text-charcoal transition-colors hover:bg-charcoal/5 hover:text-brick"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <TapButton
                  type="button"
                  onClick={handleWhatsApp}
                  className="btn-primary w-full"
                >
                  Pesan via WA
                </TapButton>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
