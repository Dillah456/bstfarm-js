// ═══ PROGRAM · MANAJEMEN PRODUK — SEGMEN CONTROLLER (API) ═══
import { Router } from 'express';
import * as M from './manajemenProduk.model.js';
import { bungkus } from '../../lib/util.js';

export const router = Router();

router.get('/api/produk', bungkus(async (req, res) => res.json(await M.daftarProduk())));

router.post('/api/produk', bungkus(async (req, res) =>
  res.status(201).json(await M.simpanProduk(req.body))));

router.put('/api/produk/:id', bungkus(async (req, res) =>
  res.json(await M.ubahProduk(req.params.id, req.body ?? {}))));

router.delete('/api/produk/:id', bungkus(async (req, res) =>
  res.json(await M.hapusProduk(req.params.id))));
