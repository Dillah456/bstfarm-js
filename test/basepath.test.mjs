import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';

const PREFIX = '/officials';
let anak;
let basis;

/** Ambil port kosong dari OS agar tes tidak bentrok dengan proses lain. */
function portKosong() {
  return new Promise((selesai, gagal) => {
    const server = net.createServer();
    server.unref();
    server.on('error', gagal);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => selesai(port));
    });
  });
}

async function tungguSiap(url, batasMs = 15000) {
  const akhir = Date.now() + batasMs;
  let galatTerakhir;
  while (Date.now() < akhir) {
    try {
      const respons = await fetch(url, { redirect: 'manual' });
      if (respons.status) return respons;
    } catch (galat) {
      galatTerakhir = galat;
    }
    await new Promise((lanjut) => setTimeout(lanjut, 150));
  }
  throw galatTerakhir ?? new Error(`Server tidak siap: ${url}`);
}

before(async () => {
  const port = await portKosong();
  basis = `http://127.0.0.1:${port}`;
  anak = spawn(process.execPath, ['src/server.js'], {
    cwd: path.resolve('.'),
    env: { ...process.env, PORT: String(port), APP_BASE_PATH: PREFIX },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  anak.stderr.on('data', (potongan) => process.stderr.write(potongan));
  await tungguSiap(`${basis}/healthz`);
});

after(async () => {
  if (!anak) return;
  anak.kill('SIGTERM');
  await new Promise((selesai) => {
    const batas = setTimeout(selesai, 4000);
    anak.once('exit', () => {
      clearTimeout(batas);
      selesai();
    });
  });
});

describe('Deploy di subpath /officials', () => {
  it('menyajikan halaman publik dan aset di bawah prefix', async () => {
    const halaman = await fetch(`${basis}${PREFIX}/publik.html`);
    assert.equal(halaman.status, 200);
    assert.match(await halaman.text(), /public-page/);

    const css = await fetch(`${basis}${PREFIX}/publik-css/style.css`);
    assert.equal(css.status, 200);
    assert.match(css.headers.get('content-type') ?? '', /text\/css/);
  });

  it('mengalihkan beranda prefix ke Publik sebelum login', async () => {
    for (const jalur of [PREFIX, `${PREFIX}/`]) {
      const respons = await fetch(`${basis}${jalur}`, { redirect: 'manual' });
      assert.equal(respons.status, 302, `status ${jalur}`);
      assert.equal(respons.headers.get('location'), `${PREFIX}/publik.html`);
    }
  });

  it('mengalihkan halaman tertutup di bawah prefix ke Publik', async () => {
    const respons = await fetch(`${basis}${PREFIX}/admin.html`, { redirect: 'manual' });
    assert.equal(respons.status, 302);
    assert.equal(respons.headers.get('location'), `${PREFIX}/publik.html`);
  });

  it('menyajikan info API di bawah prefix', async () => {
    const respons = await fetch(`${basis}${PREFIX}/api`);
    assert.equal(respons.status, 200);
    const data = await respons.json();
    assert.equal(data.status, 'ok');
    assert.equal(data.endpoints.pohon, `${PREFIX}/api/pohon`);
  });

  it('menolak API tertutup di bawah prefix dengan 401 JSON', async () => {
    const respons = await fetch(`${basis}${PREFIX}/api/pohon`);
    assert.equal(respons.status, 401);
    assert.match(respons.headers.get('content-type') ?? '', /application\/json/);
  });

  it('mengembalikan 404 HTML untuk aset publik yang tidak ada', async () => {
    const respons = await fetch(`${basis}${PREFIX}/publik-js/tidak-ada.js`, {
      headers: { Accept: 'text/html' },
    });
    assert.equal(respons.status, 404);
    assert.match(respons.headers.get('content-type') ?? '', /text\/html/);
  });

  it('tetap kompatibel di root untuk dev dan tes', async () => {
    assert.equal((await fetch(`${basis}/healthz`)).status, 200);
    assert.equal((await fetch(`${basis}/publik.html`)).status, 200);
    assert.equal((await fetch(`${basis}/api`)).status, 200);
  });
});
