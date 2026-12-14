// ═══ PROGRAM · AUTENTIKASI — SEGMEN CONTROLLER (API) ═══
//   POST /api/auth/login   { identitas, password, ingat? }
//   POST /api/auth/logout
//   GET  /api/auth/me
import { Router } from 'express';
import * as M from './autentikasi.model.js';
import { bungkus } from '../../lib/util.js';
import { appPath } from '../../lib/app-path.js';
import {
  DURASI_BIASA_MS, DURASI_INGAT_MS, buatToken, hapusCookieSesi, setCookieSesi,
} from '../../lib/sesi.js';

export const router = Router();

router.post('/api/auth/login', bungkus(async (req, res) => {
  const b = req.body ?? {};
  const user = await M.masuk({
    identitas: b.identitas ?? b.username ?? b.email,
    password: b.password,
    ip: req.ip ?? '',
  });
  const ingat = b.ingat === true || b.ingat === 'on' || b.ingat === 'true';
  setCookieSesi(res, req, buatToken(user.id, ingat ? DURASI_INGAT_MS : DURASI_BIASA_MS), ingat);
  res.set('Cache-Control', 'no-store');
  res.json({ user, tujuan: appPath('/admin.html') });
}));

router.post('/api/auth/logout', (req, res) => {
  hapusCookieSesi(res, req);
  res.set('Cache-Control', 'no-store');
  res.json({ ok: true, tujuan: appPath('/publik.html') });
});

router.get('/api/auth/me', (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (!req.user) return res.status(401).json({ error: 'Belum login' });
  res.json({ user: req.user });
});
