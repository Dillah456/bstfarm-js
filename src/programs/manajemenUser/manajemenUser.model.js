// ═══ PROGRAM · MANAJEMEN USER — SEGMEN MODEL ═══
// Sumber data: tabel `users` di MySQL (kredensial dari .env).
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { query, transaksi } from '../../lib/db.js';
import { ErrorInput, ErrorTidakDitemukan, angka } from '../../lib/util.js';

export const ROLE = ['petugas', 'admin', 'superadmin'];
export const STATUS = ['aktif', 'nonaktif'];

const PANJANG_HASH = 64;
const KOLOM_BACA = 'id, nama, username, email, role, status, created_at, updated_at';

function ambil(input, ...kunci) {
  const ketemu = kunci.find((k) => Object.hasOwn(input, k));
  return ketemu === undefined ? undefined : input[ketemu];
}

function teksWajib(nilai, nama, maks) {
  const s = String(nilai ?? '').trim();
  if (!s) throw new ErrorInput(`${nama} wajib diisi`);
  if (s.length > maks) throw new ErrorInput(`${nama} maksimal ${maks} karakter`);
  return s;
}

function teksOpsional(nilai, nama, maks) {
  if (nilai === undefined || nilai === null || nilai === '') return '';
  const s = String(nilai).trim();
  if (s.length > maks) throw new ErrorInput(`${nama} maksimal ${maks} karakter`);
  return s;
}

function usernameValid(nilai) {
  const s = teksWajib(nilai, 'Username', 50).toLowerCase();
  if (!/^[a-z0-9][a-z0-9._-]*$/.test(s)) {
    throw new ErrorInput('Username hanya boleh huruf kecil, angka, titik, garis bawah, atau tanda hubung');
  }
  return s;
}

function emailValid(nilai) {
  const s = teksOpsional(nilai, 'Email', 100);
  if (s && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) throw new ErrorInput('Email tidak valid');
  return s;
}

function roleValid(nilai) {
  const s = String(nilai ?? '').trim().toLowerCase();
  if (!s) return 'petugas';
  if (!ROLE.includes(s)) throw new ErrorInput(`Role harus salah satu dari ${ROLE.join(', ')}`);
  return s;
}

function statusValid(nilai) {
  const s = String(nilai ?? '').trim().toLowerCase();
  if (!s) return 'aktif';
  if (!STATUS.includes(s)) throw new ErrorInput(`Status harus salah satu dari ${STATUS.join(', ')}`);
  return s;
}

function idValid(nilai) {
  return angka(nilai, 'ID user');
}

/** Hash password dengan scrypt + garam acak. Format: scrypt$garam$hash. */
export function hashPassword(password) {
  const sandi = String(password ?? '');
  if (sandi.length < 8) throw new ErrorInput('Password minimal 8 karakter');
  if (sandi.length > 200) throw new ErrorInput('Password maksimal 200 karakter');
  const garam = randomBytes(16).toString('hex');
  return `scrypt$${garam}$${scryptSync(sandi, garam, PANJANG_HASH).toString('hex')}`;
}

/** Cocokkan password dengan hash tersimpan (untuk login di tahap berikutnya). */
export function verifikasiPassword(password, tersimpan) {
  const [algo, garam, hash] = String(tersimpan ?? '').split('$');
  if (algo !== 'scrypt' || !garam || !hash) return false;
  const hitung = scryptSync(String(password ?? ''), garam, PANJANG_HASH);
  const asli = Buffer.from(hash, 'hex');
  return asli.length === hitung.length && timingSafeEqual(asli, hitung);
}

/** Buang hash password sebelum data dikirim ke klien. */
export function tanpaPassword(user) {
  if (!user || typeof user !== 'object') return user;
  const { password, ...sisa } = user;
  return sisa;
}

/** Validasi payload user. parsial=true untuk memperbarui sebagian kolom. */
export function normalisasiUser(input = {}, { parsial = false } = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ErrorInput('Data user harus berupa objek');
  }
  const punya = (...kunci) => kunci.some((k) => Object.hasOwn(input, k));
  const data = {};

  if (!parsial || punya('nama', 'Nama')) {
    data.nama = teksWajib(ambil(input, 'nama', 'Nama'), 'Nama', 100);
  }
  if (!parsial || punya('username', 'Username')) {
    data.username = usernameValid(ambil(input, 'username', 'Username'));
  }
  if (!parsial || punya('email', 'Email')) {
    data.email = emailValid(ambil(input, 'email', 'Email'));
  }
  if (!parsial || punya('role', 'Role')) {
    data.role = roleValid(ambil(input, 'role', 'Role'));
  }
  if (!parsial || punya('status', 'Status')) {
    data.status = statusValid(ambil(input, 'status', 'Status'));
  }

  const sandi = ambil(input, 'password', 'Password');
  if (!parsial) {
    data.password = hashPassword(sandi);
  } else if (sandi !== undefined && sandi !== null && String(sandi) !== '') {
    data.password = hashPassword(sandi);
  }

  if (parsial && !Object.keys(data).length) throw new ErrorInput('Tidak ada data user yang diubah');
  return data;
}

