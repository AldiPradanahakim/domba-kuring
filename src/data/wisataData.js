/* ============================================================
   BUKIT DOMBA KURING — Data Terpusat
   Semua konten landing page diambil dari file ini.
   ============================================================ */

export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/czQAjLgKYwnssT977";
export const INSTAGRAM_URL =
  "https://www.instagram.com/bukitdombakuring?avpt=cmFqYnl1NjR0eDVo";
export const TIKTOK_URL =
  "https://www.tiktok.com/@bukitdombakuring?_r=1&_t=ZS-9CcutnJ1hpu";
export const WHATSAPP_NUMBER = "";

export const WHATSAPP_EMPTY_MESSAGE =
  "Nomor WhatsApp pengelola segera tersedia. Sementara bisa DM Instagram/TikTok kami.";

export const isSafeUrl = (url) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
};

export const SITE_NAME = "Bukit Domba Kuring";
export const SITE_GREETING = "Wilujeng sumping...";
export const SITE_TAGLINE =
  "Perpaduan tradisi Sunda dan petualangan seru dalam satu bukit.";
export const SITE_ADDRESS =
  "Pasir Bengkung, Desa Tanjungmulya, Kecamatan Tanjungkerta, Kabupaten Sumedang, Jawa Barat, 45354";
export const SITE_OPEN_HOURS = "07.00 – 16.00 WIB";
export const SITE_OPEN_HOURS_NOTE = "Camping malam tetap dilayani";

export const LOGO_SRC = "/images/LOGO.png";
export const HERO_IMAGE = {
  src: "/images/tempat-camping.jpeg",
  alt: "Panorama area camping Bukit Domba Kuring dengan latar pegunungan Sumedang",
};

export const IMG = {
  camping: "/images/tempat-camping.jpeg",
  tiket: "/images/tiket-masuk.jpeg",
  cafe: "/images/cafe-pinus.jpeg",
  gazebo1: "/images/gazebo%20(1).jpeg",
  gazebo2: "/images/gazebo%20(2).jpeg",
  kolam: "/images/kolam-renang.jpeg",
  musholla: "/images/musholla.jpeg",
  toilet: "/images/toilet.jpeg",
};

export const ILU = {
  domba: "/images/ilustrasi/domba.svg",
  dombaDua: "/images/ilustrasi/domba-dua.svg",
  atv: "/images/ilustrasi/atv.svg",
  atvTrail: "/images/ilustrasi/atv-trail.svg",
  labuSiam: "/images/ilustrasi/labu-siam.svg",
  labuPetik: "/images/ilustrasi/labu-petik.svg",
  tenda: "/images/ilustrasi/tenda.svg",
  tendaMalam: "/images/ilustrasi/tenda-malam.svg",
  matras: "/images/ilustrasi/matras.svg",
  sleepingBag: "/images/ilustrasi/sleeping-bag.svg",
  parkirMotor: "/images/ilustrasi/parkir-motor.svg",
  parkirMobil: "/images/ilustrasi/parkir-mobil.svg",
  villa: "/images/ilustrasi/villa.svg",
  jeep: "/images/ilustrasi/jeep.svg",
  jeepTrail: "/images/ilustrasi/jeep-trail.svg",
  bukitMalam: "/images/ilustrasi/bukit-malam.svg",
  bukitSiang: "/images/ilustrasi/bukit-siang.svg",
  kolam: "/images/ilustrasi/kolam.svg",
  gerbang: "/images/ilustrasi/gerbang.svg",
  fasilitasUmum: "/images/ilustrasi/fasilitas-umum.svg",
};

export const NAV_LINKS = [
  { label: "Cerita", href: "#cerita" },
  { label: "Fasilitas", href: "#fasilitas" },
  { label: "Paket & Harga", href: "#paket" },
  { label: "Lokasi", href: "#lokasi" },
];

