import { useState } from "react";
import { Minus, Pencil, Plus, Save } from "lucide-react";
import { supabaseConfig } from "../../lib/supabaseConfig.js";
import { formatZodErrors, packageSchema } from "../../lib/validation.js";
import { CALCULATOR_ITEMS, formatRupiah } from "../../data/wisataData.js";
import AdminModal from "../AdminModal.jsx";
import ReadField from "../ReadField.jsx";
import { adminCardClass, inputClass, labelClass, smallBtn } from "../ui.js";

const toItemsState = (itemsJson) => {
  const result = {};
  if (itemsJson && typeof itemsJson === "object" && !Array.isArray(itemsJson)) {
    Object.entries(itemsJson).forEach(([key, value]) => {
      const qty = Number(value);
      if (Number.isFinite(qty) && qty > 0) result[key] = qty;
    });
  }
  return result;
};

const describeItems = (itemsJson, calculatorLabels) => {
  if (Array.isArray(itemsJson)) {
    return itemsJson.map((item) => String(item));
  }
  if (itemsJson && typeof itemsJson === "object") {
    return Object.entries(itemsJson)
      .map(([key, value]) => {
        const qty = Number(value);
        if (!Number.isFinite(qty) || qty <= 0) return null;
        return `${qty}x ${calculatorLabels[key]?.label ?? key}`;
      })
      .filter(Boolean);
  }
  return [];
};

