// ═══ PROGRAM 2 · MANAJEMEN ASET — SEGMEN MODEL ═══
//
// ┌─ [SYNC-DB] DATA YANG PERLU DISINGKRON KE DATABASE ───────────────────────
// │ Aset adalah entitas SQL; semua perubahan program ini langsung ke tabel Aset. Yang masih
// │ perlu disingkronkan dengan bagian lain:
// │
// │ 1. Aset.nilai_perolehan  <- harus sama dengan nilai dokumen FAKTUR PEMBELIAN (JSON) yang
// │    membeli aset itu. [SYNC-DB] Simpan id dokumen sumbernya (kolom belum ada di ERD,
// │    mis. Aset.dokumenId VARCHAR) agar bisa ditelusuri.
// │ 2. Aset.akunCOAId        <- harus akun COA golongan 'Aset' (divalidasi di tambahAset).
// │ 3. Pembayaran pembelian aset -> [SYNC-DB] Tagihan (hutang) + TransaksiKas KELUAR.
// │ 4. Pelepasan aset (lepasAset) hanya mengubah kondisi = 'DILEPAS'. [SYNC-DB] Yang BELUM
// │    tersimpan di DB (ERD tidak punya kolomnya): tanggal_lepas, nilai_jual, laba/rugi
// │    pelepasan, dan TransaksiKas MASUK dari hasil penjualan aset.
// │ 5. Penyusutan (akumulasi + nilai buku) belum ada. [SYNC-DB] Bila dipakai, perlu kolom/tabel
// │    penyusutan dan beban penyusutan ke TransaksiKas/AkunCOA agar masuk Program Laba Rugi.
// │ 6. Aset.kondisi: nilai enum diusulkan BAIK, PERLU_PERBAIKAN, RUSAK, DILEPAS
// │    [PERLU KONFIRMASI]; samakan dengan ENUM di sql/schema.sql.
// │ 7. Perubahan kondisi tidak punya riwayat -> [SYNC-DB] bila perlu jejak audit, tambahkan
// │    tabel riwayat aset.
// └──────────────────────────────────────────────────────────────────────────
import { query } from '../../lib/db.js';
import { ErrorInput, ErrorTidakDitemukan, angka, nominal, teks, tanggalValid, bulat } from '../../lib/util.js';

export const KONDISI = ['BAIK', 'PERLU_PERBAIKAN', 'RUSAK', 'DILEPAS'];

function cekKondisi(k) {
  if (!KONDISI.includes(k)) throw new ErrorInput(`kondisi harus salah satu dari ${KONDISI.join(', ')}`);
  return k;
}

export async function daftarAset({ kondisi } = {}) {
  if (kondisi) cekKondisi(kondisi);
  const [aset, ringkasanRows] = await Promise.all([
    query(
      `SELECT s.id, s.akunCOAId, a.kode AS kodeAkun, a.nama AS namaAkun, s.nama,
              s.nilai_perolehan, s.tanggal_perolehan, s.kondisi
         FROM Aset s JOIN AkunCOA a ON a.id = s.akunCOAId
        ${kondisi ? 'WHERE s.kondisi = ?' : ''}
        ORDER BY s.tanggal_perolehan DESC, s.id DESC`,
      kondisi ? [kondisi] : [],
    ),
    query('SELECT kondisi, COUNT(*) AS jumlah, SUM(nilai_perolehan) AS nilai FROM Aset GROUP BY kondisi'),
  ]);
  const perKondisi = ringkasanRows.map((r) => ({ kondisi: r.kondisi, jumlah: r.jumlah, nilai: bulat(r.nilai) }));
  const aktif = perKondisi.filter((r) => r.kondisi !== 'DILEPAS');
  return {
    filter: kondisi ?? null,
    aset,
    ringkasan: {
      jumlahAktif: aktif.reduce((a, r) => a + r.jumlah, 0),
      nilaiPerolehanAktif: bulat(aktif.reduce((a, r) => a + r.nilai, 0)),
      perKondisi,
    },
  };
}

export async function tambahAset(input) {
  const data = {
    akunCOAId: angka(input.akunCOAId, 'akunCOAId'),
    nama: teks(input.nama, 'nama'),
    nilai_perolehan: nominal(input.nilai_perolehan, 'nilai_perolehan'),
    tanggal_perolehan: tanggalValid(input.tanggal_perolehan, 'tanggal_perolehan'),
    kondisi: cekKondisi(input.kondisi || 'BAIK'),
  };
  if (data.kondisi === 'DILEPAS') throw new ErrorInput('aset baru tidak boleh berkondisi DILEPAS');
  const [akun] = await query('SELECT id, golongan FROM AkunCOA WHERE id = ?', [data.akunCOAId]);
  if (!akun) throw new ErrorInput(`AkunCOA #${data.akunCOAId} tidak ditemukan`);
  if (akun.golongan !== 'Aset') throw new ErrorInput("akun harus bergolongan 'Aset'");
  // [SYNC-DB] INSERT ke Aset. Catat dokumen sumber & Tagihan/TransaksiKas pembelian (lihat catatan 1 & 3).
  const r = await query(
    'INSERT INTO Aset (akunCOAId, nama, nilai_perolehan, tanggal_perolehan, kondisi) VALUES (?, ?, ?, ?, ?)',
    [data.akunCOAId, data.nama, data.nilai_perolehan, data.tanggal_perolehan, data.kondisi],
  );
  return { id: r.insertId, ...data };
}

async function pastikanAda(id) {
  const [a] = await query('SELECT id, kondisi FROM Aset WHERE id = ?', [id]);
  if (!a) throw new ErrorTidakDitemukan(`Aset #${id} tidak ditemukan`);
  return a;
}

export async function ubahKondisi(idMentah, kondisiMentah) {
  const id = angka(idMentah);
  const kondisi = cekKondisi(kondisiMentah);
  if (kondisi === 'DILEPAS') throw new ErrorInput('gunakan lepasAset untuk melepas aset');
  // [SYNC-DB] UPDATE Aset.kondisi (riwayat perubahan belum tersimpan; lihat catatan 7).
  const r = await query("UPDATE Aset SET kondisi = ? WHERE id = ? AND kondisi <> 'DILEPAS'", [kondisi, id]);
  if (!r.affectedRows) {
    const a = await pastikanAda(id);
    throw new ErrorInput(`Aset #${id} sudah ${a.kondisi}, kondisi tidak dapat diubah`);
  }
  return { id, kondisi };
}

export async function lepasAset(idMentah) {
  const id = angka(idMentah);
  // [SYNC-DB] Hanya Aset.kondisi yang tersimpan. Tanggal lepas, nilai jual, laba/rugi pelepasan
  // dan TransaksiKas MASUK belum punya kolom/baris di DB (lihat catatan 4).
  const r = await query("UPDATE Aset SET kondisi = 'DILEPAS' WHERE id = ? AND kondisi <> 'DILEPAS'", [id]);
  if (!r.affectedRows) {
    await pastikanAda(id);
    throw new ErrorInput(`Aset #${id} sudah dilepas`);
  }
  return { id, kondisi: 'DILEPAS' };
}
