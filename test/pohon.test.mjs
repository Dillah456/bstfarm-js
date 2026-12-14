import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const jalankan = promisify(execFile);

let server;
let basis;
let dbName;
let folderData;
let koneksiAdmin;
let idPohon;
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
  // Muat .env lebih dulu, lalu arahkan tes pohon ke database terpisah.
  await import('../src/lib/env.js');
  const mysql = (await import('mysql2/promise')).default;
  const dasar = process.env.DB_NAME ?? 'bstfarmm_ptbst_prod';
  dbName = process.env.DB_NAME_TEST_POHON ?? `${dasar}_test_pohon`;
  if (!/^[A-Za-z0-9_]+$/.test(dbName) || dbName === process.env.DB_NAME) {
    throw new Error(`Nama database tes tidak aman: ${dbName}`);
  }
  process.env.DB_NAME = dbName;
  process.env.SESSION_SECRET = 'rahasia-tes-sesi-0123456789abcdef';

  folderData = await fs.mkdtemp(path.join(os.tmpdir(), 'bstfarm-pohon-'));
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
  await koneksiAdmin.query(`
    CREATE TABLE pohon (
      id INT(11) NOT NULL AUTO_INCREMENT,
      nama_varietas VARCHAR(100) NOT NULL,
      status ENUM('Sehat', 'Sakit', 'Mati') NOT NULL DEFAULT 'Sehat',
      lingkar_dahan DECIMAL(10,2) DEFAULT NULL,
      tinggi DECIMAL(10,2) DEFAULT NULL,
      ph DECIMAL(4,2) DEFAULT NULL,
      kelembapan DECIMAL(5,2) DEFAULT NULL,
      dokumentasi VARCHAR(255) DEFAULT NULL,
      longitude DECIMAL(11,8) DEFAULT NULL,
      lattitude DECIMAL(10,8) DEFAULT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      KEY idx_pohon_status (status),
      KEY idx_pohon_varietas (nama_varietas)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  const { app } = await import('../src/app.js');
  await new Promise((resolve) => { server = app.listen(0, resolve); });
  basis = `http://127.0.0.1:${server.address().port}`;

  const { masukSebagai } = await import('./bantu-sesi.mjs');
  cookie = (await masukSebagai(basis, { role: 'admin' })).cookie;
});

