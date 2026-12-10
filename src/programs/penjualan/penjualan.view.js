// ═══ PROGRAM 5 · LAPORAN PENJUALAN — SEGMEN VIEW ═══
import { halamanLaporan } from '../../views/laporan.js';

export const halamanPenjualan = (data) =>
  halamanLaporan({ judul: 'Laporan Penjualan', aksi: '/penjualan', labelKontak: 'Pelanggan', linkDetail: '/penjualan/detail' }, data);
