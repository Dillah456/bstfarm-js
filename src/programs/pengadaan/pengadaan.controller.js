// ═══ PROGRAM 4 · LAPORAN PENGADAAN — SEGMEN CONTROLLER ═══
import { Router } from 'express';
import { laporanPengadaan } from './pengadaan.model.js';
import { halamanPengadaan } from './pengadaan.view.js';
import { bungkus, kirim, periodeQuery } from '../../lib/util.js';

export const router = Router();

router.get('/pengadaan', bungkus(async (req, res) =>
  kirim(req, res, await laporanPengadaan(periodeQuery(req.query)), halamanPengadaan)));
