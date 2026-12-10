// ═══ PROGRAM 4 · LAPORAN PENGADAAN — SEGMEN VIEW ═══
import { halamanLaporan } from '../../views/laporan.js';

export const halamanPengadaan = (data) =>
  halamanLaporan({ judul: 'Laporan Pengadaan (Pembelian)', aksi: '/pengadaan', labelKontak: 'Supplier', linkDetail: null }, data);
