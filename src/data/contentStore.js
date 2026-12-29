import { mergeContent } from "./siteContent.js";

/* ============================================================
   Penyimpanan konten landing page.
   - Utama: kolom jsonb `site_settings.content`.
   - Cadangan: file JSON publik di Supabase Storage
     (`wisata-images/content/site-content.json`) agar konten tetap
     bisa diedit dari admin walau kolom belum dimigrasikan.
   ============================================================ */

export const SITE_CONTENT_BUCKET = "wisata-images";
export const SITE_CONTENT_PATH = "content/site-content.json";

export const hasContentColumn = (settingsRow) =>
  Boolean(
    settingsRow &&
      Object.prototype.hasOwnProperty.call(settingsRow, "content")
  );

export async function fetchStoredSiteContent(supabase) {
  if (!supabase) return { content: null, source: "default" };
  try {
    const { data } = supabase.storage
      .from(SITE_CONTENT_BUCKET)
      .getPublicUrl(SITE_CONTENT_PATH);
    const publicUrl = data?.publicUrl;
    if (!publicUrl) return { content: null, source: "default" };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    let response;
    try {
      response = await fetch(`${publicUrl}?t=${Date.now()}`, {
        cache: "no-store",
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }
    if (!response.ok) return { content: null, source: "default" };

    const raw = await response.json();
    return { content: mergeContent(raw), source: "storage" };
  } catch {
    return { content: null, source: "default" };
  }
}

export async function saveStoredSiteContent(supabase, content) {
  const blob = new Blob([JSON.stringify(content)], {
    type: "application/json",
  });
  const { error } = await supabase.storage
    .from(SITE_CONTENT_BUCKET)
    .upload(SITE_CONTENT_PATH, blob, {
      upsert: true,
      cacheControl: "0",
      contentType: "application/json",
    });
  if (error) throw error;
}

export async function loadSiteContent(supabase, settingsRow) {
  if (hasContentColumn(settingsRow)) {
    return { content: mergeContent(settingsRow.content), source: "database" };
  }
  const stored = await fetchStoredSiteContent(supabase);
  return {
    content: stored.content ?? mergeContent(),
    source: stored.source,
  };
}
