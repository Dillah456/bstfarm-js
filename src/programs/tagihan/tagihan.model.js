// ═══ PROGRAM 3 · TAGIHAN & PELUNASAN — SEGMEN MODEL ═══
//
// ┌─ [SYNC-DB] DATA YANG PERLU DISINGKRON KE DATABASE ───────────────────────
// │ Tagihan dan TransaksiKas adalah entitas SQL; dokumen sumbernya ada di Archive JSON.
// │
// │ 1. Dokumen JSON -> Tagihan. Dokumen PENJUALAN/PENAGIHAN atau PEMBELIAN/FAKTUR berstatus
// │    FINAL belum otomatis punya Tagihan. [SYNC-DB] Panggil buatDariDokumen() setiap dokumen
// │    menjadi FINAL (jangan lupa: hanya satu Tagihan per dokumen, dijaga UNIQUE dokumenId).
// │ 2. Tagihan.dokumenId kini merujuk id dokumen di JSON, BUKAN FK ke tabel Dokumen.
// │    [SYNC-DB] Kolom bertipe VARCHAR (lihat sql/schema.sql). Database tidak bisa menjaga
// │    integritasnya; validasi dilakukan di kode ini.
// │ 3. Tagihan.kontakId harus ada di tabel Kontak (tipe PELANGGAN untuk piutang, SUPPLIER untuk
// │    hutang) -> [SYNC-DB] kontak harus sudah dibuat sebelum dokumen difinalkan.
// │ 4. Pelunasan -> TransaksiKas (arah MASUK untuk piutang, KELUAR untuk hutang) dan
// │    Tagihan.sisa/status diperbarui dalam SATU transaksi database.
// │ 5. TransaksiKas.akunCOAId = akun kas/bank tempat uang masuk/keluar (AkunCOA harus ada).
// │ 6. Status pembayaran pada dokumen JSON (mis. field statusBayar / referensi di MOC) BELUM
// │    diperbarui setelah pelunasan. [SYNC-DB] Tulis balik ke file arsip dokumen terkait bila
// │    laporan JSON perlu menampilkan status lunas tanpa join ke SQL.
// │ 7. Tidak ada kolom tipe HUTANG/PIUTANG di Tagihan; jenis diturunkan dari Kontak.tipe.
// │    [SYNC-DB] Bila satu kontak bisa jadi pelanggan sekaligus supplier, tambahkan kolom jenis.
// │ 8. Retur/pembatalan dokumen setelah Tagihan terbit belum menyesuaikan Tagihan.jumlah
// │    -> [SYNC-DB] perlu proses koreksi (jangan UPDATE manual tanpa TransaksiKas penyeimbang).
// └──────────────────────────────────────────────────────────────────────────
import * as arsip from '../../lib/arsip.js';
import { query, transaksi } from '../../lib/db.js';
import { JENIS_NILAI, STATUS_SAH } from '../../config.js';
import { ErrorInput, ErrorTidakDitemukan, angka, nominal, tanggalValid, bulat, totalDokumen, hariIni, selisihHari } from '../../lib/util.js';

export const STATUS = ['BELUM_LUNAS', 'LUNAS_SEBAGIAN', 'LUNAS'];
const JENIS_DARI_KONTAK = {
  PELANGGAN: { jenis: 'PIUTANG', arah: 'MASUK' },
  SUPPLIER: { jenis: 'HUTANG', arah: 'KELUAR' },
};
const TIPE_KONTAK = { PENJUALAN: 'PELANGGAN', PEMBELIAN: 'SUPPLIER' };

const turunkan = (t) => {
  const j = JENIS_DARI_KONTAK[t.tipeKontak] ?? { jenis: 'LAINNYA', arah: null };
  const terlambat = t.sisa > 0 ? Math.max(0, selisihHari(t.jatuh_tempo, hariIni())) : 0;
  return { ...t, jenis: j.jenis, arahKas: j.arah, hariTerlambat: terlambat };
};

