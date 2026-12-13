import path from 'node:path';

export const PORT = Number(process.env.PORT ?? 3000);
export const ARCHIVE_DIR = path.resolve(
  /*turbopackIgnore: true*/ process.env.APP_ROOT_DIR ?? process.cwd(),
  process.env.ARCHIVE_DIR ?? 'data/archive',
);

export const DB = {
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'bstfarmm_ptbst_prod',
};

// Jenis dokumen yang dihitung sebagai nilai transaksi (dasar pendapatan / pengadaan).
// [PERLU KONFIRMASI] nilai enum Dokumen.jenis belum final di ERD.
export const JENIS_NILAI = { PENJUALAN: 'PENAGIHAN', PEMBELIAN: 'FAKTUR' };

// Hanya dokumen berstatus ini yang ikut perhitungan. [PERLU KONFIRMASI] nilai enum Dokumen.status.
export const STATUS_SAH = 'FINAL';
