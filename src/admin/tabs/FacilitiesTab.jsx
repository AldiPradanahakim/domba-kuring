import { useMemo, useState } from "react";
import { Eye, EyeOff, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useConfirm } from "../../context/ConfirmContext.jsx";
import { supabaseConfig } from "../../lib/supabaseConfig.js";
import { formatZodErrors, facilitySchema, parsePriceInput } from "../../lib/validation.js";
import { formatRupiah } from "../../data/wisataData.js";
import AdminModal from "../AdminModal.jsx";
import ImageUploader from "../ImageUploader.jsx";
import {
  adminCardClass,
  inputClass,
  labelClass,
  smallBtn,
  FACILITY_CATEGORIES,
} from "../ui.js";

const emptyForm = {
  name: "",
  category: "Menginap",
  price: "",
  price_label: "/ malam",
  description: "",
  sort_order: "0",
  is_calculator_item: false,
  is_active: true,
};

export default function FacilitiesTab({ facilities, onReload }) {
  const { confirm } = useConfirm();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [formMessage, setFormMessage] = useState({ type: "", text: "" });
  const [query, setQuery] = useState("");

  const trimmedQuery = query.trim();

  const visibleFacilities = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return facilities;
    return facilities.filter((row) =>
      [row.name, row.category, row.description, row.price_label]
        .some((value) => String(value ?? "").toLowerCase().includes(term))
    );
  }, [facilities, query]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImages([]);
    setErrors({});
    setFormMessage({ type: "", text: "" });
    setShowForm(true);
  };

  const openEdit = (row) => {
    setEditingId(row.id);
    setForm({
      name: row.name ?? "",
      category: row.category ?? "Menginap",
      price: row.price == null ? "" : String(row.price),
      price_label: row.price_label ?? "",
      description: row.description ?? "",
      sort_order: String(row.sort_order ?? 0),
      is_calculator_item: Boolean(row.is_calculator_item),
      is_active: row.is_active !== false,
    });
    setImages(Array.isArray(row.images) ? row.images : []);
    setErrors({});
    setFormMessage({ type: "", text: "" });
    setShowForm(true);
  };

  const closeForm = () => {
    if (busy) return;
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setImages([]);
    setErrors({});
    setFormMessage({ type: "", text: "" });
  };

  const handleChange = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({});
    setFormMessage({ type: "", text: "" });

    const parsed = facilitySchema.safeParse(form);
    if (!parsed.success) {
      setErrors(formatZodErrors(parsed.error));
      setFormMessage({ type: "error", text: "Periksa kembali isian yang ditandai." });
      return;
    }

    const payload = {
      name: parsed.data.name,
      category: parsed.data.category,
      price: parsePriceInput(parsed.data.price),
      price_label: parsed.data.price_label,
      description: parsed.data.description,
      images,
      is_calculator_item: parsed.data.is_calculator_item,
      sort_order: Number(parsed.data.sort_order || 0),
      is_active: parsed.data.is_active,
    };

    setBusy(true);
    try {
      const { supabase } = await import("../../lib/supabase.js");
      const query = editingId
        ? supabase.from("facilities").update(payload).eq("id", editingId)
        : supabase.from("facilities").insert(payload);
      const { error } = await query;
      if (error) throw error;
      setMessage({
        type: "success",
        text: editingId ? "Fasilitas berhasil diperbarui." : "Fasilitas baru berhasil ditambahkan.",
      });
      setBusy(false);
      closeForm();
      onReload?.();
    } catch (error) {
      setFormMessage({
        type: "error",
        text: `Gagal menyimpan: ${error?.message ?? "kesalahan tidak diketahui"}`,
      });
      setBusy(false);
    }
  };

  const toggleActive = async (row) => {
    setBusy(true);
    try {
      const { supabase } = await import("../../lib/supabase.js");
      const { error } = await supabase
        .from("facilities")
        .update({ is_active: !(row.is_active !== false) })
        .eq("id", row.id);
      if (error) throw error;
      onReload?.();
    } catch (error) {
      setMessage({
        type: "error",
        text: `Gagal mengubah status: ${error?.message ?? "kesalahan tidak diketahui"}`,
      });
    } finally {
      setBusy(false);
    }
  };

  const removeRow = async (row) => {
    const ok = await confirm({
      title: `Hapus ${row.name}?`,
      message:
        "Fasilitas beserta harganya akan dihapus permanen dari landing page dan database.",
      confirmLabel: "Ya, hapus fasilitas",
    });
    if (!ok) return;

    setBusy(true);
    try {
      const { supabase } = await import("../../lib/supabase.js");
      const { error } = await supabase.from("facilities").delete().eq("id", row.id);
      if (error) throw error;
      setMessage({ type: "success", text: `Fasilitas ${row.name} dihapus.` });
      onReload?.();
    } catch (error) {
      setMessage({
        type: "error",
        text: `Gagal menghapus: ${error?.message ?? "kesalahan tidak diketahui"}`,
      });
    } finally {
      setBusy(false);
    }
  };

  const fieldError = (key) =>
    errors[key] ? (
      <span className="mt-1.5 block text-xs font-medium text-brick-dark">{errors[key]}</span>
    ) : null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold">Fasilitas & Harga</h2>
          <p className="mt-1 text-sm text-charcoal-muted">
            {facilities.length} fasilitas tersimpan. Tekan Edit untuk mengubah.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          disabled={!supabaseConfig.isConfigured}
          className="btn-primary !px-5 !py-2.5 disabled:opacity-50"
        >
          <Plus size={16} aria-hidden="true" />
          Tambah Fasilitas
        </button>
      </div>

      <div className="relative">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari nama fasilitas, kategori, deskripsi, atau harga..."
          aria-label="Cari fasilitas di dashboard"
          className={`${inputClass} !rounded-full !py-2.5 pl-10 pr-10`}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Hapus pencarian fasilitas"
            className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-charcoal-muted transition-colors hover:bg-charcoal/10 hover:text-charcoal"
          >
            <X size={15} aria-hidden="true" />
          </button>
        )}
      </div>

      {trimmedQuery && (
        <p className="text-sm text-charcoal-muted">
          {visibleFacilities.length} dari {facilities.length} fasilitas cocok dengan “{trimmedQuery}”.
        </p>
      )}

      {message.text && (
        <p
          role="status"
          className={`rounded-xl px-4 py-3 text-sm font-medium ${
            message.type === "error"
              ? "border border-brick/30 bg-brick/10 text-brick-dark"
              : "border border-leaf/30 bg-leaf/10 text-leaf-dark"
          }`}
        >
          {message.text}
        </p>
      )}

      <ul className="flex flex-col gap-3">
        {visibleFacilities.map((row) => {
          const inactive = row.is_active === false;
          const rowImages = Array.isArray(row.images) ? row.images : [];
          return (
            <li
              key={row.id}
              className={`${adminCardClass} flex flex-col gap-4 !p-4 sm:flex-row sm:items-center sm:justify-between`}
            >
              <div className="flex min-w-0 flex-1 gap-3">
                {rowImages.length > 0 ? (
                  <img
                    src={rowImages[0]}
                    alt=""
                    className="hidden h-20 w-28 shrink-0 rounded-xl border border-charcoal/10 object-cover sm:block"
                  />
                ) : null}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-heading text-base font-extrabold">{row.name}</p>
                    <span className="rounded-full bg-charcoal/10 px-2.5 py-0.5 text-[11px] font-semibold text-charcoal-muted">
                      {row.category}
                    </span>
                    {inactive && (
                      <span className="rounded-full bg-brick/15 px-2.5 py-0.5 text-[11px] font-bold text-brick-dark">
                        Tersembunyi
                      </span>
                    )}
                    {row.is_calculator_item && (
                      <span className="rounded-full bg-leaf/10 px-2.5 py-0.5 text-[11px] font-bold text-leaf-dark">
                        Kalkulator
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-leaf">
                    {row.price != null
                      ? `${formatRupiah(row.price)} ${row.price_label}`
                      : row.price_label}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-charcoal-muted">
                    {row.description}
                  </p>
                  <p className="mt-1 text-[11px] text-charcoal-muted">
                    {rowImages.length > 0
                      ? `${rowImages.length} foto tersimpan`
                      : "Belum ada foto tersimpan"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleActive(row)}
                  disabled={busy}
                  className={`${smallBtn} border border-charcoal/15 text-charcoal hover:bg-charcoal/5`}
                >
                  {inactive ? (
                    <Eye size={14} aria-hidden="true" />
                  ) : (
                    <EyeOff size={14} aria-hidden="true" />
                  )}
                  {inactive ? "Tampilkan" : "Sembunyikan"}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(row)}
                  className={`${smallBtn} bg-charcoal text-paper hover:bg-charcoal-soft`}
                >
                  <Pencil size={14} aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => removeRow(row)}
                  disabled={busy}
                  className={`${smallBtn} border border-brick/30 text-brick hover:bg-brick hover:text-paper`}
                >
                  <Trash2 size={14} aria-hidden="true" />
                  Hapus
                </button>
              </div>
            </li>
          );
        })}
        {facilities.length === 0 && (
          <li className="rounded-2xl bg-paper-light p-6 text-center text-sm text-charcoal-muted">
            Belum ada fasilitas. Klik Tambah Fasilitas untuk memulai.
          </li>
        )}
        {facilities.length > 0 && visibleFacilities.length === 0 && (
          <li className="rounded-2xl bg-paper-light p-6 text-center text-sm text-charcoal-muted">
            Tidak ada fasilitas yang cocok dengan “{trimmedQuery}”.
          </li>
        )}
      </ul>

      <AdminModal
        open={showForm}
        onClose={closeForm}
        title={editingId ? "Edit Fasilitas" : "Fasilitas Baru"}
        description={editingId ? "Ubah data lalu simpan untuk memperbarui landing page." : "Isi data fasilitas baru."}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Nama Fasilitas</span>
              <input className={inputClass} value={form.name} onChange={handleChange("name")} maxLength={80} />
              {fieldError("name")}
            </label>

            <label className="block">
              <span className={labelClass}>Kategori</span>
              <select className={inputClass} value={form.category} onChange={handleChange("category")}>
                {FACILITY_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {fieldError("category")}
            </label>

            <label className="block">
              <span className={labelClass}>Harga (kosongkan bila Gratis/Via WA)</span>
              <input
                className={inputClass}
                value={form.price}
                onChange={handleChange("price")}
                inputMode="numeric"
                placeholder="15000"
              />
              {fieldError("price")}
            </label>

            <label className="block">
              <span className={labelClass}>Satuan / Label Harga</span>
              <input
                className={inputClass}
                value={form.price_label}
                onChange={handleChange("price_label")}
                placeholder="/ malam (per orang)"
                maxLength={80}
              />
              {fieldError("price_label")}
            </label>

            <label className="block sm:col-span-2">
              <span className={labelClass}>Deskripsi</span>
              <textarea
                className={`${inputClass} min-h-[5rem] resize-y`}
                value={form.description}
                onChange={handleChange("description")}
                maxLength={600}
              />
              {fieldError("description")}
            </label>

            <div className="sm:col-span-2">
              <span className={labelClass}>Foto Fasilitas</span>
              <ImageUploader images={images} onChange={setImages} folder="facilities" />
            </div>

            <label className="block">
              <span className={labelClass}>Urutan Tampil</span>
              <input
                className={inputClass}
                value={form.sort_order}
                onChange={handleChange("sort_order")}
                inputMode="numeric"
              />
              {fieldError("sort_order")}
            </label>

            <div className="flex flex-col justify-end gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_calculator_item}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, is_calculator_item: event.target.checked }))
                  }
                />
                Masuk kalkulator biaya
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, is_active: event.target.checked }))
                  }
                />
                Tampilkan di landing page
              </label>
            </div>
          </div>

          {formMessage.text && (
            <p
              role="status"
              className={`rounded-xl px-4 py-3 text-sm font-medium ${
                formMessage.type === "error"
                  ? "border border-brick/30 bg-brick/10 text-brick-dark"
                  : "border border-leaf/30 bg-leaf/10 text-leaf-dark"
              }`}
            >
              {formMessage.text}
            </p>
          )}

          <div className="sticky bottom-0 -mx-5 flex flex-wrap gap-2 border-t border-charcoal/10 bg-paper-light px-5 py-3 sm:-mx-6 sm:px-6">
            <button
              type="submit"
              disabled={busy || !supabaseConfig.isConfigured}
              className="btn-primary !px-5 !py-2.5 disabled:opacity-50"
            >
              {busy ? "Menyimpan..." : "Simpan Fasilitas"}
            </button>
            <button type="button" onClick={closeForm} disabled={busy} className="btn-outline !px-5 !py-2.5">
              Batal
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
