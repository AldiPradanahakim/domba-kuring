import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Reveal from "./Reveal.jsx";
import PhotoPlaceholder from "./PhotoPlaceholder.jsx";
import TapButton from "./TapButton.jsx";
import { useWhatsApp } from "../lib/useWhatsApp.js";
import { CULTURE_HIGHLIGHT } from "../data/wisataData.js";

export default function CultureHighlight() {
  const prefersReduced = useReducedMotion();
  const openWhatsApp = useWhatsApp();
  const primaryImage = CULTURE_HIGHLIGHT.images?.[0];

  return (
    <section
      id="budaya"
      aria-labelledby="budaya-title"
      className="relative overflow-hidden bg-charcoal-soft py-20 text-paper sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-leaf/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-leaf-light/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.22em] text-turmeric-light">
            <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-turmeric-light" />
            {CULTURE_HIGHLIGHT.eyebrow}
          </p>
          <h2
            id="budaya-title"
            className="mt-4 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl"
          >
            {CULTURE_HIGHLIGHT.title}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/75 sm:text-lg">
            {CULTURE_HIGHLIGHT.description}
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-paper/25 bg-paper/5 p-4">
            <span
              aria-hidden="true"
              className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-turmeric-light"
            />
            <p className="text-sm leading-relaxed text-paper/80">
              {CULTURE_HIGHLIGHT.note}
            </p>
          </div>

          <TapButton
            type="button"
            onClick={() => openWhatsApp(CULTURE_HIGHLIGHT.whatsappMessage)}
            className="btn-turmeric mt-7"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {CULTURE_HIGHLIGHT.ctaLabel}
          </TapButton>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <motion.figure
              className="relative overflow-hidden rounded-[1.75rem] border-4 border-paper/10 bg-charcoal-soft shadow-lift"
              animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {primaryImage?.src ? (
                <img
                  src={primaryImage.src}
                  alt={primaryImage.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <PhotoPlaceholder tone="dark" className="aspect-[4/3] w-full" />
              )}
            </motion.figure>

            <div
              aria-hidden="true"
              className="absolute -right-3 -top-5 hidden rounded-2xl border border-turmeric-light/60 bg-turmeric px-4 py-3 text-charcoal shadow-lift sm:block"
            >
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal/75">
                Khas Sunda
              </p>
              <p className="font-heading text-lg font-extrabold">Adu Domba</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
