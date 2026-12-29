import {
  ACTIVITIES,
  BOOKING_STEPS,
  CALCULATOR_ITEMS,
  HERO_CONTENT,
  HERO_IMAGE,
  SITE_GREETING,
  SITE_TAGLINE,
} from "./wisataData.js";

/* ============================================================
   KONTEN LANDING PAGE — Nilai default + penggabungan konten
   yang tersimpan di Supabase (site_settings.content).
   Semua teks di sini bisa diubah dari Dashboard Admin.
   ============================================================ */

const SITE_NAME = "Bukit Domba Kuring";

export const DEFAULT_CONTENT = {
  brand: {
    prefix: "Bukit Domba",
    accent: "Kuring",
    greeting: SITE_GREETING,
    metaTitle: "{siteName} — Jurnal Petualangan Sunda di Sumedang",
    metaDescription:
      "Bukit Domba Kuring — perpaduan tradisi Sunda dan petualangan seru dalam satu bukit di Tanjungkerta, Sumedang. Camping, ATV, kolam renang, dan atraksi adu domba.",
  },
  navbar: {
    links: [
      { href: "#cerita", label: "Cerita" },
      { href: "#fasilitas", label: "Fasilitas" },
      { href: "#paket", label: "Paket & Harga" },
      { href: "#lokasi", label: "Lokasi" },
    ],
    ctaLabel: "Pesan via WA",
    whatsappMessage: `Halo ${SITE_NAME}, saya ingin bertanya tentang kunjungan ke ${SITE_NAME}.`,
  },
  hero: {
    eyebrow: HERO_CONTENT.eyebrow,
    titlePrefix: "Wilujeng Sumping di",
    titleHighlight: SITE_NAME,
    subtitle: HERO_CONTENT.subtitle,
    description: HERO_CONTENT.description ?? SITE_TAGLINE,
    primaryCtaLabel: HERO_CONTENT.primaryCta.label,
    secondaryCtaLabel: HERO_CONTENT.secondaryCta.label,
    scrollHint: "Gulir untuk menjelajah",
    activities: [...ACTIVITIES],
    imageSrc: HERO_IMAGE.src,
    imageAlt: HERO_IMAGE.alt,
  },
  stories: {
    eyebrow: "Babak demi babak",
    title: "Satu Bukit, Empat Cerita",
    description:
      "Empat suasana dalam satu kunjungan. Pilih babak yang ingin kamu bayangkan lebih dulu.",
    ctaLabel: "Lihat fasilitas terkait",
  },
  facilities: {
    eyebrow: "Katalog fasilitas",
    title: "Pilih keseruanmu",
    description:
      "Dari camping dan ATV sampai gazebo untuk bersantai — semua harga jujur, tanpa kejutan.",
    searchPlaceholder: "Cari fasilitas...",
    detailLabel: "Lihat Detail",
    emptyCategoryText: "Belum ada fasilitas di kategori ini.",
    emptySearchText: "Belum ada fasilitas yang cocok dengan pencarianmu.",
  },
  packages: {
    eyebrow: "Paket hemat",
    title: "Liburan seru, dompet tetap aman",
    description:
      "Pilih paket yang paling pas. Jumlah item otomatis masuk ke kalkulator di bawah.",
    popularLabel: "Paling laris",
    unitLabel: "/ paket",
    ctaLabel: "Pilih paket ini",
  },
  calculator: {
    eyebrow: "Kalkulator biaya",
    title: "Hitung biaya liburanmu",
    description:
      "Atur jumlah item di bawah, lalu kirim rincian otomatis lewat WhatsApp. Estimasi ini belum termasuk Villa dan Jeep.",
    nameLabel: "Nama pengunjung",
    namePlaceholder: "Contoh: Asep",
    dateLabel: "Rencana datang",
    summaryTitle: "Rincian pesanan",
    emptyText:
      "Belum ada item dipilih. Tekan tombol + pada daftar atau pilih paket di atas.",
    totalLabel: "Estimasi total",
    sendLabel: "Kirim Pesanan ke WhatsApp",
    note: "Pesanan diteruskan ke pengelola untuk konfirmasi ketersediaan.",
    items: CALCULATOR_ITEMS.reduce((acc, item) => {
      acc[item.key] = { label: item.label, unit: item.unit };
      return acc;
    }, {}),
  },
  location: {
    eyebrow: "Rencana kunjungan",
    title: "Booking cuma 3 langkah",
    description:
      "Gampang, tanpa aplikasi tambahan. Tinggal pilih, chat, lalu datang.",
    steps: BOOKING_STEPS.map((step) => ({
      title: step.title,
      description: step.description,
    })),
    mapEyebrow: "Lokasi",
    mapTitle: "Cara ke sini",
    addressLabel: "Alamat",
    hoursLabel: "Jam buka",
    mapsCtaLabel: "Buka di Google Maps",
    mapBadge: "Tanjungkerta, Sumedang",
    mapQuery: `${SITE_NAME} Tanjungkerta Sumedang`,
  },
  footer: {
    description:
      "Akhir pekan ini mau camping? Kabur ke perbukitan Sumedang, rasakan tradisi Sunda dan petualangan seru dalam satu bukit.",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
    whatsappMessage: `Halo ${SITE_NAME}, saya ingin bertanya tentang kunjungan.`,
    exploreTitle: "Jelajahi",
    extraLinkLabel: "Hitung Biaya",
    visitTitle: "Kunjungi",
    mapsLabel: "Buka di Google Maps",
    creditTitle:
      "Hasil Terapan (Applied Output) Pengembangan Bisnis & Digitalisasi UMKM • Tugas Kelompok Kebijakan dan Strategi KUMKM (C)",
    creditProgram:
      "Program Studi Ilmu Administrasi Bisnis, Fakultas Ilmu Sosial dan Ilmu Politik, Universitas Pasundan Bandung (2026)",
    creditLecturerLabel: "Dosen Pengampu",
    creditLecturer: "Dr. Dindin Abdurohim BS, S.Sos., M.M., M.Si.",
    creditTeamLabel: "Tim Penyusun",
    creditTeam:
      "Shaifa Nur Fauziaturohmah (232040006) • Hasna Alifah Azzahra (232040028) • Alinda Septiani (232040056) • Abdul Aziz (232040121)",
    copyrightText:
      "© {year} {siteName}. Jurnal Petualangan Sunda di Tanjungkerta, Sumedang.",
    copyrightExtra: "Dibuat dengan hangat untuk para pencari kabur sejenak.",
  },
  fab: {
    label: "Chat WhatsApp",
    message: `Halo ${SITE_NAME}, saya ingin bertanya tentang kunjungan.`,
  },
  facilityModal: {
    orderLabel: "Pesan / Tanya via WhatsApp",
    closeLabel: "Tutup",
    photoLabel: "Foto sedang dalam pemeliharaan",
  },
};

