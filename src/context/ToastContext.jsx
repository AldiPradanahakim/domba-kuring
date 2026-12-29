import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { isSafeUrl } from "../lib/security.js";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, options = {}) => {
      if (!message) return;
      const id = nextId.current;
      nextId.current += 1;
      const duration = options.duration ?? 5000;
      setToasts((current) => [
        ...current.slice(-2),
        { id, message, links: options.links ?? [] },
      ]);
      if (duration > 0) {
        window.setTimeout(() => dismissToast(id), duration);
      }
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({ showToast, dismissToast }),
    [showToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex flex-col items-center gap-2 px-4 sm:bottom-8"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto w-full max-w-md rounded-2xl border border-turmeric/40 bg-charcoal-soft p-4 text-paper shadow-lift"
              role="status"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-turmeric-light"
                />
                <p className="flex-1 text-sm leading-relaxed">{toast.message}</p>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  className="rounded-full p-1 text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper"
                  aria-label="Tutup notifikasi"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              {toast.links.filter((link) => isSafeUrl(link.href)).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2 pl-5">
                  {toast.links
                    .filter((link) => isSafeUrl(link.href))
                    .map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-paper/25 px-3 py-1.5 font-heading text-xs font-semibold text-turmeric-light transition-colors hover:bg-paper/10"
                      >
                        {link.label}
                      </a>
                    ))}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast harus dipakai di dalam ToastProvider");
  }
  return context;
}
