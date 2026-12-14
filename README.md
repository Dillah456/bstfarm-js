# Bumi Surya Farm — Aplikasi Web Node.js

Aplikasi web operasional PT Bumi Surya Farm. Antarmuka berupa halaman HTML/CSS/JS
yang disajikan oleh server **Node.js + Express**, dengan API JSON untuk produk,
konten, user, dan data operasional kebun.

Proyek ini sudah **tidak memakai Next.js/React**. Seluruh halaman dan API berjalan
di satu server Express.

## Teknologi

- Node.js >= 20.19 (ESM)
- Express 5
- MySQL/MariaDB via `mysql2` (akun/user, data pohon, dan halaman server-rendered)
- JSON file store untuk produk dan konten

## Menjalankan

```bash
npm install
cp .env.example .env    # Windows: copy .env.example .env
npm run seed:users      # muat akun awal ke tabel MySQL `users`
npm run seed:pohon      # isi contoh data pohon bila tabel `pohon` masih kosong
npm run dev             # http://localhost:3000
```

Impor skema `sql/bstfarmm_ptbst_prod_dengan_tabel_pohon.sql` ke MySQL/MariaDB
sebelum menjalankan seed. Tanpa database aktif, API `/api/users`, `/api/pohon`,
dan halaman server-rendered akan menolak permintaan.

Buka `http://localhost:3000` — server mengarahkan ke `/admin.html` sebagai pusat
kontrol. Halaman publik ada di `/publik.html`, `/produk.html`, dan `/perusahaan.html`;
katalog produk dan galeri konten membaca `/api/produk` dan `/api/konten`, sehingga
perubahan dari halaman manajemen produk/konten langsung tampil di sisi publik.

Perintah lain:

| Perintah | Keterangan |
|---|---|
| `npm run dev` | Jalankan server dengan `--watch` (auto reload) |
| `npm start` | Jalankan server produksi |
| `npm test` | Jalankan pengujian Node test runner |
| `npm run seed:users` | Tambahkan akun awal yang belum ada ke tabel MySQL `users` |
| `npm run seed:pohon` | Isi 11 contoh pohon bila tabel `pohon` masih kosong |

Berkas `.env` dimuat otomatis oleh `src/lib/env.js`; tidak perlu flag `--env-file`.
Nilai environment yang sudah diset tidak akan ditimpa.

## Struktur proyek

```
asset/                  Halaman statis + CSS/JS yang disajikan Express
  admin.html            Pusat kontrol (7 modul)
  keuangan*.html        Modul keuangan
  perkebunan.html       Modul perkebunan
  petugas.html          Area petugas
  user.html             Manajemen user
  manajemen_Produ.html  Manajemen produk
  manajemen_konten.html Manajemen konten
  publik.html           Halaman publik (beranda company profile)
  produk.html           Katalog produk publik (cari + filter)
  perusahaan.html       Profil perusahaan: visi/misi, galeri konten
  login.html            Halaman login
  css/style.css         Design system aplikasi
  publik-css/           CSS halaman publik (style.css, profil.css)
  publik-js/            JS halaman publik (main, Gallery, Ringkasan, gallery_konten)
  js/app.js             Perilaku umum (menu, pencarian, demo)
  js/manajemen.js       Form produk/konten
  js/user.js            Form + tabel manajemen user
  js/perkebunan.js      Dashboard pohon: statistik, grafik, CRUD MySQL
data/
  manajemen/            JSON produk dan konten
  archive/              Arsip dokumen operasional
  riset/                SOW dan Gantt chart ringkas
scripts/
  seed-user.mjs         Impor akun seed ke tabel MySQL `users`
  seed-pohon.mjs        Isi contoh data pohon ke tabel MySQL `pohon`
src/
  server.js             Entry point (listen + graceful shutdown)
  app.js                Konfigurasi Express (tanpa listen, mudah diuji)
  config.js             Konfigurasi port, folder, database
  lib/                  Utilitas: env, DB, penyimpanan JSON, validasi
  programs/             Model + controller + view per program
  views/                Layout server-rendered
sql/                    Skema referensi
test/                   Pengujian Node test runner
```

## Autentikasi

- **Sebelum login** semua pengunjung hanya bisa membuka `publik.html`, `produk.html`,
  `perusahaan.html` (beserta `publik-css/`, `publik-js/`, `img/`, `css/`, `js/app.js`)
  dan `GET /api/produk`, `GET /api/konten`. Alamat lain, termasuk `/`, diarahkan ke
  `publik.html` (API menjawab `401` JSON).
