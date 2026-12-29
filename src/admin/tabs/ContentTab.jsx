import { useEffect, useMemo, useState } from "react";
import { Pencil, RotateCcw, Save } from "lucide-react";
import { supabaseConfig } from "../../lib/supabaseConfig.js";
import {
  CONTENT_SECTIONS,
  DEFAULT_CONTENT,
  mergeContent,
  sanitizeContentDraft,
  validateContentDraft,
} from "../../data/siteContent.js";
import { hasContentColumn, saveStoredSiteContent } from "../../data/contentStore.js";
import ImageUploader from "../ImageUploader.jsx";
import { adminCardClass, inputClass, labelClass } from "../ui.js";

const STEP_COUNT = DEFAULT_CONTENT.location.steps.length;

const SECTION_FIELDS = {
  brand: [
    { path: "brand.prefix", label: "Nama Merek — Bagian Awal", maxLength: 60 },
    { path: "brand.accent", label: "Nama Merek — Bagian Aksen", maxLength: 60 },
    {
      path: "brand.metaTitle",
      label: "Judul Tab Browser",
      hint: "Token tersedia: {siteName}",
      maxLength: 120,
      wide: true,
    },
    {
      path: "brand.metaDescription",
      label: "Deskripsi untuk Mesin Pencari",
      hint: "Token tersedia: {siteName}",
      type: "textarea",
      maxLength: 320,
    },
    { path: "brand.greeting", label: "Teks Sapaan Preloader", maxLength: 80 },
    { path: "navbar.ctaLabel", label: "Label Tombol WhatsApp di Navbar", maxLength: 40 },
    {
      path: "navbar.whatsappMessage",
      label: "Pesan Otomatis Tombol Navbar",
      type: "textarea",
      maxLength: 400,
    },
    ...["Cerita", "Fasilitas", "Paket & Harga", "Lokasi"].flatMap((name, index) => [
      {
        path: `navbar.links.${index}.label`,
        label: `Menu Navigasi ${index + 1} (${name})`,
        maxLength: 40,
      },
    ]),
  ],
  hero: [
    { path: "hero.eyebrow", label: "Teks Kecil di Atas Judul", maxLength: 80 },
    { path: "hero.scrollHint", label: "Ajakan Gulir", maxLength: 60 },
    { path: "hero.titlePrefix", label: "Judul — Bagian Awal", maxLength: 90 },
    { path: "hero.titleHighlight", label: "Judul — Bagian Sorotan", maxLength: 90 },
    { path: "hero.subtitle", label: "Subjudul", type: "textarea", maxLength: 240 },
    { path: "hero.description", label: "Deskripsi", type: "textarea", maxLength: 320 },
    { path: "hero.primaryCtaLabel", label: "Label Tombol Utama", maxLength: 50 },
    { path: "hero.secondaryCtaLabel", label: "Label Tombol Kedua", maxLength: 50 },
    { path: "hero.imageSrc", label: "Foto Latar Hero", type: "image" },
    { path: "hero.imageAlt", label: "Teks Alternatif Foto Hero", maxLength: 200 },
    {
      path: "hero.activities",
      label: "Daftar Aktivitas Berjalan",
      hint: "Satu aktivitas per baris. Urutan mengikuti baris.",
      type: "lines",
      maxLength: 40,
    },
  ],
  stories: [
    { path: "stories.eyebrow", label: "Teks Kecil di Atas Judul", maxLength: 80 },
    { path: "stories.title", label: "Judul Bagian", maxLength: 100 },
    { path: "stories.description", label: "Deskripsi Bagian", type: "textarea", maxLength: 320 },
    { path: "stories.ctaLabel", label: "Label Tautan Fasilitas", maxLength: 60 },
  ],
  facilities: [
    { path: "facilities.eyebrow", label: "Teks Kecil di Atas Judul", maxLength: 80 },
    { path: "facilities.title", label: "Judul Bagian", maxLength: 100 },
    {
      path: "facilities.description",
      label: "Deskripsi Bagian",
      type: "textarea",
      maxLength: 320,
    },
    { path: "facilities.searchPlaceholder", label: "Placeholder Pencarian", maxLength: 60 },
    { path: "facilities.detailLabel", label: "Label Tombol Detail", maxLength: 40 },
    { path: "facilities.emptyCategoryText", label: "Teks Saat Kategori Kosong", maxLength: 160 },
    { path: "facilities.emptySearchText", label: "Teks Saat Pencarian Kosong", maxLength: 160 },
    { path: "facilityModal.orderLabel", label: "Label Tombol Pesan di Modal", maxLength: 60 },
    { path: "facilityModal.closeLabel", label: "Label Tombol Tutup Modal", maxLength: 30 },
    { path: "facilityModal.photoLabel", label: "Teks Placeholder Foto", maxLength: 80 },
  ],
  packages: [
    { path: "packages.eyebrow", label: "Teks Kecil di Atas Judul", maxLength: 80 },
    { path: "packages.title", label: "Judul Bagian", maxLength: 100 },
    { path: "packages.description", label: "Deskripsi Bagian", type: "textarea", maxLength: 320 },
    { path: "packages.popularLabel", label: "Label Paket Populer", maxLength: 40 },
    { path: "packages.unitLabel", label: "Satuan Harga Paket", maxLength: 30 },
    { path: "packages.ctaLabel", label: "Label Tombol Pilih Paket", maxLength: 50 },
  ],
  location: [
    { path: "location.eyebrow", label: "Teks Kecil di Atas Judul", maxLength: 80 },
    { path: "location.title", label: "Judul Bagian", maxLength: 100 },
    {
      path: "location.description",
      label: "Deskripsi Bagian",
      type: "textarea",
      maxLength: 320,
    },
    ...Array.from({ length: STEP_COUNT }, (_, index) => index).flatMap((index) => [
      {
        path: `location.steps.${index}.title`,
        label: `Langkah ${index + 1} — Judul`,
        maxLength: 60,
      },
      {
        path: `location.steps.${index}.description`,
        label: `Langkah ${index + 1} — Deskripsi`,
        type: "textarea",
        maxLength: 240,
      },
    ]),
    { path: "location.mapEyebrow", label: "Teks Kecil Bagian Peta", maxLength: 60 },
    { path: "location.mapTitle", label: "Judul Bagian Peta", maxLength: 100 },
    { path: "location.addressLabel", label: "Label Alamat", maxLength: 40 },
    { path: "location.hoursLabel", label: "Label Jam Buka", maxLength: 40 },
    { path: "location.mapsCtaLabel", label: "Label Tombol Google Maps", maxLength: 60 },
    { path: "location.mapBadge", label: "Teks Badge Peta", maxLength: 80 },
    {
      path: "location.mapQuery",
      label: "Kata Kunci Pencarian Peta",
      hint: "Dipakai untuk memuat peta Google Maps.",
      maxLength: 160,
      wide: true,
    },
  ],
  footer: [
    { path: "footer.description", label: "Deskripsi Footer", type: "textarea", maxLength: 400 },
    { path: "footer.whatsappLabel", label: "Label Tombol WhatsApp", maxLength: 40 },
    { path: "footer.instagramLabel", label: "Label Tombol Instagram", maxLength: 40 },
    { path: "footer.tiktokLabel", label: "Label Tombol TikTok", maxLength: 40 },
    {
      path: "footer.whatsappMessage",
      label: "Pesan Otomatis Tombol WhatsApp",
      type: "textarea",
      maxLength: 400,
    },
    { path: "footer.exploreTitle", label: "Judul Kolom Navigasi", maxLength: 40 },
    { path: "footer.extraLinkLabel", label: "Label Tautan Kalkulator", maxLength: 40 },
    { path: "footer.visitTitle", label: "Judul Kolom Kunjungi", maxLength: 40 },
    { path: "footer.mapsLabel", label: "Label Tautan Google Maps", maxLength: 60 },
    {
      path: "footer.creditTitle",
      label: "Baris 1 Kredit — Judul Kegiatan",
      type: "textarea",
      maxLength: 400,
    },
    {
      path: "footer.creditProgram",
      label: "Baris 2 Kredit — Program Studi",
      type: "textarea",
      maxLength: 400,
    },
    { path: "footer.creditLecturerLabel", label: "Baris 3 Kredit — Label Dosen", maxLength: 60 },
    { path: "footer.creditLecturer", label: "Baris 3 Kredit — Nama Dosen", maxLength: 200 },
    { path: "footer.creditTeamLabel", label: "Baris 4 Kredit — Label Tim", maxLength: 60 },
    {
      path: "footer.creditTeam",
      label: "Baris 4 Kredit — Nama Tim Penyusun",
      hint: "Pisahkan tiap nama dengan tanda •.",
      type: "textarea",
      maxLength: 800,
    },
    {
      path: "footer.copyrightText",
      label: "Teks Copyright",
      hint: "Token tersedia: {year}, {siteName}",
      type: "textarea",
      maxLength: 300,
    },
    { path: "footer.copyrightExtra", label: "Teks Tambahan di Sebelah Copyright", maxLength: 200 },
  ],
  fab: [
    { path: "fab.label", label: "Label Tombol WhatsApp Melayang", maxLength: 40 },
    {
      path: "fab.message",
      label: "Pesan Otomatis Tombol WhatsApp Melayang",
      type: "textarea",
      maxLength: 400,
    },
  ],
};

