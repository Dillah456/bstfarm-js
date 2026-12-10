// ═══ PROGRAM 2 · MANAJEMEN ASET — SEGMEN CONTROLLER ═══
import { Router } from 'express';
import * as M from './aset.model.js';
import * as V from './aset.view.js';
import { bungkus, kirim, selesai } from '../../lib/util.js';

export const router = Router();

router.get('/aset', bungkus(async (req, res) =>
  kirim(req, res, await M.daftarAset({ kondisi: req.query.kondisi || undefined }), V.halamanAset)));

router.post('/aset', bungkus(async (req, res) =>
  selesai(req, res, await M.tambahAset(req.body ?? {}), '/aset')));

router.post('/aset/:id/kondisi', bungkus(async (req, res) =>
  selesai(req, res, await M.ubahKondisi(req.params.id, req.body?.kondisi), '/aset')));

router.post('/aset/:id/lepas', bungkus(async (req, res) =>
  selesai(req, res, await M.lepasAset(req.params.id), '/aset')));
