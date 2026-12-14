import { query } from '../../lib/db.js';
import { ErrorInput, ErrorTidakDitemukan, angka, teks } from '../../lib/util.js';

export const STATUS_POHON = ['Sehat', 'Sakit', 'Mati'];

const KOLOM_ANGKA = {
  lingkar_dahan: { label: 'lingkar dahan', min: 0, max: 99999999.99 },
  tinggi: { label: 'tinggi', min: 0, max: 99999999.99 },
  ph: { label: 'pH', min: 0, max: 14 },
  kelembapan: { label: 'kelembapan', min: 0, max: 100 },
  longitude: { label: 'longitude', min: -180, max: 180 },
  lattitude: { label: 'latitude', min: -90, max: 90 },
};

const KOLOM_POHON = [
  'nama_varietas',
  'status',
  ...Object.keys(KOLOM_ANGKA),
  'dokumentasi',
];

function cekStatus(status) {
  if (!STATUS_POHON.includes(status)) {
    throw new ErrorInput(`status harus salah satu dari ${STATUS_POHON.join(', ')}`);
  }
  return status;
}

function angkaOpsional(value, key) {
  if (value === '' || value === null || value === undefined) return null;
  const number = Number(value);
  const aturan = KOLOM_ANGKA[key];
  if (!Number.isFinite(number) || number < aturan.min || number > aturan.max) {
    throw new ErrorInput(`${aturan.label} harus di antara ${aturan.min} dan ${aturan.max}`);
  }
  return number;
}

function teksOpsional(value, label, max) {
  if (value === null || value === undefined || value === '') return null;
  const text = String(value).trim();
  if (text.length > max) throw new ErrorInput(`${label} maksimal ${max} karakter`);
  return text || null;
}

function normalisasi(input, { parsial = false } = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new ErrorInput('Data pohon harus berupa objek');
  }
  const data = {};
  if (!parsial || Object.hasOwn(input, 'nama_varietas')) {
    data.nama_varietas = teks(input.nama_varietas, 'nama varietas', 100);
  }
  if (!parsial || Object.hasOwn(input, 'status')) {
    data.status = cekStatus(input.status === undefined && !parsial ? 'Sehat' : input.status);
  }
  for (const key of Object.keys(KOLOM_ANGKA)) {
    if (!parsial || Object.hasOwn(input, key)) data[key] = angkaOpsional(input[key], key);
  }
  if (!parsial || Object.hasOwn(input, 'dokumentasi')) {
    data.dokumentasi = teksOpsional(input.dokumentasi, 'dokumentasi', 255);
  }
  return data;
}

export async function daftarPohon({ status, q } = {}) {
  if (status) cekStatus(status);
  const pencarian = String(q ?? '').trim();
  const kondisi = [];
  const parameter = [];
  if (status) {
    kondisi.push('status = ?');
    parameter.push(status);
  }
  if (pencarian) {
    const pola = `%${pencarian}%`;
    kondisi.push('(CAST(id AS CHAR) LIKE ? OR nama_varietas LIKE ?)');
    parameter.push(pola, pola);
  }
  const where = kondisi.length ? `WHERE ${kondisi.join(' AND ')}` : '';
  const [pohon, statistik, varietas, bulanan] = await Promise.all([
    query(
      `SELECT id, nama_varietas, status, lingkar_dahan, tinggi, ph, kelembapan,
              dokumentasi, longitude, lattitude, created_at, updated_at
         FROM pohon ${where}
        ORDER BY id DESC`,
      parameter,
    ),
    query('SELECT status, COUNT(*) AS jumlah FROM pohon GROUP BY status'),
    query(
      `SELECT nama_varietas, COUNT(*) AS jumlah
         FROM pohon
        GROUP BY nama_varietas
        ORDER BY jumlah DESC, nama_varietas ASC`,
    ),
    query(
      `SELECT DATE_FORMAT(created_at, '%Y-%m') AS bulan, COUNT(*) AS jumlah
         FROM pohon
        GROUP BY bulan
        ORDER BY bulan`,
    ),
  ]);

  const perStatus = Object.fromEntries(STATUS_POHON.map((item) => [item, 0]));
  for (const item of statistik) perStatus[item.status] = Number(item.jumlah);
  const total = Object.values(perStatus).reduce((jumlah, item) => jumlah + item, 0);

  return {
    pohon,
    ringkasan: { total, perStatus },
    grafik: {
      perStatus: STATUS_POHON.map((item) => ({ status: item, jumlah: perStatus[item] })),
      perVarietas: varietas.map((item) => ({
        nama_varietas: item.nama_varietas,
        jumlah: Number(item.jumlah),
      })),
      perBulan: bulanan.map((item) => ({
        bulan: item.bulan,
        jumlah: Number(item.jumlah),
      })),
    },
    filter: { status: status || null, q: q || null },
  };
}

export async function cariPohon(idMentah) {
  const id = angka(idMentah, 'id pohon');
  const [pohon] = await query(
    `SELECT id, nama_varietas, status, lingkar_dahan, tinggi, ph, kelembapan,
            dokumentasi, longitude, lattitude, created_at, updated_at
       FROM pohon WHERE id = ?`,
    [id],
  );
  if (!pohon) throw new ErrorTidakDitemukan(`Pohon #${id} tidak ditemukan`);
  return pohon;
}

export async function tambahPohon(input = {}) {
  const data = normalisasi(input);
  const kolom = KOLOM_POHON.join(', ');
  const placeholder = KOLOM_POHON.map(() => '?').join(', ');
  const hasil = await query(
    `INSERT INTO pohon (${kolom}) VALUES (${placeholder})`,
    KOLOM_POHON.map((kolomData) => data[kolomData]),
  );
  return { id: hasil.insertId, ...data };
}

export async function ubahPohon(idMentah, input = {}) {
  const id = angka(idMentah, 'id pohon');
  const data = normalisasi(input, { parsial: true });
  const kolom = Object.keys(data);
  if (!kolom.length) throw new ErrorInput('Tidak ada data pohon yang diubah');
  const hasil = await query(
    `UPDATE pohon SET ${kolom.map((nama) => `${nama} = ?`).join(', ')} WHERE id = ?`,
    [...kolom.map((nama) => data[nama]), id],
  );
  if (!hasil.affectedRows) {
    const [pohon] = await query('SELECT id FROM pohon WHERE id = ?', [id]);
    if (!pohon) throw new ErrorTidakDitemukan(`Pohon #${id} tidak ditemukan`);
  }
  return { id, ...data };
}

export async function hapusPohon(idMentah) {
  const id = angka(idMentah, 'id pohon');
  const hasil = await query('DELETE FROM pohon WHERE id = ?', [id]);
  if (!hasil.affectedRows) throw new ErrorTidakDitemukan(`Pohon #${id} tidak ditemukan`);
  return { terhapus: id };
}
