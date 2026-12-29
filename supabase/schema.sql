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
  whatsapp_number text default '6282319377193',
  google_maps_url text not null default 'https://www.google.com/maps/place/Bukit+Domba+Kuring/@-6.7515808,107.9208054,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhDmZhNsGuctyzXqnxcpc0gk!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FALf8eb63lJXLa2nO2ms4cNAZwfupZGFn6OGm0zD5ZDhVAXhqYYzAjqi6Yc1HywPPoIjZLhYCqdtlpFvkRnNM7uJ3RSpiao-RkoGDZfvxem8TN2c4gRwmp7WOGGbaVs387sGGLJskjVq-5H5CD2I%3Dw203-h152-k-no!7i4000!8i3000!4m9!3m8!1s0x2e69292fc1cab177:0xabf656c68f35cd46!8m2!3d-6.7515808!4d107.9208054!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11vjb0rj8c?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  instagram_url text not null default 'https://www.instagram.com/bukitdombakuring',
  tiktok_url text not null default 'https://www.tiktok.com/@bukitdombakuring?_r=1&_t=ZS-9CcutnJ1hpu',
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 1b. Migrasi untuk database yang sudah ada: kolom konten landing page
alter table public.site_settings
  add column if not exists content jsonb not null default '{}'::jsonb;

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

-- 6b. Sinkronkan nomor WA & link Maps untuk database yang sudah pernah dibuat
update public.site_settings
set whatsapp_number = '6282319377193'
where id = 1 and coalesce(whatsapp_number, '') = '';

update public.site_settings
set google_maps_url = 'https://www.google.com/maps/place/Bukit+Domba+Kuring/@-6.7515808,107.9208054,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhDmZhNsGuctyzXqnxcpc0gk!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FALf8eb63lJXLa2nO2ms4cNAZwfupZGFn6OGm0zD5ZDhVAXhqYYzAjqi6Yc1HywPPoIjZLhYCqdtlpFvkRnNM7uJ3RSpiao-RkoGDZfvxem8TN2c4gRwmp7WOGGbaVs387sGGLJskjVq-5H5CD2I%3Dw203-h152-k-no!7i4000!8i3000!4m9!3m8!1s0x2e69292fc1cab177:0xabf656c68f35cd46!8m2!3d-6.7515808!4d107.9208054!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11vjb0rj8c?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D'
where id = 1 and google_maps_url = 'https://maps.app.goo.gl/czQAjLgKYwnssT977';

update public.site_settings
set instagram_url = 'https://www.instagram.com/bukitdombakuring'
where id = 1 and instagram_url = 'https://www.instagram.com/bukitdombakuring?avpt=cmFqYnl1NjR0eDVo';

-- 7. Seed Fasilitas Awal (hanya jika tabel masih kosong)
insert into public.facilities (name, category, price, price_label, description, is_calculator_item, sort_order)
select * from (values
  ('Camping Ground', 'Menginap', 15000, '/ malam (per orang)', 'Area berkemah di perbukitan Tanjungkerta dengan udara sejuk dan pemandangan malam Sumedang.', true, 1),
  ('Sewa Tenda', 'Menginap', 30000, '/ malam (per unit)', 'Tenda camping praktis siap pakai untuk menemani malam Anda di bukit.', true, 2),
  ('Sewa Matras', 'Menginap', 10000, '/ malam (per unit)', 'Alas tidur hangat dan nyaman untuk berkemah.', true, 3),
  ('Sewa Sleeping Bag', 'Menginap', 10000, '/ malam (per unit)', 'Kantong tidur hangat untuk menghadapi sejuknya udara perbukitan.', true, 4),
  ('Sewa ATV', 'Petualangan', 10000, '(2 putaran)', 'Rasakan sensasi berkendara ATV menaklukkan lintasan seru di Bukit Domba Kuring.', true, 5),
  ('Kolam Renang', 'Petualangan', 10000, '/ orang', 'Segarkan diri bermain air bersama keluarga dan teman.', true, 6),
  ('Gazebo', 'Santai', null, 'Gratis', 'Tempat santai tanpa biaya sewa untuk menikmati pemandangan perbukitan.', false, 7),
  ('Cafe Pinus', 'Santai', null, 'Tersedia di lokasi', 'Nikmati kopi dan camilan hangat sambil bersantai di antara pohon pinus Bukit Domba Kuring.', false, 8),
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
  (2, 'Petualangan', 'Adrenalin di setiap tikungan', 'Sensasi berkendara ATV dan bermain di kolam renang bersama keluarga.', '/images/tiket-masuk.jpeg'),
  (3, 'Santai', 'Tarik napas, nikmati bukit', 'Bersantai di gazebo sambil menikmati pemandangan dan udara sejuk khas perbukitan.', '/images/gazebo%20(1).jpeg'),
  (4, 'Malam', 'Bintang di atas tenda', 'Suasana berkemah di camping ground di bawah langit Sumedang untuk melepas penat.', '/images/tempat-camping.jpeg')
) as seed(step_order, tab_title, headline, content, image_url)
where not exists (select 1 from public.stories);

-- 8b. Sinkronkan gambar cerita untuk database yang sudah pernah dibuat
update public.stories
set image_url = case step_order
  when 2 then '/images/tiket-masuk.jpeg'
  when 3 then '/images/gazebo%20(1).jpeg'
  when 4 then '/images/tempat-camping.jpeg'
  else image_url
end
where step_order in (2, 3, 4) and coalesce(trim(image_url), '') = '';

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
