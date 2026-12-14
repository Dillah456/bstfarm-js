import { Router } from 'express';
import { daftarTugas, tambahTugas, ubahTugas } from './petugas.model.js';
import { halamanTugas } from './petugas.view.js';
import { bungkus, kirim, selesai } from '../../lib/util.js';

export const router = Router();

router.get('/petugas/tugas', bungkus(async (req, res) =>
  kirim(req, res, await daftarTugas({
    tanggal: req.query.tanggal || undefined,
    status: req.query.status || undefined,
  }), halamanTugas)));

router.post('/petugas/tugas', bungkus(async (req, res) =>
  selesai(req, res, await tambahTugas(req.body), '/perkebunan.html#jadwal-tugas')));

router.patch('/petugas/tugas/:id', bungkus(async (req, res) =>
  res.json(await ubahTugas(req.params.id, req.body))));

router.get('/api/petugas/tugas', bungkus(async (req, res) =>
  res.json(await daftarTugas({
    tanggal: req.query.tanggal || undefined,
    status: req.query.status || undefined,
  }))));

router.post('/api/petugas/tugas', bungkus(async (req, res) =>
  res.status(201).json(await tambahTugas(req.body))));

router.patch('/api/petugas/tugas/:id', bungkus(async (req, res) =>
  res.json(await ubahTugas(req.params.id, req.body))));
