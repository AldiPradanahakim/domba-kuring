import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Reveal from "./Reveal.jsx";
import TapButton from "./TapButton.jsx";
import { useWhatsApp } from "../lib/useWhatsApp.js";
import { CULTURE_HIGHLIGHT } from "../data/wisataData.js";

export default function CultureHighlight() {
  const prefersReduced = useReducedMotion();
  const openWhatsApp = useWhatsApp();
  const [primaryImage, secondaryImage] = CULTURE_HIGHLIGHT.images;

  return (
    <section
      id="budaya"
      aria-labelledby="budaya-title"
      className="relative overflow-hidden bg-charcoal py-20 text-paper sm:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 paper-texture opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-brick/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-turmeric/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.22em] text-turmeric">
            <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-turmeric" />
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

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-turmeric/25 bg-paper/5 p-4">
            <span
              aria-hidden="true"
              className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-turmeric"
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
              className="relative overflow-hidden rounded-[1.75rem] border-4 border-paper/10 bg-paper/5 shadow-lift"
              animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={primaryImage.src}
                alt={primaryImage.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="absolute left-4 top-4 rounded-full bg-charcoal/80 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-widest text-paper">
                Ilustrasi
              </figcaption>
            </motion.figure>

            <motion.figure
              className="absolute -bottom-8 -left-4 w-36 overflow-hidden rounded-2xl border-4 border-charcoal bg-paper/10 shadow-lift sm:-left-8 sm:w-44"
              initial={prefersReduced ? undefined : { rotate: -6 }}
              animate={prefersReduced ? undefined : { rotate: [-6, -3, -6] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={secondaryImage.src}
                alt={secondaryImage.alt}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </motion.figure>

            <div
              aria-hidden="true"
              className="absolute -right-3 -top-5 hidden rounded-2xl border border-turmeric/40 bg-charcoal px-4 py-3 shadow-lift sm:block"
            >
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-turmeric">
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
