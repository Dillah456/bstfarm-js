# Bumi Surya Farm — Next.js Web Application

Next.js App Router memakai aset UI dari `asset/` dan model bisnis yang sudah ada
di `src/`. Aksi laporan menggunakan Route Handlers Next.js.

## Menjalankan

1. Gunakan Node.js 20.19 atau lebih baru dan jalankan `npm install`.
2. Salin `.env.example` menjadi `.env`, lalu sesuaikan koneksi database.
3. Baca catatan kompatibilitas skema di bawah sebelum menjalankan modul yang memakai database.
4. Jalankan `npm run dev`, lalu buka `http://localhost:3000`.
5. Untuk produksi: `npm run build`, kemudian `npm start`.

Default database: `bstfarmm_ptbst_prod`, host `localhost:3306`, user `root`,
password kosong. Variabel `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, dan
`DB_NAME` dapat diatur di `.env`. Login/otorisasi belum diaktifkan; jangan
paparkan aplikasi ke jaringan publik sebelum keamanan ditambahkan.

## URI

| URI | Kegunaan |
|---|---|
| `/` | Dashboard administrator dari aset |
| `/keuangan`, `/perkebunan` | Dashboard desain aset dengan tautan fitur |
| `/publik`, `/petugas`, `/admin`, `/login` | Tampilan pratinjau |
| `/laba-rugi?tingkat=bulanan&nilai=YYYY-MM` | Laporan laba rugi |
| `/laba-rugi/kuartal?tahun=YYYY` | Ringkasan kuartal |
| `/laba-rugi/semester?semester=1&tahun=YYYY` | Semester 1, Januari–Juni |
| `/laba-rugi/semester?semester=2&tahun=YYYY` | Semester 2, Juli–Desember |
| `/aset`, `/tagihan`, `/pengadaan`, `/penjualan` | Modul akuntansi |
| `/penjualan/detail/:id`, `/tagihan/:id` | Detail dokumen dan tagihan |
| `/api/perkebunan/pohon` | Ringkasan/daftar pohon (GET) dan tambah pohon (POST) |
| `/api/perkebunan/pohon/:id` | Ubah data pohon (PATCH) |
| `/api/petugas/tugas` | Jadwal tugas harian (GET) dan tambah tugas (POST) |
| `/api/petugas/tugas/:id` | Ubah jadwal atau status tugas (PATCH) |

Tambahkan `?format=json` pada GET untuk respons JSON. Aksi POST aset/tagihan
menerima formulir HTML dan JSON.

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
