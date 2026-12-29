import { useState } from "react";
import { Image as ImageIcon, Pencil, Save, Trash2 } from "lucide-react";
import { useConfirm } from "../../context/ConfirmContext.jsx";
import { supabaseConfig } from "../../lib/supabaseConfig.js";
import { formatZodErrors, storySchema } from "../../lib/validation.js";
import { STORIES } from "../../data/wisataData.js";
import AdminModal from "../AdminModal.jsx";
import ImageUploader from "../ImageUploader.jsx";
import ReadField from "../ReadField.jsx";
import {
  adminCardClass,
  getFileNameFromUrl,
  inputClass,
  labelClass,
  smallBtn,
} from "../ui.js";

const findStaticStory = (stepOrder) =>
  STORIES.find((item) => item.step === Number(stepOrder));

const getEffectiveImageUrl = (story) => {
  const own = typeof story.image_url === "string" ? story.image_url.trim() : "";
  if (own) return own;
  return findStaticStory(story.step_order)?.image?.src ?? "";
};

const buildForm = (story) => ({
  tab_title: story.tab_title ?? "",
  headline: story.headline ?? "",
  content: story.content ?? "",
  image_url: getEffectiveImageUrl(story),
});

export default function StoriesTab({ stories, onReload }) {
  const { confirm } = useConfirm();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ tab_title: "", headline: "", content: "", image_url: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [modalMessage, setModalMessage] = useState({ type: "", text: "" });
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const openEdit = (story) => {
    setEditing(story);
    setForm(buildForm(story));
    setErrors({});
    setModalMessage({ type: "", text: "" });
  };

  const closeEdit = () => {
    if (busy) return;
    setEditing(null);
    setErrors({});
    setModalMessage({ type: "", text: "" });
  };

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const removeImage = async () => {
    const ok = await confirm({
      title: "Hapus gambar babak?",
      message:
        "Gambar akan dikosongkan dan landing page menampilkan keterangan foto sedang dalam pemeliharaan.",
      confirmLabel: "Ya, hapus gambar",
    });
    if (!ok) return;
    setForm((current) => ({ ...current, image_url: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!editing) return;
    setErrors({});
    setModalMessage({ type: "", text: "" });

    const parsed = storySchema.safeParse({
      step_order: editing.step_order,
      tab_title: form.tab_title,
      headline: form.headline,
      content: form.content,
      image_url: form.image_url,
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
        .from("stories")
        .update({
          tab_title: parsed.data.tab_title,
          headline: parsed.data.headline,
          content: parsed.data.content,
          image_url: parsed.data.image_url,
        })
        .eq("id", editing.id);
      if (error) throw error;
      setFeedback({ type: "success", text: `Babak ${editing.step_order} berhasil disimpan.` });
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
        <h2 className="font-heading text-xl font-extrabold">Cerita (4 Babak)</h2>
        <p className="mt-1 text-sm text-charcoal-muted">
          Ubah judul tab, headline, deskripsi, dan gambar tiap babak.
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
        {stories.map((story) => {
          const effectiveImage = getEffectiveImageUrl(story);
          const fileName = getFileNameFromUrl(effectiveImage);
          return (
            <article key={story.id} className={`${adminCardClass} flex flex-col gap-4`}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-leaf font-heading text-sm font-extrabold text-white">
                    {story.step_order}
                  </span>
                  <h3 className="font-heading text-lg font-extrabold">
                    Babak {story.step_order}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => openEdit(story)}
                  className={`${smallBtn} bg-charcoal text-paper hover:bg-charcoal-soft`}
                >
                  <Pencil size={14} aria-hidden="true" />
                  Edit
                </button>
              </div>

              <div className="grid gap-3">
                <ReadField label="Judul Tab" value={story.tab_title} />
                <ReadField label="Headline" value={story.headline} />
                <ReadField label="Deskripsi" value={story.content} />
              </div>

              <div>
                <span className={labelClass}>Gambar Babak</span>
                {effectiveImage ? (
                  <div className="mt-1.5 flex flex-col gap-3 rounded-xl border border-charcoal/10 bg-paper p-3 sm:flex-row sm:items-start">
                    <img
                      src={effectiveImage}
                      alt={`Gambar babak ${story.step_order}`}
                      className="h-28 w-full rounded-xl object-cover sm:w-40"
                    />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-sm font-semibold text-charcoal">
                        <ImageIcon size={14} aria-hidden="true" />
                        <span className="break-all">{fileName}</span>
                      </p>
                      <p className="mt-1 break-all text-xs text-charcoal-muted">
                        {effectiveImage}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-leaf-dark">
                        Dipakai di landing page
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-1.5 flex items-center gap-1.5 rounded-xl border border-dashed border-charcoal/20 bg-paper p-4 text-xs text-charcoal-muted">
                    <ImageIcon size={14} aria-hidden="true" />
                    Belum ada gambar — landing page menampilkan keterangan foto sedang dalam pemeliharaan.
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {stories.length === 0 && (
        <p className="rounded-2xl bg-paper-light p-6 text-center text-sm text-charcoal-muted">
          Belum ada cerita di database. Jalankan seed di supabase/schema.sql.
        </p>
      )}

      <AdminModal
        open={Boolean(editing)}
        onClose={closeEdit}
        title={editing ? `Edit Babak ${editing.step_order}` : "Edit Babak"}
        description="Ubah data lalu simpan untuk memperbarui landing page."
      >
        {editing && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Judul Tab</span>
                <input
                  className={inputClass}
                  value={form.tab_title}
                  onChange={update("tab_title")}
                  maxLength={40}
                />
                {fieldError("tab_title")}
              </label>
              <label className="block">
                <span className={labelClass}>Headline</span>
                <input
                  className={inputClass}
                  value={form.headline}
                  onChange={update("headline")}
                  maxLength={120}
                />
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
                      alt={`Gambar babak ${editing.step_order}`}
                      className="h-28 w-40 rounded-xl object-cover"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="inline-flex items-center gap-1.5 rounded-full border border-brick/30 px-3.5 py-1.5 font-heading text-xs font-bold text-brick transition-colors hover:bg-brick hover:text-white"
                    >
                      <Trash2 size={13} aria-hidden="true" />
                      Hapus Gambar
                    </button>
                  </div>
                ) : (
                  <p className="mb-2 flex items-center gap-1.5 text-xs text-charcoal-muted">
                    <ImageIcon size={14} aria-hidden="true" />
                    Belum ada gambar — landing page menampilkan keterangan foto sedang dalam pemeliharaan.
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
                {busy ? "Menyimpan..." : "Simpan Babak"}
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
