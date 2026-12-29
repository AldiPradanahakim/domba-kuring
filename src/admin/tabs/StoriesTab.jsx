import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { supabaseConfig } from "../../lib/supabaseConfig.js";
import { adminCardClass, inputClass, labelClass } from "../ui.js";

function StoryCard({ story, onReload }) {
  const [form, setForm] = useState({
    tab_title: story.tab_title ?? "",
    headline: story.headline ?? "",
    content: story.content ?? "",
    image_url: story.image_url ?? "",
  });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    setForm({
      tab_title: story.tab_title ?? "",
      headline: story.headline ?? "",
      content: story.content ?? "",
      image_url: story.image_url ?? "",
    });
  }, [story]);

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.tab_title.trim() || !form.headline.trim() || !form.content.trim()) {
      setMessage({ type: "error", text: "Judul tab, headline, dan deskripsi wajib diisi." });
      return;
    }
    setBusy(true);
    setMessage({ type: "", text: "" });
    try {
      const { supabase } = await import("../../lib/supabase.js");
      const { error } = await supabase
        .from("stories")
        .update({
          tab_title: form.tab_title.trim(),
          headline: form.headline.trim(),
          content: form.content.trim(),
          image_url: form.image_url.trim(),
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
        </label>
        <label className="block">
          <span className={labelClass}>Headline</span>
          <input className={inputClass} value={form.headline} onChange={update("headline")} maxLength={120} />
        </label>
        <label className="block sm:col-span-2">
          <span className={labelClass}>Deskripsi</span>
          <textarea
            className={`${inputClass} min-h-[5rem] resize-y`}
            value={form.content}
            onChange={update("content")}
            maxLength={800}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className={labelClass}>URL Gambar (kosongkan untuk ilustrasi bawaan)</span>
          <input
            className={inputClass}
            value={form.image_url}
            onChange={update("image_url")}
            placeholder="/images/tempat-camping.jpeg atau https://..."
          />
        </label>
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
