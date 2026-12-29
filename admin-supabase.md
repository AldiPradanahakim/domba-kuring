# Addendum Specification: Admin Panel & Supabase Integration (`ADMIN-SUPABASE.md`)

Dokumen ini adalah tambahan terpisah dari landing page **Bukit Domba Kuring (React.js + Vite)**. Tujuannya agar pengelola (klien) bisa login dan mengubah **harga, foto fasilitas, cerita 4 babak, paket, nomor WhatsApp, jam buka, dan link media sosial** secara mandiri tanpa mengubah kode.

---

## 1. Tambahan Package

Install library berikut pada project React.js yang sudah ada:

```bash
npm install @supabase/supabase-js react-router-dom zod
```

## 2. File Environment (.env.local)

Tambahkan environment variable berikut (JANGAN pernah menaruh service_role key di sini):

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_public_key_here
```

Pastikan `.env.local` masuk ke `.gitignore`.

## 3. SQL Schema, Storage & RLS (`supabase/schema.sql`)

Jalankan script SQL ini di Supabase SQL Editor:

```sql
-- 1. Tabel Pengaturan Umum (1 baris)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  site_name text not null default 'Bukit Domba Kuring',
  address text not null default 'Pasir Bengkung, Desa Tanjungmulya, Kecamatan Tanjungkerta, Kabupaten Sumedang, Jawa Barat, 45354',
  open_hours text not null default '07.00 – 16.00 WIB (Camping malam tetap dilayani)',
  whatsapp_number text default '6282319377193',
  google_maps_url text not null default 'https://www.google.com/maps/place/Bukit+Domba+Kuring/@-6.7515808,107.9208054,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhDmZhNsGuctyzXqnxcpc0gk!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FALf8eb63lJXLa2nO2ms4cNAZwfupZGFn6OGm0zD5ZDhVAXhqYYzAjqi6Yc1HywPPoIjZLhYCqdtlpFvkRnNM7uJ3RSpiao-RkoGDZfvxem8TN2c4gRwmp7WOGGbaVs387sGGLJskjVq-5H5CD2I%3Dw203-h152-k-no!7i4000!8i3000!4m9!3m8!1s0x2e69292fc1cab177:0xabf656c68f35cd46!8m2!3d-6.7515808!4d107.9208054!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11vjb0rj8c?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  instagram_url text not null default 'https://www.instagram.com/bukitdombakuring',
  tiktok_url text not null default 'https://www.tiktok.com/@bukitdombakuring?_r=1&_t=ZS-9CcutnJ1hpu',
  updated_at timestamptz not null default now()
);

-- 2. Tabel Fasilitas & Harga
create table if not exists public.facilities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Petualangan', 'Menginap', 'Santai', 'Umum')),
  price integer, -- null jika Gratis atau Via WA
  price_label text not null,
  description text not null default '',
  images text[] not null default '{}',
  is_calculator_item boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 3. Tabel 4 Babak Cerita
create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  step_order integer not null unique,
  tab_title text not null,
  headline text not null,
  content text not null,
  image_url text not null default '',
  updated_at timestamptz not null default now()
);

-- 4. Tabel Paket Siap Pilih
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  total_price integer not null default 0,
  description text not null default '',
  items_json jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 5. Aktifkan Row Level Security (RLS)
alter table public.site_settings enable row level security;
alter table public.facilities enable row level security;
alter table public.stories enable row level security;
alter table public.packages enable row level security;

-- Policy Baca (Publik boleh melihat data landing page)
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read facilities" on public.facilities for select using (true);
create policy "Public read stories" on public.stories for select using (true);
create policy "Public read packages" on public.packages for select using (true);

-- Policy Tulis (HANYA admin yang sudah login)
create policy "Admin manage site_settings" on public.site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage facilities" on public.facilities for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage stories" on public.stories for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin manage packages" on public.packages for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- 6. Seed Pengaturan Awal
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

