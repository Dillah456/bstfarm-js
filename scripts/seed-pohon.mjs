// ═══ SEED · DATA POHON → TABEL MySQL `pohon` ═══
// Mengisi contoh data pohon langsung ke tabel `pohon` bila tabel masih kosong.
// Jalankan: npm run seed:pohon
// Tidak ada berkas JSON yang dibaca atau ditulis.
import '../src/lib/env.js';
import { pool, transaksi } from '../src/lib/db.js';

const POHON_AWAL = [
  {
    nama_varietas: 'Kelapa Genjah', status: 'Sehat', lingkar_dahan: 62.5,
    tinggi: 7.8, ph: 6.4, kelembapan: 72.5, longitude: 106.8229, lattitude: -6.1754,
    dokumentasi: 'uploads/pohon/genjah-01.jpg', created_at: '2026-04-12 08:15:00',
  },
  {
    nama_varietas: 'Kelapa Hibrida', status: 'Sehat', lingkar_dahan: 71.2,
    tinggi: 8.6, ph: 6.6, kelembapan: 68, longitude: 106.8261, lattitude: -6.1792,
    dokumentasi: 'uploads/pohon/hibrida-01.jpg', created_at: '2026-05-03 09:20:00',
  },
  {
    nama_varietas: 'Kelapa Dalam', status: 'Sakit', lingkar_dahan: 84,
    tinggi: 9.2, ph: 5.7, kelembapan: 58.4, longitude: 106.8198, lattitude: -6.1711,
    dokumentasi: 'uploads/pohon/dalam-01.jpg', created_at: '2026-05-21 10:05:00',
  },
  {
    nama_varietas: 'Kelapa Genjah', status: 'Sehat', lingkar_dahan: 58.7,
    tinggi: 7.1, ph: 6.3, kelembapan: 74.2, longitude: 106.8244, lattitude: -6.1768,
    dokumentasi: 'uploads/pohon/genjah-02.jpg', created_at: '2026-06-08 07:45:00',
  },
  {
    nama_varietas: 'Kelapa Kopyor', status: 'Sehat', lingkar_dahan: 66.9,
    tinggi: 7.6, ph: 6.8, kelembapan: 76.8, longitude: 106.8275, lattitude: -6.1813,
    dokumentasi: 'uploads/pohon/kopyor-01.jpg', created_at: '2026-06-27 11:10:00',
  },
  {
    nama_varietas: 'Kelapa Hibrida', status: 'Sakit', lingkar_dahan: 69.4,
    tinggi: 8.1, ph: 5.5, kelembapan: 55.9, longitude: 106.8212, lattitude: -6.1742,
    dokumentasi: 'uploads/pohon/hibrida-02.jpg', created_at: '2026-07-15 08:30:00',
  },
  {
    nama_varietas: 'Kelapa Dalam', status: 'Sehat', lingkar_dahan: 88.3,
    tinggi: 9.8, ph: 6.5, kelembapan: 70.1, longitude: 106.8157, lattitude: -6.1698,
    dokumentasi: 'uploads/pohon/dalam-02.jpg', created_at: '2026-08-04 09:00:00',
  },
  {
    nama_varietas: 'Kelapa Genjah', status: 'Mati', lingkar_dahan: 49.1,
    tinggi: 3.4, ph: 4.9, kelembapan: 42.7, longitude: 106.8231, lattitude: -6.1779,
    dokumentasi: 'uploads/pohon/genjah-03.jpg', created_at: '2026-09-10 13:25:00',
  },
  {
    nama_varietas: 'Kelapa Kopyor', status: 'Sakit', lingkar_dahan: 64.2,
    tinggi: 7.2, ph: 5.8, kelembapan: 59.6, longitude: 106.8288, lattitude: -6.1825,
    dokumentasi: 'uploads/pohon/kopyor-02.jpg', created_at: '2026-10-02 10:40:00',
  },
  {
    nama_varietas: 'Kelapa Hibrida', status: 'Sehat', lingkar_dahan: 73.8,
    tinggi: 8.9, ph: 6.7, kelembapan: 71.3, longitude: 106.8253, lattitude: -6.1786,
    dokumentasi: 'uploads/pohon/hibrida-03.jpg', created_at: '2026-11-19 08:55:00',
  },
  {
    nama_varietas: 'Kelapa Dalam', status: 'Sehat', lingkar_dahan: 86.1,
    tinggi: 9.5, ph: 6.4, kelembapan: 69.8, longitude: 106.8174, lattitude: -6.1705,
    dokumentasi: 'uploads/pohon/dalam-03.jpg', created_at: '2026-12-06 09:35:00',
  },
];

async function main() {
  const hasil = await transaksi(async (conn) => {
    const [[hitung]] = await conn.query('SELECT COUNT(*) AS jumlah FROM pohon');
    const jumlah = Number(hitung.jumlah);
    if (jumlah > 0) return { dilewati: true, jumlah };

    for (const pohon of POHON_AWAL) {
      await conn.query(
        `INSERT INTO pohon
           (nama_varietas, status, lingkar_dahan, tinggi, ph, kelembapan,
            longitude, lattitude, dokumentasi, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          pohon.nama_varietas, pohon.status, pohon.lingkar_dahan, pohon.tinggi,
          pohon.ph, pohon.kelembapan, pohon.longitude, pohon.lattitude,
          pohon.dokumentasi, pohon.created_at, pohon.created_at,
        ],
      );
    }
    return { dilewati: false, jumlah: POHON_AWAL.length };
  });

  if (hasil.dilewati) {
    console.log(`Seed data pohon dilewati: tabel MySQL \`pohon\` sudah berisi ${hasil.jumlah} baris.`);
  } else {
    console.log(`Seed data pohon selesai: ${hasil.jumlah} baris ditambahkan ke tabel MySQL \`pohon\`.`);
  }
}

try {
  await main();
} catch (error) {
  if (error.code === 'ER_NO_SUCH_TABLE') {
    console.error('Tabel `pohon` belum ada. Impor skema sql/bstfarmm_ptbst_prod_dengan_tabel_pohon.sql lebih dulu.');
  } else {
    console.error('Seed data pohon gagal:', error.message);
  }
  process.exitCode = 1;
} finally {
  await pool.end();
}