- Halaman **login tidak ditautkan** dari Publik, Perusahaan, maupun Produk; buka langsung
  `/login.html`. Pengguna yang sudah login dialihkan dari `/login.html` ke `/admin.html`.
- Login memakai **username atau email** + kata sandi dari tabel `users` (hash scrypt).
  Sesi disimpan di cookie `bst_sesi` (HttpOnly, SameSite=Lax, ditandatangani HMAC dengan
  `SESSION_SECRET`). Tanpa "Ingat saya" cookie berupa cookie sesi (maks. 12 jam); dengan
  "Ingat saya" 30 hari. Akun `nonaktif` ditolak dan sesinya langsung tidak berlaku.
- 5 kali gagal beruntun (per IP + akun) dikunci 15 menit.
- Hak akses: semua role yang login boleh membuka modul operasional. Manajemen user
  (`/user.html`, `/api/users*`) hanya `admin` dan `superadmin`; hanya `superadmin` yang
  boleh membuat/mengubah/menghapus akun `superadmin`.

| Metode | Endpoint | Keterangan |
|---|---|---|
| POST | `/api/auth/login` | `{ "identitas": "admin", "password": "...", "ingat": false }` |
| POST | `/api/auth/logout` | Hapus cookie sesi |
| GET | `/api/auth/me` | Identitas pengguna yang sedang login |

## Navigasi

Sidebar admin memakai urutan:

**Admin → Keuangan → Perkebunan → Petugas → User → Halaman Publik**

Pintasan **User** berada tepat sebelum **Halaman Publik** dan aktif di seluruh
halaman admin.

## Dokumen proyek

- `data/riset/SOW.md` — ringkasan lingkup, aktor, flow, kontrak API, dan
  kriteria penerimaan.
- `data/riset/Gantchart.md` — jadwal fase, Gantt chart, dan milestone.
- `DEPLOY.md` — langkah deploy Node.js, environment, volume persisten, dan
  checklist keamanan.

## API

| Metode | Endpoint | Keterangan |
|---|---|---|
| GET | `/api` | Info singkat API |
| GET | `/healthz` | Health check |
| GET/POST | `/api/produk` | Daftar / simpan produk |
| PUT/DELETE | `/api/produk/:id` | Ubah / hapus produk |
| GET/POST | `/api/konten` | Daftar / simpan konten |
| PUT/DELETE | `/api/konten/:antrean` | Ubah / hapus konten |
| GET/POST | `/api/users` | Daftar / buat user |
| GET/PUT/DELETE | `/api/users/:id` | Baca / ubah / hapus user |
| GET/POST | `/api/pohon` | Daftar + statistik/grafik / buat pohon |
| GET/PATCH/DELETE | `/api/pohon/:id` | Baca / ubah / hapus pohon |
| GET | `/api/pohon?status=&q=` | Filter pohon berdasarkan status atau kata kunci |

Contoh payload:

```json
{ "ID": "PRD-001", "Nama_Produk": "Durian Montong", "Availability": "Tersedia", "URL": "", "Platform": "" }
```

```json
{ "Antrean": 1, "Judul": "Panen perdana", "Thumbnail": "https://...", "Platform": "Instagram", "URL": "https://..." }
```

```json
{ "nama": "Budi", "username": "budi", "email": "budi@bumisuryafarm.id", "role": "petugas", "status": "aktif", "password": "Rahasia123" }
```

```json
{ "nama_varietas": "Kelapa Genjah", "status": "Sehat", "lingkar_dahan": 62.5, "tinggi": 7.8, "ph": 6.4, "kelembapan": 72.5, "longitude": 106.8229, "lattitude": -6.1754, "dokumentasi": "uploads/pohon/genjah-01.jpg" }
```

Validasi penting:

- Produk: `ID` unik, `Nama_Produk` wajib, `Availability` salah satu dari
  `Tersedia / Tidak Tersedia / Habis / Pre-Order`.
- Konten: `Antrean` bilangan bulat 1–9999 dan unik, `Judul` wajib.
- User: `nama` dan `username` wajib, `username` unik, `email` opsional dan unik,
  `role` salah satu dari `petugas / admin / superadmin`, `status`
  `aktif / nonaktif`, password minimal 8 karakter.
