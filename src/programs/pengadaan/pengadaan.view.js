// ═══ PROGRAM 4 · LAPORAN PENGADAAN — SEGMEN VIEW ═══
import { halamanLaporan } from '../../views/laporan.js';
import { appPath } from '../../lib/app-path.js';

export const halamanPengadaan = (data) =>
  halamanLaporan({ judul: 'Laporan Pengadaan (Pembelian)', aksi: appPath('/pengadaan'), labelKontak: 'Supplier', linkDetail: null }, data);