export const CONTENT_SECTIONS = [
  {
    id: "brand",
    label: "Merek & Navigasi",
    description: "Nama merek, greeting preloader, judul tab browser, dan menu navigasi.",
    keys: ["brand", "navbar"],
  },
  {
    id: "hero",
    label: "Hero",
    description: "Teks pembuka, tombol aksi, foto latar, dan daftar aktivitas berjalan.",
    keys: ["hero"],
  },
  {
    id: "stories",
    label: "Cerita",
    description: "Judul dan deskripsi bagian cerita 4 babak.",
    keys: ["stories"],
  },
  {
    id: "facilities",
    label: "Fasilitas",
    description: "Judul bagian fasilitas, label pencarian, dan label detail.",
    keys: ["facilities", "facilityModal"],
  },
  {
    id: "packages",
    label: "Paket",
    description: "Judul bagian paket, label populer, dan tombol pilih paket.",
    keys: ["packages"],
  },
  {
    id: "location",
    label: "Lokasi & Booking",
    description: "Langkah booking, judul peta, dan label tombol Google Maps.",
    keys: ["location"],
  },
  {
    id: "footer",
    label: "Footer & Kredit",
    description: "Deskripsi footer, judul kolom, blok kredit tim, dan copyright.",
    keys: ["footer"],
  },
  {
    id: "fab",
    label: "Tombol WhatsApp",
    description: "Label dan pesan otomatis tombol WhatsApp melayang.",
    keys: ["fab"],
  },
];

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

export function collectContentStrings(value, basePath = "") {
  const entries = [];
  if (typeof value === "string") {
    const text = value.trim();
    if (text) entries.push({ path: basePath, text });
    return entries;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      entries.push(...collectContentStrings(item, basePath ? `${basePath}.${index}` : String(index)));
    });
    return entries;
  }
  if (isPlainObject(value)) {
    Object.entries(value).forEach(([key, item]) => {
      entries.push(...collectContentStrings(item, basePath ? `${basePath}.${key}` : key));
    });
  }
  return entries;
}

export function collectSectionStrings(content, section) {
  const entries = [];
  section.keys.forEach((key) => {
    entries.push(...collectContentStrings(content?.[key], key));
  });
  return entries;
}

const REQUIRED_PATHS = [
  ["brand", "prefix"],
  ["brand", "accent"],
  ["brand", "metaTitle"],
  ["navbar", "ctaLabel"],
  ["hero", "eyebrow"],
  ["hero", "titlePrefix"],
  ["hero", "titleHighlight"],
  ["hero", "subtitle"],
  ["hero", "description"],
  ["hero", "primaryCtaLabel"],
  ["hero", "secondaryCtaLabel"],
  ["hero", "scrollHint"],
  ["stories", "eyebrow"],
  ["stories", "title"],
  ["stories", "description"],
  ["stories", "ctaLabel"],
  ["facilities", "eyebrow"],
  ["facilities", "title"],
  ["facilities", "description"],
  ["facilities", "searchPlaceholder"],
  ["facilities", "detailLabel"],
  ["packages", "eyebrow"],
  ["packages", "title"],
  ["packages", "description"],
  ["packages", "popularLabel"],
  ["packages", "unitLabel"],
  ["packages", "ctaLabel"],
  ["location", "eyebrow"],
  ["location", "title"],
  ["location", "description"],
  ["location", "mapEyebrow"],
  ["location", "mapTitle"],
  ["location", "addressLabel"],
  ["location", "hoursLabel"],
  ["location", "mapsCtaLabel"],
  ["location", "mapBadge"],
  ["footer", "exploreTitle"],
  ["footer", "visitTitle"],
  ["footer", "copyrightText"],
];

