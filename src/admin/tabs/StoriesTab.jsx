import { useEffect, useState } from "react";
import { Image as ImageIcon, Save, Trash2 } from "lucide-react";
import { useConfirm } from "../../context/ConfirmContext.jsx";
import { supabaseConfig } from "../../lib/supabaseConfig.js";
import { formatZodErrors, storySchema } from "../../lib/validation.js";
import ImageUploader from "../ImageUploader.jsx";
import { adminCardClass, inputClass, labelClass } from "../ui.js";

function StoryCard({ story, onReload }) {
  const { confirm } = useConfirm();
  const [form, setForm] = useState({
    tab_title: story.tab_title ?? "",
    headline: story.headline ?? "",
    content: story.content ?? "",
    image_url: story.image_url ?? "",
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    setForm({
      tab_title: story.tab_title ?? "",
      headline: story.headline ?? "",
      content: story.content ?? "",
      image_url: story.image_url ?? "",
    });
    setErrors({});
  }, [story]);

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({});
    setMessage({ type: "", text: "" });

    const parsed = storySchema.safeParse({
      step_order: story.step_order,
      tab_title: form.tab_title,
      headline: form.headline,
      content: form.content,
      image_url: form.image_url,
    });
    if (!parsed.success) {
      setErrors(formatZodErrors(parsed.error));
      setMessage({ type: "error", text: "Periksa kembali isian yang ditandai." });
      return;
    }

    setBusy(true);
    try {
      const { supabase } = await import("../../lib/supabase.js");
      const { error } = await supabase
        .from("stories")
        .update({
          tab_title: parsed.data.tab_title,
          headline: parsed.data.headline,
          content: parsed.data.content,
          image_url: parsed.data.image_url,
        })
        .eq("id", story.id);
      if (error) throw error;
      setMessage({ type: "success", text: "Cerita berhasil disimpan." });
      onReload?.();
    } catch (error) {
      setMessage({
        type: "error",
        text: `Gagal menyimpan: ${error?.message ?? "kesalahan tidak diketahui"}`,
      });
    } finally {
      setBusy(false);
    }
  };

  const removeImage = async () => {
    const ok = await confirm({
      title: "Hapus gambar babak?",
      message: "Gambar akan dikosongkan dan landing page memakai ilustrasi bawaan.",
      confirmLabel: "Ya, hapus gambar",
    });
    if (!ok) return;
    setForm((current) => ({ ...current, image_url: "" }));
  };

  const fieldError = (key) =>
    errors[key] ? (
      <span className="mt-1.5 block text-xs font-medium text-brick-dark">{errors[key]}</span>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className={adminCardClass} noValidate>
      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brick font-heading text-sm font-extrabold text-paper">
          {story.step_order}
        </span>
        <h3 className="font-heading text-lg font-extrabold">Babak {story.step_order}</h3>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Judul Tab</span>
          <input className={inputClass} value={form.tab_title} onChange={update("tab_title")} maxLength={40} />
          {fieldError("tab_title")}
        </label>
        <label className="block">
          <span className={labelClass}>Headline</span>
          <input className={inputClass} value={form.headline} onChange={update("headline")} maxLength={120} />
          {fieldError("headline")}
        </label>
        <label className="block sm:col-span-2">
          <span className={labelClass}>Deskripsi</span>
          <textarea
            className={`${inputClass} min-h-[5rem] resize-y`}
            value={form.content}
            onChange={update("content")}
            maxLength={800}
          />
          {fieldError("content")}
        </label>

        <div className="sm:col-span-2">
          <span className={labelClass}>Gambar Babak</span>
          {form.image_url ? (
            <div className="flex items-start gap-3">
              <img
                src={form.image_url}
                alt={`Gambar babak ${story.step_order}`}
                className="h-28 w-40 rounded-xl object-cover"
              />
              <button
                type="button"
                onClick={removeImage}
                className="inline-flex items-center gap-1.5 rounded-full border border-brick/30 px-3.5 py-1.5 font-heading text-xs font-bold text-brick transition-colors hover:bg-brick hover:text-paper"
              >
                <Trash2 size={13} aria-hidden="true" />
                Hapus Gambar
              </button>
            </div>
          ) : (
            <p className="mb-2 flex items-center gap-1.5 text-xs text-charcoal-muted">
              <ImageIcon size={14} aria-hidden="true" />
              Belum ada gambar — ilustrasi bawaan akan dipakai.
            </p>
          )}
          <div className="mt-3">
            <ImageUploader
              images={form.image_url ? [form.image_url] : []}
              onChange={(nextImages) =>
                setForm((current) => ({
                  ...current,
                  image_url: nextImages[nextImages.length - 1] ?? "",
                }))
              }
              folder="stories"
            />
          </div>
          {fieldError("image_url")}
        </div>
      </div>

      {message.text && (
        <p
          role="status"
          className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${
            message.type === "error"
              ? "border border-brick/30 bg-brick/10 text-brick-dark"
              : "border border-leaf/30 bg-leaf/10 text-leaf-dark"
          }`}
        >
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={busy || !supabaseConfig.isConfigured}
        className="btn-primary mt-4 !px-5 !py-2.5 disabled:opacity-50"
      >
        <Save size={16} aria-hidden="true" />
        {busy ? "Menyimpan..." : "Simpan Babak"}
      </button>
    </form>
  );
}

export default function StoriesTab({ stories, onReload }) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-xl font-extrabold">Cerita (4 Babak)</h2>
        <p className="mt-1 text-sm text-charcoal-muted">
          Ubah judul tab, headline, deskripsi, dan gambar tiap babak.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} onReload={onReload} />
        ))}
      </div>
      {stories.length === 0 && (
        <p className="rounded-2xl bg-paper-light p-6 text-center text-sm text-charcoal-muted">
          Belum ada cerita di database. Jalankan seed di supabase/schema.sql.
        </p>
      )}
    </div>
  );
}
