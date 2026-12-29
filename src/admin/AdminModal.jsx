import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import ModalPortal from "../components/ModalPortal.jsx";

export default function AdminModal({
  open,
  onClose,
  title,
  description,
  children,
  size = "lg",
}) {
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <ModalPortal>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center bg-charcoal/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="admin-modal-title"
              className={`flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[1.5rem] bg-paper-light shadow-lift sm:max-h-[88vh] sm:rounded-[1.5rem] ${
                size === "lg" ? "sm:max-w-2xl" : "sm:max-w-md"
              }`}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex shrink-0 items-start justify-between gap-3 border-b border-charcoal/10 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <h3
                    id="admin-modal-title"
                    className="font-heading text-lg font-extrabold leading-tight"
                  >
                    {title}
                  </h3>
                  {description && (
                    <p className="mt-0.5 text-xs text-charcoal-muted">{description}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-charcoal-muted transition-colors hover:bg-charcoal/5 hover:text-charcoal"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                {children}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ModalPortal>
  );
}