export async function daftarTagihan({ status, jenis } = {}) {
  const where = [];
  const params = [];
  if (status) {
    if (!STATUS.includes(status)) throw new ErrorInput(`status harus salah satu dari ${STATUS.join(', ')}`);
    where.push('t.status = ?'); params.push(status);
  }
  if (jenis) {
    const tipe = { PIUTANG: 'PELANGGAN', HUTANG: 'SUPPLIER' }[jenis];
    if (!tipe) throw new ErrorInput('jenis harus PIUTANG atau HUTANG');
    where.push('k.tipe = ?'); params.push(tipe);
  }
  const rows = await query(
    `SELECT t.id, t.dokumenId, t.kontakId, k.nama AS namaKontak, k.tipe AS tipeKontak,
            t.jumlah, t.sisa, t.jatuh_tempo, t.status
       FROM Tagihan t JOIN Kontak k ON k.id = t.kontakId
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
      ORDER BY t.jatuh_tempo, t.id`,
    params,
  );
  const tagihan = rows.map(turunkan);
  return { filter: { status: status ?? null, jenis: jenis ?? null }, tagihan, umur: ringkasanUmur(tagihan) };
}

/** Umur piutang/hutang berdasarkan jatuh tempo (hanya sisa > 0). */
function ringkasanUmur(tagihan) {
  const kosong = () => ({ belumJatuhTempo: 0, '1-30': 0, '31-60': 0, '61-90': 0, '>90': 0, total: 0 });
  const hasil = { PIUTANG: kosong(), HUTANG: kosong() };
  for (const t of tagihan) {
    const b = hasil[t.jenis];
    if (!b || !(t.sisa > 0)) continue;
    const h = t.hariTerlambat;
    const kunci = h === 0 ? 'belumJatuhTempo' : h <= 30 ? '1-30' : h <= 60 ? '31-60' : h <= 90 ? '61-90' : '>90';
    b[kunci] = bulat(b[kunci] + t.sisa);
    b.total = bulat(b.total + t.sisa);
  }
  return hasil;
}

export async function detailTagihan(idMentah) {
  const id = angka(idMentah);
  const [t] = await query(
    `SELECT t.id, t.dokumenId, t.kontakId, k.nama AS namaKontak, k.tipe AS tipeKontak,
            t.jumlah, t.sisa, t.jatuh_tempo, t.status
       FROM Tagihan t JOIN Kontak k ON k.id = t.kontakId WHERE t.id = ?`, [id]);
  if (!t) throw new ErrorTidakDitemukan(`Tagihan #${id} tidak ditemukan`);
  const pembayaran = await query(
    `SELECT x.id, x.tanggal, x.arah, x.jumlah, x.akunCOAId, a.kode AS kodeAkun, a.nama AS namaAkun
       FROM TransaksiKas x JOIN AkunCOA a ON a.id = x.akunCOAId
      WHERE x.tagihanId = ? ORDER BY x.tanggal, x.id`, [id]);
  return { ...turunkan(t), pembayaran };
}

