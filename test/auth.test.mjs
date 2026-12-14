import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import os from 'node:os';
import path from 'node:path';

let server;
let basis;
let dbName;
let folderData;
let koneksiAdmin;
let akun = {};

const ambil = (jalur, { cookie = '', metode = 'GET', body, accept } = {}) => fetch(`${basis}${jalur}`, {
  method: metode,
  redirect: 'manual',
  headers: {
    ...(cookie ? { Cookie: cookie } : {}),
    ...(body ? { 'Content-Type': 'application/json' } : {}),
    ...(accept ? { Accept: accept } : {}),
  },
  body: body ? JSON.stringify(body) : undefined,
});

const masuk = (identitas, password, extra = {}) =>
  ambil('/api/auth/login', { metode: 'POST', body: { identitas, password, ...extra } });

const cookieDari = (respons) => (respons.headers.get('set-cookie') ?? '').split(';')[0];

before(async () => {
  await import('../src/lib/env.js');
  const mysql = (await import('mysql2/promise')).default;
  const dasar = process.env.DB_NAME ?? 'bstfarmm_ptbst_prod';
  dbName = process.env.DB_NAME_TEST_AUTH ?? `${dasar}_test_auth`;
  if (!/^[A-Za-z0-9_]+$/.test(dbName) || dbName === process.env.DB_NAME) {
    throw new Error(`Nama database tes tidak aman: ${dbName}`);
  }
  process.env.DB_NAME = dbName;
  process.env.SESSION_SECRET = 'rahasia-tes-sesi-0123456789abcdef';
  folderData = await fs.mkdtemp(path.join(os.tmpdir(), 'bstfarm-auth-'));
  process.env.DATA_DIR = folderData;

  koneksiAdmin = await mysql.createConnection({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
  });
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

  const { query } = await import('../src/lib/db.js');
  const { hashPassword } = await import('../src/programs/manajemenUser/manajemenUser.model.js');
  for (const [username, role, status] of [
    ['sa', 'superadmin', 'aktif'], ['adm', 'admin', 'aktif'],
    ['ptg', 'petugas', 'aktif'], ['mati', 'petugas', 'nonaktif'],
  ]) {
    const r = await query(
      'INSERT INTO users (nama, username, email, password, role, status) VALUES (?, ?, ?, ?, ?, ?)',
      [`Akun ${username}`, username, `${username}@bst.id`, hashPassword('Rahasia12345'), role, status],
    );
    akun[username] = Number(r.insertId);
  }
});

after(async () => {
  server?.closeAllConnections?.();
  if (server) await new Promise((resolve) => server.close(resolve));
  try { (await import('../src/lib/db.js')).pool.end(); } catch { /* belum terbentuk */ }
  if (koneksiAdmin) {
    await koneksiAdmin.query(`DROP DATABASE IF EXISTS \`${dbName}\``);
    await koneksiAdmin.end();
  }
  if (folderData) await fs.rm(folderData, { recursive: true, force: true });
});

describe('Sebelum login: semua diarahkan ke Publik', () => {
  it('mengalihkan beranda ke publik.html', async () => {
    const r = await ambil('/');
    assert.equal(r.status, 302);
    assert.equal(r.headers.get('location'), '/publik.html');
  });

  it('mengalihkan setiap halaman tertutup ke publik.html', async () => {
    const tertutup = [
      '/admin.html', '/keuangan.html', '/perkebunan.html', '/petugas.html', '/user.html',
      '/manajemen_Produ.html', '/manajemen_konten.html', '/keuangan-aset.html',
      '/admin', '/laba-rugi', '/aset', '/tagihan', '/penjualan', '/pengadaan', '/js/user.js',
      '/js/perkebunan.js', '/halaman-tidak-ada',
    ];
    for (const jalur of tertutup) {
      const r = await ambil(jalur, { accept: 'text/html' });
      assert.equal(r.status, 302, jalur);
      assert.equal(r.headers.get('location'), '/publik.html', jalur);
    }
  });

  it('menolak API tertutup dengan 401 JSON', async () => {
    for (const jalur of ['/api/users', '/api/pohon', '/api/petugas/tugas', '/api/users/1']) {
      const r = await ambil(jalur);
      assert.equal(r.status, 401, jalur);
      assert.match((await r.json()).error, /login/i);
    }
    for (const [metode, jalur] of [['POST', '/api/produk'], ['PUT', '/api/produk/PRD-001'],
      ['DELETE', '/api/konten/1'], ['POST', '/api/konten']]) {
      const r = await ambil(jalur, { metode, body: {} });
      assert.equal(r.status, 401, `${metode} ${jalur}`);
    }
  });

  it('tetap membuka halaman dan data publik', async () => {
    for (const jalur of ['/publik.html', '/publik', '/produk.html', '/perusahaan.html',
      '/publik-css/style.css', '/publik-js/main.js', '/img/logo.png', '/css/style.css',
      '/js/app.js', '/api/produk', '/api/konten', '/api', '/healthz']) {
      const r = await ambil(jalur);
      assert.equal(r.status, 200, jalur);
    }
  });

  it('tidak ada tautan ke login dari Publik, Perusahaan, dan Produk', async () => {
    for (const nama of ['publik', 'perusahaan', 'produk']) {
      const html = await fs.readFile(path.resolve('asset', `${nama}.html`), 'utf8');
      assert.doesNotMatch(html, /login/i, `${nama}.html masih menyebut login`);
    }
    for (const nama of ['Gallery.js', 'Ringkasan.js', 'gallery_konten.js', 'main.js']) {
      const js = await fs.readFile(path.resolve('asset/publik-js', nama), 'utf8');
      assert.doesNotMatch(js, /login/i, `${nama} masih menyebut login`);
    }
  });

  it('tidak bisa menembus penjaga lewat jalur akal-akalan', async () => {
    for (const jalur of ['/publik-js/..%2fadmin.html', '/img/..%2f..%2f.env', '/publik-css/%2e%2e/admin.html',
      '/ADMIN.HTML', '/admin.html/', '//admin.html']) {
      const r = await ambil(jalur, { accept: 'text/html' });
      assert.notEqual(r.status, 200, jalur);
    }
  });
});

