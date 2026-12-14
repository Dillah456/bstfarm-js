import path from 'node:path';

const APP_ROOT = process.env.APP_ROOT_DIR ?? process.cwd();

export const PORT = Number(process.env.PORT ?? 3000);
export const DATA_DIR = path.resolve(APP_ROOT, process.env.DATA_DIR ?? 'data');
export const ARCHIVE_DIR = path.resolve(APP_ROOT, process.env.ARCHIVE_DIR ?? 'data/archive');
export const ASSET_DIR = path.resolve(APP_ROOT, process.env.ASSET_DIR ?? 'asset');

const DB_SSL_AKTIF = ['1', 'true', 'ya'].includes(String(process.env.DB_SSL ?? '').toLowerCase());

export const DB = {
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'bstfarmm_ptbst_prod',
  // Banyak MySQL terkelola mewajibkan TLS. Aktifkan dengan DB_SSL=true.
  ...(DB_SSL_AKTIF ? {
    ssl: {
      rejectUnauthorized: !['0', 'false', 'tidak']
        .includes(String(process.env.DB_SSL_REJECT_UNAUTHORIZED ?? '').toLowerCase()),
    },
  } : {}),
};

// Jenis dokumen yang dihitung sebagai nilai transaksi (dasar pendapatan / pengadaan).
// [PERLU KONFIRMASI] nilai enum Dokumen.jenis belum final di ERD.
export const JENIS_NILAI = { PENJUALAN: 'PENAGIHAN', PEMBELIAN: 'FAKTUR' };

// Hanya dokumen berstatus ini yang ikut perhitungan. [PERLU KONFIRMASI] nilai enum Dokumen.status.
export const STATUS_SAH = 'FINAL';
