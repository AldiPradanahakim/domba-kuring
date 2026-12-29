-- ============================================================
-- BUKIT DOMBA KURING — Supabase Schema
-- Jalankan seluruh script ini di Supabase SQL Editor.
-- Aman dijalankan ulang (idempotent).
-- ============================================================

-- 1. Tabel Pengaturan Umum (1 baris)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  site_name text not null default 'Bukit Domba Kuring',
  address text not null default 'Pasir Bengkung, Desa Tanjungmulya, Kecamatan Tanjungkerta, Kabupaten Sumedang, Jawa Barat, 45354',
  open_hours text not null default '07.00 – 16.00 WIB (Camping malam tetap dilayani)',
  whatsapp_number text default '',
  google_maps_url text not null default 'https://maps.app.goo.gl/czQAjLgKYwnssT977',
  instagram_url text not null default 'https://www.instagram.com/bukitdombakuring?avpt=cmFqYnl1NjR0eDVo',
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
drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings for select using (true);

drop policy if exists "Public read facilities" on public.facilities;
create policy "Public read facilities" on public.facilities for select using (true);

drop policy if exists "Public read stories" on public.stories;
create policy "Public read stories" on public.stories for select using (true);

drop policy if exists "Public read packages" on public.packages;
create policy "Public read packages" on public.packages for select using (true);

-- Policy Tulis (HANYA admin yang sudah login)
drop policy if exists "Admin manage site_settings" on public.site_settings;
create policy "Admin manage site_settings" on public.site_settings
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "Admin manage facilities" on public.facilities;
create policy "Admin manage facilities" on public.facilities
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "Admin manage stories" on public.stories;
create policy "Admin manage stories" on public.stories
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "Admin manage packages" on public.packages;
create policy "Admin manage packages" on public.packages
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Trigger updated_at otomatis
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

drop trigger if exists trg_facilities_updated_at on public.facilities;
create trigger trg_facilities_updated_at
  before update on public.facilities
  for each row execute function public.set_updated_at();

drop trigger if exists trg_stories_updated_at on public.stories;
create trigger trg_stories_updated_at
  before update on public.stories
  for each row execute function public.set_updated_at();

drop trigger if exists trg_packages_updated_at on public.packages;
create trigger trg_packages_updated_at
  before update on public.packages
  for each row execute function public.set_updated_at();

-- 6. Seed Pengaturan Awal
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

-- 7. Seed Fasilitas Awal (hanya jika tabel masih kosong)
insert into public.facilities (name, category, price, price_label, description, is_calculator_item, sort_order)
select * from (values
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
  ('Mushola & Toilet', 'Umum', null, 'Tersedia', 'Fasilitas ibadah dan kebersihan yang nyaman untuk pengunjung.', false, 13)
) as seed(name, category, price, price_label, description, is_calculator_item, sort_order)
where not exists (select 1 from public.facilities);

-- 8. Seed Cerita 4 Babak (hanya jika tabel masih kosong)
insert into public.stories (step_order, tab_title, headline, content, image_url)
select * from (values
  (1, 'Tradisi', 'Kebanggaan budaya Sunda', 'Atraksi adu domba yang menjadi kebanggaan budaya lokal di perbukitan Tanjungkerta.', ''),
  (2, 'Petualangan', 'Adrenalin di setiap tikungan', 'Sensasi berkendara ATV, bermain di kolam renang, dan wisata petik labu siam bersama keluarga.', ''),
  (3, 'Santai', 'Tarik napas, nikmati bukit', 'Bersantai di gazebo sambil menikmati pemandangan dan udara sejuk khas perbukitan.', ''),
  (4, 'Malam', 'Bintang di atas tenda', 'Suasana berkemah di camping ground di bawah langit Sumedang untuk melepas penat.', '')
) as seed(step_order, tab_title, headline, content, image_url)
where not exists (select 1 from public.stories);

-- 9. Seed Paket Siap Pilih (hanya jika tabel masih kosong)
insert into public.packages (name, total_price, description, items_json, sort_order)
select * from (values
  ('Camping Mandiri', 15000, 'Cukup bawa tenda sendiri dan nikmati malam di bukit.', '{"camping":1}'::jsonb, 1),
  ('Camping Berdua Lengkap', 100000, 'Paket lengkap berdua, tenda dan perlengkapan sudah siap.', '{"camping":2,"tenda":1,"matras":2,"sleepingBag":2}'::jsonb, 2),
  ('Seru Seharian', 22000, 'Main ATV, berenang, dan parkir motor beres dalam satu paket.', '{"atv":1,"kolam":1,"parkirMotor":1}'::jsonb, 3)
) as seed(name, total_price, description, items_json, sort_order)
where not exists (select 1 from public.packages);

-- 10. Storage Bucket untuk Foto
insert into storage.buckets (id, name, public)
values ('wisata-images', 'wisata-images', true)
on conflict (id) do nothing;

drop policy if exists "Public view wisata images" on storage.objects;
create policy "Public view wisata images"
on storage.objects for select
using (bucket_id = 'wisata-images');

drop policy if exists "Admin upload wisata images" on storage.objects;
create policy "Admin upload wisata images"
on storage.objects for insert
with check (bucket_id = 'wisata-images' and auth.role() = 'authenticated');

drop policy if exists "Admin update wisata images" on storage.objects;
create policy "Admin update wisata images"
on storage.objects for update
using (bucket_id = 'wisata-images' and auth.role() = 'authenticated')
with check (bucket_id = 'wisata-images' and auth.role() = 'authenticated');

drop policy if exists "Admin delete wisata images" on storage.objects;
create policy "Admin delete wisata images"
on storage.objects for delete
using (bucket_id = 'wisata-images' and auth.role() = 'authenticated');

-- ============================================================
-- CARA MEMBUAT AKUN ADMIN
-- 1. Buka Supabase Dashboard -> Authentication -> Users -> Add User.
-- 2. Isi email & password untuk pengelola.
-- 3. Nonaktifkan public sign-up: Authentication -> Providers -> Email
--    -> matikan "Enable sign-ups" (Allow new users to sign up).
-- 4. JANGAN pernah menaruh service_role key di .env.local / client.
-- ============================================================
