// ═══ SEED · AKUN USER → TABEL MySQL `users` ═══
// Membuat akun awal langsung di tabel `users`.
// Jalankan: npm run seed:users
// Tidak ada berkas JSON yang dibaca atau ditulis; password di-hash scrypt.
// Username yang sudah ada dilewati agar password akun tidak tertimpa.
import '../src/lib/env.js';
import { pool, transaksi } from '../src/lib/db.js';
import { hashPassword } from '../src/programs/manajemenUser/manajemenUser.model.js';

const AKUN_AWAL = [
  {
    nama: 'Super Admin',
    username: 'superadmin',
    email: 'superadmin@bumisuryafarm.id',
    role: 'superadmin',
    status: 'aktif',
    password: 'Admin12345',
  },
  {
    nama: 'Admin Operasional',
    username: 'admin',
    email: 'admin@bumisuryafarm.id',
    role: 'admin',
    status: 'aktif',
    password: 'Admin12345',
  },
  {
    nama: 'Budi Petugas',
    username: 'budi',
    email: 'budi@bumisuryafarm.id',
    role: 'petugas',
    status: 'aktif',
    password: 'Petugas12345',
  },
];

async function main() {
  const ringkasan = await transaksi(async (conn) => {
    const hasil = [];
    for (const user of AKUN_AWAL) {
      const [ada] = await conn.query('SELECT id FROM users WHERE username = ?', [user.username]);
      if (ada.length) {
        hasil.push(`dilewati    #${ada[0].id} ${user.username} (sudah ada)`);
        continue;
      }

      const [masuk] = await conn.query(
        `INSERT INTO users (nama, username, email, password, role, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [user.nama, user.username, user.email, hashPassword(user.password), user.role, user.status],
      );
      hasil.push(`ditambahkan #${masuk.insertId} ${user.username} (${user.role}, ${user.status})`);
    }
    return hasil;
  });

  console.log('Seed akun selesai di tabel MySQL `users`');
  for (const baris of ringkasan) console.log(`  • ${baris}`);
}

try {
  await main();
} catch (error) {
  if (error.code === 'ER_NO_SUCH_TABLE') {
    console.error('Tabel `users` belum ada. Impor skema sql/bstfarmm_ptbst_prod_dengan_tabel_pohon.sql lebih dulu.');
  } else {
    console.error('Seed akun gagal:', error.message);
  }
  process.exitCode = 1;
} finally {
  await pool.end();
}
