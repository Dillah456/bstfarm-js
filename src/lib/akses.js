// Kontrol akses: memasang req.user dari cookie sesi, lalu menjaga semua rute
// yang bukan halaman publik. Pengunjung yang belum login diarahkan ke Publik.
import { query } from './db.js';
import { APP_BASE_PATH, appPath } from './app-path.js';
import { NAMA_COOKIE, bacaCookie, bacaToken, hapusCookieSesi } from './sesi.js';
import { userAktif } from '../programs/autentikasi/autentikasi.model.js';

// Halaman yang boleh dibuka tanpa login. Tidak ada tautan ke login dari sini;
// halaman login hanya bisa dibuka dengan mengetik alamatnya.
const HALAMAN_PUBLIK = new Set(['/publik', '/produk', '/perusahaan']);
const AWALAN_PUBLIK = ['/publik-css/', '/publik-js/', '/img/', '/css/'];
const BERKAS_PUBLIK = new Set(['/js/app.js']);
const API_BACA_PUBLIK = new Set(['/api', '/api/produk', '/api/konten']); // GET/HEAD saja
const PERAN_KELOLA_USER = ['admin', 'superadmin'];

export const tanpaPrefix = (p) => {
  if (!APP_BASE_PATH) return p;
  if (p === APP_BASE_PATH) return '/';
  return p.startsWith(`${APP_BASE_PATH}/`) ? p.slice(APP_BASE_PATH.length) : p;
};

/** Normalisasi jalur: decode, buang .html dan garis miring akhir. null bila mencurigakan. */
function bersihkan(jalur) {
  let p;
  try { p = decodeURIComponent(jalur); } catch { return null; }
  if (/(^|\/)\.\.(\/|$)|\\|\0/.test(p)) return null;
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p;
}
const tanpaHtml = (p) => p.replace(/\.html$/, '');

const adalahApi = (p) => p === '/api' || p.startsWith('/api/');
const baca = (req) => req.method === 'GET' || req.method === 'HEAD';

/** Pasang req.user (atau null). Kegagalan database dianggap belum login. */
export async function pasangUser(req, res, next) {
  req.user = null;
  const token = bacaCookie(req, NAMA_COOKIE);
  if (!token) return next();
  const data = bacaToken(token);
  if (!data) { hapusCookieSesi(res, req); return next(); }
  try {
    req.user = await userAktif(data.uid);
    if (!req.user) hapusCookieSesi(res, req);
  } catch (err) {
    console.error('[akses] gagal membaca user:', err.message);
  }
  next();
}

function publik(req, p) {
  if (p === '/healthz') return true;
  if (p.startsWith('/api/auth/')) return true;
  if (baca(req) && API_BACA_PUBLIK.has(p)) return true;
  if (!baca(req)) return false;
  return HALAMAN_PUBLIK.has(tanpaHtml(p)) || BERKAS_PUBLIK.has(p) || AWALAN_PUBLIK.some((a) => p.startsWith(a));
}

const adalahHalamanUser = (p) => tanpaHtml(p) === '/user';
const adalahApiUser = (p) => p === '/api/users' || p.startsWith('/api/users/');

function tolak(req, res, p, status, pesan, halamanAlih) {
  res.set('Cache-Control', 'no-store');
  if (adalahApi(p) || !baca(req) || req.query?.format === 'json' || !req.accepts('html')) {
    return res.status(status).json({ error: pesan });
  }
  return res.redirect(302, halamanAlih);
}

/** Penjaga utama: tempatkan sebelum express.static dan semua router. */
export async function penjaga(req, res, next) {
  try {
    const p = bersihkan(tanpaPrefix(req.path));
    if (p === null) return tolak(req, res, '/', 400, 'Jalur tidak valid', appPath('/publik.html'));

    // Halaman login: pengguna yang sudah masuk langsung dibawa ke admin.
    if (tanpaHtml(p) === '/login' && baca(req)) {
      if (req.user) return res.redirect(302, appPath('/admin.html'));
      res.set('Cache-Control', 'no-store');
      return next();
    }

    if (publik(req, p)) return next();

    if (!req.user) {
      return tolak(req, res, p, 401, 'Perlu login terlebih dahulu', appPath('/publik.html'));
    }
    res.set('Cache-Control', 'no-store');

    // Manajemen user hanya untuk admin dan superadmin.
    if ((adalahHalamanUser(p) || adalahApiUser(p)) && !PERAN_KELOLA_USER.includes(req.user.role)) {
      return tolak(req, res, p, 403, 'Anda tidak berhak mengelola user', appPath('/admin.html'));
    }

    // Admin tidak boleh membuat/mengubah superadmin atau mengangkat role superadmin.
    if (adalahApiUser(p) && !baca(req) && req.user.role !== 'superadmin') {
      const role = String(req.body?.role ?? req.body?.Role ?? '').trim().toLowerCase();
      if (role === 'superadmin') {
        return tolak(req, res, p, 403, 'Hanya superadmin yang dapat memberi role superadmin', '/');
      }
      const id = Number(p.split('/')[3]);
      if (Number.isInteger(id) && id > 0) {
        const [target] = await query('SELECT role FROM users WHERE id = ?', [id]);
        if (target?.role === 'superadmin') {
          return tolak(req, res, p, 403, 'Hanya superadmin yang dapat mengubah akun superadmin', '/');
        }
      }
    }
    return next();
  } catch (err) {
    return next(err);
  }
}
