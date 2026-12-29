# Project Specification: Landing Page Bukit Domba Kuring (Static React.js + Security)

Bertindaklah sebagai Senior Frontend Engineer & UI/UX Designer. Bangun website landing page statis, interaktif, responsif (desktop & mobile), aman, dan siap deploy menggunakan **React.js + Tailwind CSS + Framer Motion + Lucide React**.

---

## 1. Tech Stack & Arsitektur
- **Framework:** React.js (Vite, static site / tanpa backend).
- **Styling:** Tailwind CSS.
- **Animasi:** Framer Motion (loading/reloading screen, scroll reveal, parallax, click/tap micro-interactions, tab/modal transitions, marquee) + dukungan `prefers-reduced-motion`.
- **Ikon:** `lucide-react` & SVG sederhana untuk logo WhatsApp, Instagram, TikTok.
- **Data Management:** Pisahkan semua data (konfigurasi link, fasilitas, harga, paket, cerita 4 babak) ke dalam satu file `src/data/wisataData.js`.
- **Aset Gambar:** Gunakan placeholder estetik (Unsplash bertema alam/camping/domba/ATV atau ilustrasi berlabel "Ilustrasi") dengan struktur path yang mudah diganti ke foto asli (`/images/atv-1.jpg`, dst.).

---

## 2. Konfigurasi Link & Kontak (`src/data/wisataData.js`)
Gunakan konstanta berikut di bagian paling atas file data:
- `GOOGLE_MAPS_URL = "https://www.google.com/maps/place/Bukit+Domba+Kuring/@-6.7515808,107.9208054,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhDmZhNsGuctyzXqnxcpc0gk!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FALf8eb63lJXLa2nO2ms4cNAZwfupZGFn6OGm0zD5ZDhVAXhqYYzAjqi6Yc1HywPPoIjZLhYCqdtlpFvkRnNM7uJ3RSpiao-RkoGDZfvxem8TN2c4gRwmp7WOGGbaVs387sGGLJskjVq-5H5CD2I%3Dw203-h152-k-no!7i4000!8i3000!4m9!3m8!1s0x2e69292fc1cab177:0xabf656c68f35cd46!8m2!3d-6.7515808!4d107.9208054!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11vjb0rj8c?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"`
- `INSTAGRAM_URL = "https://www.instagram.com/bukitdombakuring"`
- `TIKTOK_URL = "https://www.tiktok.com/@bukitdombakuring?_r=1&_t=ZS-9CcutnJ1hpu"`
- `WHATSAPP_NUMBER = "6282319377193"` *(jika dikosongkan lewat admin, tombol WhatsApp menampilkan toast/alert halus: "Nomor WhatsApp pengelola segera tersedia. Sementara bisa DM Instagram/TikTok kami." dan tidak membuka link rusak)*.

---

## 3. Arah Desain & Identitas Visual
- **Konsep:** "Jurnal Petualangan Sunda" — hangat, editorial, berkarakter, mengundang pengunjung untuk langsung datang dan booking.
- **Palet Warna:**
  - Background utama (Krem kertas): `#EFE6D2`
  - Teks utama & section gelap (Arang): `#1E1B16`
  - Aksen utama / CTA (Merah bata): `#B8432F`
  - Aksen sekunder / highlight (Kunyit): `#E9A820`
  - Aksen alam / logo (Hijau): `#3B7A28`
- **Tipografi (Google Fonts):**
  - Heading: `Bricolage Grotesque` (tebal, ekspresif)
  - Body: `DM Sans` (bersih, mudah dibaca)
- **Elemen Khas:** Tekstur kertas halus (*subtle noise overlay*), sudut foto ala polaroid sedikit miring di beberapa area, tampilan harga seperti tiket sobek (*ticket stub*).

---

## 4. Sistem Animasi (Wajib Ada & Halus)
1. **Loading / Reloading Screen (Splash Preloader):**
   - Saat halaman pertama kali dibuka atau di-refresh (`reload`), tampilkan layar *loading* elegan berlatar arang `#1E1B16` atau krem `#EFE6D2` selama ~1.2–1.5 detik.
   - Isi: logo/tulisan *"Bukit Domba Kuring"* dengan sapaan singkat *"Wilujeng sumping..."*, indikator garis/bar progres tipis berwarna kunyit `#E9A820` atau hijau `#3B7A28`, lalu transisi *fade/slide-up* membuka halaman utama (`AnimatePresence`).