export const HERO_CONTENT = {
  eyebrow: "Jurnal Petualangan Sunda",
  title: "Wilujeng Sumping di Bukit Domba Kuring",
  subtitle: "Capek sama rutinitas? Kabur semalam ke perbukitan Sumedang.",
  description: SITE_TAGLINE,
  primaryCta: { label: "Rencanakan Kunjungan", href: "#kalkulator" },
  secondaryCta: { label: "Jelajahi Fasilitas", href: "#fasilitas" },
};

export const ACTIVITIES = [
  "Camping",
  "Adu Domba",
  "ATV",
  "Kolam Renang",
  "Petik Labu Siam",
  "Gazebo",
  "Jeep",
  "Villa",
  "Adu Domba",
  "Camping Malam",
];

export const CATEGORIES = ["Semua", "Petualangan", "Menginap", "Santai", "Umum"];

const img = (src, alt, illustration = false) => ({ src, alt, illustration });

export const FACILITIES = [
  {
    id: "camping-ground",
    name: "Camping Ground",
    category: "Menginap",
    price: 15000,
    priceLabel: "/ malam (per orang)",
    description:
      "Area berkemah di perbukitan Tanjungkerta dengan udara sejuk dan pemandangan malam Sumedang.",
    images: [
      img(IMG.camping, "Area camping ground Bukit Domba Kuring"),
      img(ILU.tendaMalam, "Ilustrasi tenda di bawah langit malam Sumedang", true),
      img(ILU.tenda, "Ilustrasi tenda camping di perbukitan", true),
    ],
    calculatorKey: "camping",
    sortOrder: 1,
  },
  {
    id: "sewa-tenda",
    name: "Sewa Tenda",
    category: "Menginap",
    price: 30000,
    priceLabel: "/ malam (per unit)",
    description:
      "Tenda camping praktis siap pakai untuk menemani malam Anda di bukit.",
    images: [
      img(ILU.tenda, "Ilustrasi tenda camping", true),
      img(ILU.tendaMalam, "Ilustrasi tenda saat malam", true),
      img(ILU.bukitMalam, "Ilustrasi suasana bukit saat malam", true),
    ],
    calculatorKey: "tenda",
    sortOrder: 2,
  },
  {
    id: "sewa-matras",
    name: "Sewa Matras",
    category: "Menginap",
    price: 10000,
    priceLabel: "/ malam (per unit)",
    description: "Alas tidur hangat dan nyaman untuk berkemah.",
    images: [
      img(ILU.matras, "Ilustrasi matras camping", true),
      img(ILU.tendaMalam, "Ilustrasi tenda dengan matras", true),
      img(ILU.sleepingBag, "Ilustrasi sleeping bag", true),
    ],
    calculatorKey: "matras",
    sortOrder: 3,
  },
  {
    id: "sewa-sleeping-bag",
    name: "Sewa Sleeping Bag",
    category: "Menginap",
    price: 10000,
    priceLabel: "/ malam (per unit)",
    description:
      "Kantong tidur hangat untuk menghadapi sejuknya udara perbukitan.",
    images: [
      img(ILU.sleepingBag, "Ilustrasi sleeping bag", true),
      img(ILU.tendaMalam, "Ilustrasi tenda saat malam", true),
      img(ILU.matras, "Ilustrasi matras camping", true),
    ],
    calculatorKey: "sleepingBag",
    sortOrder: 4,
  },
  {
    id: "sewa-atv",
    name: "Sewa ATV",
    category: "Petualangan",
    price: 10000,
    priceLabel: "(2 putaran)",
    description:
      "Rasakan sensasi berkendara ATV menaklukkan lintasan seru di Bukit Domba Kuring.",
    images: [
      img(ILU.atv, "Ilustrasi berkendara ATV di perbukitan", true),
      img(IMG.tiket, "Stasiun ATV dan area tiket masuk Bukit Domba Kuring"),
      img(ILU.atvTrail, "Ilustrasi lintasan ATV", true),
    ],
    calculatorKey: "atv",
    sortOrder: 5,
  },
  {
    id: "kolam-renang",
    name: "Kolam Renang",
    category: "Petualangan",
    price: 10000,
    priceLabel: "/ orang",
    description: "Segarkan diri bermain air bersama keluarga dan teman.",
    images: [
      img(IMG.kolam, "Kolam renang Bukit Domba Kuring dengan perosotan anak"),
      img(ILU.kolam, "Ilustrasi kolam renang keluarga", true),
      img(ILU.bukitSiang, "Ilustrasi perbukitan di siang hari", true),
    ],
    calculatorKey: "kolam",
    sortOrder: 6,
  },
  {
    id: "petik-labu-siam",
    name: "Petik Labu Siam",
    category: "Petualangan",
    price: 10000,
    priceLabel: "/ kg",
    description:
      "Pengalaman wisata edukasi memetik labu siam langsung dari kebun.",
    images: [
      img(ILU.labuSiam, "Ilustrasi kebun labu siam", true),
      img(ILU.labuPetik, "Ilustrasi memetik labu siam", true),
      img(ILU.bukitSiang, "Ilustrasi perbukitan di siang hari", true),
    ],
    calculatorKey: "labu",
    sortOrder: 7,
  },
  {
    id: "gazebo",
    name: "Gazebo",
    category: "Santai",
    price: null,
    priceLabel: "Gratis",
    description:
      "Tempat santai tanpa biaya sewa untuk menikmati pemandangan perbukitan.",
    images: [
      img(IMG.gazebo1, "Gazebo Bukit Domba Kuring di antara pohon pinus"),
      img(IMG.gazebo2, "Deretan gazebo Bukit Domba Kuring"),
      img(ILU.bukitSiang, "Ilustrasi perbukitan di siang hari", true),
    ],
    calculatorKey: null,
    sortOrder: 8,
  },
  {
    id: "parkir-motor",
    name: "Parkir Motor",
    category: "Umum",
    price: 2000,
    priceLabel: "/ motor",
    description: "Area parkir kendaraan roda dua.",
    images: [
      img(ILU.parkirMotor, "Ilustrasi area parkir motor", true),
      img(ILU.gerbang, "Ilustrasi gerbang tiket masuk", true),
    ],
    calculatorKey: "parkirMotor",
    sortOrder: 9,
  },
  {
    id: "parkir-mobil",
    name: "Parkir Mobil",
    category: "Umum",
    price: 5000,
    priceLabel: "/ mobil",
    description: "Area parkir kendaraan roda empat.",
    images: [
      img(ILU.parkirMobil, "Ilustrasi area parkir mobil", true),
      img(ILU.gerbang, "Ilustrasi gerbang tiket masuk", true),
    ],
    calculatorKey: "parkirMobil",
    sortOrder: 10,
  },
  {
    id: "villa",
    name: "Villa",
    category: "Menginap",
    price: null,
    priceLabel: "Hubungi pengelola via WA",
    description: "Pilihan menginap lebih nyaman untuk keluarga atau rombongan.",
    images: [
      img(ILU.villa, "Ilustrasi villa di perbukitan", true),
      img(ILU.bukitSiang, "Ilustrasi perbukitan di siang hari", true),
    ],
    calculatorKey: null,
    sortOrder: 11,
  },
  {
    id: "jeep",
    name: "Jeep",
    category: "Petualangan",
    price: null,
    priceLabel: "Hubungi pengelola via WA",
    description: "Jelajah perbukitan dengan kendaraan Jeep.",
    images: [
      img(ILU.jeep, "Ilustrasi Jeep di perbukitan", true),
      img(ILU.jeepTrail, "Ilustrasi lintasan Jeep", true),
    ],
    calculatorKey: null,
    sortOrder: 12,
  },
  {
    id: "mushola-toilet",
    name: "Mushola & Toilet",
    category: "Umum",
    price: null,
    priceLabel: "Tersedia",
    description:
      "Fasilitas ibadah dan kebersihan yang nyaman untuk pengunjung.",
    images: [
      img(IMG.musholla, "Mushola Bukit Domba Kuring"),
      img(IMG.toilet, "Toilet Bukit Domba Kuring"),
      img(ILU.fasilitasUmum, "Ilustrasi fasilitas umum mushola dan toilet", true),
    ],
    calculatorKey: null,
    sortOrder: 13,
  },
];

