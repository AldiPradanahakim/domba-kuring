import { createContext, useContext, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

const ConfirmContext = createContext(null);

export function ConfirmProvider({ children }) {
  const [request, setRequest] = useState(null);

  const confirm = (options) =>
    new Promise((resolve) => {
      setRequest({ ...options, resolve });
    });

  const close = (result) => {
    request?.resolve(result);
    setRequest(null);
  };

  const value = useMemo(() => ({ confirm }), []);

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {request && (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => close(false)}
            role="presentation"
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="confirm-title"
              aria-describedby="confirm-desc"
              className="w-full max-w-sm rounded-[1.5rem] bg-paper-light p-6 shadow-lift"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brick/15 text-brick">
                <AlertTriangle size={22} aria-hidden="true" />
              </span>
              <h2 id="confirm-title" className="mt-4 font-heading text-xl font-extrabold">
                {request.title ?? "Yakin lanjutkan?"}
              </h2>
              <p id="confirm-desc" className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                {request.message}
              </p>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => close(false)}
                  className="btn-outline !px-5 !py-2.5"
                >
                  {request.cancelLabel ?? "Batal"}
                </button>
                <button
                  type="button"
                  onClick={() => close(true)}
                  className="btn bg-brick text-paper hover:bg-brick-dark !px-5 !py-2.5"
                >
                  {request.confirmLabel ?? "Ya, lanjutkan"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error("useConfirm harus dipakai di dalam ConfirmProvider");
  }
  return context;
}