function keUser(baris) {
  return {
    id: Number(baris.id),
    nama: baris.nama,
    username: baris.username,
    email: baris.email ?? '',
    role: baris.role,
    status: baris.status,
    dibuat: baris.created_at,
    diubah: baris.updated_at,
  };
}

function lemparDuplikat(err, data) {
  if (err?.code !== 'ER_DUP_ENTRY') throw err;
  const pesan = String(err.sqlMessage || err.message);
  if (/username/i.test(pesan)) throw new ErrorInput(`Username ${data.username ?? ''} sudah dipakai`);
  if (/email/i.test(pesan)) throw new ErrorInput(`Email ${data.email ?? ''} sudah dipakai`);
  throw new ErrorInput('Data user sudah ada');
}

async function pastikanUnik(data, kecualiId = null) {
  const bentrok = await query(
    `SELECT id, username, email FROM users
      WHERE username = ? OR (? IS NOT NULL AND email = ?)`,
    [data.username ?? '', data.email || null, data.email || null],
  );
  for (const baris of bentrok) {
    if (kecualiId !== null && Number(baris.id) === kecualiId) continue;
    if (data.username && baris.username === data.username) {
      throw new ErrorInput(`Username ${data.username} sudah dipakai`);
    }
    if (data.email && baris.email && baris.email.toLowerCase() === data.email.toLowerCase()) {
      throw new ErrorInput(`Email ${data.email} sudah dipakai`);
    }
  }
}

export async function daftarUser() {
  return (await query(`SELECT ${KOLOM_BACA} FROM users ORDER BY id`)).map(keUser);
}

export async function cariUser(idMentah) {
  const id = idValid(idMentah);
  const [user] = await query(`SELECT ${KOLOM_BACA} FROM users WHERE id = ?`, [id]);
  if (!user) throw new ErrorTidakDitemukan(`User ${id} tidak ditemukan`);
  return keUser(user);
}

/** Simpan user baru. Username dan email harus unik. */
export async function simpanUser(input = {}) {
  const data = normalisasiUser(input);
  const email = data.email || null;
  await pastikanUnik({ ...data, email });
  try {
    const hasil = await query(
      `INSERT INTO users (nama, username, email, password, role, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [data.nama, data.username, email, data.password, data.role, data.status],
    );
    return cariUser(hasil.insertId);
  } catch (err) {
    lemparDuplikat(err, data);
  }
}

export async function ubahUser(idMentah, input = {}) {
  const id = idValid(idMentah);
  const perubahan = normalisasiUser(input, { parsial: true });
  const [ada] = await query('SELECT id FROM users WHERE id = ?', [id]);
  if (!ada) throw new ErrorTidakDitemukan(`User ${id} tidak ditemukan`);
  await pastikanUnik(perubahan, id);

  const peta = { nama: 'nama', username: 'username', email: 'email', role: 'role', status: 'status', password: 'password' };
  const kolom = [];
  const nilai = [];
  for (const [kunci, namaKolom] of Object.entries(peta)) {
    if (!Object.hasOwn(perubahan, kunci)) continue;
    kolom.push(`${namaKolom} = ?`);
    nilai.push(kunci === 'email' ? (perubahan.email || null) : perubahan[kunci]);
  }
  try {
    await query(`UPDATE users SET ${kolom.join(', ')} WHERE id = ?`, [...nilai, id]);
  } catch (err) {
    lemparDuplikat(err, perubahan);
  }
  return cariUser(id);
}

export async function hapusUser(idMentah) {
  const id = idValid(idMentah);
  return transaksi(async (conn) => {
    const [targetRows] = await conn.query(
      'SELECT id, role, status FROM users WHERE id = ? FOR UPDATE',
      [id],
    );
    const target = targetRows[0];
    if (!target) throw new ErrorTidakDitemukan(`User ${id} tidak ditemukan`);
    if (target.role === 'superadmin' && target.status === 'aktif') {
      const [hitung] = await conn.query(
        "SELECT COUNT(*) AS jumlah FROM users WHERE role = 'superadmin' AND status = 'aktif' FOR UPDATE",
      );
      if (Number(hitung[0].jumlah) <= 1) {
        throw new ErrorInput('Superadmin aktif terakhir tidak boleh dihapus');
      }
    }
    await conn.query('DELETE FROM users WHERE id = ?', [id]);
    return { terhapus: id };
  });
}