export default function PackagesTab({ packages, onReload, calculatorItems }) {
  const activeCalculatorItems =
    Array.isArray(calculatorItems) && calculatorItems.length > 0
      ? calculatorItems
      : CALCULATOR_ITEMS;
  const calculatorLabels = activeCalculatorItems.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {});
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [totalPrice, setTotalPrice] = useState("0");
  const [description, setDescription] = useState("");
  const [items, setItems] = useState({});
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [modalMessage, setModalMessage] = useState({ type: "", text: "" });
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const openEdit = (pkg) => {
    setEditing(pkg);
    setName(pkg.name ?? "");
    setTotalPrice(String(pkg.total_price ?? 0));
    setDescription(pkg.description ?? "");
    setItems(toItemsState(pkg.items_json));
    setErrors({});
    setModalMessage({ type: "", text: "" });
  };

  const closeEdit = () => {
    if (busy) return;
    setEditing(null);
    setErrors({});
    setModalMessage({ type: "", text: "" });
  };

  const setQty = (key, next) =>
    setItems((current) => {
      const qty = Math.max(0, Math.min(50, next));
      const updated = { ...current };
      if (qty === 0) delete updated[key];
      else updated[key] = qty;
      return updated;
    });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!editing) return;
    setErrors({});
    setModalMessage({ type: "", text: "" });

    const parsed = packageSchema.safeParse({
      name,
      total_price: totalPrice,
      description,
      items,
    });
    if (!parsed.success) {
      setErrors(formatZodErrors(parsed.error));
      setModalMessage({ type: "error", text: "Periksa kembali isian yang ditandai." });
      return;
    }

    setBusy(true);
    try {
      const { supabase } = await import("../../lib/supabase.js");
      const { error } = await supabase
        .from("packages")
        .update({
          name: parsed.data.name,
          total_price: Number(parsed.data.total_price),
          description: parsed.data.description,
          items_json: parsed.data.items,
        })
        .eq("id", editing.id);
      if (error) throw error;
      setFeedback({ type: "success", text: "Paket berhasil disimpan." });
      setBusy(false);
      setEditing(null);
      onReload?.();
    } catch (error) {
      setModalMessage({
        type: "error",
        text: `Gagal menyimpan: ${error?.message ?? "kesalahan tidak diketahui"}`,
      });
      setBusy(false);
    }
  };

  const fieldError = (key) =>
    errors[key] ? (
      <span className="mt-1.5 block text-xs font-medium text-brick-dark">{errors[key]}</span>
    ) : null;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-xl font-extrabold">Paket Siap Pilih</h2>
        <p className="mt-1 text-sm text-charcoal-muted">
          Atur nama, harga total, deskripsi, dan isi paket.
        </p>
      </div>

      {feedback.text && (
        <p
          role="status"
          className={`rounded-xl px-4 py-3 text-sm font-medium ${
            feedback.type === "error"
              ? "border border-brick/30 bg-brick/10 text-brick-dark"
              : "border border-leaf/30 bg-leaf/10 text-leaf-dark"
          }`}
        >
          {feedback.text}
        </p>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {packages.map((pkg) => {
          const contents = describeItems(pkg.items_json, calculatorLabels);
          return (
            <article key={pkg.id} className={`${adminCardClass} flex flex-col gap-4`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 break-words font-heading text-lg font-extrabold">
                  {pkg.name || "Paket"}
                </h3>
                <button
                  type="button"
                  onClick={() => openEdit(pkg)}
                  className={`${smallBtn} shrink-0 bg-charcoal text-paper hover:bg-charcoal-soft`}
                >
                  <Pencil size={14} aria-hidden="true" />
                  Edit
                </button>
              </div>

              <div className="grid gap-3">
                <ReadField
                  label="Harga Total"
                  value={formatRupiah(Number(pkg.total_price ?? 0))}
                />
                <ReadField label="Deskripsi" value={pkg.description} />
                <ReadField label="Isi Paket">
                  {contents.length > 0 ? (
                    <ul className="flex flex-wrap gap-2">
                      {contents.map((label, index) => (
                        <li
                          key={`${label}-${index}`}
                          className="rounded-full border border-charcoal/10 bg-paper px-3 py-1 text-xs font-semibold text-charcoal"
                        >
                          {label}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="rounded-xl border border-charcoal/10 bg-paper px-4 py-2.5 text-sm text-charcoal-muted">
                      Belum ada isi paket
                    </p>
                  )}
                </ReadField>
              </div>
            </article>
          );
        })}
      </div>

      {packages.length === 0 && (
        <p className="rounded-2xl bg-paper-light p-6 text-center text-sm text-charcoal-muted">
          Belum ada paket di database. Jalankan seed di supabase/schema.sql.
        </p>
      )}

      <AdminModal
        open={Boolean(editing)}
        onClose={closeEdit}
        title="Edit Paket"
        description={editing?.name ? `Paket: ${editing.name}` : undefined}
      >
        {editing && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Nama Paket</span>
                <input
                  className={inputClass}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={80}
                />
                {fieldError("name")}
              </label>
              <label className="block">
                <span className={labelClass}>Harga Total (Rp)</span>
                <input
                  className={inputClass}
                  value={totalPrice}
                  onChange={(event) => setTotalPrice(event.target.value)}
                  inputMode="numeric"
                />
                {fieldError("total_price")}
              </label>
              <label className="block sm:col-span-2">
                <span className={labelClass}>Deskripsi</span>
                <textarea
                  className={`${inputClass} min-h-[4.5rem] resize-y`}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={400}
                />
                {fieldError("description")}
              </label>
            </div>

            <fieldset>
              <legend className={labelClass}>
                Isi Paket (masuk ke kalkulator otomatis)
              </legend>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {activeCalculatorItems.map((item) => {
                  const qty = items[item.key] ?? 0;
                  return (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-3 rounded-xl border border-charcoal/10 bg-paper px-3 py-2"
                    >
                      <span className="min-w-0 break-words text-sm font-medium">
                        {item.label}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setQty(item.key, qty - 1)}
                          disabled={qty === 0}
                          aria-label={`Kurangi ${item.label}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-charcoal/15 disabled:opacity-30"
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center font-heading text-sm font-extrabold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(item.key, qty + 1)}
                          aria-label={`Tambah ${item.label}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-leaf text-paper"
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </span>
                    </li>
                  );
                })}
              </ul>
              {fieldError("items")}
            </fieldset>

            {modalMessage.text && (
              <p
                role="status"
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  modalMessage.type === "error"
                    ? "border border-brick/30 bg-brick/10 text-brick-dark"
                    : "border border-leaf/30 bg-leaf/10 text-leaf-dark"
                }`}
              >
                {modalMessage.text}
              </p>
            )}

            <div className="sticky bottom-0 -mx-5 flex flex-wrap gap-2 border-t border-charcoal/10 bg-paper-light px-5 py-3 sm:-mx-6 sm:px-6">
              <button
                type="submit"
                disabled={busy || !supabaseConfig.isConfigured}
                className="btn-primary !px-5 !py-2.5 disabled:opacity-50"
              >
                <Save size={16} aria-hidden="true" />
                {busy ? "Menyimpan..." : "Simpan Paket"}
              </button>
              <button
                type="button"
                onClick={closeEdit}
                disabled={busy}
                className="btn-outline !px-5 !py-2.5 disabled:opacity-50"
              >
                Batal
              </button>
            </div>
          </form>
        )}
      </AdminModal>
    </div>
  );
}
