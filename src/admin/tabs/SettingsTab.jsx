import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { supabaseConfig } from "../../lib/supabaseConfig.js";
import { formatZodErrors, settingsSchema } from "../../lib/validation.js";
import { adminCardClass, inputClass, labelClass } from "../ui.js";

const EMPTY = {
  whatsapp_number: "",
  open_hours: "",
  address: "",
  site_name: "",
  google_maps_url: "",
  instagram_url: "",
  tiktok_url: "",
};

export default function SettingsTab({ settings, onSaved }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  useEffect(() => {
    setForm({
      whatsapp_number: settings?.whatsapp_number ?? "",
      open_hours: settings?.open_hours ?? "",
      address: settings?.address ?? "",
      site_name: settings?.site_name ?? "Bukit Domba Kuring",
      google_maps_url: settings?.google_maps_url ?? "",
      instagram_url: settings?.instagram_url ?? "",
      tiktok_url: settings?.tiktok_url ?? "",
    });
  }, [settings]);

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback({ type: "", message: "" });
    setErrors({});

    const parsed = settingsSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(formatZodErrors(parsed.error));
      setFeedback({ type: "error", message: "Periksa kembali isian yang ditandai." });
      return;
    }

    setSaving(true);
    try {
      const { supabase } = await import("../../lib/supabase.js");
      const { error } = await supabase.from("site_settings").upsert(
        {
          id: 1,
          site_name: parsed.data.site_name,
          whatsapp_number: parsed.data.whatsapp_number,
          open_hours: parsed.data.open_hours,
          address: parsed.data.address,
          google_maps_url: parsed.data.google_maps_url,
          instagram_url: parsed.data.instagram_url,
          tiktok_url: parsed.data.tiktok_url,
        },
        { onConflict: "id" }
      );
      if (error) throw error;
      setFeedback({ type: "success", message: "Pengaturan umum berhasil disimpan." });
      onSaved?.();
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Gagal menyimpan: ${error?.message ?? "kesalahan tidak diketahui"}`,
      });
    } finally {
      setSaving(false);
    }
  };

  const fieldError = (key) =>
    errors[key] ? (
      <span className="mt-1.5 block text-xs font-medium text-brick-dark">{errors[key]}</span>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className={adminCardClass} noValidate>
      <h2 className="font-heading text-xl font-extrabold">Pengaturan Umum</h2>
      <p className="mt-1 text-sm text-charcoal-muted">
        Informasi kontak dan tautan yang tampil di landing page.
      </p>

      {!supabaseConfig.isConfigured && (
        <p className="mt-4 rounded-xl border border-turmeric/50 bg-turmeric/15 p-3 text-sm">
          Supabase belum dikonfigurasi, penyimpanan dinonaktifkan.
        </p>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className={labelClass}>Nama Situs</span>
          <input className={inputClass} value={form.site_name} onChange={update("site_name")} maxLength={80} />
          {fieldError("site_name")}
        </label>

        <label className="block">
          <span className={labelClass}>Nomor WhatsApp</span>
          <input
            className={inputClass}
            value={form.whatsapp_number}
            onChange={update("whatsapp_number")}
            inputMode="numeric"
            placeholder="62812xxxxxxx atau kosongkan"
          />
          <span className="mt-1.5 block text-xs text-charcoal-muted">
            Hanya angka 10–15 digit (contoh 6281234567890) atau kosongkan bila belum tersedia.
          </span>
          {fieldError("whatsapp_number")}
        </label>

        <label className="block">
          <span className={labelClass}>Jam Buka</span>
          <input className={inputClass} value={form.open_hours} onChange={update("open_hours")} maxLength={160} />
          {fieldError("open_hours")}
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>Alamat</span>
          <textarea
            className={`${inputClass} min-h-[5rem] resize-y`}
            value={form.address}
            onChange={update("address")}
            maxLength={300}
          />
          {fieldError("address")}
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>Google Maps URL</span>
          <input
            className={inputClass}
            type="url"
            value={form.google_maps_url}
            onChange={update("google_maps_url")}
            placeholder="https://maps.app.goo.gl/..."
          />
          {fieldError("google_maps_url")}
        </label>

        <label className="block">
          <span className={labelClass}>Instagram URL</span>
          <input
            className={inputClass}
            type="url"
            value={form.instagram_url}
            onChange={update("instagram_url")}
            placeholder="https://www.instagram.com/..."
          />
          {fieldError("instagram_url")}
        </label>

        <label className="block">
          <span className={labelClass}>TikTok URL</span>
          <input
            className={inputClass}
            type="url"
            value={form.tiktok_url}
            onChange={update("tiktok_url")}
            placeholder="https://www.tiktok.com/@..."
          />
          {fieldError("tiktok_url")}
        </label>
      </div>

      {feedback.message && (
        <p
          role="status"
          className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${
            feedback.type === "error"
              ? "border border-brick/30 bg-brick/10 text-brick-dark"
              : "border border-leaf/30 bg-leaf/10 text-leaf-dark"
          }`}
        >
          {feedback.message}
        </p>
      )}

      <button
        type="submit"
        disabled={saving || !supabaseConfig.isConfigured}
        className="btn-primary mt-5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Save size={16} aria-hidden="true" />
        {saving ? "Menyimpan..." : "Simpan Pengaturan"}
      </button>
    </form>
  );
}
