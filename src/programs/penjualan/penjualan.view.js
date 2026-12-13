// ═══ PROGRAM 5 · LAPORAN PENJUALAN — SEGMEN VIEW ═══
import { halamanLaporan } from '../../views/laporan.js';
import { appPath } from '../../lib/app-path.js';

export const halamanPenjualan = (data) =>
  halamanLaporan({ judul: 'Laporan Penjualan', aksi: appPath('/penjualan'), labelKontak: 'Pelanggan', linkDetail: appPath('/penjualan/detail') }, data);
