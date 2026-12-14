// ═══ PROGRAM · MANAJEMEN PRODUK — SEGMEN MODEL ═══
// Payload API: { ID, Nama_Produk, Availability, URL, Platform }
import { bacaManajemen, simpanManajemen } from '../../lib/penyimpanan.js';
import { ErrorInput, ErrorTidakDitemukan, teks } from '../../lib/util.js';

export const AVAILABILITY = ['Tersedia', 'Tidak Tersedia', 'Habis', 'Pre-Order'];

const NAMA_FILE = 'produk';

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

function idValid(nilai) {
  const s = String(nilai ?? '').trim();
  if (!s) throw new ErrorInput('ID wajib diisi');
  if (s.length > 40) throw new ErrorInput('ID maksimal 40 karakter');
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(s)) {
    throw new ErrorInput('ID hanya boleh huruf, angka, titik, garis bawah, atau tanda hubung');
  }
  return s;
}

function availabilityValid(nilai) {
  const s = String(nilai ?? '').trim();
  if (!s) return 'Tersedia';
  const cocok = AVAILABILITY.find((a) => a.toLowerCase() === s.toLowerCase());
  if (!cocok) throw new ErrorInput(`Availability harus salah satu dari ${AVAILABILITY.join(', ')}`);
  return cocok;
}

/** Validasi payload produk. parsial=true untuk memperbarui sebagian kolom. */
export function normalisasiProduk(input = {}, { parsial = false } = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ErrorInput('Data produk harus berupa objek');
  }
  const punya = (...kunci) => kunci.some((k) => Object.hasOwn(input, k));
  const data = {};

  if (!parsial || punya('ID', 'id')) data.ID = idValid(ambil(input, 'ID', 'id'));
  if (!parsial || punya('Nama_Produk', 'nama_produk')) {
    data.Nama_Produk = teks(ambil(input, 'Nama_Produk', 'nama_produk'), 'Nama_Produk', 150);
  }
  if (!parsial || punya('Availability', 'availability')) {
    data.Availability = availabilityValid(ambil(input, 'Availability', 'availability'));
  }
  if (!parsial || punya('URL', 'url')) data.URL = urlOpsional(ambil(input, 'URL', 'url'), 'URL');
  if (!parsial || punya('Platform', 'platform')) {
    data.Platform = teksOpsional(ambil(input, 'Platform', 'platform'), 'Platform', 80);
  }

  if (parsial && !Object.keys(data).length) throw new ErrorInput('Tidak ada data produk yang diubah');
  return data;
}

async function bacaSemua() {
  const semua = await bacaManajemen(NAMA_FILE, []);
  if (!Array.isArray(semua)) throw new Error('produk.json harus berisi array JSON');
  return semua;
}

export async function daftarProduk() {
  return bacaSemua();
}

/** Simpan produk baru atau ganti produk dengan ID yang sama. */
export async function simpanProduk(input = {}) {
  const data = normalisasiProduk(input);
  return dalamAntrian(async () => {
    const semua = await bacaSemua();
    const indeks = semua.findIndex((p) => p.ID === data.ID);
    if (indeks >= 0) semua[indeks] = data; else semua.push(data);
    await simpanManajemen(NAMA_FILE, semua);
    return data;
  });
}

export async function ubahProduk(idMentah, input = {}) {
  const id = idValid(idMentah);
  const perubahan = normalisasiProduk(input, { parsial: true });
  return dalamAntrian(async () => {
    const semua = await bacaSemua();
    const indeks = semua.findIndex((p) => p.ID === id);
    if (indeks < 0) throw new ErrorTidakDitemukan(`Produk ${id} tidak ditemukan`);
    const data = normalisasiProduk({ ...semua[indeks], ...perubahan });
    semua[indeks] = data;
    await simpanManajemen(NAMA_FILE, semua);
    return data;
  });
}

export async function hapusProduk(idMentah) {
  const id = idValid(idMentah);
  return dalamAntrian(async () => {
    const semua = await bacaSemua();
    const sisa = semua.filter((p) => p.ID !== id);
    if (sisa.length === semua.length) throw new ErrorTidakDitemukan(`Produk ${id} tidak ditemukan`);
    await simpanManajemen(NAMA_FILE, sisa);
    return { terhapus: id };
  });
}