-- 7. Seed Fasilitas Awal
insert into public.facilities (name, category, price, price_label, description, is_calculator_item, sort_order) values
  ('Camping Ground', 'Menginap', 15000, '/ malam (per orang)', 'Area berkemah di perbukitan Tanjungkerta dengan udara sejuk dan pemandangan malam Sumedang.', true, 1),
  ('Sewa Tenda', 'Menginap', 30000, '/ malam (per unit)', 'Tenda camping praktis siap pakai untuk menemani malam Anda di bukit.', true, 2),
  ('Sewa Matras', 'Menginap', 10000, '/ malam (per unit)', 'Alas tidur hangat dan nyaman untuk berkemah.', true, 3),
  ('Sewa Sleeping Bag', 'Menginap', 10000, '/ malam (per unit)', 'Kantong tidur hangat untuk menghadapi sejuknya udara perbukitan.', true, 4),
  ('Sewa ATV', 'Petualangan', 10000, '(2 putaran)', 'Rasakan sensasi berkendara ATV menaklukkan lintasan seru di Bukit Domba Kuring.', true, 5),
  ('Kolam Renang', 'Petualangan', 10000, '/ orang', 'Segarkan diri bermain air bersama keluarga dan teman.', true, 6),
  ('Petik Labu Siam', 'Petualangan', 10000, '/ kg', 'Pengalaman wisata edukasi memetik labu siam langsung dari kebun.', true, 7),
  ('Gazebo', 'Santai', null, 'Gratis', 'Tempat santai tanpa biaya sewa untuk menikmati pemandangan perbukitan.', false, 8),
  ('Parkir Motor', 'Umum', 2000, '/ motor', 'Area parkir kendaraan roda dua.', true, 9),
  ('Parkir Mobil', 'Umum', 5000, '/ mobil', 'Area parkir kendaraan roda empat.', true, 10),
  ('Villa', 'Menginap', null, 'Hubungi pengelola via WA', 'Pilihan menginap lebih nyaman untuk keluarga atau rombongan.', false, 11),
  ('Jeep', 'Petualangan', null, 'Hubungi pengelola via WA', 'Jelajah perbukitan dengan kendaraan Jeep.', false, 12),
  ('Mushola & Toilet', 'Umum', null, 'Tersedia', 'Fasilitas ibadah dan kebersihan yang nyaman untuk pengunjung.', false, 13);

-- 8. Storage Bucket untuk Foto (Jalankan di dashboard Storage atau SQL)
insert into storage.buckets (id, name, public)
values ('wisata-images', 'wisata-images', true)
on conflict (id) do nothing;

create policy "Public view wisata images"
on storage.objects for select
using (bucket_id = 'wisata-images');

create policy "Admin upload wisata images"
on storage.objects for insert
with check (bucket_id = 'wisata-images' and auth.role() = 'authenticated');

create policy "Admin delete wisata images"
on storage.objects for delete
using (bucket_id = 'wisata-images' and auth.role() = 'authenticated');
```

**Cara buat akun admin:** Masuk ke Supabase Dashboard → Authentication → Users → Add User, lalu isi email & password untuk klien. Nonaktifkan fitur public sign-up di Authentication → Providers → Email agar orang luar tidak bisa mendaftar jadi admin.

---

## 4. Routing & Fitur Halaman Admin (`/admin`)

Tambahkan routing menggunakan `react-router-dom`:

- `/` → Landing Page publik (membaca data dari Supabase, dengan fallback ke data statis `wisataData.js` jika koneksi gagal).
- `/admin/login` → Halaman login admin (email & password via `supabase.auth.signInWithPassword`).
- `/admin` → Protected Route (jika belum login, redirect otomatis ke `/admin/login`).

Di dalam dashboard `/admin`, buat 4 tab sederhana yang ramah untuk klien non-teknis:

### Tab 1 — Pengaturan Umum
- Form edit `whatsapp_number`, `open_hours`, `address`, `google_maps_url`, `instagram_url`, `tiktok_url`.

### Tab 2 — Fasilitas & Harga
- Tambah, edit, sembunyikan (`is_active`), dan hapus fasilitas.
- Ubah harga (`price`), satuan (`price_label`), kategori, dan deskripsi.
- Upload multi-foto ke bucket `wisata-images` (preview langsung + tombol hapus foto per item).

### Tab 3 — Cerita (4 Babak)
- Edit `tab_title`, `headline`, `content`, dan upload `image_url`.

### Tab 4 — Paket Siap Pilih
- Edit nama, harga total, deskripsi, dan isi paket.

---

## 5. Validasi & Keamanan Khusus Admin

### Validasi Form (Zod)
- `whatsapp_number`: hanya angka `/^\d{10,15}$/` atau string kosong `""`.
- `google_maps_url`, `instagram_url`, `tiktok_url`: wajib diawali `https://`.
- `price`: integer `>= 0` atau `null`.

### Validasi Upload Foto
- Tipe file yang diizinkan hanya: `image/jpeg`, `image/png`, `image/webp`.
- Ukuran maksimal: 2 MB per foto (tampilkan pesan error jika melebihi).
- Generate nama file unik saat upload (contoh: `crypto.randomUUID() + '.' + ext`) agar tidak menimpa file lain.

### Aksi & Sesi
- **Konfirmasi Aksi:** Sediakan tombol konfirmasi sebelum menghapus fasilitas atau foto.
- **Tombol Logout:** Panggil `supabase.auth.signOut()` dan arahkan kembali ke `/admin/login`.

### Security Headers (CSP Update)
Pastikan pada `vercel.json` / `public/_headers`, directive `img-src` dan `connect-src` mengizinkan domain Supabase:

```text
img-src 'self' data: https: https://*.supabase.co;
connect-src 'self' https://*.supabase.co;
```
