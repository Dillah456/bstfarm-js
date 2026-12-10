// ═══ PROGRAM 5 · LAPORAN PENJUALAN — SEGMEN CONTROLLER ═══
import { Router } from 'express';
import { laporanPenjualan } from './penjualan.model.js';
import { halamanPenjualan } from './penjualan.view.js';
import { bungkus, kirim, periodeQuery } from '../../lib/util.js';

export const router = Router();

router.get('/penjualan', bungkus(async (req, res) =>
  kirim(req, res, await laporanPenjualan(periodeQuery(req.query)), halamanPenjualan)));
