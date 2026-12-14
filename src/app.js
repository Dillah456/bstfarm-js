// Konfigurasi aplikasi Express (tanpa listen) agar mudah diuji.
import './lib/env.js';
import express from 'express';
import { ASSET_DIR } from './config.js';
import { APP_BASE_PATH, appPath } from './lib/app-path.js';
import { layout } from './views/layout.js';
import { pasangUser, penjaga } from './lib/akses.js';
import { router as autentikasi } from './programs/autentikasi/autentikasi.controller.js';
import { router as labaRugi } from './programs/labaRugi/labaRugi.controller.js';
import { router as aset } from './programs/aset/aset.controller.js';
import { router as tagihan } from './programs/tagihan/tagihan.controller.js';
import { router as pengadaan } from './programs/pengadaan/pengadaan.controller.js';
import { router as penjualan } from './programs/penjualan/penjualan.controller.js';
import { router as detailPenjualan } from './programs/detailPenjualan/detailPenjualan.controller.js';
import { router as kontrolKebun } from './programs/kontrol_Kebun/kontrol_Kebun.controller.js';
import { router as petugas } from './programs/petugas/petugas.controller.js';
import { router as manajemenProduk } from './programs/manajemenProduk/manajemenProduk.controller.js';
import { router as manajemenKonten } from './programs/manajemenKonten/manajemenKonten.controller.js';
import { router as manajemenUser } from './programs/manajemenUser/manajemenUser.controller.js';

export const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));

const PREFIX = APP_BASE_PATH;

// Identitas pengguna dari cookie sesi (req.user), lalu penjaga akses:
// halaman publik terbuka, selain itu wajib login (belum login -> Publik).
app.use(pasangUser);

// Beranda: Publik sebelum login, pusat kontrol admin sesudah login.
const beranda = (req, res) => res.redirect(appPath(req.user ? '/admin.html' : '/publik.html'));
app.get('/', beranda);
if (PREFIX) app.get(PREFIX, beranda);

app.use(penjaga);

// Halaman HTML/CSS/JS statis di asset/. Root tetap dilayani agar dev dan tes
// tidak berubah; PREFIX menyajikan aset yang sama saat aplikasi dipasang di
// subpath, mis. https://bstfarm.my.id/officials.
const berkasAset = express.static(ASSET_DIR, { extensions: ['html'] });
app.use(berkasAset);
if (PREFIX) app.use(PREFIX, berkasAset);

// Informasi singkat API untuk klien dan pemeriksaan cepat.
const infoApi = (req, res) => res.json({
  aplikasi: 'Bumi Surya Farm',
  status: 'ok',
  endpoints: {
    produk: `${PREFIX}/api/produk`,
    konten: `${PREFIX}/api/konten`,
    users: `${PREFIX}/api/users`,
    pohon: `${PREFIX}/api/pohon`,
    petugas: `${PREFIX}/api/petugas/tugas`,
    auth: `${PREFIX}/api/auth/me`,
  },
});

app.get('/api', infoApi);
if (PREFIX) app.get(`${PREFIX}/api`, infoApi);

const health = (req, res) => res.json({
  status: 'ok',
  uptime: Math.round(process.uptime()),
});

app.get('/healthz', health);
if (PREFIX) app.get(`${PREFIX}/healthz`, health);

const routers = [
  autentikasi,
  labaRugi,
  aset,
  tagihan,
  pengadaan,
  penjualan,
  detailPenjualan,
  kontrolKebun,
  petugas,
  manajemenProduk,
  manajemenKonten,
  manajemenUser,
];

for (const r of routers) {
  app.use(r);
  if (PREFIX) app.use(PREFIX, r);
}

const pathTanpaPrefix = (path) => {
  if (!PREFIX) return path;
  if (path === PREFIX) return '/';
  if (path.startsWith(`${PREFIX}/`)) return path.slice(PREFIX.length);
  return path;
};

const wantsJson = (req) =>
  pathTanpaPrefix(req.path).startsWith('/api') || req.query.format === 'json' || req.is('json') || !req.accepts('html');

app.use((req, res) => {
  if (wantsJson(req)) return res.status(404).json({ error: 'Rute tidak ditemukan' });
  res.status(404).type('html').send(layout('Tidak ditemukan', '<p>Halaman tidak ada.</p>'));
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  const pesan = status >= 500 ? 'Terjadi kesalahan pada server' : err.message;
  if (wantsJson(req)) return res.status(status).json({ error: pesan });
  res.status(status).type('html').send(layout(`Kesalahan ${status}`, `<p>${pesan.replace(/[&<>]/g, '')}</p><p><a href="javascript:history.back()">Kembali</a></p>`));
});

export default app;
