// ═══ PROGRAM · AUTENTIKASI — SEGMEN MODEL ═══
// Sumber kredensial: tabel `users`. Login memakai username ATAU email.
import { query } from '../../lib/db.js';
import { ErrorInput } from '../../lib/util.js';
import { hashPassword, verifikasiPassword } from '../manajemenUser/manajemenUser.model.js';

export class ErrorAuth extends Error {
  constructor(pesan, status = 401) { super(pesan); this.status = status; }
}

const KOLOM = 'id, nama, username, email, password, role, status';

// Hash tiruan: waktu verifikasi tetap sama walau akun tidak ditemukan (anti user-enumeration).
const HASH_TIRUAN = hashPassword('tiruan-tidak-dipakai');

// ── Pembatasan percobaan login (memori proses) ──────────────────────────
const BATAS_GAGAL = 5;
const JENDELA_MS = 15 * 60 * 1000;
const gagal = new Map(); // kunci -> { n, sampai }

const kunciPercobaan = (ip, ident) => `${ip}|${String(ident).toLowerCase()}`;

function periksaBatas(kunci) {
  const c = gagal.get(kunci);
  if (!c) return;
  if (c.sampai <= Date.now()) { gagal.delete(kunci); return; }
  if (c.n >= BATAS_GAGAL) {
    const menit = Math.ceil((c.sampai - Date.now()) / 60000);
    throw new ErrorAuth(`Terlalu banyak percobaan gagal. Coba lagi dalam ${menit} menit.`, 429);
  }
}

function catatGagal(kunci) {
  const c = gagal.get(kunci);
  if (c && c.sampai > Date.now()) c.n += 1;
  else gagal.set(kunci, { n: 1, sampai: Date.now() + JENDELA_MS });
}

export const resetPercobaan = () => gagal.clear();

export const tanpaSandi = (u) => ({
  id: Number(u.id), nama: u.nama, username: u.username, email: u.email ?? '', role: u.role, status: u.status,
});

/** Verifikasi kredensial. Mengembalikan user (tanpa password) atau melempar ErrorAuth. */
export async function masuk({ identitas, password, ip = '' }) {
  const ident = String(identitas ?? '').trim();
  const sandi = String(password ?? '');
  if (!ident || !sandi) throw new ErrorInput('Username/email dan kata sandi wajib diisi');
  if (ident.length > 100 || sandi.length > 200) throw new ErrorAuth('Username/email atau kata sandi salah');

  const kunci = kunciPercobaan(ip, ident);
  periksaBatas(kunci);

  const [baris] = await query(
    `SELECT ${KOLOM} FROM users WHERE username = ? OR email = ? LIMIT 1`,
    [ident.toLowerCase(), ident],
  );
  const cocok = verifikasiPassword(sandi, baris?.password ?? HASH_TIRUAN);
  if (!baris || !cocok) {
    catatGagal(kunci);
    throw new ErrorAuth('Username/email atau kata sandi salah');
  }
  if (baris.status !== 'aktif') throw new ErrorAuth('Akun tidak aktif. Hubungi administrator.', 403);

  gagal.delete(kunci);
  return tanpaSandi(baris);
}

/** Ambil user aktif berdasarkan id (cache pendek agar halaman statis tidak membebani database). */
const cache = new Map(); // id -> { user, sampai }
const TTL_MS = 15 * 1000;

export async function userAktif(id) {
  const c = cache.get(id);
  if (c && c.sampai > Date.now()) return c.user;
  const [baris] = await query(`SELECT ${KOLOM} FROM users WHERE id = ? LIMIT 1`, [id]);
  const user = baris && baris.status === 'aktif' ? tanpaSandi(baris) : null;
  cache.set(id, { user, sampai: Date.now() + TTL_MS });
  return user;
}

export const lupakanCache = (id) => (id === undefined ? cache.clear() : cache.delete(id));
