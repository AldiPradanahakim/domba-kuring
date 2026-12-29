import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal.jsx";
import PhotoPlaceholder from "./PhotoPlaceholder.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";

export default function Stories() {
  const { stories: STORIES, content } = useSiteData();
  const copy = content.stories;
  const [activeId, setActiveId] = useState(STORIES[0].id);
  const prefersReduced = useReducedMotion();
  const active = STORIES.find((story) => story.id === activeId) ?? STORIES[0];
  const activeKey = active.id;

  const handleTabKeyDown = (event, index) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") {
      return;
    }
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % STORIES.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + STORIES.length) % STORIES.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = STORIES.length - 1;
    const nextStory = STORIES[nextIndex];
    setActiveId(nextStory.id);
    document.getElementById(`tab-${nextStory.id}`)?.focus();
  };

  return (
    <section
      id="cerita"
      aria-labelledby="cerita-title"
      className="relative overflow-hidden bg-charcoal py-20 text-paper sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-leaf/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow !text-turmeric-light">{copy.eyebrow}</p>
          <h2 id="cerita-title" className="section-title mt-2">
            {copy.title}
          </h2>
          <p className="mt-4 text-paper/75">{copy.description}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <div
            role="tablist"
            aria-label="Empat cerita Bukit Domba Kuring"
            className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-charcoal-soft p-1.5 shadow-card sm:inline-flex"
          >
            {STORIES.map((story, index) => {
              const isActive = story.id === activeKey;
              return (
                <button
                  key={story.id}
                  id={`tab-${story.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${story.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  onClick={() => setActiveId(story.id)}
                  className={`relative rounded-xl px-4 py-2.5 font-heading text-sm font-bold transition-colors sm:px-5 ${
                    isActive
                      ? "text-charcoal"
                      : "border border-white/15 text-paper/80 hover:border-white/30 hover:bg-white/10 hover:text-paper"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="story-tab-pill"
                      className="absolute inset-0 rounded-xl bg-turmeric"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && <Check size={14} aria-hidden="true" className="text-charcoal" />}
                    {story.tabTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-8">
          <div
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-charcoal shadow-lift"
          >
            <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                key={activeKey}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: prefersReduced ? 0.1 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-0 lg:grid-cols-2"
              >
                <div className="relative p-3 sm:p-5">
                  <div className="relative overflow-hidden rounded-3xl border-4 border-paper-light bg-charcoal-soft">
                    {active.image?.src ? (
                      <motion.img
                        src={active.image.src}
                        alt={active.image.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                        initial={prefersReduced ? undefined : { scale: 1.06 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : (
                      <PhotoPlaceholder
                        className="aspect-[4/3] w-full"
                        label={content.facilityModal.photoLabel}
                      />
                    )}
                    <span className="absolute bottom-4 left-4 rounded-full bg-turmeric px-3.5 py-1.5 font-heading text-xs font-extrabold text-charcoal">
                      Babak {active.step} / {STORIES.length}
                    </span>
                  </div>
                </div>

                <div className="p-6 pb-8 sm:p-10 sm:pt-8">
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-turmeric-light">
                    {active.tabTitle}
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-tight text-turmeric sm:text-3xl lg:text-4xl">
                    {active.headline}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-paper/75 sm:text-lg">
                    {active.content}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-2" role="presentation">
                    {STORIES.map((story) => (
                      <button
                        key={story.id}
                        type="button"
                        tabIndex={-1}
                        aria-label={`Lihat babak ${story.tabTitle}`}
                        onClick={() => setActiveId(story.id)}
                        className={`h-2 rounded-full transition-all ${
                          story.id === activeKey
                            ? "w-8 bg-turmeric"
                            : "w-2 bg-paper/20 hover:bg-paper/40"
                        }`}
                      />
                    ))}
                  </div>
                  <a
                    href="#fasilitas"
                    className="mt-7 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-turmeric-light hover:underline"
                  >
                    {copy.ctaLabel}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
