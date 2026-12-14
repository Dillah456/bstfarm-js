// ═══ PROGRAM · MANAJEMEN KONTEN — SEGMEN CONTROLLER (API) ═══
import { Router } from 'express';
import * as M from './manajemenKonten.model.js';
import { bungkus } from '../../lib/util.js';

export const router = Router();

router.get('/api/konten', bungkus(async (req, res) => res.json(await M.daftarKonten())));

router.post('/api/konten', bungkus(async (req, res) =>
  res.status(201).json(await M.simpanKonten(req.body))));

router.put('/api/konten/:antrean', bungkus(async (req, res) =>
  res.json(await M.ubahKonten(req.params.antrean, req.body ?? {}))));

router.delete('/api/konten/:antrean', bungkus(async (req, res) =>
  res.json(await M.hapusKonten(req.params.antrean))));
