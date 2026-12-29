import {
  CALCULATOR_ITEMS,
  FACILITIES,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  PACKAGES,
  SITE_ADDRESS,
  SITE_NAME,
  SITE_OPEN_HOURS,
  SITE_OPEN_HOURS_NOTE,
  STORIES,
  TIKTOK_URL,
  WHATSAPP_NUMBER,
} from "./wisataData.js";
import { isSafeUrl } from "../lib/security.js";
import { getCalculatorCopy, mergeContent } from "./siteContent.js";
import { loadSiteContent } from "./contentStore.js";

export const FALLBACK_SETTINGS = {
  siteName: SITE_NAME,
  address: SITE_ADDRESS,
  openHours: `${SITE_OPEN_HOURS} (${SITE_OPEN_HOURS_NOTE})`,
  whatsappNumber: WHATSAPP_NUMBER,
  googleMapsUrl: GOOGLE_MAPS_URL,
  instagramUrl: INSTAGRAM_URL,
  tiktokUrl: TIKTOK_URL,
};

export const FALLBACK_DATA = {
  settings: FALLBACK_SETTINGS,
  content: mergeContent(),
  facilities: [...FACILITIES].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
  stories: [...STORIES].sort((a, b) => a.step - b.step),
  packages: PACKAGES,
};

const isDisplayableImage = (url) =>
  typeof url === "string" &&
  url.length > 0 &&
  (url.startsWith("/") || isSafeUrl(url));

const findStaticFacility = (name) =>
  FACILITIES.find(
    (item) => String(item.name).toLowerCase() === String(name ?? "").toLowerCase()
  );

