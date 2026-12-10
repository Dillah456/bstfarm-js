// Pembacaan data master di SQL yang dirujuk oleh dokumen JSON (kontakId, barangId, dokumenId).
import { query } from './db.js';

const peta = (rows, kunci = 'id') => new Map(rows.map((r) => [r[kunci], r]));
const unik = (arr) => [...new Set(arr.filter((x) => x != null))];

export async function kontakByIds(ids) {
  ids = unik(ids);
  if (!ids.length) return new Map();
  return peta(await query('SELECT id, nama, tipe FROM Kontak WHERE id IN (?)', [ids]));
}
export async function barangByIds(ids) {
  ids = unik(ids);
  if (!ids.length) return new Map();
  return peta(await query('SELECT id, nama, satuan FROM Barang WHERE id IN (?)', [ids]));
}
/** Tagihan menurut dokumenId (UNIQUE -> maksimal satu per dokumen). */
export async function tagihanByDokumen(dokumenIds) {
  dokumenIds = unik(dokumenIds);
  if (!dokumenIds.length) return new Map();
  return peta(
    await query('SELECT id, dokumenId, jumlah, sisa, status FROM Tagihan WHERE dokumenId IN (?)', [dokumenIds]),
    'dokumenId',
  );
}