export const CALCULATOR_ITEMS = [
  {
    key: "camping",
    label: "Tiket Camping",
    unit: "/ malam (per orang)",
    price: 15000,
    description: "Camping Ground per malam",
  },
  {
    key: "tenda",
    label: "Sewa Tenda",
    unit: "/ malam (per unit)",
    price: 30000,
    description: "Tenda siap pakai",
  },
  {
    key: "matras",
    label: "Sewa Matras",
    unit: "/ malam (per unit)",
    price: 10000,
    description: "Alas tidur camping",
  },
  {
    key: "sleepingBag",
    label: "Sleeping Bag",
    unit: "/ malam (per unit)",
    price: 10000,
    description: "Kantong tidur hangat",
  },
  {
    key: "atv",
    label: "Sewa ATV",
    unit: "(2 putaran)",
    price: 10000,
    description: "Sensasi lintasan ATV",
  },
  {
    key: "kolam",
    label: "Kolam Renang",
    unit: "/ orang",
    price: 10000,
    description: "Tiket masuk kolam",
  },
  {
    key: "labu",
    label: "Petik Labu Siam",
    unit: "/ kg",
    price: 10000,
    description: "Hasil petikan dibawa pulang",
  },
  {
    key: "parkirMotor",
    label: "Parkir Motor",
    unit: "/ motor",
    price: 2000,
    description: "Kendaraan roda dua",
  },
  {
    key: "parkirMobil",
    label: "Parkir Mobil",
    unit: "/ mobil",
    price: 5000,
    description: "Kendaraan roda empat",
  },
];

