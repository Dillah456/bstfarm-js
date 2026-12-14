# Panduan Deploy — Bumi Surya Farm

Aplikasi ini adalah **Node.js + Express** biasa. Produksi hanya membutuhkan:

- Node.js >= 20.19
- MySQL/MariaDB yang dapat diakses server
- folder `data/` yang persisten (tidak hilang saat restart/redeploy)

## 1. Siapkan database

Buat database, lalu impor skema referensi:

```bash
mysql -u USER -p -e "CREATE DATABASE bstfarmm_ptbst_prod"
mysql -u USER -p bstfarmm_ptbst_prod < sql/bstfarmm_ptbst_prod_dengan_tabel_pohon.sql
```

Isi akun awal dan opsional contoh pohon:

```bash
npm run seed:users
npm run seed:pohon   # hanya mengisi bila tabel pohon masih kosong
```

## 2. Atur environment

Jangan mengunggah `.env` ke server publik. Set variabel berikut di platform hosting:

| Variabel | Wajib | Contoh |
|---|---|---|
| `PORT` | ya | `3000` (banyak platform mengisinya otomatis) |
| `DB_HOST` | ya | `mysql.internal` |
| `DB_PORT` | ya | `3306` |
| `DB_USER` | ya | `bstfarm` |
| `DB_PASSWORD` | ya | password kuat |
| `DB_NAME` | ya | `bstfarmm_ptbst_prod` |
| `SESSION_SECRET` | **ya** | string acak >= 16 karakter (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`); tanpa ini sesi hilang tiap restart |
| `DB_SSL` | bila perlu | `true` untuk MySQL yang mewajibkan TLS |
| `DB_SSL_REJECT_UNAUTHORIZED` | tidak | `true` (bawaan) |
| `DATA_DIR` | tidak | `data` |
| `ASSET_DIR` | tidak | `asset` |
| `APP_BASE_PATH` | tidak | `/officials` bila dipasang di subpath (lihat bagian 8) |

Bila hosting memakai sertifikat database self-signed, set
`DB_SSL_REJECT_UNAUTHORIZED=false`. Pahami risikonya sebelum memakai opsi itu.

## 3. Build dan jalankan

```bash
npm ci --omit=dev
npm start
```

Tidak ada proses build frontend. Halaman HTML/CSS/JS disajikan langsung dari
`asset/`. Server mendengarkan `PORT` dan health check tersedia di:

```text
GET /healthz
```

## 4. Penyimpanan yang harus persisten

Data berikut masih memakai berkas JSON di folder `data/`:

- `data/manajemen/produk.json` dan `konten.json`
- `data/archive/` untuk dokumen, tagihan, laba-rugi, dan arsip lainnya

Pada platform dengan filesystem **ephemeral** (misalnya container tanpa volume),
perubahan data tersebut akan hilang saat restart/redeploy. Gunakan persistent
volume, atau migrasikan modul itu ke MySQL sebelum dipakai produksi.

Data yang sudah aman di MySQL:

- akun/user (`users`)
- pohon (`pohon`)
- jadwal tugas (`jadwal_tugas`)
- data akuntansi yang dibaca dari tabel MySQL

## 5. Checklist sebelum publik

- [ ] `DB_*` diisi lewat environment hosting, bukan `.env` yang di-commit.
- [ ] Skema SQL sudah diimpor dan `npm run seed:users` sudah dijalankan.
- [ ] `GET /healthz` mengembalikan `200`.
- [ ] `GET /api/pohon` mengembalikan data dari MySQL.
- [ ] Folder `data/` memakai volume persisten.
- [ ] Backup rutin untuk MySQL dan folder `data/`.
- [ ] **Belum ada autentikasi/sesi.** Jangan membuka halaman admin/user ke publik
      sebelum login dan hak akses diterapkan.
- [ ] Tentukan lokasi: akar domain (tanpa `APP_BASE_PATH`) atau subpath
      (`APP_BASE_PATH=/officials`, lihat bagian 8).

## 6. Contoh platform

**Railway / Render / platform Node lain**

- Build command: `npm ci --omit=dev`
- Start command: `npm start`
- Health check path: `/healthz`
- Tambahkan database MySQL dan isi environment `DB_*`.

**VPS**

- Jalankan dengan `systemd`, PM2, atau container.
- Pasang reverse proxy (Nginx/Caddy) ke `127.0.0.1:PORT`.
- Pastikan folder `data/` berada di disk permanen dan ikut di-backup.

## 7. Peta ENV, route, dan URI

### 7.1 Environment

| Variabel | Bawaan | Dibaca di |
|---|---|---|
| `PORT` | `3000` | `src/config.js` |
| `APP_ROOT_DIR` | `process.cwd()` | `src/config.js`, `src/lib/env.js` |
| `DATA_DIR` | `data` | `src/config.js` |
| `ARCHIVE_DIR` | `data/archive` | `src/config.js` |
| `ASSET_DIR` | `asset` | `src/config.js` |
| `DB_HOST` | `localhost` | `src/config.js` |
| `DB_PORT` | `3306` | `src/config.js` |
| `DB_USER` | `root` | `src/config.js` |
| `DB_PASSWORD` | kosong | `src/config.js` |
| `DB_NAME` | `bstfarmm_ptbst_prod` | `src/config.js` |
| `DB_SSL` | nonaktif | `src/config.js` |
| `DB_SSL_REJECT_UNAUTHORIZED` | `true` | `src/config.js` |
| `APP_BASE_PATH` | kosong | `src/lib/app-path.js`, `src/app.js` |
| `MOC_RUN_TIME` | `23:59` | `src/Model_MOC.js` (hanya bila scheduler dijalankan terpisah) |
| `MOC_ELAPSED_DAYS` | `1` | `src/Model_MOC.js` (hanya bila scheduler dijalankan terpisah) |
| `DB_NAME_TEST`, `DB_NAME_TEST_POHON` | turunan `DB_NAME` | hanya untuk `npm test` |

`.env` dibaca oleh `src/lib/env.js` dari folder kerja proses (`process.cwd()`).
Nilai environment dari platform tidak ditimpa oleh `.env`.

### 7.2 Route server

Semua router didaftarkan di `src/app.js`. File controller menyimpan path
masing-masing.

| Path | Metode | File |
|---|---|---|
| `/` | GET | `src/app.js` → redirect `appPath('/admin.html')` |
| `/api` | GET | `src/app.js` |
| `/healthz` | GET | `src/app.js` |
| file `asset/` (mis. `/admin.html`, `/perkebunan.html`) | GET | `src/app.js` lewat `express.static` |
| `/api/produk`, `/api/produk/:id` | GET/POST/PUT/DELETE | `src/programs/manajemenProduk/manajemenProduk.controller.js` |
| `/api/konten`, `/api/konten/:antrean` | GET/POST/PUT/DELETE | `src/programs/manajemenKonten/manajemenKonten.controller.js` |
| `/api/users`, `/api/users/:id` | GET/POST/PUT/DELETE | `src/programs/manajemenUser/manajemenUser.controller.js` |
| `/api/pohon`, `/api/pohon/:id` | GET/POST/PATCH/DELETE | `src/programs/kontrol_Kebun/kontrol_Kebun.controller.js` |
| `/perkebunan/pohon` | GET/POST/PATCH | `src/programs/kontrol_Kebun/kontrol_Kebun.controller.js` |
| `/api/petugas/tugas`, `/api/petugas/tugas/:id` | GET/POST/PATCH | `src/programs/petugas/petugas.controller.js` |
| `/petugas/tugas` | GET/POST/PATCH | `src/programs/petugas/petugas.controller.js` |
| `/laba-rugi`, `/laba-rugi/kuartal` | GET | `src/programs/labaRugi/labaRugi.controller.js` |
| `/aset`, `/aset/:id/kondisi`, `/aset/:id/lepas` | GET/POST | `src/programs/aset/aset.controller.js` |
| `/tagihan`, `/tagihan/:id`, `/tagihan/dari-dokumen`, `/tagihan/:id/bayar` | GET/POST | `src/programs/tagihan/tagihan.controller.js` |
| `/pengadaan` | GET | `src/programs/pengadaan/pengadaan.controller.js` |
| `/penjualan` | GET | `src/programs/penjualan/penjualan.controller.js` |
| `/penjualan/detail/:id` | GET | `src/programs/detailPenjualan/detailPenjualan.controller.js` |

### 7.3 URI yang dipanggil browser

| URI | Dipanggil dari |
|---|---|
| `/api/users` | `asset/js/user.js` |
| `/api/pohon` | `asset/js/perkebunan.js` |
| `/api/pohon/:id` | `asset/js/app.js` (pencarian cepat pohon) |
| `/api/petugas/tugas` | `asset/js/petugas.js` |
| `/api/produk` atau `/api/konten` | `asset/js/manajemen.js` (dari `data-api` form) |
| `/css/...`, `/js/...`, `/img/...` | semua halaman HTML di `asset/` |

Halaman statis memakai tautan relatif (`admin.html`, `publik.html`, dan
seterusnya), dan panggilan API dari browser juga relatif (`api/...`). Karena itu
aplikasi dapat dipasang di akar domain maupun di subpath seperti
`https://bstfarm.my.id/officials`; lihat bagian 8.

### 7.4 Yang perlu diputuskan sebelum deploy

1. **Root domain atau subpath.** Keduanya didukung; set `APP_BASE_PATH` untuk
   subpath (lihat bagian 8).
2. **Lokasi data persisten.** Set `DATA_DIR` ke volume permanen bila hosting
   memakai filesystem ephemeral.
3. **MySQL dan TLS.** Tentukan `DB_*`, lalu `DB_SSL=true` bila diwajibkan.
4. **Autentikasi.** Belum ada login/sesi; ini keputusan produk/keamanan sebelum
   halaman admin dibuka ke publik.
5. **Data seed.** Jalankan `seed:users`; jalankan `seed:pohon` hanya jika ingin
   contoh data pohon.
6. **Scheduler MOC.** `src/Model_MOC.js` tidak dijalankan oleh `npm start`.
   Jika dibutuhkan, jalankan sebagai proses/worker terpisah dan atur
   `MOC_RUN_TIME` serta `MOC_ELAPSED_DAYS`.

## 8. Deploy di subpath (mis. `https://bstfarm.my.id/officials`)

Aplikasi mendukung dua pola sekaligus:

- **Prefix diteruskan** ke Node: `/officials/...` tetap `/officials/...`.
- **Prefix dipotong** proxy sebelum masuk Node: `/officials/...` menjadi `/...`.

Keduanya aman karena aset dan router didaftarkan di akar maupun di
`APP_BASE_PATH`, dan panggilan API dari browser memakai path relatif.

### 8.1 Environment

```text
APP_BASE_PATH=/officials
```

Tanpa slash di akhir. Kosongkan bila aplikasi dipasang di akar domain.

### 8.2 Reverse proxy

Nginx — prefix diteruskan apa adanya:

```nginx
location = /officials { return 301 /officials/admin.html; }
location /officials/ {
    proxy_pass http://127.0.0.1:3000;   # tanpa URI: path tidak dipotong
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Apache:

```apache
ProxyPass        /officials/ http://127.0.0.1:3000/officials/
ProxyPassReverse /officials/ http://127.0.0.1:3000/officials/
```

Bila proxy justru memotong prefix, tetap didukung:

```nginx
location /officials/ {
    proxy_pass http://127.0.0.1:3000/;   # perhatikan garis miring akhir
}
```

### 8.3 URL yang harus berfungsi

| URL | Hasil |
|---|---|
| `https://bstfarm.my.id/officials` | redirect ke `/officials/admin.html` |
| `https://bstfarm.my.id/officials/admin.html` | 200 |
| `https://bstfarm.my.id/officials/css/style.css` | 200 |
| `https://bstfarm.my.id/officials/api/pohon` | 200 (JSON dari MySQL) |
| `https://bstfarm.my.id/officials/api/tidak-ada` | 404 JSON |
| `https://bstfarm.my.id/healthz` | 200 (health check platform) |

### 8.4 Catatan cPanel / Passenger

Pada "Setup Node.js App" cPanel, aplikasi biasanya disajikan di akar subdomain
(mis. `officials.bstfarm.my.id`), sehingga `APP_BASE_PATH` dikosongkan. Gunakan
subpath hanya bila panel memang memetakan aplikasi ke folder `/officials`.

Tes otomatis untuk mode ini ada di `test/basepath.test.mjs`.
