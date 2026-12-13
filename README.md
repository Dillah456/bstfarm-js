# Bumi Surya Farm — Next.js Web Application

Next.js App Router memakai aset UI dari `public/` dan model bisnis yang sudah ada
di `src/`. Aksi laporan menggunakan Route Handlers Next.js.

## Menjalankan

1. Gunakan Node.js 20.19 atau lebih baru dan jalankan `npm install`.
2. Salin `.env.example` menjadi `.env`, lalu sesuaikan koneksi database.
3. Baca catatan kompatibilitas skema di bawah sebelum menjalankan modul yang memakai database.
4. Jalankan `npm run dev`, lalu buka `http://localhost:3000/officials`.
5. Untuk produksi: `npm run build`, kemudian `npm start`.

Default database: `bstfarmm_ptbst_prod`, host `localhost:3306`, user `root`,
password kosong. Variabel `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, dan
`DB_NAME` dapat diatur di `.env`. Login/otorisasi belum diaktifkan; jangan
paparkan aplikasi ke jaringan publik sebelum keamanan ditambahkan.

## URI

Semua URI aplikasi dipasang di bawah prefix `/officials` (contoh:
`https://bstfarm.my.id/officials`). Prefix ini ditentukan saat build melalui
`basePath` Next.js; setelah mengubahnya, jalankan build ulang.

| URI | Kegunaan |
|---|---|
| `/officials/` | Dashboard administrator |
| `/officials/keuangan`, `/officials/perkebunan` | Dashboard dan operasional |
| `/officials/publik`, `/officials/petugas`, `/officials/admin`, `/officials/login` | Tampilan pratinjau |
| `/officials/laba-rugi?tingkat=bulanan&nilai=YYYY-MM` | Laporan laba rugi |
| `/officials/laba-rugi/kuartal?tahun=YYYY` | Ringkasan kuartal |
| `/officials/laba-rugi/semester?semester=1&tahun=YYYY` | Semester 1, Januari–Juni |
| `/officials/laba-rugi/semester?semester=2&tahun=YYYY` | Semester 2, Juli–Desember |
| `/officials/aset`, `/officials/tagihan`, `/officials/pengadaan`, `/officials/penjualan` | Modul akuntansi |
| `/officials/penjualan/detail/:id`, `/officials/tagihan/:id` | Detail dokumen dan tagihan |
| `/officials/api/perkebunan/pohon` | Ringkasan/daftar pohon (GET) dan tambah pohon (POST) |
| `/officials/api/perkebunan/pohon/:id` | Ubah data pohon (PATCH) |
| `/officials/api/petugas/tugas` | Jadwal tugas harian (GET) dan tambah tugas (POST) |
| `/officials/api/petugas/tugas/:id` | Ubah jadwal atau status tugas (PATCH) |

Tambahkan `?format=json` pada GET untuk respons JSON. Aksi POST aset/tagihan
menerima formulir HTML dan JSON.

## Deployment cPanel

- Application root harus menunjuk ke folder proyek yang berisi `package.json`
  (target yang direncanakan: `repositories/bstfarm-js`).
- Atur Application URL ke path `officials`, Application mode ke **Production**,
  dan startup file ke `src/app.js`.
- Jalankan `npm install`, lalu `npm run build` dari application root sebelum
  me-restart aplikasi. Build Next.js menyematkan `/officials` ke output.
- Atur `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`,
  `MOC_RUN_TIME`, dan `MOC_ELAPSED_DAYS` sebagai environment variables pada
  aplikasi cPanel. Pastikan database dan skema yang dipilih sesuai dengan
  catatan kompatibilitas di bawah.
- `src/app.js` mencari root proyek dari lokasinya sendiri dan memakai port
  `PORT` yang disediakan cPanel. Arsip relatif default berada di
  `data/archive`; pastikan direktori tersebut tersedia dan dapat ditulis.
- Untuk pengembangan lokal, gunakan `npm run dev`. Server Express lama tetap
  terpisah melalui `npm run legacy:dev`.

## Skema dan data SQL

- `sql/schema.sql` berisi 43 definisi tabel beserta indeks dan foreign key hasil pemisahan dari `sql/pt_bst.sql`; perintah `INSERT` tidak disertakan.
- `sql/schema_app.sql` mempertahankan skema ringkas yang sebelumnya digunakan model aplikasi. `sql/seed.sql` hanya cocok dengan skema ini.
- Kedua skema belum kompatibel: entitas inti yang berbeda bentuknya ialah `AkunCOA`/`akun_coa`, `Barang`/`persediaan_barang`, `Aset`/`aset`, `Tagihan`/`tagihan`, `TransaksiKas`/`transaksi_kas`, dan `Kontak`/`kontak`. Nama kolom dan tipe ID-nya juga berbeda.
- Entitas tambahan dalam dump: `anggaran_*`, `biaya`, `bukti_transaksi`, `blok`, `dokumen_*`, `faktur_pembelian*`, `gudang`, `jadwal_perawatan`, `karyawan`, `lowongan`, `panen`, `pelamar`, `pelanggan`, `pengiriman_*`, `pohon`, `riwayat_*`, `supplier`, `users`, dan `_prisma_migrations`.
- Dump memiliki definisi tabel `dokumen_*` dan `pengiriman_*`, tetapi tidak memiliki baris `INSERT` untuk tabel-tabel tersebut. Karena itu belum ada data dari kelompok tersebut yang dapat diekspor sebagai JSON ke `data`.
- Modul perkebunan memakai kolom `pohon` dari dump `bstfarmm_ptbst_prod_dengan_tabel_pohon.sql` (termasuk nama `lattitude` yang memang salah eja pada skema). Dashboard, CRUD pohon, pencarian/filter, status, koordinat GPS, scan QR berbasis kamera browser, dan ekspor CSV tersedia. Dump tersebut belum mendefinisikan tabel blok, panen, jadwal perawatan, atau riwayat kesehatan, jadi fitur-fitur itu perlu migrasi skema sebelum dapat menyimpan data.
- Jadwal dan status tugas lapangan disimpan sebagai array JSON di `data/archive/harian/Jadwal&Tugas.json`, terpisah dari tabel pohon. Setiap entri berisi kegiatan, tanggal/waktu, lokasi/blok, petugas, opsional ID pohon, catatan, status, serta timestamp pembuatan/perubahan.

## Scheduler MOC

Scheduler MOC berjalan bersama proses Next.js. Default pukul `23:59` WIB dengan
elapsed day `1`; atur melalui `MOC_RUN_TIME=HH:mm` dan
`MOC_ELAPSED_DAYS` (bilangan bulat >= 0). Entri hari kerja dipindahkan dari MOC
harian ke mingguan. Untuk deployment multi-replika, jalankan scheduler hanya
pada satu replika atau gunakan scheduler eksternal.

Untuk menjalankan server Express lama secara terpisah, gunakan `npm run legacy:dev`.
