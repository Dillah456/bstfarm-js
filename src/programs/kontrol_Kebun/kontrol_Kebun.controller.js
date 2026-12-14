import { Router } from 'express';
import {
  cariPohon,
  daftarPohon,
  hapusPohon,
  tambahPohon,
  ubahPohon,
} from './kontrol_Kebun.model.js';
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

router.get('/api/pohon', bungkus(async (req, res) =>
  res.json(await daftarPohon({
    status: req.query.status || undefined,
    q: req.query.q || undefined,
  }))));

router.get('/api/pohon/:id', bungkus(async (req, res) =>
  res.json(await cariPohon(req.params.id))));

router.post('/api/pohon', bungkus(async (req, res) =>
  res.status(201).json(await tambahPohon(req.body))));

router.patch('/api/pohon/:id', bungkus(async (req, res) =>
  res.json(await ubahPohon(angka(req.params.id, 'id pohon'), req.body))));

router.delete('/api/pohon/:id', bungkus(async (req, res) =>
  res.json(await hapusPohon(req.params.id))));
