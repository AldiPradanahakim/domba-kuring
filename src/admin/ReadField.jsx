import { labelClass } from "./ui.js";

export default function ReadField({ label, value, children, className = "" }) {
  return (
    <div className={`block ${className}`}>
      <span className={labelClass}>{label}</span>
      {children ?? (
        <p className="whitespace-pre-wrap break-words rounded-xl border border-charcoal/10 bg-paper px-4 py-2.5 text-sm text-charcoal">
          {value ? value : <span className="text-charcoal-muted">Belum diatur</span>}
        </p>
      )}
    </div>
  );
}
