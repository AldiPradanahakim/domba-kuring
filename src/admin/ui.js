export const inputClass =
  "w-full rounded-xl border-2 border-charcoal/15 bg-paper px-4 py-2.5 text-sm outline-none transition-colors focus:border-leaf";

export const labelClass =
  "mb-1.5 block font-heading text-xs font-bold uppercase tracking-wider text-charcoal-muted";

export const adminCardClass =
  "rounded-[1.5rem] border border-charcoal/10 bg-paper-light p-5 shadow-card sm:p-6";

export const smallBtn =
  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-heading text-xs font-bold transition-colors";

export const FACILITY_CATEGORIES = ["Petualangan", "Menginap", "Santai", "Umum"];

export const getFileNameFromUrl = (url) => {
  if (!url || typeof url !== "string") return "";
  const clean = url.split("?")[0].split("#")[0];
  const last = clean.split("/").filter(Boolean).pop() ?? "";
  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
};