2. **Animasi Saat Scroll:**
   - **Scroll Progress Bar:** Garis tipis di paling atas layar (`fixed top-0`) yang memanjang sesuai posisi scroll (`useScroll` + `useSpring`).
   - **Parallax Hero:** Foto latar hero bergeser pelan ke atas/bawah saat halaman mulai di-scroll.
   - **Scroll Reveal:** Setiap section, kartu fasilitas, dan blok cerita muncul halus (*fade + slide up*, `viewport={{ once: true, amount: 0.2 }}`) secara berurutan (*stagger*).
3. **Animasi Saat Klik & Interaksi (Micro-interactions):**
   - **Tap/Click Feedback:** Semua tombol CTA, kartu paket, tab cerita, dan filter kategori punya efek tekan (`whileTap={{ scale: 0.96 }}`) dan transisi hover (`whileHover={{ y: -3 }}`).
   - **Tab & Filter Sliding Pill:** Gunakan `layoutId` dari Framer Motion agar indikator aktif pada filter kategori fasilitas dan tab 4 babak cerita bergeser mulus saat diklik.
   - **Modal & Galeri:** Muncul dengan animasi *scale + fade* (desktop) atau *slide up bottom sheet* (mobile), serta efek geser antar foto di galeri.
   - **Floating WA Button:** Efek *pulse* halus di pojok kanan bawah.

---

## 5. Struktur Halaman & Fitur

### A. Navbar (Sticky)
- Logo / nama **Bukit Domba Kuring**
- Menu navigasi (smooth scroll): `Cerita`, `Fasilitas`, `Paket & Harga`, `Lokasi`
- Tombol CTA: `Pesan via WA` (warna `#B8432F`)
- Responsive hamburger menu untuk mobile.

### B. Hero Section (Full Screen)
- Background foto suasana camping malam / perbukitan dengan efek *Ken Burns* (zoom pelan) + parallax scroll + partikel cahaya lembut seperti kunang-kunang.
- Headline besar: **"Wilujeng Sumping di Bukit Domba Kuring"** (sub-headline: *"Capek sama rutinitas? Kabur semalam ke perbukitan Sumedang."*)
- Subjudul: *"Perpaduan tradisi Sunda dan petualangan seru dalam satu bukit."*
- 2 tombol CTA: **Rencanakan Kunjungan** (scroll ke kalkulator) & **Jelajahi Fasilitas**.
- **PENTING:** Jangan tampilkan strip jam buka (`07.00–16.00`) atau info gazebo gratis tepat di bawah hero agar tampilan tetap fokus dan menjual.
- **Marquee / Teks Berjalan** tipis di batas bawah hero berisi daftar aktivitas.

### C. Section "Satu Bukit, Empat Cerita" (Interaktif)
Ubah narasi menjadi **4 tab/babak interaktif**:
1. **Tradisi:** Atraksi adu domba yang menjadi kebanggaan budaya lokal di perbukitan Tanjungkerta.
2. **Petualangan:** Sensasi berkendara ATV, bermain di kolam renang, dan wisata petik labu siam bersama keluarga.
3. **Santai:** Bersantai di gazebo sambil menikmati pemandangan dan udara sejuk khas perbukitan.
4. **Malam:** Suasana berkemah di camping ground di bawah langit Sumedang untuk melepas penat.
- Saat babak diklik, gambar dan teks berganti dengan `AnimatePresence`.

### D. Sorotan Budaya (Dark Section - Latar `#1E1B16`)
- Bagian khusus menonjolkan **Atraksi Adu Domba** (seni ketangkasan domba khas Sunda).
- Keterangan: *"Jadwal atraksi menyesuaikan acara — tanya jadwal terbaru via WA"* beserta tombol WA langsung.

### E. Katalog Fasilitas & Filter (Layout Asimetris / Bento)
- Filter kategori interaktif (dengan `layoutId`): `Semua`, `Petualangan`, `Menginap`, `Santai`, `Umum`.
- Daftar fasilitas & harga wajib:
  1. **Camping Ground** — Rp15.000 / malam (per orang)
  2. **Sewa Tenda** — Rp30.000 / malam (per unit)
  3. **Sewa Matras** — Rp10.000 / malam (per unit)
  4. **Sewa Sleeping Bag** — Rp10.000 / malam (per unit)
  5. **Sewa ATV** — Rp10.000 (2 putaran)
  6. **Kolam Renang** — Rp10.000 / orang
  7. **Petik Labu Siam** — Rp10.000 / kg
  8. **Gazebo** — Gratis
  9. **Parkir Motor** — Rp2.000
  10. **Parkir Mobil** — Rp5.000
  11. **Villa** — Harga hubungi pengelola via WA
  12. **Jeep** — Harga hubungi pengelola via WA
  13. **Mushola & Toilet** — Tersedia (Fasilitas Umum)