describe('Login', () => {
  it('menolak kredensial salah dengan pesan yang sama untuk akun ada/tidak ada', async () => {
    const a = await masuk('sa', 'salah-banget');
    const b = await masuk('tidak-ada', 'salah-banget');
    assert.equal(a.status, 401);
    assert.equal(b.status, 401);
    assert.equal((await a.json()).error, (await b.json()).error);
    assert.equal(a.headers.get('set-cookie'), null);
  });

  it('menolak input kosong', async () => {
    assert.equal((await masuk('', '')).status, 400);
  });

  it('menolak akun nonaktif walau sandi benar', async () => {
    const r = await masuk('mati', 'Rahasia12345');
    assert.equal(r.status, 403);
    assert.equal(r.headers.get('set-cookie'), null);
  });

  it('login dengan username atau email, cookie HttpOnly + SameSite, tanpa hash sandi', async () => {
    for (const ident of ['sa', 'SA', 'sa@bst.id']) {
      const r = await masuk(ident, 'Rahasia12345');
      assert.equal(r.status, 200, ident);
      const sc = r.headers.get('set-cookie');
      assert.match(sc, /^bst_sesi=/);
      assert.match(sc, /HttpOnly/);
      assert.match(sc, /SameSite=Lax/);
      assert.match(sc, /Path=\//);
      assert.doesNotMatch(sc, /Max-Age/, 'tanpa "ingat saya" cookie harus cookie sesi');
      const data = await r.json();
      assert.equal(data.user.username, 'sa');
      assert.equal(data.user.password, undefined);
      assert.equal(data.tujuan, '/admin.html');
    }
  });

  it('"ingat saya" memberi Max-Age 30 hari', async () => {
    const r = await masuk('sa', 'Rahasia12345', { ingat: true });
    assert.match(r.headers.get('set-cookie'), /Max-Age=2592000/);
  });

  it('membatasi percobaan gagal beruntun (429)', async () => {
    let status = 0;
    for (let i = 0; i < 7; i += 1) status = (await masuk('adm', 'salah')).status;
    assert.equal(status, 429);
    const { resetPercobaan } = await import('../src/programs/autentikasi/autentikasi.model.js');
    resetPercobaan();
  });
});

describe('Sesudah login', () => {
  let cookieSa;
  let cookiePtg;
  let cookieAdm;

  before(async () => {
    cookieSa = cookieDari(await masuk('sa', 'Rahasia12345'));
    cookiePtg = cookieDari(await masuk('ptg', 'Rahasia12345'));
    cookieAdm = cookieDari(await masuk('adm', 'Rahasia12345'));
  });

  it('beranda mengarah ke admin.html dan halaman admin terbuka', async () => {
    const r = await ambil('/', { cookie: cookieSa });
    assert.equal(r.headers.get('location'), '/admin.html');
    const a = await ambil('/admin.html', { cookie: cookieSa });
    assert.equal(a.status, 200);
    assert.equal(a.headers.get('cache-control'), 'no-store');
  });

  it('/api/auth/me mengembalikan identitas; tanpa cookie 401', async () => {
    const r = await ambil('/api/auth/me', { cookie: cookieSa });
    assert.equal(r.status, 200);
    assert.equal((await r.json()).user.role, 'superadmin');
    assert.equal((await ambil('/api/auth/me')).status, 401);
  });

  it('halaman login dialihkan ke admin bila sudah login; terbuka bila belum', async () => {
    const sudah = await ambil('/login.html', { cookie: cookieSa });
    assert.equal(sudah.status, 302);
    assert.equal(sudah.headers.get('location'), '/admin.html');
    assert.equal((await ambil('/login.html')).status, 200);
    assert.equal((await ambil('/login')).status, 200);
  });

  it('menolak cookie palsu, rusak, atau kedaluwarsa', async () => {
    const { buatToken } = await import('../src/lib/sesi.js');
    const kedaluwarsa = buatToken(akun.sa, 1000, Date.now() - 5000);
    const dirusak = `${cookieSa.slice(0, -3)}abc`;
    for (const c of ['bst_sesi=ngawur', dirusak, `bst_sesi=${kedaluwarsa}`, `bst_sesi=${buatToken(99999)}`]) {
      const r = await ambil('/api/users', { cookie: c });
      assert.equal(r.status, 401, c.slice(0, 20));
    }
  });

  it('petugas tidak boleh membuka manajemen user, tetapi modul lain boleh', async () => {
    assert.equal((await ambil('/api/users', { cookie: cookiePtg })).status, 403);
    const hal = await ambil('/user.html', { cookie: cookiePtg, accept: 'text/html' });
    assert.equal(hal.status, 302);
    assert.equal(hal.headers.get('location'), '/admin.html');
    assert.equal((await ambil('/petugas.html', { cookie: cookiePtg })).status, 200);
  });

  it('admin boleh mengelola user biasa tetapi tidak boleh menyentuh superadmin', async () => {
    assert.equal((await ambil('/api/users', { cookie: cookieAdm })).status, 200);

    const buat = await ambil('/api/users', {
      cookie: cookieAdm, metode: 'POST',
      body: { nama: 'Petugas Baru', username: 'baru', password: 'Rahasia12345', role: 'petugas' },
    });
    assert.equal(buat.status, 201);

    const naikkan = await ambil('/api/users', {
      cookie: cookieAdm, metode: 'POST',
      body: { nama: 'Licik', username: 'licik', password: 'Rahasia12345', role: 'superadmin' },
    });
    assert.equal(naikkan.status, 403);

    const ubahSa = await ambil(`/api/users/${akun.sa}`, { cookie: cookieAdm, metode: 'PUT', body: { nama: 'X' } });
    assert.equal(ubahSa.status, 403);
    const hapusSa = await ambil(`/api/users/${akun.sa}`, { cookie: cookieAdm, metode: 'DELETE' });
    assert.equal(hapusSa.status, 403);

    const angkatDiri = await ambil(`/api/users/${akun.adm}`, { cookie: cookieAdm, metode: 'PUT', body: { role: 'superadmin' } });
    assert.equal(angkatDiri.status, 403);
  });

  it('akun yang dinonaktifkan langsung kehilangan akses', async () => {
    const c = cookieDari(await masuk('ptg', 'Rahasia12345'));
    assert.equal((await ambil('/admin.html', { cookie: c })).status, 200);
    const r = await ambil(`/api/users/${akun.ptg}`, { cookie: cookieSa, metode: 'PUT', body: { status: 'nonaktif' } });
    assert.equal(r.status, 200);
    const sesudah = await ambil('/admin.html', { cookie: c, accept: 'text/html' });
    assert.equal(sesudah.status, 302);
    assert.equal(sesudah.headers.get('location'), '/publik.html');
    assert.equal((await masuk('ptg', 'Rahasia12345')).status, 403);
  });

  it('logout menghapus cookie dan mengarahkan ke Publik', async () => {
    const c = cookieDari(await masuk('sa', 'Rahasia12345'));
    const r = await ambil('/api/auth/logout', { cookie: c, metode: 'POST' });
    assert.equal(r.status, 200);
    assert.match(r.headers.get('set-cookie'), /bst_sesi=;.*Max-Age=0/);
    assert.equal((await r.json()).tujuan, '/publik.html');
  });
});

describe('Berkas sesi', () => {
  it('token menolak tanda tangan dari kunci lain', async () => {
    const { buatToken, bacaToken } = await import('../src/lib/sesi.js');
    const token = buatToken(1);
    assert.equal(bacaToken(token).uid, 1);
    const [isi] = token.split('.');
    assert.equal(bacaToken(`${isi}.AAAA`), null);
    assert.equal(bacaToken(''), null);
    assert.equal(bacaToken(undefined), null);
  });

  it('semua halaman admin memakai tautan Keluar (bukan login.html)', async () => {
    const berkas = fsSync.readdirSync('asset').filter((n) => n.endsWith('.html'));
    for (const nama of berkas) {
      const html = fsSync.readFileSync(path.join('asset', nama), 'utf8');
      if (!/class="sidebar"/.test(html)) continue;
      assert.match(html, /data-action="logout"/, nama);
      assert.doesNotMatch(html, /href="login\.html"/, nama);
    }
  });
});
