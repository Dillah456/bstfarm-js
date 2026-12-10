import mysql from 'mysql2/promise';
import { DB } from '../config.js';

export const pool = mysql.createPool({
  ...DB,
  waitForConnections: true,
  connectionLimit: 10,
  decimalNumbers: true, // DECIMAL dibaca sebagai Number, bukan string
  dateStrings: true,    // DATE dibaca sebagai 'YYYY-MM-DD', bukan objek Date
});

/** Jalankan query; SELECT -> array baris, INSERT/UPDATE -> ResultSetHeader. */
export async function query(sql, params = []) {
  const [hasil] = await pool.query(sql, params);
  return hasil;
}

/** Jalankan fn(conn) dalam satu transaksi; rollback otomatis bila fn melempar error. */
export async function transaksi(fn) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const hasil = await fn(conn);
    await conn.commit();
    return hasil;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}
