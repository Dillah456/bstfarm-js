// ═══ PROGRAM 6 · DETAIL PENJUALAN — SEGMEN CONTROLLER ═══
import { Router } from 'express';
import { ambilDetail } from './detailPenjualan.model.js';
import { halamanDetail } from './detailPenjualan.view.js';
import { bungkus, kirim } from '../../lib/util.js';

export const router = Router();

router.get('/penjualan/detail/:id', bungkus(async (req, res) =>
  kirim(req, res, await ambilDetail(req.params.id), halamanDetail)));
