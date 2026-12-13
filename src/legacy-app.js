import express from 'express';
import { PORT } from './config.js';
import { layout } from './views/layout.js';
import { router as labaRugi } from './programs/labaRugi/labaRugi.controller.js';
import { router as aset } from './programs/aset/aset.controller.js';
import { router as tagihan } from './programs/tagihan/tagihan.controller.js';
import { router as pengadaan } from './programs/pengadaan/pengadaan.controller.js';
import { router as penjualan } from './programs/penjualan/penjualan.controller.js';
import { router as detailPenjualan } from './programs/detailPenjualan/detailPenjualan.controller.js';
import { router as kontrolKebun } from './programs/kontrol_Kebun/kontrol_Kebun.controller.js';
import { router as petugas } from './programs/petugas/petugas.controller.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => res.redirect('/laba-rugi/kuartal')); // Dashboard Q1–Q4
for (const r of [labaRugi, aset, tagihan, pengadaan, penjualan, detailPenjualan, kontrolKebun, petugas]) app.use(r);

const wantsJson = (req) => req.query.format === 'json' || req.is('json') || !req.accepts('html');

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

app.listen(PORT, () => console.log(`Server Express legacy berjalan di http://localhost:${PORT}`));