export function calculatorKeyForName(name) {
  return String(name ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

export function buildCalculatorItems(facilities, content) {
  const copy = getCalculatorCopy(content);
  const source = Array.isArray(facilities) && facilities.length > 0 ? facilities : FACILITIES;
  const seen = new Set();
  const items = [];

  source.forEach((facility) => {
    const enabled = facility.isCalculatorItem || facility.calculatorKey;
    if (!enabled || facility.price == null) return;
    const key = facility.calculatorKey || calculatorKeyForName(facility.name);
    if (!key || seen.has(key)) return;
    seen.add(key);
    const staticItem = CALCULATOR_ITEMS.find((item) => item.key === key);
    const text = copy[key];
    items.push({
      key,
      label: text?.label || facility.name || staticItem?.label || key,
      unit: facility.priceLabel || text?.unit || staticItem?.unit || "",
      price: Number.isFinite(facility.price) ? facility.price : staticItem?.price ?? 0,
      description: staticItem?.description || facility.description || "",
    });
  });

  if (items.length > 0) return items;
  return CALCULATOR_ITEMS.map((item) => {
    const text = copy[item.key] ?? item;
    return { ...item, label: text.label, unit: text.unit };
  });
}

const LEGACY_WA_LABEL = "Hubungi pengelola via WA";

export function applyStaticFacilityDefaults(row) {
  const staticMatch = findStaticFacility(row?.name);
  if (!staticMatch) return row;
  const legacy =
    row.price == null &&
    row.price_label === LEGACY_WA_LABEL &&
    staticMatch.price != null;
  if (!legacy) return row;
  return {
    ...row,
    price: staticMatch.price,
    price_label: staticMatch.priceLabel,
    description: staticMatch.description || row.description,
  };
}

export function withStaticFacilityImages(rows) {
  if (!Array.isArray(rows)) return [];
  return rows.map((row) => {
    const remoteImages = Array.isArray(row?.images)
      ? row.images.filter(isDisplayableImage)
      : [];
    if (remoteImages.length > 0) return { ...row, images: remoteImages };
    const fallback = findStaticFacility(row?.name)?.images ?? [];
    return { ...row, images: fallback.map((image) => image.src) };
  });
}

const findStaticPackage = (name) =>
  PACKAGES.find(
    (item) => String(item.name).toLowerCase() === String(name ?? "").toLowerCase()
  );

const findStaticStoryByStep = (step) =>
  STORIES.find((item) => item.step === Number(step));

function normalizeFacility(rawRow) {
  const row = applyStaticFacilityDefaults(rawRow);
  const staticMatch = findStaticFacility(row.name);
  const remoteImages = Array.isArray(row.images)
    ? row.images.filter(isDisplayableImage)
    : [];
  const images =
    remoteImages.length > 0
      ? remoteImages.map((src) => ({
          src,
          alt: `Foto ${row.name}`,
        }))
      : staticMatch?.images ?? [];

  return {
    id: row.id ?? staticMatch?.id ?? String(row.name),
    name: row.name ?? "Fasilitas",
    category: row.category ?? "Umum",
    price: Number.isInteger(row.price) ? row.price : null,
    priceLabel: row.price_label ?? "",
    description: row.description ?? "",
    images,
    calculatorKey:
      staticMatch?.calculatorKey ??
      (row.is_calculator_item ? calculatorKeyForName(row.name) : null),
    isCalculatorItem:
      row.is_calculator_item !== undefined
        ? Boolean(row.is_calculator_item)
        : Boolean(staticMatch?.calculatorKey),
    sortOrder: Number.isFinite(row.sort_order) ? row.sort_order : 0,
  };
}

function normalizeStory(row) {
  const step = Number(row.step_order) || 1;
  const staticMatch = findStaticStoryByStep(step);
  const image = isDisplayableImage(row.image_url)
    ? { src: row.image_url, alt: row.headline ?? row.tab_title ?? "Cerita" }
    : staticMatch?.image ?? null;

  return {
    id: row.id ?? `step-${step}`,
    step,
    tabTitle: row.tab_title ?? `Babak ${step}`,
    headline: row.headline ?? "",
    content: row.content ?? "",
    image,
  };
}

function normalizePackage(row, calculatorLabels) {
  const staticMatch = findStaticPackage(row.name);
  const raw = row.items_json;
  let calculator = {};
  let highlights = [];

  if (Array.isArray(raw)) {
    highlights = raw.map((item) => String(item));
    calculator = { ...(staticMatch?.calculator ?? {}) };
  } else if (raw && typeof raw === "object") {
    Object.entries(raw).forEach(([key, value]) => {
      const qty = Number(value);
      if (calculatorLabels[key] && Number.isFinite(qty) && qty > 0) {
        calculator[key] = qty;
      }
    });
    highlights = Object.entries(calculator).map(([key, qty]) => {
      const entry = calculatorLabels[key];
      return `${qty}x ${entry?.label ?? key}`;
    });
  }

  if (highlights.length === 0) {
    highlights = staticMatch?.highlights ?? [];
  }

  return {
    id: row.id ?? staticMatch?.id ?? String(row.name),
    name: row.name ?? "Paket",
    description: row.description ?? "",
    totalPrice: Number.isFinite(row.total_price) ? row.total_price : 0,
    items: highlights,
    highlights,
    calculator,
    sortOrder: Number.isFinite(row.sort_order) ? row.sort_order : 0,
    popular: staticMatch?.popular ?? false,
  };
}

export function normalizeRemoteData({ settingsRow, facilityRows, storyRows, packageRows }) {
  const settings = settingsRow
    ? {
        siteName: settingsRow.site_name || FALLBACK_SETTINGS.siteName,
        address: settingsRow.address || FALLBACK_SETTINGS.address,
        openHours: settingsRow.open_hours || FALLBACK_SETTINGS.openHours,
        whatsappNumber: settingsRow.whatsapp_number ?? "",
        googleMapsUrl: settingsRow.google_maps_url || FALLBACK_SETTINGS.googleMapsUrl,
        instagramUrl: settingsRow.instagram_url || FALLBACK_SETTINGS.instagramUrl,
        tiktokUrl: settingsRow.tiktok_url || FALLBACK_SETTINGS.tiktokUrl,
      }
    : FALLBACK_SETTINGS;

  const content = mergeContent(settingsRow?.content);
  const calculatorLabels = getCalculatorCopy(content);
  const calculatorItems = buildCalculatorItems(
    Array.isArray(facilityRows) && facilityRows.length > 0
      ? facilityRows
          .filter((row) => row.is_active !== false)
          .map(normalizeFacility)
          .sort((a, b) => a.sortOrder - b.sortOrder)
      : FALLBACK_DATA.facilities,
    content
  );
  calculatorItems.forEach((item) => {
    calculatorLabels[item.key] = { ...item, label: item.label, unit: item.unit };
  });

  const facilities =
    Array.isArray(facilityRows) && facilityRows.length > 0
      ? facilityRows
          .filter((row) => row.is_active !== false)
          .map(normalizeFacility)
          .sort((a, b) => a.sortOrder - b.sortOrder)
      : FALLBACK_DATA.facilities;

  const stories =
    Array.isArray(storyRows) && storyRows.length > 0
      ? storyRows.map(normalizeStory).sort((a, b) => a.step - b.step)
      : FALLBACK_DATA.stories;

  const packages =
    Array.isArray(packageRows) && packageRows.length > 0
      ? packageRows
          .map((row) => normalizePackage(row, calculatorLabels))
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      : FALLBACK_DATA.packages;

  return { settings, content, facilities, stories, packages };
}

const withTimeout = (promise, ms = 6000) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      window.setTimeout(() => reject(new Error("timeout")), ms)
    ),
  ]);

export async function fetchSiteData(supabase) {
  if (!supabase) return FALLBACK_DATA;

  try {
    const [settingsRes, facilitiesRes, storiesRes, packagesRes] = await withTimeout(
      Promise.all([
        supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
        supabase.from("facilities").select("*").order("sort_order", { ascending: true }),
        supabase.from("stories").select("*").order("step_order", { ascending: true }),
        supabase.from("packages").select("*").order("sort_order", { ascending: true }),
      ])
    );

    if (facilitiesRes.error && storiesRes.error && packagesRes.error) {
      return FALLBACK_DATA;
    }

    const rawSettings = settingsRes.error ? null : settingsRes.data;
    let settingsRow = rawSettings;
    if (rawSettings) {
      const loaded = await loadSiteContent(supabase, rawSettings);
      settingsRow = { ...rawSettings, content: loaded.content };
    }

    return normalizeRemoteData({
      settingsRow,
      facilityRows: facilitiesRes.error ? [] : facilitiesRes.data,
      storyRows: storiesRes.error ? [] : storiesRes.data,
      packageRows: packagesRes.error ? [] : packagesRes.data,
    });
  } catch {
    return FALLBACK_DATA;
  }
}
