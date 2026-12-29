import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Preloader, {
  PRELOADER_DURATION,
  PRELOADER_REDUCED_DURATION,
} from "../components/Preloader.jsx";
import ScrollProgress from "../components/ScrollProgress.jsx";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Stories from "../components/Stories.jsx";
import Facilities from "../components/Facilities.jsx";
import PaketKalkulator from "../components/PaketKalkulator.jsx";
import Location from "../components/Location.jsx";
import Footer from "../components/Footer.jsx";
import WhatsAppFab from "../components/WhatsAppFab.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { resolveTokens } from "../data/siteContent.js";

export default function LandingPage() {
  const { content, settings } = useSiteData();
  const prefersReduced = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const handleDone = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.title =
      resolveTokens(content.brand.metaTitle, settings) || settings.siteName;
    const description = resolveTokens(content.brand.metaDescription, settings);
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
  }, [content.brand.metaTitle, content.brand.metaDescription, settings]);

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

      <Navbar />

      <main className="min-h-screen">
        <Hero />
        <Stories />
        <Facilities />
        <PaketKalkulator />
        <Location />
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
