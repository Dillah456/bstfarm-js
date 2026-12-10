import { Router } from 'express';
import { daftarPohon, tambahPohon, ubahPohon } from './kontrol_Kebun.model.js';
import { halamanDaftarPohon } from './kontrol_Kebun.view.js';
import { angka, bungkus, kirim, selesai } from '../../lib/util.js';

export const router = Router();

router.get('/perkebunan/pohon', bungkus(async (req, res) =>
  kirim(req, res, await daftarPohon({
    status: req.query.status || undefined,
    q: req.query.q || undefined,
  }), halamanDaftarPohon)));

router.post('/perkebunan/pohon', bungkus(async (req, res) =>
  selesai(req, res, await tambahPohon(req.body), '/perkebunan')));

router.patch('/perkebunan/pohon/:id', bungkus(async (req, res) =>
  res.json(await ubahPohon(angka(req.params.id, 'id pohon'), req.body))));