const getPath = (object, path) =>
  path.split(".").reduce((current, key) => current?.[key], object);

function setPath(object, path, value) {
  const keys = path.split(".");
  const root = Array.isArray(object) ? [...object] : { ...object };
  let cursor = root;
  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      cursor[key] = value;
      return;
    }
    const next = cursor[key];
    cursor[key] = Array.isArray(next) ? [...next] : { ...(next ?? {}) };
    cursor = cursor[key];
  });
  return root;
}

function Field({ label, hint, error, textarea = false, wide = false, value, onChange, maxLength, placeholder }) {
  const Component = textarea ? "textarea" : "input";
  return (
    <label className={`block ${wide || textarea ? "sm:col-span-2" : ""}`}>
      <span className={labelClass}>{label}</span>
      <Component
        className={`${inputClass} ${textarea ? "min-h-[5rem] resize-y" : ""}`}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        maxLength={maxLength}
        placeholder={placeholder}
      />
      {hint && <span className="mt-1.5 block text-xs text-charcoal-muted">{hint}</span>}
      {error && <span className="mt-1.5 block text-xs font-medium text-brick-dark">{error}</span>}
    </label>
  );
}

export default function ContentTab({ settings, content, section, onSectionChange, onSaved }) {
  const [baseline, setBaseline] = useState(() => mergeContent(content ?? settings?.content));
  const [draft, setDraft] = useState(baseline);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const next = mergeContent(content ?? settings?.content);
    setBaseline(next);
    setDraft(next);
  }, [content, settings]);

  const usesContentColumn = hasContentColumn(settings);

  const activeSection = useMemo(
    () => CONTENT_SECTIONS.find((item) => item.id === section) ?? CONTENT_SECTIONS[0],
    [section]
  );
  const fields = SECTION_FIELDS[activeSection.id] ?? [];
  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(baseline),
    [draft, baseline]
  );

  const update = (path, value) => {
    setDraft((current) => setPath(current, path, value));
    if (errors[path]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[path];
        return next;
      });
    }
  };

  const handleReset = () => {
    setDraft(baseline);
    setErrors({});
    setFeedback({ type: "", message: "" });
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setFeedback({ type: "", message: "" });

    const nextErrors = validateContentDraft(draft);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFeedback({
        type: "error",
        message: "Periksa kembali isian yang ditandai sebelum menyimpan.",
      });
      return;
    }

    if (!supabaseConfig.isConfigured) {
      setFeedback({
        type: "error",
        message: "Supabase belum dikonfigurasi. Penyimpanan dinonaktifkan.",
      });
      return;
    }

    const clean = sanitizeContentDraft(draft);
    setSaving(true);
    try {
      const { supabase } = await import("../../lib/supabase.js");
      if (usesContentColumn) {
        const { error } = await supabase
          .from("site_settings")
          .upsert({ id: 1, content: clean }, { onConflict: "id" });
        if (error) throw error;
      } else {
        await saveStoredSiteContent(supabase, clean);
      }
      setBaseline(clean);
      setDraft(clean);
      setErrors({});
      setFeedback({ type: "success", message: "Konten landing page berhasil disimpan." });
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

  const renderField = (field) => {
    const error = errors[field.path];
    if (field.type === "lines") {
      const list = getPath(draft, field.path);
      const value = Array.isArray(list) ? list.join("\n") : "";
      return (
        <Field
          key={field.path}
          label={field.label}
          hint={field.hint}
          error={error}
          textarea
          value={value}
          onChange={(next) => update(field.path, next.split("\n"))}
        />
      );
    }

    if (field.type === "image") {
      const value = getPath(draft, field.path) ?? "";
      return (
        <div key={field.path} className="sm:col-span-2">
          <Field
            label={field.label}
            hint={field.hint}
            error={error}
            value={value}
            onChange={(next) => update(field.path, next)}
            maxLength={field.maxLength}
            placeholder="/images/tempat-camping.jpeg"
          />
          <div className="mt-3">
            <ImageUploader
              images={value ? [value] : []}
              onChange={(nextImages) =>
                update(field.path, nextImages[nextImages.length - 1] ?? "")
              }
              folder="content"
            />
          </div>
        </div>
      );
    }

    const value = getPath(draft, field.path) ?? "";
    return (
      <Field
        key={field.path}
        label={field.label}
        hint={field.hint}
        error={error}
        textarea={field.type === "textarea"}
        wide={field.wide}
        value={value}
        onChange={(next) => update(field.path, next)}
        maxLength={field.maxLength}
      />
    );
  };

  return (
    <div className={adminCardClass}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-heading text-xl font-extrabold">Konten Landing Page</h2>
          <p className="mt-1 max-w-2xl text-sm text-charcoal-muted">
            Ubah semua teks landing page dari hero sampai footer, kredit, dan copyright.
            Perubahan berlaku setelah tombol Simpan Konten ditekan.
          </p>
          <p className="mt-1 max-w-2xl text-xs text-charcoal-muted">
            Data fasilitas, cerita per babak, dan paket tetap diubah lewat tab masing-masing.
            Konten tersimpan di Supabase dan langsung berlaku di landing page setelah dimuat ulang.
          </p>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-3 py-1 text-[11px] font-bold ${
            dirty ? "bg-turmeric/25 text-charcoal" : "bg-leaf/10 text-leaf-dark"
          }`}
        >
          <Pencil size={12} aria-hidden="true" />
          {dirty ? "Ada perubahan belum disimpan" : "Tersinkron"}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Bagian konten landing page"
        className="-mx-1 mt-5 flex gap-1.5 overflow-x-auto rounded-2xl border border-charcoal/10 bg-paper p-1.5 px-1"
      >
        {CONTENT_SECTIONS.map((item) => {
          const isActive = item.id === activeSection.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSectionChange?.(item.id)}
              className={`inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-xl px-3.5 py-2 font-heading text-xs font-bold transition-colors sm:text-sm ${
                isActive ? "bg-charcoal text-paper" : "text-charcoal hover:bg-charcoal/5"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-charcoal-muted">{activeSection.description}</p>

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

      <form onSubmit={handleSave} className="mt-5" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">{fields.map(renderField)}</div>

        <div className="sticky bottom-0 -mx-5 mt-6 flex flex-wrap items-center gap-2 border-t border-charcoal/10 bg-paper-light/95 px-5 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
          <button
            type="submit"
            disabled={saving || !supabaseConfig.isConfigured}
            className="btn-primary !px-5 !py-2.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} aria-hidden="true" />
            {saving ? "Menyimpan..." : "Simpan Konten"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={saving || !dirty}
            className="btn-outline !px-5 !py-2.5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw size={16} aria-hidden="true" />
            Batalkan Perubahan
          </button>
          <span className="text-xs text-charcoal-muted">
            {dirty ? "Perubahan belum tersimpan." : "Tidak ada perubahan."}
          </span>
        </div>
      </form>
    </div>
  );
}