### F. Modal Detail Fasilitas + Galeri Multi-Foto (WAJIB BERFUNGSI)
- Klik kartu atau tombol **"Lihat Detail"** membuka **Modal** (desktop) / **Bottom Sheet** (mobile).
- Isi modal:
  - Galeri 3–4 foto per fasilitas (1 foto utama besar + thumbnail di bawahnya).
  - Tombol **Prev / Next**, indikator nomor foto (`1/3`), klik thumbnail untuk ganti foto, dan dukungan swipe di mobile.
  - Badge kecil `"Ilustrasi"` jika masih memakai foto placeholder.
  - Nama fasilitas, harga, penjelasan singkat, dan tombol **"Pesan / Tanya via WhatsApp"** (otomatis mengisi pesan sesuai fasilitas, atau menampilkan toast jika nomor WA belum diisi).
  - Bisa ditutup dengan tombol `X`, klik overlay luar, atau tombol `Esc`.

### G. Paket Siap Pilih + Kalkulator Estimasi Biaya ke WA
- 3 kartu paket siap pilih:
  1. **Camping Mandiri** — Rp15.000 (1x Tiket Camping)
  2. **Camping Berdua Lengkap** — Rp100.000 (2x Tiket Camping, 1x Tenda, 2x Matras, 2x Sleeping Bag)
  3. **Seru Seharian** — Rp22.000 (1x ATV, 1x Kolam Renang, 1x Parkir Motor)
- Klik salah satu paket otomatis mengisi jumlah item di **Kalkulator Biaya** dan scroll halus ke kalkulator.
- Kalkulator mendukung `-` / `+` untuk: Tiket Camping, Sewa Tenda, Matras, Sleeping Bag, ATV (2 putaran), Kolam Renang, Petik Labu Siam (kg), Parkir Motor, dan Parkir Mobil.
- Input opsional: Nama Pengunjung & Tanggal Rencana Datang.
- Tombol **"Kirim Pesanan ke WhatsApp"** (jika `WHATSAPP_NUMBER` masih kosong, tampilkan pesan/toast pengingat yang rapi beserta tombol arah ke Instagram/TikTok).

### H. Lokasi, Jam Buka & Footer
- Alamat lengkap: **Pasir Bengkung, Desa Tanjungmulya, Kecamatan Tanjungkerta, Kabupaten Sumedang, Jawa Barat, 45354**.
- Jam buka: **07.00 – 16.00 WIB** *(khusus camping malam tetap dilayani)*.
- Tombol **"Buka di Google Maps"** mengarah ke `GOOGLE_MAPS_URL`.
- Link & logo media sosial: **WhatsApp**, **Instagram** (`INSTAGRAM_URL`), dan **TikTok** (`TIKTOK_URL`).
- **Floating Action Button (FAB) WhatsApp** di pojok kanan bawah dengan animasi *pulse*.

---

## 6. Standar Keamanan (Security Requirements — Wajib Diterapkan)

### A. Pencegahan XSS (Cross-Site Scripting)
- **Dilarang keras** menggunakan `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write()`, atau `eval()`.
- Render semua teks dinamis (termasuk input nama pengunjung dan rincian pesanan) melalui *default escaping* JSX React.
- Jangan pernah menyuntikkan HTML mentah dari URL query parameter atau `localStorage`.

### B. Keamanan Link Eksternal (Anti-Reverse Tabnabbing & URI Injection)
- Semua tag `<a target="_blank">` (Google Maps, Instagram, TikTok, WhatsApp) **wajib** menyertakan atribut `rel="noopener noreferrer"`.
- **Validasi skema URL:** Buat fungsi helper untuk memastikan setiap URL eksternal dinamis hanya diawali `https://` (menolak `javascript:`, `data:`, atau `http://`).
  ```js
  export const isSafeUrl = (url) => {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };