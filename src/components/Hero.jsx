import { useMemo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import TapButton from "./TapButton.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { HERO_IMAGE } from "../data/wisataData.js";
import { isSafeUrl } from "../lib/security.js";

function Fireflies() {
  const prefersReduced = useReducedMotion();
  const particles = useMemo(
    () => [
      { left: "8%", top: "22%", size: 5, duration: 7, delay: 0 },
      { left: "18%", top: "64%", size: 4, duration: 9, delay: 0.8 },
      { left: "31%", top: "38%", size: 6, duration: 8, delay: 1.4 },
      { left: "44%", top: "74%", size: 4, duration: 10, delay: 0.4 },
      { left: "57%", top: "26%", size: 5, duration: 7.5, delay: 1.1 },
      { left: "68%", top: "58%", size: 4, duration: 9.5, delay: 0.2 },
      { left: "79%", top: "34%", size: 6, duration: 8.5, delay: 1.8 },
      { left: "90%", top: "68%", size: 4, duration: 7.2, delay: 0.6 },
      { left: "12%", top: "84%", size: 3, duration: 8.8, delay: 1.2 },
      { left: "63%", top: "86%", size: 3, duration: 9.2, delay: 0.9 },
    ],
    []
  );

  if (prefersReduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-turmeric-light"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            boxShadow: "0 0 12px 4px rgba(255,199,107,0.55)",
          }}
          animate={{
            y: [0, -26, -8, -34, 0],
            x: [0, 14, -10, 8, 0],
            opacity: [0.2, 0.95, 0.4, 0.85, 0.2],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function ActivitiesMarquee({ activities, siteName }) {
  const prefersReduced = useReducedMotion();
  const items = useMemo(() => [...activities, ...activities], [activities]);

  return (
    <div
      className="absolute inset-x-0 bottom-0 z-20 overflow-hidden border-y-2 border-charcoal bg-turmeric py-2.5"
      aria-label={`Aktivitas di ${siteName}`}
    >
      <div
        className={`flex w-max items-center gap-8 whitespace-nowrap ${
          prefersReduced ? "" : "animate-marquee"
        }`}
      >
        {items.map((activity, index) => (
          <span
            key={`${activity}-${index}`}
            className="flex items-center gap-8 font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-charcoal sm:text-sm"
            aria-hidden={index >= activities.length}
          >
            {activity}
            <span className="text-charcoal" aria-hidden="true">
              &#10022;
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const { content, settings } = useSiteData();
  const hero = content.hero;
  const heroImageSrc =
    hero.imageSrc && (hero.imageSrc.startsWith("/") || isSafeUrl(hero.imageSrc))
      ? hero.imageSrc
      : HERO_IMAGE.src;
  const activities = hero.activities?.length ? hero.activities : ["Camping"];
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["0%", "14%"]
  );

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="beranda"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#07141E]"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-[114%]"
        style={{ y: backgroundY }}
      >
        <img
          src={heroImageSrc}
          alt=""
          className={`h-full w-full object-cover ${prefersReduced ? "" : "animate-kenburns"}`}
          fetchPriority="high"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#07141E]/80 via-[#07141E]/35 to-charcoal/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(7,20,30,0.75)_100%)]"
      />
      <Fireflies />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-16 sm:px-6 sm:pb-28">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0.1 : 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-turmeric/50 bg-[#07141E]/50 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-turmeric-light backdrop-blur-sm sm:text-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-turmeric" />
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            {hero.titlePrefix}{" "}
            <span className="text-turmeric-light">{hero.titleHighlight}</span>
          </h1>

          <p className="mt-5 max-w-xl font-heading text-lg font-semibold leading-snug text-paper/95 sm:text-xl lg:text-2xl">
            {hero.subtitle}
          </p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <TapButton
              type="button"
              onClick={() => scrollTo("#kalkulator")}
              className="btn-turmeric w-full !px-7 !py-3.5 sm:w-auto"
            >
              {hero.primaryCtaLabel}
            </TapButton>
            <TapButton
              type="button"
              onClick={() => scrollTo("#fasilitas")}
              className="btn w-full border-2 border-white/70 text-white hover:bg-white hover:text-charcoal sm:w-auto"
            >
              {hero.secondaryCtaLabel}
            </TapButton>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-12 z-10 hidden justify-center sm:flex">
        <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.3em] text-paper/50">
          {hero.scrollHint}
        </span>
      </div>

      <ActivitiesMarquee activities={activities} siteName={settings.siteName} />
      <span className="sr-only">{hero.imageAlt}</span>
    </section>
  );
}
