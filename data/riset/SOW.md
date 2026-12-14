# SOW — Bumi Surya Farm Web App

**Versi:** 1.0 · **Tanggal:** 14 Desember 2026 · **Status:** ringkasan berjalan

## 1. Latar belakang

PT Bumi Surya Farm membutuhkan satu aplikasi web untuk administrasi kebun,
keuangan, konten publik, dan akun pengguna. Aplikasi sebelumnya memakai
Next.js/React; sekarang dipindahkan ke **Node.js + Express** dengan halaman
HTML/CSS/JS statis dan API JSON. Akun pengguna dan data pohon dipindahkan dari
data contoh ke tabel MySQL `users` dan `pohon`.

## 2. Tujuan

1. Menyatukan halaman admin, halaman publik, dan API dalam satu server Express.
2. Menyediakan pengelolaan akun yang aman: password scrypt, username/email unik,
   peran dan status akses.
3. Menjaga kontrak API tetap stabil saat sumber data berubah.
4. Menyediakan alur kerja yang dapat diuji dan didokumentasikan.

## 3. Ruang lingkup

**Termasuk**

- Halaman statis: admin, keuangan, perkebunan, petugas, user, produk, konten,
  publik, dan login.
- API produk, konten, user, dan pohon.
- Manajemen akun di MySQL: daftar, tambah, ubah, hapus, validasi, hash password.
- Dashboard pohon di MySQL: statistik status, grafik per varietas/bulan, serta
  CRUD pohon lewat `/api/pohon`.
- Halaman server-rendered berbasis database: laba-rugi, aset, tagihan,
  pengadaan, penjualan, detail penjualan, dan tugas petugas.
- Seed akun dan contoh pohon awal lewat `npm run seed:users` dan `seed:pohon`.

**Tidak termasuk (tahap ini)**

- Autentikasi login penuh dan manajemen sesi/JWT.
- Hak akses per tombol/endpoint berdasarkan peran.
- Migrasi produk/konten ke MySQL (masih JSON).
- Integrasi pembayaran, email, atau WhatsApp.

## 4. Aktor dan peran

| Peran | Keterangan |
|---|---|
| Publik | Melihat halaman publik dan katalog produk/konten. |
| Petugas | Melihat area petugas dan tugas lapangan. |
| Admin | Mengelola produk, konten, dan data operasional. |
| Superadmin | Semua akses admin, termasuk mengelola akun dan peran. |

Aturan: superadmin aktif terakhir tidak boleh dihapus. Status `nonaktif` tetap
tersimpan, tetapi akun tidak dapat dipakai untuk mengakses portal.

## 5. Arsitektur ringkas

```text
Browser
  │  HTML/CSS/JS dari asset/ (express.static)
  │  fetch JSON
  ▼
Express (src/app.js)
  ├─ /api/produk  → data/manajemen/produk.json
  ├─ /api/konten  → data/manajemen/konten.json
  ├─ /api/users   → MySQL tabel `users` (mysql2 pool)
  ├─ /api/pohon   → MySQL tabel `pohon` (mysql2 pool)
  └─ halaman server-rendered → MySQL (laba-rugi, aset, tagihan, dll.)
```

Konfigurasi `.env`: `PORT`, `DATA_DIR`, `ASSET_DIR`, `DB_HOST`, `DB_PORT`,
`DB_USER`, `DB_PASSWORD`, `DB_NAME`, serta opsional `DB_NAME_TEST` dan
`DB_NAME_TEST_POHON`.

## 6. Flow utama

### 6.1 Masuk dan navigasi

1. Pengguna membuka `/` lalu diarahkan ke `/admin.html`.
2. Sidebar admin selalu memakai urutan:
   **Admin → Keuangan → Perkebunan → Petugas → User → Halaman Publik**.
3. Pintasan **User** berada tepat sebelum **Halaman Publik**.
4. Halaman publik tersedia di `/publik.html`; login di `/login.html`.

### 6.2 Manajemen user (MySQL)

1. Halaman `/user.html` memuat daftar lewat `GET /api/users`.
2. Form mengirim `POST /api/users` untuk akun baru atau `PUT /api/users/:id`
   untuk perubahan. Saat mengubah, password boleh dikosongkan.
3. Server memvalidasi:
   - `nama` wajib, maksimal 100 karakter;
   - `username` wajib, huruf kecil/angka/titik/garis bawah/tanda hubung, unik;
   - `email` opsional, format valid, unik;
   - `role` = `petugas | admin | superadmin`;
   - `status` = `aktif | nonaktif`;
   - password minimal 8 karakter (hanya saat diisi).
4. Password di-hash `scrypt$garam$hash`; hash tidak pernah dikembalikan API.
5. `DELETE /api/users/:id` menghapus akun, kecuali superadmin aktif terakhir.
6. Seed awal: `npm run seed:users` menulis akun demo langsung ke tabel MySQL.
   Username yang sudah ada dilewati; tidak ada berkas JSON untuk user.

### 6.3 Produk

