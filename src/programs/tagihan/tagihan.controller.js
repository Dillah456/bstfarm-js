// ═══ PROGRAM 3 · TAGIHAN & PELUNASAN — SEGMEN CONTROLLER ═══
import { Router } from 'express';
import * as M from './tagihan.model.js';
import * as V from './tagihan.view.js';
import { bungkus, kirim, selesai } from '../../lib/util.js';

export const router = Router();

router.get('/tagihan', bungkus(async (req, res) =>
  kirim(req, res, await M.daftarTagihan({ status: req.query.status || undefined, jenis: req.query.jenis || undefined }), V.halamanDaftar)));

router.get('/tagihan/:id', bungkus(async (req, res) =>
  kirim(req, res, await M.detailTagihan(req.params.id), V.halamanDetail)));

router.post('/tagihan/dari-dokumen', bungkus(async (req, res) =>
  selesai(req, res, await M.buatDariDokumen(req.body?.dokumenId), '/tagihan')));

router.post('/tagihan/:id/bayar', bungkus(async (req, res) =>
  selesai(req, res, await M.catatPelunasan(req.params.id, req.body ?? {}), `/tagihan/${encodeURIComponent(req.params.id)}`)));
