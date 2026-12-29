import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { useConfirm } from "../context/ConfirmContext.jsx";
import { supabaseConfig } from "../lib/supabaseConfig.js";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  removeImageByUrl,
  uploadImageFiles,
  validateImageFile,
} from "../lib/upload.js";

export default function ImageUploader({ images, onChange, folder = "facilities" }) {
  const inputRef = useRef(null);
  const { confirm } = useConfirm();
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleSelect = async (event) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;

    const previewErrors = files
      .map((file) => validateImageFile(file))
      .filter((item) => item != null);
    const validFiles = files.filter((file) => validateImageFile(file) == null);

    if (previewErrors.length > 0) {
      setMessage({ type: "error", text: previewErrors.join(" ") });
    }

    if (validFiles.length === 0) return;
    if (!supabaseConfig.isConfigured) {
      setMessage({
        type: "error",
        text: "Supabase belum dikonfigurasi. Upload dinonaktifkan.",
      });
      return;
    }

    setUploading(true);
    try {
      const { supabase, STORAGE_BUCKET } = await import("../lib/supabase.js");
      const { uploadedUrls, errors } = await uploadImageFiles(
        supabase,
        STORAGE_BUCKET,
        validFiles,
        folder
      );
      if (uploadedUrls.length > 0) {
        onChange([...images, ...uploadedUrls]);
        setMessage({
          type: "success",
          text: `${uploadedUrls.length} foto berhasil diunggah.`,
        });
      }
      if (errors.length > 0) {
        setMessage({ type: "error", text: errors.join(" ") });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: `Upload gagal: ${error?.message ?? "kesalahan tidak diketahui"}`,
      });
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async (url) => {
    const ok = await confirm({
      title: "Hapus foto ini?",
      message:
        "Foto akan dihapus dari daftar fasilitas. Foto yang tersimpan di Supabase Storage juga ikut dihapus.",
      confirmLabel: "Ya, hapus foto",
    });
    if (!ok) return;

    if (supabaseConfig.isConfigured && /^https:\/\//.test(url)) {
      try {
        const { supabase, STORAGE_BUCKET } = await import("../lib/supabase.js");
        await removeImageByUrl(supabase, STORAGE_BUCKET, url);
      } catch {
        // tetap lanjut menghapus dari daftar walau file storage gagal dihapus
      }
    }
    onChange(images.filter((item) => item !== url));
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading || !supabaseConfig.isConfigured}
          className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 font-heading text-xs font-bold text-paper transition-colors hover:bg-charcoal-soft disabled:cursor-not-allowed disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 size={14} aria-hidden="true" className="animate-spin" />
          ) : (
            <ImagePlus size={14} aria-hidden="true" />
          )}
          {uploading ? "Mengunggah..." : "Pilih Foto"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={ALLOWED_IMAGE_TYPES.join(",")}
          multiple
          className="hidden"
          onChange={handleSelect}
        />
        <span className="text-xs text-charcoal-muted">
          JPG/PNG/WEBP, maks 2 MB per foto
        </span>
      </div>

      {message.text && (
        <p
          role="status"
          className={`mt-2 text-xs font-medium ${
            message.type === "error" ? "text-brick-dark" : "text-leaf-dark"
          }`}
        >
          {message.text}
        </p>
      )}

      {images.length > 0 && (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {images.map((url, index) => (
            <li
              key={`${url}-${index}`}
              className="group relative overflow-hidden rounded-xl border border-charcoal/10 bg-paper-dark"
            >
              <img src={url} alt={`Foto ${index + 1}`} className="aspect-[4/3] w-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemove(url)}
                aria-label={`Hapus foto ${index + 1}`}
                className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-charcoal/80 text-paper shadow-card transition-colors hover:bg-brick"
              >
                <Trash2 size={13} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {images.length === 0 && (
        <p className="mt-3 rounded-xl border border-dashed border-charcoal/20 p-4 text-center text-xs text-charcoal-muted">
          Belum ada foto. Landing page akan menampilkan keterangan foto sedang dalam pemeliharaan.
        </p>
      )}

      <p className="sr-only">
        Ukuran maksimal {MAX_IMAGE_BYTES / 1024 / 1024} MB per file.
      </p>
    </div>
  );
}