1. Halaman `manajemen_Produ.html` menampilkan pratinjau payload dan daftar produk.
2. `POST /api/produk` melakukan upsert berdasarkan `ID`.
3. Payload: `ID`, `Nama_Produk`, `Availability`, `URL`, `Platform`.
4. `PUT/DELETE /api/produk/:id` mengubah atau menghapus produk.

### 6.4 Konten

1. Halaman `manajemen_konten.html` mengelola antrean konten.
2. `POST /api/konten` melakukan upsert berdasarkan `Antrean` (1–9999).
3. Payload: `Antrean`, `Judul`, `Thumbnail`, `Platform`, `URL`.
4. `PUT/DELETE /api/konten/:antrean` mengubah atau menghapus konten.

### 6.5 Pohon dan grafik (MySQL)

1. Halaman `/perkebunan.html` memuat dashboard lewat `GET /api/pohon`.
2. Respons berisi `pohon`, `ringkasan` (total dan jumlah per status), serta
   `grafik` (per status, per varietas, per bulan tanam) yang dihitung dengan
   `GROUP BY` langsung di MySQL.
3. Form pohon mengirim `POST /api/pohon` untuk data baru, `PATCH /api/pohon/:id`
   untuk perubahan, dan `DELETE /api/pohon/:id` untuk menghapus.
4. Validasi: `nama_varietas` wajib, `status` = `Sehat | Sakit | Mati`, pH 0–14,
   kelembapan 0–100, koordinat sesuai rentang, dokumentasi berupa path file.
5. Tabel, kartu statistik, donut kondisi, dan grafik diperbarui dari respons API;
   tidak ada fallback data contoh atau salinan JSON.
6. `npm run seed:pohon` mengisi 11 contoh pohon hanya bila tabel masih kosong.

### 6.6 Operasional dan keuangan

1. Menu keuangan membuka laba-rugi, aset, tagihan, pengadaan, dan penjualan.
2. Data diambil dari MySQL dan disajikan sebagai halaman server-rendered;
   tambahkan `?format=json` untuk respons JSON.
3. Area petugas memakai jadwal dan tugas dari database.

## 7. Kontrak API

| Metode | Endpoint | Keterangan |
|---|---|---|
| GET | `/api` | Info endpoint |
| GET | `/healthz` | Health check |
| GET/POST | `/api/produk` | Daftar / upsert produk |
| PUT/DELETE | `/api/produk/:id` | Ubah / hapus produk |
| GET/POST | `/api/konten` | Daftar / upsert konten |
| PUT/DELETE | `/api/konten/:antrean` | Ubah / hapus konten |
| GET/POST | `/api/users` | Daftar / buat user |
| GET/PUT/DELETE | `/api/users/:id` | Baca / ubah / hapus user |
| GET/POST | `/api/pohon` | Daftar + statistik/grafik / buat pohon |
| GET/PATCH/DELETE | `/api/pohon/:id` | Baca / ubah / hapus pohon |

Respons error memakai JSON `{ "error": "pesan" }` dengan status 400/404/500.
Rute API yang tidak dikenal mengembalikan 404 JSON.

## 8. Non-fungsional

- **Keamanan:** hash scrypt + garam acak, perbandingan `timingSafeEqual`, hash
  tidak pernah dikirim ke klien, query MySQL selalu memakai placeholder.
- **Konsistensi data:** unique index `username`/`email`, transaksi untuk operasi
  hapus superadmin, upsert produk/konten.
- **Keterbacaan:** UI berbahasa Indonesia, memakai design system `asset/css`.
- **Portabilitas:** Node.js >= 20.19, MySQL/MariaDB, tanpa framework frontend.
- **Operasional:** `.env` dimuat otomatis; pool database ditutup saat SIGINT/SIGTERM.

## 9. Kriteria penerimaan

1. `npm test` lulus tanpa menyentuh database produksi.
2. CRUD user berjalan terhadap MySQL; password tidak bocor di respons.
3. Username/email duplikat ditolak dengan pesan jelas.
4. Superadmin aktif terakhir tidak dapat dihapus.
5. `npm run seed:users` memuat tiga akun awal dan aman dijalankan ulang.
6. Semua halaman admin memakai urutan menu yang sama.
7. CRUD pohon berjalan terhadap MySQL; daftar, statistik, dan grafik berubah
   setelah data diubah langsung di database.
8. `npm run seed:pohon` hanya mengisi tabel kosong dan aman dijalankan ulang.
9. Produk dan konten tetap dapat dikelola lewat API JSON.

## 10. Risiko dan asumsi

- MySQL harus aktif dan skema sudah diimpor sebelum API user dan pohon dipakai.
- Kredensial produksi tidak disimpan di repo; gunakan `.env`.
- Login/sesi belum diimplementasikan, sehingga halaman admin masih berupa
  prototipe akses.
- Produk/konten sengaja tetap JSON agar perubahan lingkup akun tidak merusak
  modul lain.

## 11. Deliverable

- Kode server Express dan halaman di `asset/`.
- Skrip seed `scripts/seed-user.mjs` dan `scripts/seed-pohon.mjs`.
- Pengujian `test/`.
- Dokumen ini dan `data/riset/Gantchart.md`.
- Skema referensi `sql/bstfarmm_ptbst_prod_dengan_tabel_pohon.sql`.
