import {
  CONTENT_SECTIONS,
  collectSectionStrings,
} from "../data/siteContent.js";
import { formatRupiah } from "../data/wisataData.js";

export const ADMIN_SEARCH_TABS = [
  { id: "content", label: "Konten Landing Page" },
  { id: "facilities", label: "Fasilitas & Harga" },
  { id: "stories", label: "Cerita" },
  { id: "packages", label: "Paket" },
  { id: "settings", label: "Pengaturan Umum" },
];

const SETTINGS_FIELDS = [
  ["site_name", "Nama Situs"],
  ["address", "Alamat"],
  ["open_hours", "Jam Buka"],
  ["whatsapp_number", "Nomor WhatsApp"],
  ["google_maps_url", "Google Maps URL"],
  ["instagram_url", "Instagram URL"],
  ["tiktok_url", "TikTok URL"],
];

const tokenize = (query) =>
  String(query ?? "")
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.trim())
    .filter(Boolean);

const matchesTokens = (text, tokens) => {
  const haystack = String(text ?? "").toLowerCase();
  return tokens.every((token) => haystack.includes(token));
};

const snippet = (text, max = 90) => {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1)}…`;
};

const humanize = (value) =>
  String(value ?? "")
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/^\w/, (char) => char.toUpperCase());

const labelFromPath = (path) => {
  const parts = String(path ?? "").split(".");
  const last = parts[parts.length - 1] ?? "";
  if (/^\d+$/.test(last)) {
    const parent = parts[parts.length - 2] ?? "";
    return `${humanize(parent)} ${Number(last) + 1}`;
  }
  return humanize(last);
};

export function buildAdminSearchResults({ query, settings, facilities, stories, packages, content }) {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const results = [];

  CONTENT_SECTIONS.forEach((section) => {
    const entries = collectSectionStrings(content, section);
    const matching = entries.filter((entry) =>
      matchesTokens(
        `${section.label} ${labelFromPath(entry.path)} ${entry.text}`,
        tokens
      )
    );
    matching.slice(0, 4).forEach((entry) => {
      results.push({
        id: `content-${section.id}-${entry.path}`,
        tab: "content",
        sectionId: section.id,
        group: "Konten Landing Page",
        title: `${section.label} · ${labelFromPath(entry.path)}`,
        snippet: snippet(entry.text),
      });
    });
  });

  (facilities ?? []).forEach((row) => {
    const priceText =
      row.price != null ? formatRupiah(row.price) : row.price_label ?? "";
    const haystack = [row.name, row.category, row.description, row.price_label, priceText].join(" ");
    if (!matchesTokens(haystack, tokens)) return;
    results.push({
      id: `facility-${row.id}`,
      tab: "facilities",
      group: "Fasilitas & Harga",
      title: row.name,
      snippet: snippet([row.category, priceText, row.description].filter(Boolean).join(" · ")),
    });
  });

  (stories ?? []).forEach((row) => {
    const haystack = [row.tab_title, row.headline, row.content].join(" ");
    if (!matchesTokens(haystack, tokens)) return;
    results.push({
      id: `story-${row.id ?? row.step_order}`,
      tab: "stories",
      group: "Cerita",
      title: `Babak ${row.step_order ?? ""} · ${row.tab_title ?? row.headline ?? ""}`,
      snippet: snippet(row.content ?? row.headline ?? ""),
    });
  });

  (packages ?? []).forEach((row) => {
    const haystack = [row.name, row.description].join(" ");
    if (!matchesTokens(haystack, tokens)) return;
    results.push({
      id: `package-${row.id ?? row.name}`,
      tab: "packages",
      group: "Paket",
      title: row.name,
      snippet: snippet(row.description ?? ""),
    });
  });

  if (settings) {
    SETTINGS_FIELDS.forEach(([key, label]) => {
      const value = settings[key];
      if (!matchesTokens(`${label} ${value ?? ""}`, tokens)) return;
      results.push({
        id: `setting-${key}`,
        tab: "settings",
        group: "Pengaturan Umum",
        title: label,
        snippet: snippet(value ?? "Belum diatur"),
      });
    });
  }

  return results;
}
