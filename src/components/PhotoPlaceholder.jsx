import { ImageOff } from "lucide-react";

export default function PhotoPlaceholder({ label = "Foto sedang dalam pemeliharaan", className = "", tone = "light" }) {
  const dark = tone === "dark";
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 px-4 text-center ${
        dark ? "bg-charcoal-soft text-paper/70" : "bg-paper-dark text-charcoal-muted"
      } ${className}`}
    >
      <ImageOff size={22} aria-hidden="true" className={dark ? "text-turmeric-light" : "text-leaf"} />
      <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em]">
        {label}
      </span>
    </div>
  );
}
