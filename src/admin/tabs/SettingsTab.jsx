import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { supabaseConfig } from "../../lib/supabaseConfig.js";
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
    setSaving(true);
    try {
      const { supabase } = await import("../../lib/supabase.js");
      const payload = {
        id: 1,
        site_name: form.site_name.trim(),
        whatsapp_number: form.whatsapp_number.trim(),
        open_hours: form.open_hours.trim(),
        address: form.address.trim(),
        google_maps_url: form.google_maps_url.trim(),
        instagram_url: form.instagram_url.trim(),
        tiktok_url: form.tiktok_url.trim(),
      };
      const { error } = await supabase
        .from("site_settings")
        .upsert(payload, { onConflict: "id" });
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
          <input className={inputClass} value={form.site_name} onChange={update("site_name")} />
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
        </label>

        <label className="block">
          <span className={labelClass}>Jam Buka</span>
          <input className={inputClass} value={form.open_hours} onChange={update("open_hours")} />
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>Alamat</span>
          <textarea
            className={`${inputClass} min-h-[5rem] resize-y`}
            value={form.address}
            onChange={update("address")}
          />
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
