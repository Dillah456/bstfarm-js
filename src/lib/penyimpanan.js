// Penyimpanan JSON kecil di luar arsip dokumen (master pendukung aplikasi).
//   data/manajemen/produk.json -> katalog produk untuk API
//   data/manajemen/konten.json -> antrean konten untuk API
import fs from 'node:fs/promises';
import path from 'node:path';
import { DATA_DIR } from '../config.js';

export async function bacaJson(file, bawaan) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (e) {
    if (e.code === 'ENOENT') return bawaan;
    throw e;
  }
}

// Tulis atomik (file sementara lalu rename) agar tidak ada file setengah jadi.
export async function tulisJson(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const sementara = `${file}.${process.pid}.tmp`;
  await fs.writeFile(sementara, JSON.stringify(data, null, 2));
  await fs.rename(sementara, file);
}

export const fileManajemen = (nama) => path.join(DATA_DIR, 'manajemen', `${nama}.json`);
export const bacaManajemen = (nama, bawaan = []) => bacaJson(fileManajemen(nama), bawaan);
export const simpanManajemen = (nama, data) => tulisJson(fileManajemen(nama), data);