export const MAX_CALCULATOR_QTY = 50;

export const PACKAGES = [
  {
    id: "camping-mandiri",
    name: "Camping Mandiri",
    description: "Cukup bawa tenda sendiri dan nikmati malam di bukit.",
    totalPrice: 15000,
    items: ["1x Tiket Camping"],
    highlights: ["Camping Ground", "Akses area camping", "Udara sejuk perbukitan"],
    calculator: { camping: 1 },
    popular: false,
  },
  {
    id: "camping-berdua-lengkap",
    name: "Camping Berdua Lengkap",
    description: "Paket lengkap berdua, tenda dan perlengkapan sudah siap.",
    totalPrice: 100000,
    items: [
      "2x Tiket Camping",
      "1x Tenda",
      "2x Matras",
      "2x Sleeping Bag",
    ],
    highlights: [
      "2x Tiket Camping",
      "1x Tenda",
      "2x Matras",
      "2x Sleeping Bag",
    ],
    calculator: { camping: 2, tenda: 1, matras: 2, sleepingBag: 2 },
    popular: true,
  },
  {
    id: "seru-seharian",
    name: "Seru Seharian",
    description: "Main ATV, berenang, dan parkir motor beres dalam satu paket.",
    totalPrice: 22000,
    items: ["1x ATV", "1x Kolam Renang", "1x Parkir Motor"],
    highlights: ["1x ATV", "1x Kolam Renang", "1x Parkir Motor"],
    calculator: { atv: 1, kolam: 1, parkirMotor: 1 },
    popular: false,
  },
];

