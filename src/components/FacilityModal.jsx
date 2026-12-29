import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import ModalPortal from "./ModalPortal.jsx";
import PhotoPlaceholder from "./PhotoPlaceholder.jsx";
import TapButton from "./TapButton.jsx";
import { useWhatsApp } from "../lib/useWhatsApp.js";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { formatRupiah, sanitizeText } from "../data/wisataData.js";

const SWIPE_THRESHOLD = 48;

export default function FacilityModal({ facility, onClose }) {
  const { content, settings } = useSiteData();
  const copy = content.facilityModal;
  const imageCount = facility?.images?.length ?? 0;
  const [index, setIndex] = useState(0);
  const [dragStartX, setDragStartX] = useState(null);
  const closeButtonRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const openWhatsApp = useWhatsApp();
  const lastFocusRef = useRef(null);

  useEffect(() => {
    setIndex(0);
  }, [facility?.id]);

  useEffect(() => {
    if (!facility) return undefined;
    lastFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && imageCount > 1) {
        setIndex((current) => (current + 1) % imageCount);
      } else if (event.key === "ArrowLeft" && imageCount > 1) {
        setIndex((current) => (current - 1 + imageCount) % imageCount);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (lastFocusRef.current instanceof HTMLElement) {
        lastFocusRef.current.focus();
      }
    };
  }, [facility, imageCount, onClose]);

  const goPrev = useCallback(() => {
    setIndex((current) => (current - 1 + imageCount) % imageCount);
  }, [imageCount]);

  const goNext = useCallback(() => {
    setIndex((current) => (current + 1) % imageCount);
  }, [imageCount]);

  if (!facility) return null;

  const images = facility.images ?? [];
  const activeImage = images[index] ?? images[0];
  const priceText =
    facility.price != null
      ? `${formatRupiah(facility.price)} ${facility.priceLabel}`
      : facility.priceLabel;

  const handleWhatsApp = () => {
    const safeName = sanitizeText(facility.name, 60);
    const message = `Halo ${settings.siteName}, saya ingin bertanya tentang ${safeName}${
      facility.price != null
        ? ` (${formatRupiah(facility.price)} ${sanitizeText(facility.priceLabel, 40)})`
        : ` (${sanitizeText(facility.priceLabel, 40)})`
    }. Apakah tersedia?`;
    openWhatsApp(message);
  };

  const handlePointerDown = (event) => {
    if (imageCount <= 1 || event.pointerType === "mouse") return;
    setDragStartX(event.clientX);
  };

  const handlePointerUp = (event) => {
    if (dragStartX == null || imageCount <= 1) return;
    const deltaX = event.clientX - dragStartX;
    setDragStartX(null);
    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
    if (deltaX < 0) goNext();
    else goPrev();
  };

  const slide = prefersReduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -24 },
      };

  return (
    <ModalPortal>
      <AnimatePresence>
        <motion.div
          key="facility-modal-overlay"
          className="fixed inset-0 z-[80] flex items-end justify-center bg-charcoal/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.25 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="facility-modal-title"
            className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] bg-paper-light shadow-lift sm:rounded-[2rem]"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 60, scale: 0.97 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.97 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup detail fasilitas"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/85 text-paper shadow-card transition-colors hover:bg-turmeric hover:text-charcoal"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="overflow-hidden">
              <div className="p-3 pb-0 sm:p-4 sm:pb-0">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-charcoal/5">
                  <div
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={() => setDragStartX(null)}
                    style={{ touchAction: "pan-y" }}
                  >
                    {activeImage?.src ? (
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                          key={`${facility.id}-${index}`}
                          src={activeImage.src}
                          alt={activeImage.alt ?? facility.name}
                          className="aspect-[16/10] max-h-[42dvh] w-full select-none object-cover sm:aspect-[16/9] sm:max-h-[46dvh]"
                          draggable={false}
                          loading="lazy"
                          {...slide}
                          transition={{ duration: prefersReduced ? 0.05 : 0.3, ease: "easeOut" }}
                        />
                      </AnimatePresence>
                    ) : (
                      <PhotoPlaceholder
                        className="aspect-[16/10] max-h-[42dvh] w-full sm:aspect-[16/9] sm:max-h-[46dvh]"
                        label={copy.photoLabel}
                      />
                    )}
                  </div>

                  {imageCount > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Foto sebelumnya"
                        className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-charcoal shadow-card transition-transform hover:scale-105 active:scale-95"
                      >
                        <ChevronLeft size={22} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Foto berikutnya"
                        className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-charcoal shadow-card transition-transform hover:scale-105 active:scale-95"
                      >
                        <ChevronRight size={22} aria-hidden="true" />
                      </button>
                      <span className="absolute bottom-3 right-3 rounded-full bg-turmeric px-3 py-1 font-heading text-xs font-bold text-charcoal">
                        {index + 1}/{imageCount}
                      </span>
                    </>
                  )}
                </div>

                {imageCount > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {images.map((image, thumbIndex) => (
                      <button
                        key={`${image.src}-${thumbIndex}`}
                        type="button"
                        onClick={() => setIndex(thumbIndex)}
                        aria-label={`Tampilkan foto ${thumbIndex + 1} dari ${imageCount}`}
                        aria-current={thumbIndex === index}
                        className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                          thumbIndex === index
                            ? "border-leaf opacity-100"
                            : "border-transparent opacity-60 hover:opacity-90"
                        }`}
                      >
                        <img
                          src={image.src}
                          alt=""
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-5 pt-4 sm:p-6 sm:pt-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-leaf">
                      {facility.category}
                    </p>
                    <h3
                      id="facility-modal-title"
                      className="mt-1 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl"
                    >
                      {facility.name}
                    </h3>
                  </div>
                  <div className="rounded-2xl bg-leaf px-4 py-2 text-right text-white">
                    <p className="font-heading text-lg font-extrabold leading-none">
                      {facility.price != null ? formatRupiah(facility.price) : facility.priceLabel}
                    </p>
                    {facility.price != null && (
                      <p className="mt-1 text-xs font-medium text-white/80">
                        {facility.priceLabel}
                      </p>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                  {facility.description}
                </p>
                <p className="sr-only">{priceText}</p>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <TapButton
                    type="button"
                    onClick={handleWhatsApp}
                    className="btn-primary w-full sm:w-auto"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    {copy.orderLabel}
                  </TapButton>
                  <TapButton type="button" onClick={onClose} className="btn-outline w-full sm:w-auto">
                    {copy.closeLabel}
                  </TapButton>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </ModalPortal>
  );
}
