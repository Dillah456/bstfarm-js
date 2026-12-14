// Sesi login berbasis cookie bertanda tangan (HMAC-SHA256), tanpa dependensi tambahan.
// Token: base64url(payload).base64url(tanda tangan). Payload: { uid, exp }.
// Peran dan status user selalu dibaca ulang dari database (lihat akses.js),
// sehingga akun yang dinonaktifkan langsung kehilangan akses.
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { appPath } from './app-path.js';

export const NAMA_COOKIE = 'bst_sesi';
export const DURASI_BIASA_MS = 12 * 60 * 60 * 1000;          // sesi browser, maks. 12 jam
export const DURASI_INGAT_MS = 30 * 24 * 60 * 60 * 1000;     // "Ingat saya", 30 hari

let rahasia = process.env.SESSION_SECRET;
if (!rahasia || rahasia.length < 16) {
  if (rahasia) console.warn('[sesi] SESSION_SECRET kurang dari 16 karakter; memakai kunci acak sementara.');
  else console.warn('[sesi] SESSION_SECRET belum diisi; memakai kunci acak sementara (sesi hilang saat server restart).');
  rahasia = randomBytes(32).toString('hex');
}

const b64 = (buf) => Buffer.from(buf).toString('base64url');
const tandai = (isi) => createHmac('sha256', rahasia).update(isi).digest();

export function buatToken(uid, durasiMs = DURASI_BIASA_MS, sekarang = Date.now()) {
  const isi = b64(JSON.stringify({ uid: Number(uid), exp: sekarang + durasiMs }));
  return `${isi}.${b64(tandai(isi))}`;
}

/** Kembalikan { uid, exp } bila token sah dan belum kedaluwarsa, selain itu null. */
export function bacaToken(token, sekarang = Date.now()) {
  const [isi, tanda] = String(token ?? '').split('.');
  if (!isi || !tanda) return null;
  const asli = Buffer.from(tanda, 'base64url');
  const hitung = tandai(isi);
  if (asli.length !== hitung.length || !timingSafeEqual(asli, hitung)) return null;
  try {
    const data = JSON.parse(Buffer.from(isi, 'base64url').toString('utf8'));
    if (!Number.isInteger(data.uid) || !(data.exp > sekarang)) return null;
    return data;
  } catch {
    return null;
  }
}

export function bacaCookie(req, nama = NAMA_COOKIE) {
  for (const bagian of String(req.headers.cookie ?? '').split(';')) {
    const i = bagian.indexOf('=');
    if (i > 0 && bagian.slice(0, i).trim() === nama) return decodeURIComponent(bagian.slice(i + 1).trim());
  }
  return null;
}

const https = (req) => req.secure || String(req.headers['x-forwarded-proto'] ?? '').split(',')[0].trim() === 'https';

function atribut(req) {
  return `Path=${appPath('/')}; HttpOnly; SameSite=Lax${https(req) ? '; Secure' : ''}`;
}

export function setCookieSesi(res, req, token, ingat) {
  const umur = ingat ? `; Max-Age=${Math.floor(DURASI_INGAT_MS / 1000)}` : '';
  res.append('Set-Cookie', `${NAMA_COOKIE}=${encodeURIComponent(token)}; ${atribut(req)}${umur}`);
}

export function hapusCookieSesi(res, req) {
  res.append('Set-Cookie', `${NAMA_COOKIE}=; ${atribut(req)}; Max-Age=0`);
}
