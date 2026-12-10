// ═══ PROGRAM 5 · LAPORAN PENJUALAN — SEGMEN MODEL ═══
//
// ┌─ [SYNC-DB] DATA YANG PERLU DISINGKRON KE DATABASE ───────────────────────
// │ Laporan ini MEMBACA dokumen PENJUALAN (JSON) lalu melengkapinya dari SQL.
// │
// │ 1. Dokumen.kontakId (JSON) -> Kontak (tipe PELANGGAN). [SYNC-DB] Pelanggan harus sudah ada
// │    di tabel Kontak; bila tidak, nama tampil "(kontak #n tidak ada di DB)".
// │ 2. DokumenItem.barangId (JSON) -> Barang (Inventaris). [SYNC-DB] Barang harus terdaftar.
// │ 3. Status pembayaran per penagihan diambil dari Tagihan (SQL) lewat dokumenId.
// │    [SYNC-DB] Penagihan FINAL tanpa Tagihan ditandai BELUM_ADA_TAGIHAN -> terbitkan piutangnya.
// │ 4. Pengiriman (dokumen jenis PENGIRIMAN) hanya dihitung jumlahnya. [SYNC-DB] Stok
// │    Barang/Inventaris dan MutasiStok KELUAR harus dibuat saat pengiriman, bukan di sini.
// │ 5. Hanya jenis PENAGIHAN berstatus FINAL yang dihitung sebagai nilai penjualan; penawaran,
// │    pesanan, dan proforma tidak ikut (hindari hitung ganda dengan dokumen turunannya).
// │ 6. Laporan TIDAK menulis ke database maupun arsip.
// └──────────────────────────────────────────────────────────────────────────
import { susunLaporan } from '../../lib/laporanDokumen.js';

export const laporanPenjualan = ({ dari, sampai }) => susunLaporan({ arah: 'PENJUALAN', dari, sampai });
