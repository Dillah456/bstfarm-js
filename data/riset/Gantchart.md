# Gantt Chart — Bumi Surya Farm Web App

**Versi:** 1.0 · **Tanggal:** 14 Desember 2026
**Acuan lingkup:** `data/riset/SOW.md`

## 1. Ringkasan jadwal

| Fase | Aktivitas | Mulai | Selesai | Durasi | Status |
|---|---|---|---|---|---|
| 0 | Analisis kebutuhan dan inventaris halaman | 1 Des 2026 | 5 Des 2026 | 5 hari | Selesai |
| 1 | Fondasi Node.js + Express, hapus Next.js | 6 Des 2026 | 10 Des 2026 | 5 hari | Selesai |
| 2 | Halaman statis dan design system | 8 Des 2026 | 16 Des 2026 | 9 hari | Selesai |
| 3 | API produk dan konten | 14 Des 2026 | 18 Des 2026 | 5 hari | Selesai |
| 4 | Akun/user pindah ke MySQL | 14 Des 2026 | 17 Des 2026 | 4 hari | Selesai |
| 5 | Pohon, grafik, dan CRUD MySQL | 14 Des 2026 | 17 Des 2026 | 4 hari | Selesai |
| 6 | Halaman server-rendered berbasis database | 18 Des 2026 | 24 Des 2026 | 7 hari | Berjalan |
| 7 | Integrasi dan uji end-to-end | 26 Des 2026 | 30 Des 2026 | 5 hari | Rencana |
| 8 | Dokumentasi dan rilis | 2 Jan 2027 | 6 Jan 2027 | 5 hari | Rencana |

## 2. Gantt chart

```mermaid
gantt
    title Bumi Surya Farm — Rencana Pelaksanaan
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    todayMarker stroke-width:2px,stroke:#c0392b,opacity:0.8

    section Fondasi
    Analisis kebutuhan dan inventaris      :done, f0, 2026-12-01, 5d
    Fondasi Node.js + Express              :done, f1, 2026-12-06, 5d
    Halaman statis dan design system       :done, f2, 2026-12-08, 9d

    section Data dan API
    API produk dan konten                  :done, f3, 2026-12-14, 5d
    Akun/user pindah ke MySQL              :done, f4, 2026-12-14, 4d
    Pohon, grafik, dan CRUD MySQL          :done, f5, 2026-12-14, 4d

    section Operasional
    Halaman server-rendered database       :active, f6, 2026-12-18, 7d
    Integrasi dan uji end-to-end           :f7, 2026-12-26, 5d

    section Rilis
    Dokumentasi dan rilis                  :f8, 2027-01-02, 5d
```

## 3. Milestone

| Milestone | Target | Kriteria |
|---|---|---|
| M1 — Fondasi siap | 10 Des 2026 | Satu entry point Express, halaman statis tersaji, `.env` terbaca. |
| M2 — API manajemen | 18 Des 2026 | Produk/konten CRUD JSON, user dan pohon CRUD MySQL, grafik pohon berjalan. |
| M3 — Operasional DB | 24 Des 2026 | Halaman laba-rugi, aset, tagihan, pengadaan, penjualan, petugas memakai MySQL. |
| M4 — Siap rilis | 6 Jan 2027 | `npm test` lulus, seed akun teruji, dokumentasi lengkap. |

## 4. Ketergantungan dan catatan

- Fase 4 dan 5 (akun + pohon MySQL) bergantung pada skema
  `sql/bstfarmm_ptbst_prod_dengan_tabel_pohon.sql` dan database aktif di
  `DB_HOST:DB_PORT`.
- Fase 6 dan 7 membutuhkan data operasional pada tabel pohon/dokumen.
- Pengujian membuat database `<DB_NAME>_test` dan `<DB_NAME>_test_pohon`;
  database produksi tidak disentuh.
- Produk dan konten tetap di JSON, sehingga tidak memblokir migrasi akun.
- Login/sesi penuh berada di luar jadwal ini dan dapat menjadi fase berikutnya.
