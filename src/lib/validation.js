import { z } from "zod";

const httpsUrl = z
  .string()
  .trim()
  .min(1, "URL wajib diisi")
  .refine((value) => {
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }, "URL harus valid dan diawali https://");

export const whatsappNumberSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^\d{10,15}$/.test(value),
    "Nomor WhatsApp harus 10-15 digit angka atau dikosongkan"
  );

export const settingsSchema = z.object({
  whatsapp_number: whatsappNumberSchema,
  open_hours: z.string().trim().min(1, "Jam buka wajib diisi").max(160, "Maksimal 160 karakter"),
  address: z.string().trim().min(1, "Alamat wajib diisi").max(300, "Maksimal 300 karakter"),
  site_name: z.string().trim().min(2, "Nama situs wajib diisi").max(80, "Maksimal 80 karakter"),
  google_maps_url: httpsUrl,
  instagram_url: httpsUrl,
  tiktok_url: httpsUrl,
});

export const FACILITY_CATEGORIES = ["Petualangan", "Menginap", "Santai", "Umum"];

export const facilitySchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(80, "Nama maksimal 80 karakter"),
  category: z.enum(FACILITY_CATEGORIES, {
    errorMap: () => ({ message: "Kategori tidak valid" }),
  }),
  price: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || (/^\d+$/.test(value) && Number(value) >= 0 && Number(value) <= 100000000),
      "Harga harus angka bulat >= 0 atau kosong"
    ),
  price_label: z.string().trim().min(1, "Satuan/label harga wajib diisi").max(80),
  description: z.string().trim().max(600, "Deskripsi maksimal 600 karakter"),
  sort_order: z
    .string()
    .trim()
    .refine((value) => value === "" || /^\d+$/.test(value), "Urutan harus angka bulat"),
  is_calculator_item: z.boolean(),
  is_active: z.boolean(),
});

export const storySchema = z.object({
  step_order: z.number().int().min(1).max(4),
  tab_title: z.string().trim().min(1, "Judul tab wajib diisi").max(40, "Maksimal 40 karakter"),
  headline: z.string().trim().min(1, "Headline wajib diisi").max(120, "Maksimal 120 karakter"),
  content: z.string().trim().min(1, "Deskripsi wajib diisi").max(800, "Maksimal 800 karakter"),
  image_url: z
    .string()
    .trim()
    .max(500)
    .refine(
      (value) => value === "" || value.startsWith("/") || value.startsWith("https://"),
      "Gambar harus path lokal atau URL https://"
    ),
});

export const packageSchema = z.object({
  name: z.string().trim().min(2, "Nama paket wajib diisi").max(80),
  total_price: z
    .string()
    .trim()
    .refine(
      (value) => /^\d+$/.test(value) && Number(value) >= 0 && Number(value) <= 100000000,
      "Harga total harus angka bulat >= 0"
    ),
  description: z.string().trim().max(400, "Deskripsi maksimal 400 karakter"),
  items: z.record(z.string(), z.number().int().min(1).max(50)),
});

export const formatZodErrors = (error) => {
  const result = {};
  if (!error?.issues) return result;
  error.issues.forEach((issue) => {
    const key = issue.path.join(".") || "form";
    if (!result[key]) result[key] = issue.message;
  });
  return result;
};

export const parsePriceInput = (value) => {
  const trimmed = String(value ?? "").trim();
  if (trimmed === "") return null;
  const number = Number(trimmed);
  return Number.isInteger(number) && number >= 0 ? number : null;
};
