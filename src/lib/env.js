// Memuat berkas .env tanpa dependensi tambahan.
// Nilai yang sudah ada di process.env tidak ditimpa (cocok untuk produksi).
import fs from 'node:fs';
import path from 'node:path';

const akar = process.env.APP_ROOT_DIR ?? process.cwd();
const berkas = path.join(akar, '.env');

try {
  const isi = fs.readFileSync(berkas, 'utf8');
  for (const baris of isi.split(/\r?\n/)) {
    const teks = baris.trim();
    if (!teks || teks.startsWith('#')) continue;
    const cocok = /^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(teks);
    if (!cocok) continue;
    const [, kunci, mentah] = cocok;
    if (Object.hasOwn(process.env, kunci)) continue;
    let nilai = mentah.trim();
    if (
      (nilai.startsWith('"') && nilai.endsWith('"')) ||
      (nilai.startsWith("'") && nilai.endsWith("'"))
    ) {
      nilai = nilai.slice(1, -1);
    } else {
      nilai = nilai.replace(/\s+#.*$/, '').trim();
    }
    process.env[kunci] = nilai;
  }
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
