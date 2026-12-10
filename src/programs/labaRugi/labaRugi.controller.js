// ═══ PROGRAM 1 · LABA RUGI — SEGMEN CONTROLLER ═══
import { Router } from 'express';
import * as M from './labaRugi.model.js';
import * as V from './labaRugi.view.js';
import { bungkus, kirim, hariIni, ErrorInput } from '../../lib/util.js';

export const router = Router();

const bawaan = { harian: () => hariIni(), bulanan: () => hariIni().slice(0, 7), tahunan: () => hariIni().slice(0, 4) };

router.get('/laba-rugi', bungkus(async (req, res) => {
  const tingkat = req.query.tingkat ?? 'bulanan';
  if (!bawaan[tingkat]) throw new ErrorInput('tingkat harus harian, bulanan, atau tahunan');
  const nilai = req.query.nilai || bawaan[tingkat]();
  const paksa = req.query.paksa === '1';
  const hasil = tingkat === 'harian' ? await M.hitungHarian(nilai)
    : tingkat === 'bulanan' ? await M.hitungBulanan(nilai, { paksa })
    : await M.hitungTahunan(nilai, { paksa });
  kirim(req, res, hasil, V.halamanLabaRugi);
}));

router.get('/laba-rugi/kuartal', bungkus(async (req, res) => {
  const tahun = req.query.tahun || hariIni().slice(0, 4);
  kirim(req, res, await M.dashboardKuartal(tahun, { paksa: req.query.paksa === '1' }), V.halamanDashboard);
}));