export const STORIES = [
  {
    id: "tradisi",
    step: 1,
    tabTitle: "Tradisi",
    headline: "Kebanggaan budaya Sunda",
    content:
      "Atraksi adu domba yang menjadi kebanggaan budaya lokal di perbukitan Tanjungkerta.",
    image: img(ILU.domba, "Ilustrasi atraksi adu domba khas Sunda", true),
  },
  {
    id: "petualangan",
    step: 2,
    tabTitle: "Petualangan",
    headline: "Adrenalin di setiap tikungan",
    content:
      "Sensasi berkendara ATV, bermain di kolam renang, dan wisata petik labu siam bersama keluarga.",
    image: img(IMG.tiket, "Stasiun ATV di Bukit Domba Kuring"),
  },
  {
    id: "santai",
    step: 3,
    tabTitle: "Santai",
    headline: "Tarik napas, nikmati bukit",
    content:
      "Bersantai di gazebo sambil menikmati pemandangan dan udara sejuk khas perbukitan.",
    image: img(IMG.gazebo1, "Gazebo di antara pohon pinus Bukit Domba Kuring"),
  },
  {
    id: "malam",
    step: 4,
    tabTitle: "Malam",
    headline: "Bintang di atas tenda",
    content:
      "Suasana berkemah di camping ground di bawah langit Sumedang untuk melepas penat.",
    image: img(IMG.camping, "Area camping Bukit Domba Kuring dengan latar pegunungan"),
  },
];

export const CULTURE_HIGHLIGHT = {
  eyebrow: "Sorotan Budaya",
  title: "Atraksi Adu Domba",
  description:
    "Seni ketangkasan domba khas Sunda yang turun-temurun menjadi kebanggaan warga perbukitan Tanjungkerta.",
  note: "Jadwal atraksi menyesuaikan acara — tanya jadwal terbaru via WA.",
  ctaLabel: "Tanya Jadwal via WhatsApp",
  whatsappMessage:
    "Halo Bukit Domba Kuring, saya ingin menanyakan jadwal atraksi adu domba terbaru.",
  images: [
    img(ILU.domba, "Ilustrasi dua domba adu beradu tanduk", true),
    img(ILU.dombaDua, "Ilustrasi suasana atraksi adu domba", true),
  ],
};

export const BOOKING_STEPS = [
  {
    step: 1,
    title: "Pilih",
    description:
      "Tentukan paket atau fasilitas yang ingin kamu nikmati di bukit.",
  },
  {
    step: 2,
    title: "Chat WhatsApp",
    description:
      "Kirim rincian pesanan dan tanggal kunjunganmu lewat pesan otomatis.",
  },
  {
    step: 3,
    title: "Datang dan nikmati",
    description:
      "Sampai di lokasi, tunjukkan pesanan ke pengelola lalu nikmati hari di bukit.",
  },
];

export const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

export const sanitizeText = (value, maxLength = 120) =>
  String(value ?? "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);

export const buildWhatsAppUrl = (message, phone = WHATSAPP_NUMBER) => {
  const digits = String(phone ?? "").replace(/\D/g, "");
  if (!digits) return "";
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
};

export const buildOrderMessage = ({
  name,
  date,
  items = [],
  total = 0,
}) => {
  const lines = ["Halo Bukit Domba Kuring! Saya ingin memesan:"];
  const cleanName = sanitizeText(name);
  const cleanDate = sanitizeText(date, 40);
  if (cleanName) lines.push(`Nama: ${cleanName}`);
  if (cleanDate) lines.push(`Rencana datang: ${cleanDate}`);
  lines.push("");
  lines.push("Rincian pesanan:");
  if (!items.length) lines.push("- (belum ada item dipilih)");
  items.forEach((entry) => {
    lines.push(
      `- ${entry.label} x${entry.qty} = ${formatRupiah(entry.subtotal)}`
    );
  });
  lines.push("");
  lines.push(`Estimasi total: ${formatRupiah(total)}`);
  lines.push("");
  lines.push("Terima kasih!");
  return lines.join("\n");
};
