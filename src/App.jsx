import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Preloader, {
  PRELOADER_DURATION,
  PRELOADER_REDUCED_DURATION,
} from "./components/Preloader.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Stories from "./components/Stories.jsx";
import CultureHighlight from "./components/CultureHighlight.jsx";
import Facilities from "./components/Facilities.jsx";
import PaketKalkulator from "./components/PaketKalkulator.jsx";
import Location from "./components/Location.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFab from "./components/WhatsAppFab.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";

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
    <ToastProvider>
      <ScrollProgress />
      <AnimatePresence>
        {loading && <Preloader key="preloader" onDone={handleDone} />}
      </AnimatePresence>

      <Navbar />

      <main className="min-h-screen paper-texture">
        <Hero />

        <Stories />

        <CultureHighlight />

        <Facilities />

        <PaketKalkulator />

        <Location />
      </main>

      <Footer />
      <WhatsAppFab />
    </ToastProvider>
  );
}
