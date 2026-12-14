import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

let server;
let basis;
let dbName;
let folderData;
let koneksiAdmin;
let idSuperadmin;
let idPenguji;
let cookie = '';

const panggil = async (jalur, opsi = {}) => {
  const respons = await fetch(`${basis}${jalur}`, { ...opsi, headers: { ...opsi.headers, Cookie: cookie } });
  const teks = await respons.text();
  let data = null;
  try { data = JSON.parse(teks); } catch { /* respons HTML */ }
  return { status: respons.status, data, teks };
};

const kirim = (metode, jalur, body) => panggil(jalur, {
  method: metode,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(body),
});

/** Koneksi tanpa memilih database (untuk membuat/menghapus database tes). */
const koneksiServer = async (mysql) => mysql.createConnection({
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  multipleStatements: false,
});

before(async () => {
  // Muat .env lebih dulu, lalu arahkan seluruh tes ke database terpisah.
  await import('../src/lib/env.js');
  const mysql = (await import('mysql2/promise')).default;
  dbName = process.env.DB_NAME_TEST ?? `${process.env.DB_NAME ?? 'bstfarmm_ptbst_prod'}_test`;
  if (!/^[A-Za-z0-9_]+$/.test(dbName) || dbName === process.env.DB_NAME) {
    throw new Error(`Nama database tes tidak aman: ${dbName}`);
  }
  process.env.DB_NAME = dbName;
  process.env.SESSION_SECRET = 'rahasia-tes-sesi-0123456789abcdef';

  // Folder data sementara: tes memastikan user tidak ditulis ke JSON.
  folderData = await fs.mkdtemp(path.join(os.tmpdir(), 'bstfarm-user-'));
  process.env.DATA_DIR = folderData;

  koneksiAdmin = await koneksiServer(mysql);
  await koneksiAdmin.query(`DROP DATABASE IF EXISTS \`${dbName}\``);
  await koneksiAdmin.query(`CREATE DATABASE \`${dbName}\``);
  await koneksiAdmin.query(`USE \`${dbName}\``);
  await koneksiAdmin.query(`
    CREATE TABLE users (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      nama VARCHAR(100) NOT NULL,
      username VARCHAR(50) NOT NULL UNIQUE,
      email VARCHAR(100) UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('petugas', 'admin', 'superadmin') NOT NULL DEFAULT 'petugas',
      status ENUM('aktif', 'nonaktif') NOT NULL DEFAULT 'aktif',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  const { app } = await import('../src/app.js');
  await new Promise((resolve) => { server = app.listen(0, resolve); });
  basis = `http://127.0.0.1:${server.address().port}`;

  // Semua rute manajemen butuh login: masuk sebagai superadmin penguji.
  const { masukSebagai } = await import('./bantu-sesi.mjs');
  const sesi = await masukSebagai(basis);
  cookie = sesi.cookie;
  idPenguji = sesi.id;
});

after(async () => {
  server?.closeAllConnections?.();
  if (server) await new Promise((resolve) => server.close(resolve));

  // Tutup pool aplikasi sebelum database tes dihapus.
  try {
    const { pool } = await import('../src/lib/db.js');
    await pool.end();
  } catch { /* pool mungkin belum terbentuk */ }

  if (koneksiAdmin) {
    await koneksiAdmin.query(`DROP DATABASE IF EXISTS \`${dbName}\``);
    await koneksiAdmin.end();
  }

  if (folderData) await fs.rm(folderData, { recursive: true, force: true });
});

describe('Manajemen user', () => {
  it('menyajikan halaman user', async () => {
    const hasil = await panggil('/user.html');
    assert.equal(hasil.status, 200);
    assert.match(hasil.teks, /Manajemen User/);
  });

  it('mulai hanya dengan akun penguji', async () => {
    const hasil = await panggil('/api/users');
    assert.equal(hasil.status, 200);
    assert.equal(hasil.data.length, 1);
    assert.equal(hasil.data[0].username, 'penguji');
  });

  it('menolak password kurang dari 8 karakter', async () => {
    const hasil = await kirim('POST', '/api/users', {
      nama: 'Uji', username: 'uji', password: 'pendek',
    });
    assert.equal(hasil.status, 400);
    assert.match(hasil.data.error, /minimal 8 karakter/i);
  });

  it('menolak role di luar daftar', async () => {
    const hasil = await kirim('POST', '/api/users', {
      nama: 'Uji', username: 'uji', password: 'Rahasia123', role: 'raja',
    });
    assert.equal(hasil.status, 400);
    assert.match(hasil.data.error, /Role/i);
  });

  it('membuat superadmin tanpa mengembalikan password', async () => {
    const hasil = await kirim('POST', '/api/users', {
      nama: 'Super Admin', username: 'superadmin', email: 'superadmin@bst.id',
      role: 'superadmin', status: 'aktif', password: 'Admin12345',
    });
    assert.equal(hasil.status, 201);
    assert.equal(hasil.data.username, 'superadmin');
    assert.equal(hasil.data.role, 'superadmin');
    assert.equal(hasil.data.status, 'aktif');
    assert.equal(hasil.data.password, undefined);
    assert.ok(Number.isInteger(hasil.data.id));
    idSuperadmin = hasil.data.id;
  });

  it('tidak membocorkan hash password pada GET', async () => {
    const hasil = await panggil('/api/users');
    assert.equal(hasil.status, 200);
    assert.equal(hasil.data.length, 2);
    assert.ok(hasil.data.every((u) => u.password === undefined));
    assert.doesNotMatch(hasil.teks, /scrypt/);
  });

  it('menyimpan user di MySQL tanpa menulis berkas JSON', async () => {
    const { query } = await import('../src/lib/db.js');
    const [baris] = await query(
      'SELECT username, password FROM users WHERE id = ?',
      [idSuperadmin],
    );
    assert.equal(baris.username, 'superadmin');
    assert.match(baris.password, /^scrypt\$/);
    await assert.rejects(fs.access(path.join(folderData, 'manajemen', 'users.json')));
  });

  it('menjadikan MySQL sebagai sumber data API', async () => {
    const { query } = await import('../src/lib/db.js');
    await query('UPDATE users SET nama = ? WHERE id = ?', ['Nama Dari SQL', idSuperadmin]);
    const hasil = await panggil(`/api/users/${idSuperadmin}`);
    assert.equal(hasil.status, 200);
    assert.equal(hasil.data.nama, 'Nama Dari SQL');
  });

  it('menolak username duplikat', async () => {
    const hasil = await kirim('POST', '/api/users', {
      nama: 'Duplikat', username: 'SuperAdmin', password: 'Admin12345',
    });
    assert.equal(hasil.status, 400);
    assert.match(hasil.data.error, /sudah dipakai/i);
  });

  it('mengubah nama dan status user', async () => {
    const hasil = await kirim('PUT', `/api/users/${idSuperadmin}`, {
      nama: 'Super Admin Utama', status: 'nonaktif',
    });
    assert.equal(hasil.status, 200);
    assert.equal(hasil.data.nama, 'Super Admin Utama');
    assert.equal(hasil.data.status, 'nonaktif');
  });

  it('menolak menghapus superadmin aktif terakhir', async () => {
    // superadmin uji sudah nonaktif (tes sebelumnya); penguji kini satu-satunya yang aktif.
    const hapus = await panggil(`/api/users/${idPenguji}`, {
      method: 'DELETE', headers: { Accept: 'application/json' },
    });
    assert.equal(hapus.status, 400);
    assert.match(hapus.data.error, /Superadmin aktif terakhir/i);
  });

  it('mengizinkan hapus bila masih ada superadmin aktif lain', async () => {
    await kirim('PUT', `/api/users/${idSuperadmin}`, { status: 'aktif' });
    await kirim('POST', '/api/users', {
      nama: 'Super Admin Dua', username: 'superadmin2', password: 'Admin12345', role: 'superadmin',
    });
    const hapus = await panggil(`/api/users/${idSuperadmin}`, {
      method: 'DELETE', headers: { Accept: 'application/json' },
    });
    assert.equal(hapus.status, 200);
    assert.deepEqual(hapus.data, { terhapus: idSuperadmin });

    const cari = await panggil(`/api/users/${idSuperadmin}`);
    assert.equal(cari.status, 404);
  });

  it('mengembalikan 404 JSON untuk rute tak dikenal', async () => {
    const hasil = await panggil('/api/tidak-ada');
    assert.equal(hasil.status, 404);
    assert.equal(hasil.data.error, 'Rute tidak ditemukan');
  });

  it('menyediakan health check dan info API', async () => {
    const sehat = await panggil('/healthz');
    assert.equal(sehat.status, 200);
    assert.equal(sehat.data.status, 'ok');

    const info = await panggil('/api');
    assert.equal(info.status, 200);
    assert.equal(info.data.endpoints.users, '/api/users');
  });
});
