import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Search, X } from "lucide-react";
import Reveal from "./Reveal.jsx";
import FacilityModal from "./FacilityModal.jsx";
import PhotoPlaceholder from "./PhotoPlaceholder.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { CATEGORIES, formatRupiah } from "../data/wisataData.js";

function priceLabel(facility) {
  return facility.price != null
    ? formatRupiah(facility.price)
    : facility.priceLabel;
}

function FacilityCard({ facility, onOpen, detailLabel, photoLabel }) {
  const cover = facility.images?.[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-paper-light shadow-card"
    >
      <button
        type="button"
        onClick={() => onOpen(facility)}
        className="relative block w-full overflow-hidden text-left"
        aria-label={`Lihat detail ${facility.name}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-paper-dark">
          {cover?.src ? (
            <img
              src={cover.src}
              alt={cover.alt ?? facility.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <PhotoPlaceholder className="h-full w-full" label={photoLabel} />
          )}
          <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-charcoal shadow-sm">
            {facility.category}
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-extrabold leading-tight tracking-tight">
            {facility.name}
          </h3>
          <div className="shrink-0 text-right">
            <p className="font-heading text-base font-extrabold text-leaf sm:text-lg">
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

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() => onOpen(facility)}
            className="inline-flex items-center gap-1.5 self-start rounded-full border-2 border-charcoal/80 px-4 py-1.5 font-heading text-xs font-bold text-charcoal transition-colors hover:bg-charcoal hover:text-paper"
          >
            {detailLabel}
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Facilities() {
  const { facilities: FACILITIES, content } = useSiteData();
  const copy = content.facilities;
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const prefersReduced = useReducedMotion();
  const trimmedQuery = query.trim();

  const visible = useMemo(() => {
    const sorted = [...FACILITIES].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
    const term = query.trim().toLowerCase();
    return sorted.filter((item) => {
      if (category !== "Semua" && item.category !== category) return false;
      if (!term) return true;
      return [item.name, item.category, item.description, item.priceLabel].some(
        (value) => String(value ?? "").toLowerCase().includes(term)
      );
    });
  }, [category, FACILITIES, query]);

  return (
    <section
      id="fasilitas"
      aria-labelledby="fasilitas-title"
      className="relative bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="fasilitas-title" className="section-title mt-2">
            {copy.title}
          </h2>
          <p className="mt-4 text-charcoal-muted">{copy.description}</p>
        </Reveal>

        <Reveal delay={0.08} className="mt-7">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter kategori fasilitas"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-charcoal/10 bg-paper-light p-1.5 shadow-card sm:inline-flex"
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
                    isActive ? "text-white" : "text-charcoal hover:bg-charcoal/5"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="facility-filter-pill"
                      className="absolute inset-0 rounded-xl bg-charcoal-soft"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && <Check size={14} aria-hidden="true" className="text-turmeric-light" />}
                    {item}
                  </span>
                </button>
              );
            })}
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label="Cari fasilitas"
                className="w-full rounded-full border-2 border-charcoal/10 bg-paper-light py-2.5 pl-10 pr-10 text-sm shadow-card outline-none transition-colors placeholder:text-charcoal-muted focus:border-leaf"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Hapus pencarian fasilitas"
                  className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-charcoal-muted transition-colors hover:bg-charcoal/10 hover:text-charcoal"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {trimmedQuery && (
          <p role="status" className="mt-5 text-sm text-charcoal-muted">
            {visible.length} fasilitas ditemukan untuk &ldquo;{trimmedQuery}&rdquo;.
          </p>
        )}

        <motion.div
          layout
          className="mt-8 grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((facility) => (
              <FacilityCard
                key={facility.id}
                facility={facility}
                onOpen={setSelected}
                detailLabel={copy.detailLabel}
                photoLabel={content.facilityModal.photoLabel}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-10 rounded-2xl bg-paper-light p-6 text-center text-charcoal-muted">
            {trimmedQuery ? copy.emptySearchText : copy.emptyCategoryText}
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
