import { randomUUID } from 'node:crypto';
import { bacaJadwalTugas, simpanJadwalTugas } from '../../lib/arsip.js';
import { ErrorInput, ErrorTidakDitemukan, angka, teks } from '../../lib/util.js';

export const STATUS_TUGAS = ['MENUNGGU', 'BERJALAN', 'SELESAI', 'TERTUNDA', 'DIBATALKAN'];

const KOLOM_TUGAS = [
  'kegiatan',
  'tanggal',
  'jamMulai',
  'jamSelesai',
  'blok',
  'pohonId',
  'petugas',
  'catatan',
  'status',
];

let antrianSimpan = Promise.resolve();

function dalamAntrian(aksi) {
  const hasil = antrianSimpan.then(aksi, aksi);
  antrianSimpan = hasil.catch(() => undefined);
  return hasil;
}

function tanggalValid(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) {
    throw new ErrorInput('tanggal harus berformat YYYY-MM-DD');
  }
  const [tahun, bulan, hari] = value.split('-').map(Number);
  const tanggal = new Date(Date.UTC(tahun, bulan - 1, hari));
  if (tanggal.toISOString().slice(0, 10) !== value) {
    throw new ErrorInput('tanggal tidak valid');
  }
  return value;
}

function waktuValid(value, nama) {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value ?? '')) {
    throw new ErrorInput(`${nama} harus berformat HH:mm`);
  }
  return value;
}

function teksOpsional(value, nama, maks) {
  if (value === undefined || value === null || value === '') return '';
  const hasil = String(value).trim();
  if (hasil.length > maks) throw new ErrorInput(`${nama} maksimal ${maks} karakter`);
  return hasil;
}

function statusValid(value) {
  if (!STATUS_TUGAS.includes(value)) {
    throw new ErrorInput(`status harus salah satu dari ${STATUS_TUGAS.join(', ')}`);
  }
  return value;
}

function normalisasi(input, { parsial = false } = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ErrorInput('Data tugas harus berupa objek');
  }
  const data = {};
  const punya = (kolom) => Object.hasOwn(input, kolom);
  if (!parsial || punya('kegiatan')) data.kegiatan = teks(input.kegiatan, 'kegiatan', 150);
  if (!parsial || punya('tanggal')) data.tanggal = tanggalValid(input.tanggal);
  if (!parsial || punya('jamMulai')) data.jamMulai = waktuValid(input.jamMulai, 'jam mulai');
  if (!parsial || punya('jamSelesai')) data.jamSelesai = waktuValid(input.jamSelesai, 'jam selesai');
  if (!parsial || punya('blok')) data.blok = teksOpsional(input.blok, 'blok', 100);
  if (!parsial || punya('pohonId')) {
    data.pohonId = input.pohonId === '' || input.pohonId === null || input.pohonId === undefined
      ? null
      : angka(input.pohonId, 'ID pohon');
  }
  if (!parsial || punya('petugas')) data.petugas = teks(input.petugas, 'petugas', 100);
  if (!parsial || punya('catatan')) data.catatan = teksOpsional(input.catatan, 'catatan', 1000);
  if (!parsial || punya('status')) {
    data.status = input.status === undefined && !parsial ? 'MENUNGGU' : statusValid(input.status);
  }
  return data;
}

function cekRentangWaktu(tugas) {
  if (tugas.jamMulai && tugas.jamSelesai && tugas.jamMulai >= tugas.jamSelesai) {
    throw new ErrorInput('jam selesai harus setelah jam mulai pada hari yang sama');
  }
}

function urutkan(tugas) {
  return tugas.sort((a, b) =>
    a.tanggal.localeCompare(b.tanggal) || a.jamMulai.localeCompare(b.jamMulai));
}

export async function daftarTugas({ tanggal, status } = {}) {
  if (tanggal) tanggalValid(tanggal);
  if (status) statusValid(status);
  const semua = await bacaJadwalTugas();
  if (!Array.isArray(semua)) throw new Error('Jadwal&Tugas.json harus berisi array JSON');
  const tugas = urutkan(semua.filter((item) =>
    (!tanggal || item.tanggal === tanggal) && (!status || item.status === status)));
  const perStatus = Object.fromEntries(STATUS_TUGAS.map((item) => [item, 0]));
  for (const item of tugas) perStatus[item.status] = (perStatus[item.status] || 0) + 1;
  return {
    tugas,
    tanggal: tanggal || null,
    ringkasan: { total: tugas.length, perStatus },
  };
}

export async function tambahTugas(input = {}) {
  const data = normalisasi(input);
  cekRentangWaktu(data);
  return dalamAntrian(async () => {
    const semua = await bacaJadwalTugas();
    if (!Array.isArray(semua)) throw new Error('Jadwal&Tugas.json harus berisi array JSON');
    const now = new Date().toISOString();
    const tugas = { id: randomUUID(), ...data, dibuatPada: now, diubahPada: now };
    await simpanJadwalTugas([...semua, tugas]);
    return tugas;
  });
}

export async function ubahTugas(idMentah, input = {}) {
  const id = String(idMentah ?? '').trim();
  if (!id || id.length > 64) throw new ErrorInput('id tugas tidak valid');
  const data = normalisasi(input, { parsial: true });
  if (!Object.keys(data).length) throw new ErrorInput('Tidak ada data tugas yang diubah');
  return dalamAntrian(async () => {
    const semua = await bacaJadwalTugas();
    if (!Array.isArray(semua)) throw new Error('Jadwal&Tugas.json harus berisi array JSON');
    const indeks = semua.findIndex((item) => item.id === id);
    if (indeks < 0) throw new ErrorTidakDitemukan(`Tugas ${id} tidak ditemukan`);
    const updated = { ...semua[indeks], ...data, diubahPada: new Date().toISOString() };
    cekRentangWaktu(updated);
    semua[indeks] = updated;
    await simpanJadwalTugas(semua);
    return updated;
  });
}
