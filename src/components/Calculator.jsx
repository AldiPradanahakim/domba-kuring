import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, MessageCircle, Minus, Plus, ReceiptText, RotateCcw, User } from "lucide-react";
import Reveal from "./Reveal.jsx";
import TapButton from "./TapButton.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { useWhatsApp } from "../lib/useWhatsApp.js";
import {
  MAX_CALCULATOR_QTY,
  buildOrderMessage,
  formatRupiah,
  sanitizeText,
} from "../data/wisataData.js";

const emptyQuantities = (items) =>
  items.reduce((acc, item) => {
    acc[item.key] = 0;
    return acc;
  }, {});

export default function Calculator({ preset, presetToken }) {
  const { calculatorItems: CALCULATOR_ITEMS } = useSiteData();
  const [quantities, setQuantities] = useState(() => emptyQuantities(CALCULATOR_ITEMS));
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [highlighted, setHighlighted] = useState(false);
  const prefersReduced = useReducedMotion();
  const openWhatsApp = useWhatsApp();

  useEffect(() => {
    if (!preset) return;
    setQuantities({ ...emptyQuantities(CALCULATOR_ITEMS), ...preset });
    setHighlighted(true);
    const timer = window.setTimeout(() => setHighlighted(false), 1600);
    return () => window.clearTimeout(timer);
  }, [preset, presetToken, CALCULATOR_ITEMS]);

  const setQuantity = useCallback((key, nextValue) => {
    const clamped = Math.max(0, Math.min(MAX_CALCULATOR_QTY, nextValue));
    setQuantities((current) => ({ ...current, [key]: clamped }));
  }, []);

  const selectedItems = useMemo(
    () =>
      CALCULATOR_ITEMS.filter((item) => quantities[item.key] > 0).map((item) => ({
        key: item.key,
        label: item.label,
        unit: item.unit,
        price: item.price,
        qty: quantities[item.key],
        subtotal: item.price * quantities[item.key],
      })),
    [quantities]
  );

  const total = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.subtotal, 0),
    [selectedItems]
  );

  const totalQty = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.qty, 0),
    [selectedItems]
  );

  const resetAll = () => {
    setQuantities(emptyQuantities(CALCULATOR_ITEMS));
    setName("");
    setDate("");
  };

  const handleSend = () => {
    const message = buildOrderMessage({
      name: sanitizeText(name),
      date: sanitizeText(date, 40),
      items: selectedItems,
      total,
    });
    openWhatsApp(message);
  };

  return (
    <section
      id="kalkulator"
      aria-labelledby="kalkulator-title"
      className="relative bg-paper-dark py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Kalkulator biaya</p>
          <h2 id="kalkulator-title" className="section-title mt-2">
            Hitung biaya liburanmu
          </h2>
          <p className="mt-4 text-charcoal-muted">
            Atur jumlah item di bawah, lalu kirim rincian otomatis lewat
            WhatsApp. Estimasi ini belum termasuk Villa dan Jeep.
          </p>
        </Reveal>

        <div className="mt-9 grid items-start gap-6 lg:grid-cols-[1.45fr_0.9fr]">
          <Reveal delay={0.05}>
            <div className="overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-paper-light shadow-card">
              <ul className="divide-y divide-charcoal/10">
                {CALCULATOR_ITEMS.map((item) => {
                  const qty = quantities[item.key] ?? 0;
                  const atMax = qty >= MAX_CALCULATOR_QTY;
                  return (
                    <li
                      key={item.key}
                      className={`flex items-center gap-3 p-4 transition-colors sm:gap-4 sm:px-6 ${
                        qty > 0 ? "bg-turmeric/10" : ""
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-heading text-sm font-bold leading-tight sm:text-base">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs text-charcoal-muted sm:text-sm">
                          {formatRupiah(item.price)} {item.unit}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2" aria-label={`Jumlah ${item.label}`}>
                        <button
                          type="button"
                          onClick={() => setQuantity(item.key, qty - 1)}
                          disabled={qty === 0}
                          aria-label={`Kurangi ${item.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-charcoal/15 text-charcoal transition-colors hover:border-charcoal disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Minus size={16} aria-hidden="true" />
                        </button>
                        <span
                          className="w-8 text-center font-heading text-base font-extrabold tabular-nums"
                          aria-live="polite"
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(item.key, qty + 1)}
                          disabled={atMax}
                          aria-label={`Tambah ${item.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-paper transition-colors hover:bg-leaf-dark disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="grid gap-4 border-t border-charcoal/10 bg-paper-light p-4 sm:grid-cols-2 sm:p-6">
                <label className="block">
                  <span className="flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                    <User size={14} aria-hidden="true" />
                    Nama pengunjung <span className="font-body normal-case tracking-normal text-charcoal/50">(opsional)</span>
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value.slice(0, 60))}
                    maxLength={60}
                    autoComplete="name"
                    placeholder="Contoh: Asep"
                    className="mt-2 w-full rounded-xl border-2 border-charcoal/15 bg-paper px-4 py-2.5 text-sm outline-none transition-colors focus:border-leaf"
                  />
                </label>
                <label className="block">
                  <span className="flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                    <CalendarDays size={14} aria-hidden="true" />
                    Rencana datang <span className="font-body normal-case tracking-normal text-charcoal/50">(opsional)</span>
                  </span>
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="mt-2 w-full rounded-xl border-2 border-charcoal/15 bg-paper px-4 py-2.5 text-sm outline-none transition-colors focus:border-leaf"
                  />
                </label>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <motion.aside
              aria-label="Ringkasan estimasi biaya"
              animate={
                highlighted && !prefersReduced
                  ? { scale: [1, 1.025, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="rounded-[1.75rem] border border-charcoal bg-charcoal p-6 text-paper shadow-lift lg:sticky lg:top-24"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-heading text-lg font-extrabold">
                  <ReceiptText size={20} aria-hidden="true" className="text-turmeric-light" />
                  Rincian pesanan
                </h3>
                {totalQty > 0 && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1 rounded-full border border-paper/20 px-2.5 py-1 text-[11px] font-medium text-paper/70 transition-colors hover:bg-paper/10 hover:text-paper"
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>

              <div className="mt-4 min-h-[7.5rem] rounded-2xl bg-paper/5 p-4">
                {selectedItems.length === 0 ? (
                  <p className="text-sm leading-relaxed text-paper/60">
                    Belum ada item dipilih. Tekan tombol <span className="font-semibold text-turmeric-light">+</span> pada
                    daftar atau pilih paket di atas.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {selectedItems.map((item) => (
                      <li key={item.key} className="flex items-start justify-between gap-3 text-sm">
                        <span className="text-paper/80">
                          {item.label}{" "}
                          <span className="font-semibold text-turmeric-light">x{item.qty}</span>
                        </span>
                        <span className="shrink-0 font-heading font-bold tabular-nums">
                          {formatRupiah(item.subtotal)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-dashed border-paper/25 pt-4">
                <div>
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-turmeric-light/80">
                    Estimasi total
                  </p>
                  <p className="font-heading text-3xl font-extrabold tracking-tight text-turmeric-light sm:text-4xl">
                    {formatRupiah(total)}
                  </p>
                </div>
                <span className="mb-1 rounded-full bg-paper/10 px-3 py-1 font-heading text-[11px] font-bold text-paper/80">
                  {totalQty} item
                </span>
              </div>

              <TapButton
                type="button"
                onClick={handleSend}
                className="btn-turmeric mt-5 w-full"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Kirim Pesanan ke WhatsApp
              </TapButton>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-paper/55">
                Pesanan diteruskan ke pengelola untuk konfirmasi ketersediaan.
              </p>
            </motion.aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
