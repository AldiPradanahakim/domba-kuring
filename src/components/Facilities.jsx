import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal.jsx";
import FacilityModal from "./FacilityModal.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { CATEGORIES, formatRupiah } from "../data/wisataData.js";

const FEATURED_IDS = new Set([
  "camping-ground",
  "kolam-renang",
  "sewa-atv",
  "gazebo",
  "mushola-toilet",
]);

function priceLabel(facility) {
  return facility.price != null
    ? formatRupiah(facility.price)
    : facility.priceLabel;
}

function FacilityCard({ facility, onOpen }) {
  const featured = FEATURED_IDS.has(facility.id);
  const cover = facility.images?.[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-paper-light shadow-card ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(facility)}
        className="relative block w-full overflow-hidden text-left"
        aria-label={`Lihat detail ${facility.name}`}
      >
        <div className={`relative overflow-hidden bg-charcoal/5 ${featured ? "aspect-[16/9] sm:aspect-[2/1]" : "aspect-[16/10]"}`}>
          <img
            src={cover?.src}
            alt={cover?.alt ?? facility.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {cover?.illustration && (
            <span className="absolute left-3 top-3 rounded-full bg-charcoal/80 px-2.5 py-1 font-heading text-[9px] font-bold uppercase tracking-widest text-paper backdrop-blur-sm">
              Ilustrasi
            </span>
          )}
          <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-charcoal shadow-sm">
            {facility.category}
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-heading font-extrabold leading-tight tracking-tight ${featured ? "text-xl sm:text-2xl" : "text-lg"}`}>
            {facility.name}
          </h3>
          <div className="shrink-0 text-right">
            <p className="font-heading text-base font-extrabold text-brick sm:text-lg">
              {priceLabel(facility)}
            </p>
            {facility.price != null && (
              <p className="text-[11px] font-medium leading-tight text-charcoal-muted">
                {facility.priceLabel}
              </p>
            )}
          </div>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal-muted">
          {facility.description}
        </p>

        <button
          type="button"
          onClick={() => onOpen(facility)}
          className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full border-2 border-charcoal/80 px-4 py-1.5 font-heading text-xs font-bold text-charcoal transition-colors hover:bg-charcoal hover:text-paper"
        >
          Lihat Detail
          <ArrowUpRight size={14} aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}

export default function Facilities() {
  const { facilities: FACILITIES } = useSiteData();
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [selected, setSelected] = useState(null);
  const prefersReduced = useReducedMotion();

  const visible = useMemo(() => {
    const sorted = [...FACILITIES].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
    if (category === "Semua") return sorted;
    return sorted.filter((item) => item.category === category);
  }, [category, FACILITIES]);

  return (
    <section
      id="fasilitas"
      aria-labelledby="fasilitas-title"
      className="relative bg-paper-light py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Katalog fasilitas</p>
          <h2 id="fasilitas-title" className="section-title mt-2">
            Pilih keseruanmu
          </h2>
          <p className="mt-4 text-charcoal-muted">
            Dari camping dan ATV sampai gazebo untuk bersantai — semua harga
            jujur, tanpa kejutan.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-7">
          <div
            role="tablist"
            aria-label="Filter kategori fasilitas"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-charcoal/10 bg-paper p-1.5 shadow-card sm:inline-flex"
          >
            {CATEGORIES.map((item) => {
              const isActive = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(item)}
                  className={`relative rounded-xl px-4 py-2 font-heading text-sm font-bold transition-colors ${
                    isActive ? "text-paper" : "text-charcoal hover:bg-charcoal/5"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="facility-filter-pill"
                      className="absolute inset-0 rounded-xl bg-brick"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && <Check size={14} aria-hidden="true" className="text-turmeric" />}
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          layout
          className="mt-8 grid auto-rows-auto grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((facility) => (
              <FacilityCard
                key={facility.id}
                facility={facility}
                onOpen={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-10 rounded-2xl bg-paper p-6 text-center text-charcoal-muted">
            Belum ada fasilitas di kategori ini.
          </p>
        )}
      </div>

      {selected && (
        <FacilityModal
          facility={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
