import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useWhatsApp } from "../lib/useWhatsApp.js";
import { useSiteData } from "../context/SiteDataContext.jsx";

export default function WhatsAppFab() {
  const { content, settings } = useSiteData();
  const prefersReduced = useReducedMotion();
  const openWhatsApp = useWhatsApp();

  return (
    <motion.button
      type="button"
      onClick={() => openWhatsApp(content.fab.message)}
      aria-label={`Hubungi ${settings.siteName} via WhatsApp`}
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.94 }}
      whileHover={{ y: -3 }}
      className="group fixed bottom-5 right-5 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-paper shadow-lift sm:bottom-7 sm:right-7 lg:h-auto lg:w-auto lg:rounded-full lg:px-5 lg:py-3.5"
    >
      {!prefersReduced && (
        <>
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-leaf"
            animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-leaf"
            animate={{ scale: [1, 1.45], opacity: [0.4, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
          />
        </>
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        <MessageCircle size={24} aria-hidden="true" />
        <span className="hidden font-heading text-sm font-bold lg:inline">
          {content.fab.label}
        </span>
      </span>
    </motion.button>
  );
}
