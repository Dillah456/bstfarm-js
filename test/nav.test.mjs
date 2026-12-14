import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const folder = path.resolve('asset');

describe('Navigasi halaman', () => {
  it('menaruh pintasan User tepat sebelum Halaman Publik', async () => {
    const berkas = (await fs.readdir(folder)).filter((nama) => nama.endsWith('.html'));
    let diperiksa = 0;

    for (const nama of berkas) {
      const html = await fs.readFile(path.join(folder, nama), 'utf8');
      const nav = html.match(/<nav class="main-nav"[\s\S]*?<\/nav>/)?.[0];
      if (!nav) continue;

      const posisiUser = nav.indexOf('data-nav="user"');
      const posisiPublik = nav.indexOf('data-nav="publik"');
      assert.ok(posisiUser >= 0, `${nama}: tautan User tidak ditemukan`);
      assert.ok(posisiPublik >= 0, `${nama}: tautan Halaman Publik tidak ditemukan`);
      assert.ok(posisiUser < posisiPublik, `${nama}: User harus sebelum Halaman Publik`);

      const urutan = [...nav.matchAll(/data-nav="([^"]+)"/g)].map((m) => m[1]);
      assert.deepEqual(
        urutan,
        ['admin', 'keuangan', 'perkebunan', 'petugas', 'user', 'publik'],
        `${nama}: urutan menu tidak sesuai`,
      );
      diperiksa += 1;
    }

    assert.ok(diperiksa >= 14, `hanya ${diperiksa} halaman dengan menu utama yang diperiksa`);
  });

  it('menyediakan halaman user beserta skripnya', async () => {
    await fs.access(path.join(folder, 'user.html'));
    await fs.access(path.join(folder, 'js', 'user.js'));
  });

  it('tidak membawa base path lama /officials', async () => {
    const { appPath } = await import('../src/lib/app-path.js');
    const { layout } = await import('../src/views/layout.js');

    assert.equal(appPath('/laba-rugi'), '/laba-rugi');
    assert.equal(appPath('tagihan'), '/tagihan');

    const html = layout('Uji', '<p>isi</p>');
    assert.doesNotMatch(html, /\/officials/);
    assert.match(html, /href="\/laba-rugi"/);
  });
});
