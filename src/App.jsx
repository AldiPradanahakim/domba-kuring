import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Preloader, {
  PRELOADER_DURATION,
  PRELOADER_REDUCED_DURATION,
} from "./components/Preloader.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Reveal, { RevealGroup, RevealItem } from "./components/Reveal.jsx";
import TapButton from "./components/TapButton.jsx";
import {
  FACILITIES,
  HERO_IMAGE,
  SITE_NAME,
  SITE_GREETING,
  SITE_TAGLINE,
  STORIES,
} from "./data/wisataData.js";

export default function App() {
  const prefersReduced = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const handleDone = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (!loading) return undefined;
    const fallback = window.setTimeout(
      handleDone,
      prefersReduced ? PRELOADER_REDUCED_DURATION + 300 : PRELOADER_DURATION + 500
    );
    return () => window.clearTimeout(fallback);
  }, [loading, handleDone, prefersReduced]);

  return (
    <>
      <ScrollProgress />
      <AnimatePresence>
        {loading && <Preloader key="preloader" onDone={handleDone} />}
      </AnimatePresence>

      <main className="min-h-screen paper-texture">
        <header className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-6">
          <img
            src="/images/LOGO.png"
            alt={SITE_NAME}
            className="h-12 w-12 rounded-full bg-paper-light object-contain p-1"
          />
          <span className="font-heading text-lg font-extrabold">{SITE_NAME}</span>
        </header>

        <Reveal as="section" className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{SITE_GREETING}</p>
            <h1 className="section-title mt-3">{SITE_NAME}</h1>
            <p className="mt-4 max-w-md text-lg text-charcoal-muted">{SITE_TAGLINE}</p>
            <TapButton
              type="button"
              className="btn-primary mt-6"
              onClick={() =>
                document.getElementById("cerita")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Rencanakan Kunjungan
            </TapButton>
          </div>
          <img
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            className="polaroid w-full -rotate-1 rounded-sm object-cover"
          />
        </Reveal>

        <Reveal as="section" id="cerita" className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="section-title">Satu Bukit, Empat Cerita</h2>
          <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STORIES.map((story) => (
              <RevealItem
                key={story.id}
                className="rounded-2xl border border-charcoal/10 bg-paper-light p-5 shadow-card"
              >
                <p className="font-heading text-xs font-bold uppercase tracking-widest text-brick">
                  Babak {story.step}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold">{story.tabTitle}</h3>
                <p className="mt-2 text-sm text-charcoal-muted">{story.content}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>

        <Reveal as="section" className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="section-title">Fasilitas</h2>
          <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.slice(0, 6).map((item) => (
              <RevealItem
                key={item.id}
                className="rounded-2xl bg-paper-light p-5 shadow-card"
              >
                <h3 className="font-heading text-lg font-bold">{item.name}</h3>
                <p className="mt-1 text-sm text-charcoal-muted">{item.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>
      </main>
    </>
  );
}
