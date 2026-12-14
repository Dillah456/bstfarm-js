import { randomUUID } from 'node:crypto';
import { query } from '../../lib/db.js';
import { ErrorInput, ErrorTidakDitemukan, angka, teks } from '../../lib/util.js';

export const STATUS_TUGAS = ['MENUNGGU', 'BERJALAN', 'SELESAI', 'TERTUNDA', 'DIBATALKAN'];

let tabelSiap;

function pastikanTabel() {
  tabelSiap ??= query(`
    CREATE TABLE IF NOT EXISTS jadwal_tugas (
      id varchar(64) NOT NULL,
      kegiatan varchar(150) NOT NULL,
      tanggal date NOT NULL,
      jam_mulai char(5) NOT NULL,
      jam_selesai char(5) NOT NULL,
      blok varchar(100) NOT NULL DEFAULT '',
      pohon_id int(11) DEFAULT NULL,
      petugas varchar(100) NOT NULL,
      catatan varchar(1000) NOT NULL DEFAULT '',
      status enum('MENUNGGU','BERJALAN','SELESAI','TERTUNDA','DIBATALKAN') NOT NULL DEFAULT 'MENUNGGU',
      dibuat_pada timestamp NOT NULL DEFAULT current_timestamp(),
      diubah_pada timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
      PRIMARY KEY (id),
      KEY idx_jadwal_tanggal (tanggal),
      KEY idx_jadwal_status (status),
      KEY idx_jadwal_pohon (pohon_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci
  `);
  return tabelSiap;
}

function keTugas(baris) {
  return {
    id: baris.id,
    kegiatan: baris.kegiatan,
    tanggal: String(baris.tanggal).slice(0, 10),
    jamMulai: baris.jam_mulai,
    jamSelesai: baris.jam_selesai,
    blok: baris.blok ?? '',
    pohonId: baris.pohon_id == null ? null : Number(baris.pohon_id),
    petugas: baris.petugas,
    catatan: baris.catatan ?? '',
    status: baris.status,
    dibuatPada: baris.dibuat_pada,
    diubahPada: baris.diubah_pada,
  };
}

async function pastikanPohon(id) {
  if (id == null) return;
  const [pohon] = await query('SELECT id FROM pohon WHERE id = ?', [id]);
  if (!pohon) throw new ErrorInput(`Pohon #${id} tidak ditemukan`);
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

const PETA_KOLOM = {
  kegiatan: 'kegiatan',
  tanggal: 'tanggal',
  jamMulai: 'jam_mulai',
  jamSelesai: 'jam_selesai',
  blok: 'blok',
  pohonId: 'pohon_id',
  petugas: 'petugas',
  catatan: 'catatan',
  status: 'status',
};

export async function daftarTugas({ tanggal, status } = {}) {
  if (tanggal) tanggalValid(tanggal);
  if (status) statusValid(status);
  await pastikanTabel();
  const kondisi = [];
  const parameter = [];
  if (tanggal) {
    kondisi.push('tanggal = ?');
    parameter.push(tanggal);
  }
  if (status) {
    kondisi.push('status = ?');
    parameter.push(status);
  }
  const where = kondisi.length ? `WHERE ${kondisi.join(' AND ')}` : '';
  const baris = await query(
    `SELECT id, kegiatan, tanggal, jam_mulai, jam_selesai, blok, pohon_id, petugas,
            catatan, status, dibuat_pada, diubah_pada
       FROM jadwal_tugas ${where}
      ORDER BY tanggal, jam_mulai, id`,
    parameter,
  );
  const tugas = baris.map(keTugas);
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
  await pastikanPohon(data.pohonId);
  await pastikanTabel();
  const id = randomUUID();
  await query(
    `INSERT INTO jadwal_tugas
       (id, kegiatan, tanggal, jam_mulai, jam_selesai, blok, pohon_id, petugas, catatan, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, data.kegiatan, data.tanggal, data.jamMulai, data.jamSelesai, data.blok, data.pohonId, data.petugas, data.catatan, data.status],
  );
  const [baris] = await query('SELECT * FROM jadwal_tugas WHERE id = ?', [id]);
  return keTugas(baris);
}

export async function ubahTugas(idMentah, input = {}) {
  const id = String(idMentah ?? '').trim();
  if (!id || id.length > 64) throw new ErrorInput('id tugas tidak valid');
  const data = normalisasi(input, { parsial: true });
  if (!Object.keys(data).length) throw new ErrorInput('Tidak ada data tugas yang diubah');
  await pastikanTabel();
  const [lama] = await query('SELECT * FROM jadwal_tugas WHERE id = ?', [id]);
  if (!lama) throw new ErrorTidakDitemukan(`Tugas ${id} tidak ditemukan`);
  const gabungan = { ...keTugas(lama), ...data };
  cekRentangWaktu(gabungan);
  if (Object.hasOwn(data, 'pohonId')) await pastikanPohon(data.pohonId);
  const kolom = Object.keys(data);
  await query(
    `UPDATE jadwal_tugas SET ${kolom.map((nama) => `${PETA_KOLOM[nama]} = ?`).join(', ')} WHERE id = ?`,
    [...kolom.map((nama) => data[nama]), id],
  );
  const [baris] = await query('SELECT * FROM jadwal_tugas WHERE id = ?', [id]);
  return keTugas(baris);
}