const isBlank = (value) =>
  typeof value !== "string" || value.trim().length === 0;

export function validateContentDraft(content) {
  const errors = {};

  REQUIRED_PATHS.forEach(([section, key]) => {
    if (isBlank(content?.[section]?.[key])) {
      errors[`${section}.${key}`] = "Wajib diisi.";
    }
  });

  const links = Array.isArray(content?.navbar?.links) ? content.navbar.links : [];
  if (links.length === 0) errors["navbar.links"] = "Minimal satu tautan navigasi.";
  links.forEach((link, index) => {
    if (isBlank(link?.label)) errors[`navbar.links.${index}.label`] = "Label wajib diisi.";
    if (isBlank(link?.href)) {
      errors[`navbar.links.${index}.href`] = "Tujuan tautan wajib diisi.";
    } else if (!/^(#|https:\/\/|\/)/.test(link.href.trim())) {
      errors[`navbar.links.${index}.href`] = "Gunakan #anchor, /path, atau https://";
    }
  });

  const activities = Array.isArray(content?.hero?.activities)
    ? content.hero.activities.filter((item) => String(item ?? "").trim())
    : [];
  if (activities.length === 0) {
    errors["hero.activities"] = "Minimal satu aktivitas untuk teks berjalan.";
  }

  const steps = Array.isArray(content?.location?.steps) ? content.location.steps : [];
  if (steps.length === 0) errors["location.steps"] = "Minimal satu langkah booking.";
  steps.forEach((step, index) => {
    if (isBlank(step?.title)) errors[`location.steps.${index}.title`] = "Judul langkah wajib diisi.";
    if (isBlank(step?.description)) {
      errors[`location.steps.${index}.description`] = "Deskripsi langkah wajib diisi.";
    }
  });

  return errors;
}

export function sanitizeContentDraft(content) {
  const cleanValue = (value) => {
    if (typeof value === "string") return value.trim();
    if (Array.isArray(value)) {
      return value
        .map(cleanValue)
        .filter((item) => item !== "");
    }
    if (isPlainObject(value)) {
      const result = {};
      Object.entries(value).forEach(([key, item]) => {
        result[key] = cleanValue(item);
      });
      return result;
    }
    return value;
  };

  const clean = cleanValue(mergeContent(content));
  if (Array.isArray(clean.hero?.activities) && clean.hero.activities.length === 0) {
    clean.hero.activities = [...DEFAULT_CONTENT.hero.activities];
  }
  return clean;
}

function mergeValue(base, override) {
  if (Array.isArray(base)) {
    if (!Array.isArray(override)) return base;
    if (base.length > 0 && isPlainObject(base[0])) {
      return base.map((item, index) =>
        mergeValue(item, isPlainObject(override[index]) ? override[index] : {})
      );
    }
    if (base.every((item) => typeof item === "string")) {
      const list = override
        .filter((item) => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean);
      return list.length > 0 ? list : base;
    }
    return override;
  }

  if (isPlainObject(base)) {
    const result = {};
    Object.keys(base).forEach((key) => {
      result[key] =
        override[key] === undefined ? base[key] : mergeValue(base[key], override[key]);
    });
    return result;
  }

  return typeof override === typeof base ? override : base;
}

export function mergeContent(overrides) {
  if (!isPlainObject(overrides)) return mergeValue(DEFAULT_CONTENT, {});
  const { calculator: _calculator, ...editable } = overrides;
  return mergeValue(DEFAULT_CONTENT, editable);
}

export function getCalculatorCopy(content) {
  const items = content?.calculator?.items ?? {};
  return CALCULATOR_ITEMS.reduce((acc, item) => {
    const override = items[item.key] ?? {};
    const label =
      typeof override.label === "string" && override.label.trim()
        ? override.label.trim()
        : item.label;
    const unit =
      typeof override.unit === "string" && override.unit.trim()
        ? override.unit.trim()
        : item.unit;
    acc[item.key] = { ...item, label, unit };
    return acc;
  }, {});
}

export function resolveTokens(text, settings) {
  const year = new Date().getFullYear();
  const siteName = settings?.siteName || SITE_NAME;
  return String(text ?? "")
    .replaceAll("{year}", String(year))
    .replaceAll("{siteName}", siteName);
}
