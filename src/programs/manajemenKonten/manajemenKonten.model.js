// ═══ PROGRAM · MANAJEMEN KONTEN — SEGMEN MODEL ═══
// Payload API: { Antrean, Judul, Thumbnail, Platform, URL }
import { bacaManajemen, simpanManajemen } from '../../lib/penyimpanan.js';
import { ErrorInput, ErrorTidakDitemukan, angka, teks } from '../../lib/util.js';

const NAMA_FILE = 'konten';

let antrianSimpan = Promise.resolve();

function dalamAntrian(aksi) {
  const hasil = antrianSimpan.then(aksi, aksi);
  antrianSimpan = hasil.catch(() => undefined);
  return hasil;
}

function ambil(input, ...kunci) {
  const ketemu = kunci.find((k) => Object.hasOwn(input, k));
  return ketemu === undefined ? undefined : input[ketemu];
}

function teksOpsional(nilai, nama, maks = 150) {
  if (nilai === undefined || nilai === null || nilai === '') return '';
  const s = String(nilai).trim();
  if (s.length > maks) throw new ErrorInput(`${nama} maksimal ${maks} karakter`);
  return s;
}

function urlOpsional(nilai, nama) {
  const s = teksOpsional(nilai, nama, 500);
  if (s && !/^https?:\/\/\S+$/i.test(s)) {
    throw new ErrorInput(`${nama} harus diawali http:// atau https://`);
  }
  return s;
}

function antreanValid(nilai) {
  const n = angka(nilai, 'Antrean');
  if (n > 9999) throw new ErrorInput('Antrean maksimal 9999');
  return n;
}

/** Validasi payload konten. parsial=true untuk memperbarui sebagian kolom. */
export function normalisasiKonten(input = {}, { parsial = false } = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ErrorInput('Data konten harus berupa objek');
  }
  const punya = (...kunci) => kunci.some((k) => Object.hasOwn(input, k));
  const data = {};

  if (!parsial || punya('Antrean', 'antrean')) data.Antrean = antreanValid(ambil(input, 'Antrean', 'antrean'));
  if (!parsial || punya('Judul', 'judul')) data.Judul = teks(ambil(input, 'Judul', 'judul'), 'Judul', 150);
  if (!parsial || punya('Thumbnail', 'thumbnail')) {
    data.Thumbnail = urlOpsional(ambil(input, 'Thumbnail', 'thumbnail'), 'Thumbnail');
  }
  if (!parsial || punya('Platform', 'platform')) {
    data.Platform = teksOpsional(ambil(input, 'Platform', 'platform'), 'Platform', 80);
  }
  if (!parsial || punya('URL', 'url')) data.URL = urlOpsional(ambil(input, 'URL', 'url'), 'URL');

  if (parsial && !Object.keys(data).length) throw new ErrorInput('Tidak ada data konten yang diubah');
  return data;
}

async function bacaSemua() {
  const semua = await bacaManajemen(NAMA_FILE, []);
  if (!Array.isArray(semua)) throw new Error('konten.json harus berisi array JSON');
  return semua.sort((a, b) => a.Antrean - b.Antrean);
}

export async function daftarKonten() {
  return bacaSemua();
}

/** Simpan konten baru atau ganti konten pada nomor antrean yang sama. */
export async function simpanKonten(input = {}) {
  const data = normalisasiKonten(input);
  return dalamAntrian(async () => {
    const semua = await bacaSemua();
    const indeks = semua.findIndex((k) => k.Antrean === data.Antrean);
    if (indeks >= 0) semua[indeks] = data; else semua.push(data);
    semua.sort((a, b) => a.Antrean - b.Antrean);
    await simpanManajemen(NAMA_FILE, semua);
    return data;
  });
}

export async function ubahKonten(antreanMentah, input = {}) {
  const antrean = antreanValid(antreanMentah);
  const perubahan = normalisasiKonten(input, { parsial: true });
  return dalamAntrian(async () => {
    const semua = await bacaSemua();
    const indeks = semua.findIndex((k) => k.Antrean === antrean);
    if (indeks < 0) throw new ErrorTidakDitemukan(`Konten antrean ${antrean} tidak ditemukan`);
    const data = normalisasiKonten({ ...semua[indeks], ...perubahan });
    semua[indeks] = data;
    semua.sort((a, b) => a.Antrean - b.Antrean);
    await simpanManajemen(NAMA_FILE, semua);
    return data;
  });
}

export async function hapusKonten(antreanMentah) {
  const antrean = antreanValid(antreanMentah);
  return dalamAntrian(async () => {
    const semua = await bacaSemua();
    const sisa = semua.filter((k) => k.Antrean !== antrean);
    if (sisa.length === semua.length) throw new ErrorTidakDitemukan(`Konten antrean ${antrean} tidak ditemukan`);
    await simpanManajemen(NAMA_FILE, sisa);
    return { terhapus: antrean };
  });
}
