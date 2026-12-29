# Environment Variables — Bukit Domba Kuring

Salin file ini menjadi `.env.local` lalu isi dengan kredensial proyek Supabase Anda.
`.env.local` sudah ada di `.gitignore` sehingga tidak akan ikut ter-commit.

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_public_key_here
```

Ambil nilai tersebut dari Supabase Dashboard → Project Settings → API.

> **PENTING:** Hanya gunakan **anon public key**. JANGAN pernah menaruh
> `service_role` key di environment variable `VITE_*` atau di kode client.

Jika kedua variabel belum diisi, landing page tetap berjalan normal dengan data
statis dari `src/data/wisataData.js`.

## Setup Database

1. Buka Supabase Dashboard → SQL Editor.
2. Tempel seluruh isi `supabase/schema.sql` lalu klik **Run**.
3. Pastikan bucket `wisata-images` terbentuk dan policy RLS aktif.

## Membuat Akun Admin

1. Supabase Dashboard → Authentication → Users → **Add User**.
2. Isi email & password untuk pengelola.
3. Nonaktifkan pendaftaran publik: Authentication → Providers → Email →
   matikan opsi **Allow new users to sign up** agar orang luar tidak bisa
   mendaftar sebagai admin.