- Password user di-hash dengan scrypt dan **tidak pernah** dikembalikan oleh API.
- Pohon: `nama_varietas` wajib (maks. 100 karakter), `status` salah satu dari
  `Sehat / Sakit / Mati`, `ph` 0–14, `kelembapan` 0–100, dan `dokumentasi`
  berupa path file (bukan biner).

## Akun demo

`npm run seed:users` membuat tiga akun awal langsung di tabel MySQL `users`
(tanpa berkas JSON). Jalankan setelah skema diimpor. Username yang sudah ada
dilewati agar password tidak tertimpa. Tiga akun awalnya:

| Username | Password | Role |
|---|---|---|
| `superadmin` | `Admin12345` | superadmin |
| `admin` | `Admin12345` | admin |
| `budi` | `Petugas12345` | petugas |

Ganti password sebelum dipakai di lingkungan nyata.

## Penyimpanan data

- **Akun/user** disimpan di tabel MySQL `users` (kolom mengikuti skema SQL).
  Model memakai pool `mysql2` di `src/lib/db.js`; password di-hash scrypt dan
  tidak pernah dikembalikan API. Username dan email unik di tingkat database.
- **Data pohon** disimpan di tabel MySQL `pohon`. Halaman `perkebunan.html`
  memuat statistik, grafik per varietas/bulan, dan tabel lewat `GET /api/pohon`.
  Tambah/ubah/hapus memakai `POST/PATCH/DELETE /api/pohon`; tidak ada salinan JSON.
- **Produk dan konten** masih disimpan sebagai JSON di `data/manajemen/`:
  `produk.json` dan `konten.json`. Penulisan bersifat atomik (file sementara lalu
  `rename`) agar tidak ada berkas setengah jadi.
- Tidak ada lagi berkas JSON untuk user maupun pohon. Semua operasi baca/tulis
  langsung memakai tabel MySQL; API hanya menjadi jalur komunikasi browser ke server.

## Migrasi dari Next.js ke Node

Yang sudah dilakukan:

- Menghapus dependensi `next`, `react`, dan `react-dom`.
- Menghapus entry point Next.js dan memakai `src/server.js` sebagai satu-satunya
  entry point.
- Memisahkan konfigurasi Express (`src/app.js`) dari proses listen
  (`src/server.js`) agar aplikasi mudah diuji.
- Menyajikan folder `asset/` lewat `express.static`, sehingga halaman HTML dapat
  dibuka langsung dan form dapat memanggil API.
- Menambahkan pemuat `.env` tanpa dependensi.
- Memperbaiki base path lama `/officials` yang tertinggal dari konfigurasi Next.js.
- Menambahkan `GET /healthz` dan `GET /api` untuk pemeriksaan server.
- Menambahkan pengujian API dan navigasi dengan `node --test`.

## Database (wajib untuk akun)

MariaDB/MySQL dipakai untuk manajemen user, data pohon, dan halaman
server-rendered berikut:

`/perkebunan.html`, `/laba-rugi`, `/aset`, `/tagihan`, `/pengadaan`,
`/penjualan`, `/petugas/tugas`.

Isi kredensial di `.env` (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`,
`DB_NAME`). Untuk MySQL terkelola yang mewajibkan TLS, set `DB_SSL=true`.
Halaman statis produk/konten dan API-nya tetap memakai store JSON.

Panduan deploy lengkap ada di [`DEPLOY.md`](DEPLOY.md). Aplikasi bisa dipasang di
akar domain maupun di subpath seperti `https://bstfarm.my.id/officials` dengan
mengisi `APP_BASE_PATH=/officials` (lihat bagian 8 di panduan tersebut).

Skema referensi: `sql/bstfarmm_ptbst_prod_dengan_tabel_pohon.sql` (tabel `users`,
`pohon`, dan `jadwal_tugas` di dalamnya).

## Pengujian

`npm test` menjalankan pengujian navigasi, API user, dan API pohon. Tes API
membuat database terpisah: `<DB_NAME>_test` untuk user (dapat diatur lewat
`DB_NAME_TEST`) dan `<DB_NAME>_test_pohon` untuk pohon (dapat diatur lewat
`DB_NAME_TEST_POHON`). Tes membuat tabel yang dibutuhkan, lalu menghapus database
tersebut setelah selesai. Database produksi tidak disentuh. MySQL harus aktif
saat tes dijalankan.
