// ═══ PROGRAM · MANAJEMEN USER — SEGMEN CONTROLLER (API) ═══
import { Router } from 'express';
import * as M from './manajemenUser.model.js';
import { bungkus } from '../../lib/util.js';
import { lupakanCache } from '../autentikasi/autentikasi.model.js';

export const router = Router();

router.get('/api/users', bungkus(async (req, res) => res.json(await M.daftarUser())));

router.get('/api/users/:id', bungkus(async (req, res) =>
  res.json(await M.cariUser(req.params.id))));

router.post('/api/users', bungkus(async (req, res) =>
  res.status(201).json(await M.simpanUser(req.body))));

// Perubahan/penghapusan akun langsung berlaku bagi sesi yang sedang aktif
// (mis. akun dinonaktifkan), jadi cache identitas sesi dikosongkan.
router.put('/api/users/:id', bungkus(async (req, res) => {
  const hasil = await M.ubahUser(req.params.id, req.body ?? {});
  lupakanCache();
  res.json(hasil);
}));

router.delete('/api/users/:id', bungkus(async (req, res) => {
  const hasil = await M.hapusUser(req.params.id);
  lupakanCache();
  res.json(hasil);
}));
