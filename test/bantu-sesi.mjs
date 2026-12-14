// Pembantu tes: membuat akun penguji langsung di tabel users lalu login lewat API.
// Dipanggil setelah process.env.DB_NAME diarahkan ke database tes.
export async function masukSebagai(basis, { username = 'penguji', role = 'superadmin', status = 'aktif', password = 'Penguji12345' } = {}) {
  const { query } = await import('../src/lib/db.js');
  const { hashPassword } = await import('../src/programs/manajemenUser/manajemenUser.model.js');
  const hasil = await query(
    'INSERT INTO users (nama, username, email, password, role, status) VALUES (?, ?, ?, ?, ?, ?)',
    [`Penguji ${username}`, username, `${username}@bst.id`, hashPassword(password), role, status],
  );
  const respons = await fetch(`${basis}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identitas: username, password }),
  });
  const cookie = (respons.headers.get('set-cookie') ?? '').split(';')[0];
  return { id: Number(hasil.insertId), cookie, status: respons.status };
}
