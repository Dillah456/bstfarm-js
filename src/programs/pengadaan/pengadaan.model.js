// ═══ PROGRAM 4 · LAPORAN PENGADAAN (PEMBELIAN) — SEGMEN MODEL ═══
//
// ┌─ [SYNC-DB] DATA YANG PERLU DISINGKRON KE DATABASE ───────────────────────
// │ Laporan ini MEMBACA dokumen PEMBELIAN (JSON) lalu melengkapinya dari SQL.
// │
// │ 1. Dokumen.kontakId (JSON) -> Kontak (tipe SUPPLIER). [SYNC-DB] Supplier harus sudah ada
// │    di tabel Kontak; bila tidak, nama tampil "(kontak #n tidak ada di DB)".
// │ 2. DokumenItem.barangId (JSON) -> Barang (Inventaris). [SYNC-DB] Barang harus sudah terdaftar
// │    agar nama dan satuan produk tampil.
// │ 3. Status pembayaran per faktur diambil dari Tagihan (SQL) lewat dokumenId.
// │    [SYNC-DB] Faktur FINAL tanpa Tagihan ditandai BELUM_ADA_TAGIHAN -> terbitkan di program Tagihan.
// │ 4. Penerimaan barang (dokumen jenis PENERIMAAN) hanya dihitung jumlahnya. [SYNC-DB] Stok
// │    Barang/Inventaris dan MutasiStok MASUK belum diperbarui oleh program ini; harus dijalankan
// │    oleh proses penerimaan barang.
// │ 5. Laporan TIDAK menulis ke database maupun arsip.
// └──────────────────────────────────────────────────────────────────────────
import { susunLaporan } from '../../lib/laporanDokumen.js';

export const laporanPengadaan = ({ dari, sampai }) => susunLaporan({ arah: 'PEMBELIAN', dari, sampai });
