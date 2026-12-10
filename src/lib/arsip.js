// Akses Archive JSON.
//   data/archive/harian/dokumen/YYYY-MM-DD.json  -> array dokumen pada tanggal itu
//   data/archive/harian/MOC_DokumenHarian.json   -> indeks lampiran
//   data/archive/<tingkat>/hasil/<program>_<kunci>.json -> hasil hitung
//
// Bentuk dokumen (JSON):
// { id, arah: 'PENJUALAN'|'PEMBELIAN', jenis, nomor, tanggal, kontakId, parentDokumenId,
//   status, jatuhTempo, lampiranIds: [], items: [{ barangId, deskripsi, kuantitas, harga, diskon }] }
//
// TODO: dokumen yang sudah dipindah ke Arsip Bulanan/Tahunan belum dibaca di sini.
import fs from 'node:fs/promises';
import path from 'node:path';
import { ARCHIVE_DIR } from '../config.js';

const DIR_DOKUMEN = path.join(ARCHIVE_DIR, 'harian', 'dokumen');
const FILE_MOC_HARIAN = path.join(ARCHIVE_DIR, 'harian', 'MOC_DokumenHarian.json');
const FILE_JADWAL_TUGAS = path.join(ARCHIVE_DIR, 'harian', 'Jadwal&Tugas.json');
const TINGKAT = ['harian', 'bulanan', 'semester', 'tahunan'];

async function bacaJson(file, bawaan) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (e) {
    if (e.code === 'ENOENT') return bawaan;
    throw e;
  }
}

// Tulis atomik (file sementara lalu rename) agar tidak ada file setengah jadi.
async function tulisJson(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const sementara = `${file}.${process.pid}.tmp`;
  await fs.writeFile(sementara, JSON.stringify(data, null, 2));
  await fs.rename(sementara, file);
}

export const bacaJadwalTugas = () => bacaJson(FILE_JADWAL_TUGAS, []);
export const simpanJadwalTugas = (tugas) => tulisJson(FILE_JADWAL_TUGAS, tugas);

async function daftarFileDokumen() {
  try {
    return (await fs.readdir(DIR_DOKUMEN)).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}

/** Baca dokumen pada rentang tanggal [dari, sampai] dengan filter opsional. */
export async function bacaDokumen({ dari, sampai, arah, jenis, status } = {}) {
  const hasil = [];
  for (const f of await daftarFileDokumen()) {
    const tgl = f.slice(0, 10);
    if ((dari && tgl < dari) || (sampai && tgl > sampai)) continue;
    for (const d of await bacaJson(path.join(DIR_DOKUMEN, f), [])) {
      if (arah && d.arah !== arah) continue;
      if (jenis && d.jenis !== jenis) continue;
      if (status && d.status !== status) continue;
      hasil.push(d);
    }
  }
  return hasil;
}

/** Cari satu dokumen menurut id (memindai semua file; percepat nanti lewat indeks MOC). */
export async function cariDokumen(id) {
  for (const f of await daftarFileDokumen()) {
    const ketemu = (await bacaJson(path.join(DIR_DOKUMEN, f), [])).find((d) => d.id === id);
    if (ketemu) return ketemu;
  }
  return null;
}

/** Simpan/ganti dokumen ke file hari sesuai d.tanggal. */
export async function simpanDokumen(dok) {
  const file = path.join(DIR_DOKUMEN, `${dok.tanggal}.json`);
  const isi = await bacaJson(file, []);
  const i = isi.findIndex((d) => d.id === dok.id);
  if (i >= 0) isi[i] = dok; else isi.push(dok);
  await tulisJson(file, isi);
}

/** Lampiran dari MOC harian: [{ id, lampiranId, path, fileName, fileSize, timestamp }]. */
export async function bacaLampiran(lampiranIds = []) {
  if (!lampiranIds.length) return [];
  const wanted = new Set(lampiranIds);
  return (await bacaJson(FILE_MOC_HARIAN, [])).filter((m) => wanted.has(m.lampiranId));
}

// ── Hasil perhitungan ───────────────────────────────────────────────────
function fileHasil(program, tingkat, kunci) {
  if (!TINGKAT.includes(tingkat)) throw new Error(`tingkat arsip tidak dikenal: ${tingkat}`);
  if (!/^[\w-]+$/.test(program) || !/^[\w-]+$/.test(kunci)) throw new Error('nama berkas hasil tidak valid');
  return path.join(ARCHIVE_DIR, tingkat, 'hasil', `${program}_${kunci}.json`);
}
export const simpanHasil = (program, tingkat, kunci, data) =>
  tulisJson(fileHasil(program, tingkat, kunci), data);
export const bacaHasil = (program, tingkat, kunci) =>
  bacaJson(fileHasil(program, tingkat, kunci), null);