/** Terbitkan Tagihan dari dokumen JSON yang sudah FINAL. */
export async function buatDariDokumen(dokumenId) {
  const id = String(dokumenId ?? '').trim();
  if (!id) throw new ErrorInput('dokumenId wajib diisi');
  const dok = await arsip.cariDokumen(id);
  if (!dok) throw new ErrorTidakDitemukan(`Dokumen ${id} tidak ada di Archive`);
  if (dok.jenis !== JENIS_NILAI[dok.arah] || dok.status !== STATUS_SAH)
    throw new ErrorInput(`Hanya dokumen ${JENIS_NILAI.PENJUALAN} (penjualan) atau ${JENIS_NILAI.PEMBELIAN} (pembelian) berstatus ${STATUS_SAH} yang dapat ditagih`);
  const jumlah = totalDokumen(dok);
  if (jumlah <= 0) throw new ErrorInput('total dokumen harus lebih dari 0');
  const jatuhTempo = tanggalValid(dok.jatuhTempo, 'jatuhTempo dokumen');

  const [kontak] = await query('SELECT id, tipe FROM Kontak WHERE id = ?', [dok.kontakId]);
  if (!kontak) throw new ErrorInput(`Kontak #${dok.kontakId} belum ada di database`);
  if (kontak.tipe !== TIPE_KONTAK[dok.arah]) throw new ErrorInput(`Kontak harus bertipe ${TIPE_KONTAK[dok.arah]}`);

  try {
    // [SYNC-DB] INSERT Tagihan (dokumenId, kontakId, jumlah, sisa = jumlah, jatuh_tempo, status BELUM_LUNAS).
    const r = await query(
      `INSERT INTO Tagihan (dokumenId, kontakId, jumlah, sisa, jatuh_tempo, status)
       VALUES (?, ?, ?, ?, ?, 'BELUM_LUNAS')`,
      [dok.id, dok.kontakId, jumlah, jumlah, jatuhTempo],
    );
    return { id: r.insertId, dokumenId: dok.id, kontakId: dok.kontakId, jumlah, sisa: jumlah, jatuh_tempo: jatuhTempo, status: 'BELUM_LUNAS' };
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') throw new ErrorInput(`Dokumen ${id} sudah memiliki Tagihan`);
    throw e;
  }
}

/** Catat pelunasan (penuh/sebagian) — atomik: TransaksiKas + Tagihan dalam satu transaksi. */
export async function catatPelunasan(idMentah, input) {
  const id = angka(idMentah);
  const jumlah = nominal(input.jumlah, 'jumlah');
  const akunCOAId = angka(input.akunCOAId, 'akunCOAId');
  const tanggal = input.tanggal ? tanggalValid(input.tanggal) : hariIni();

  return transaksi(async (conn) => {
    const [[t]] = await conn.query(
      `SELECT t.id, t.jumlah, t.sisa, t.status, k.tipe AS tipeKontak
         FROM Tagihan t JOIN Kontak k ON k.id = t.kontakId WHERE t.id = ? FOR UPDATE`, [id]);
    if (!t) throw new ErrorTidakDitemukan(`Tagihan #${id} tidak ditemukan`);
    const arah = JENIS_DARI_KONTAK[t.tipeKontak]?.arah;
    if (!arah) throw new ErrorInput(`Tipe kontak ${t.tipeKontak} tidak dapat dilunasi lewat kas`);
    if (t.status === 'LUNAS') throw new ErrorInput('Tagihan sudah lunas');
    if (jumlah > t.sisa) throw new ErrorInput(`Pembayaran melebihi sisa tagihan (${t.sisa})`);
    const [[akun]] = await conn.query('SELECT id FROM AkunCOA WHERE id = ?', [akunCOAId]);
    if (!akun) throw new ErrorInput(`AkunCOA #${akunCOAId} tidak ditemukan`);

    const sisaBaru = bulat(t.sisa - jumlah);
    const statusBaru = sisaBaru === 0 ? 'LUNAS' : 'LUNAS_SEBAGIAN';
    // [SYNC-DB] INSERT TransaksiKas + UPDATE Tagihan(sisa, status) — wajib sepasang (satu transaksi).
    const [ins] = await conn.query(
      'INSERT INTO TransaksiKas (tagihanId, akunCOAId, arah, jumlah, tanggal) VALUES (?, ?, ?, ?, ?)',
      [id, akunCOAId, arah, jumlah, tanggal]);
    await conn.query('UPDATE Tagihan SET sisa = ?, status = ? WHERE id = ?', [sisaBaru, statusBaru, id]);
    return { tagihanId: id, transaksiKasId: ins.insertId, arah, dibayar: jumlah, sisa: sisaBaru, status: statusBaru };
  });
}
