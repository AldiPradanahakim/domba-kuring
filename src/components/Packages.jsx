import { motion, useReducedMotion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Reveal from "./Reveal.jsx";
import TapButton from "./TapButton.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { formatRupiah } from "../data/wisataData.js";

export default function Packages({ onSelectPackage }) {
  const { packages: PACKAGES } = useSiteData();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="paket"
      aria-labelledby="paket-title"
      className="relative overflow-hidden bg-paper py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-leaf/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Paket hemat</p>
          <h2 id="paket-title" className="section-title mt-2">
            Liburan seru, dompet tetap aman
          </h2>
          <p className="mt-4 text-charcoal-muted">
            Pilih paket yang paling pas. Jumlah item otomatis masuk ke
            kalkulator di bawah.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-5 md:grid-cols-3 md:items-stretch">
          {PACKAGES.map((pkg, index) => (
            <Reveal key={pkg.id} delay={index * 0.08} className="h-full">
              <motion.article
                whileHover={prefersReduced ? undefined : { y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`relative flex h-full flex-col rounded-[1.75rem] border p-6 shadow-card sm:p-7 ${
                    pkg.popular
                    ? "border-leaf-dark bg-leaf-dark text-paper"
                    : "border-charcoal/10 bg-paper-light text-charcoal"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 right-5 inline-flex items-center gap-1.5 rounded-full bg-turmeric px-3 py-1 font-heading text-[11px] font-extrabold uppercase tracking-wider text-charcoal shadow-card">
                    <Sparkles size={13} aria-hidden="true" />
                    Paling laris
                  </span>
                )}

                <h3 className="font-heading text-2xl font-extrabold leading-tight tracking-tight">
                  {pkg.name}
                </h3>
                <p
                  className={`mt-2 min-h-[3rem] text-sm leading-relaxed ${
                    pkg.popular ? "text-paper/70" : "text-charcoal-muted"
                  }`}
                >
                  {pkg.description}
                </p>

                <div
                  className={`mt-5 flex items-end gap-1.5 border-t-2 border-dashed pt-4 ${
                    pkg.popular ? "border-paper/20" : "border-charcoal/15"
                  }`}
                >
                  <span
                    className={`font-heading text-3xl font-extrabold tracking-tight sm:text-4xl ${
                      pkg.popular ? "text-turmeric-light" : "text-leaf"
                    }`}
                  >
                    {formatRupiah(pkg.totalPrice)}
                  </span>
                  <span
                    className={`pb-1 text-xs font-medium ${
                      pkg.popular ? "text-paper/60" : "text-charcoal-muted"
                    }`}
                  >
                    / paket
                  </span>
                </div>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          pkg.popular ? "bg-turmeric-light text-charcoal" : "bg-leaf/15 text-leaf"
                        }`}
                      >
                        <Check size={12} aria-hidden="true" strokeWidth={3} />
                      </span>
                      <span className={pkg.popular ? "text-paper/90" : "text-charcoal"}>{item}</span>
                    </li>
                  ))}
                </ul>

                <TapButton
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`mt-6 w-full ${
                    pkg.popular ? "btn-turmeric" : "btn-primary"
                  }`}
                >
                  Pilih paket ini
                </TapButton>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