after(async () => {
  server?.closeAllConnections?.();
  if (server) await new Promise((resolve) => server.close(resolve));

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

describe('Data pohon', () => {
  it('menyajikan dashboard perkebunan dengan hook data', async () => {
    const hasil = await panggil('/perkebunan.html');
    assert.equal(hasil.status, 200);
    assert.match(hasil.teks, /Dashboard Perkebunan/);
    assert.match(hasil.teks, /data-pohon-dashboard/);
    assert.match(hasil.teks, /js\/perkebunan\.js/);
  });

  it('mulai dari tabel pohon kosong beserta grafik kosong', async () => {
    const hasil = await panggil('/api/pohon');
    assert.equal(hasil.status, 200);
    assert.deepEqual(hasil.data.pohon, []);
    assert.equal(hasil.data.ringkasan.total, 0);
    assert.deepEqual(hasil.data.grafik.perStatus, [
      { status: 'Sehat', jumlah: 0 },
      { status: 'Sakit', jumlah: 0 },
      { status: 'Mati', jumlah: 0 },
    ]);
    assert.deepEqual(hasil.data.grafik.perVarietas, []);
    assert.deepEqual(hasil.data.grafik.perBulan, []);
  });

  it('menolak status pohon di luar enum', async () => {
    const hasil = await kirim('POST', '/api/pohon', {
      nama_varietas: 'Kelapa Uji', status: 'Perhatian',
    });
    assert.equal(hasil.status, 400);
    assert.match(hasil.data.error, /status harus salah satu/i);
  });

  it('menolak nama varietas kosong', async () => {
    const hasil = await kirim('POST', '/api/pohon', { nama_varietas: '   ' });
    assert.equal(hasil.status, 400);
    assert.match(hasil.data.error, /wajib diisi/i);
  });

  it('menolak pH di luar rentang', async () => {
    const hasil = await kirim('POST', '/api/pohon', {
      nama_varietas: 'Kelapa Uji', ph: 15,
    });
    assert.equal(hasil.status, 400);
    assert.match(hasil.data.error, /pH harus di antara/i);
  });

  it('membuat pohon dan menyimpannya di MySQL', async () => {
    const hasil = await kirim('POST', '/api/pohon', {
      nama_varietas: 'Kelapa Genjah',
      status: 'Sehat',
      lingkar_dahan: 62.5,
      tinggi: 7.8,
      ph: 6.4,
      kelembapan: 72.5,
      longitude: 106.8229,
      lattitude: -6.1754,
      dokumentasi: 'uploads/pohon/genjah-01.jpg',
    });
    assert.equal(hasil.status, 201);
    assert.ok(Number.isInteger(hasil.data.id));
    assert.equal(hasil.data.nama_varietas, 'Kelapa Genjah');
    idPohon = hasil.data.id;

    const { query } = await import('../src/lib/db.js');
    const [baris] = await query(
      'SELECT nama_varietas, status, tinggi, ph FROM pohon WHERE id = ?',
      [idPohon],
    );
    assert.equal(baris.nama_varietas, 'Kelapa Genjah');
    assert.equal(baris.status, 'Sehat');
    assert.equal(baris.tinggi, 7.8);
    assert.equal(baris.ph, 6.4);
  });

  it('membuat pohon tambahan agar grafik punya beberapa kategori', async () => {
    const tambahan = [
      { nama_varietas: 'Kelapa Hibrida', status: 'Sakit', tinggi: 6.2, ph: 5.9 },
      { nama_varietas: 'Kelapa Dalam', status: 'Sehat', tinggi: 8.4, ph: 6.7 },
      { nama_varietas: 'Kelapa Genjah', status: 'Mati', tinggi: 4.1, ph: 5.2 },
    ];
    for (const data of tambahan) {
      const hasil = await kirim('POST', '/api/pohon', data);
      assert.equal(hasil.status, 201);
    }

    const daftar = await panggil('/api/pohon');
    assert.equal(daftar.status, 200);
    assert.equal(daftar.data.pohon.length, 4);
    assert.equal(daftar.data.ringkasan.total, 4);
    assert.deepEqual(daftar.data.ringkasan.perStatus, { Sehat: 2, Sakit: 1, Mati: 1 });
    assert.deepEqual(
      daftar.data.grafik.perStatus,
      [
        { status: 'Sehat', jumlah: 2 },
        { status: 'Sakit', jumlah: 1 },
        { status: 'Mati', jumlah: 1 },
      ],
    );
    assert.deepEqual(
      daftar.data.grafik.perVarietas,
      [
        { nama_varietas: 'Kelapa Genjah', jumlah: 2 },
        { nama_varietas: 'Kelapa Dalam', jumlah: 1 },
        { nama_varietas: 'Kelapa Hibrida', jumlah: 1 },
      ],
    );
    assert.equal(daftar.data.grafik.perBulan.length, 1);
    assert.equal(daftar.data.grafik.perBulan[0].jumlah, 4);
  });

  it('membaca perubahan langsung dari MySQL, bukan cache', async () => {
    const { query } = await import('../src/lib/db.js');
    await query(
      'UPDATE pohon SET nama_varietas = ?, status = ?, tinggi = ? WHERE id = ?',
      ['Kelapa Genjah Unggul', 'Sakit', 9.1, idPohon],
    );

    const hasil = await panggil(`/api/pohon/${idPohon}`);
    assert.equal(hasil.status, 200);
    assert.equal(hasil.data.nama_varietas, 'Kelapa Genjah Unggul');
    assert.equal(hasil.data.status, 'Sakit');
    assert.equal(hasil.data.tinggi, 9.1);
  });

  it('memfilter daftar berdasarkan status dan pencarian', async () => {
    const sakit = await panggil('/api/pohon?status=Sakit');
    assert.equal(sakit.status, 200);
    assert.ok(sakit.data.pohon.every((item) => item.status === 'Sakit'));

    const cari = await panggil('/api/pohon?q=Hibrida');
    assert.equal(cari.status, 200);
    assert.equal(cari.data.pohon.length, 1);
    assert.equal(cari.data.pohon[0].nama_varietas, 'Kelapa Hibrida');
  });

  it('mengubah sebagian data pohon lewat PATCH', async () => {
    const hasil = await kirim('PATCH', `/api/pohon/${idPohon}`, {
      status: 'Sehat',
      kelembapan: 80,
    });
    assert.equal(hasil.status, 200);
    assert.equal(hasil.data.status, 'Sehat');
    assert.equal(hasil.data.kelembapan, 80);

    const cari = await panggil(`/api/pohon/${idPohon}`);
    assert.equal(cari.data.status, 'Sehat');
    assert.equal(cari.data.kelembapan, 80);
  });

  it('mengembalikan 404 untuk pohon yang tidak ada', async () => {
    const hasil = await panggil('/api/pohon/999999');
    assert.equal(hasil.status, 404);
    assert.match(hasil.data.error, /tidak ditemukan/i);
  });

  it('menghapus pohon dari MySQL', async () => {
    const hasil = await panggil(`/api/pohon/${idPohon}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    });
    assert.equal(hasil.status, 200);
    assert.deepEqual(hasil.data, { terhapus: idPohon });

    const cari = await panggil(`/api/pohon/${idPohon}`);
    assert.equal(cari.status, 404);

    const daftar = await panggil('/api/pohon');
    assert.equal(daftar.data.pohon.length, 3);
    assert.equal(daftar.data.ringkasan.total, 3);
  });

  it('tidak menggandakan data saat seed dijalankan pada tabel yang sudah berisi', async () => {
    const { stdout } = await jalankan(process.execPath, ['scripts/seed-pohon.mjs'], {
      cwd: path.resolve('.'),
      env: { ...process.env, DB_NAME: dbName },
    });
    assert.match(stdout, /dilewati/i);
    assert.match(stdout, /3 baris/i);

    const { query } = await import('../src/lib/db.js');
    const [baris] = await query('SELECT COUNT(*) AS jumlah FROM pohon');
    assert.equal(Number(baris.jumlah), 3);
  });
});
