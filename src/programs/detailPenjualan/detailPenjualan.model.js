// ═══ PROGRAM 6 · DETAIL PENJUALAN — SEGMEN MODEL ═══
//
// ┌─ [SYNC-DB] DATA YANG PERLU DISINGKRON KE DATABASE ───────────────────────
// │ Satu dokumen penjualan (JSON) dilengkapi data SQL dan MOC.
// │
// │ 1. Dokumen.kontakId -> Kontak (PELANGGAN). [SYNC-DB] Pelanggan harus ada di DB.
// │ 2. DokumenItem.barangId -> Barang. [SYNC-DB] Barang harus ada di DB (nama + satuan).
// │ 3. Tagihan (SQL, lewat dokumenId) + pembayaran TransaksiKas. [SYNC-DB] Bila dokumen sudah
// │    FINAL tetapi Tagihan belum ada, bagian "tagihan" bernilai null -> terbitkan piutang.
// │ 4. Lampiran dibaca dari MOC_DokumenHarian.json (lampiranId). [SYNC-DB] Bila ingin lampiran
// │    muncul di query SQL juga, perlu tabel Lampiran (ERD baru) yang disinkronkan dari MOC.
// │ 5. Rantai dokumen (induk/turunan) hanya hidup di JSON (parentDokumenId); tidak ada di SQL.
// │    [SYNC-DB] Bila pengiriman diturunkan dari dokumen ini, MutasiStok KELUAR harus sudah
// │    tercatat di SQL (tidak dicek di sini).
// │ 6. Program ini hanya MEMBACA; tidak menulis ke database maupun arsip.
// └──────────────────────────────────────────────────────────────────────────
import * as arsip from '../../lib/arsip.js';
import * as master from '../../lib/master.js';
import { query } from '../../lib/db.js';
import { ErrorTidakDitemukan, totalItem, totalDokumen, bulat } from '../../lib/util.js';

const ringkas = (d) => ({ id: d.id, nomor: d.nomor, jenis: d.jenis, tanggal: d.tanggal, status: d.status, total: totalDokumen(d) });

export async function ambilDetail(id) {
  const dok = await arsip.cariDokumen(id);
  if (!dok || dok.arah !== 'PENJUALAN') throw new ErrorTidakDitemukan(`Dokumen penjualan ${id} tidak ditemukan`);

  const semua = await arsip.bacaDokumen({});
  const peta = new Map(semua.map((d) => [d.id, d]));

  // Rantai induk (penawaran -> pesanan -> ...), dijaga dari siklus.
  const induk = [];
  const lihat = new Set([dok.id]);
  let siklus = false;
  for (let cur = dok; cur.parentDokumenId;) {
    const p = peta.get(cur.parentDokumenId);
    if (!p) break;
    if (lihat.has(p.id)) { siklus = true; break; }
    lihat.add(p.id);
    induk.unshift(ringkas(p));
    cur = p;
  }
  const turunan = semua.filter((d) => d.parentDokumenId === dok.id);

  const [kontak, barang, lampiran, tagihanRows] = await Promise.all([
    master.kontakByIds([dok.kontakId]),
    master.barangByIds((dok.items ?? []).map((i) => i.barangId)),
    arsip.bacaLampiran(dok.lampiranIds ?? []),
    query('SELECT id, jumlah, sisa, jatuh_tempo, status FROM Tagihan WHERE dokumenId = ?', [dok.id]),
  ]);

  let tagihan = null;
  if (tagihanRows[0]) {
    const pembayaran = await query(
      'SELECT id, tanggal, arah, jumlah, akunCOAId FROM TransaksiKas WHERE tagihanId = ? ORDER BY tanggal, id',
      [tagihanRows[0].id]);
    tagihan = { ...tagihanRows[0], pembayaran };
  }

  const items = (dok.items ?? []).map((it) => {
    const b = barang.get(it.barangId);
    return { ...it, namaBarang: b?.nama ?? `(barang #${it.barangId} tidak ada di DB)`, satuan: b?.satuan ?? '', total: totalItem(it) };
  });
  const subtotal = bulat(items.reduce((a, i) => a + i.kuantitas * i.harga, 0));
  const diskon = bulat(items.reduce((a, i) => a + Number(i.diskon || 0), 0));

  return {
    dokumen: {
      id: dok.id, nomor: dok.nomor, jenis: dok.jenis, tanggal: dok.tanggal, status: dok.status, jatuhTempo: dok.jatuhTempo ?? null,
      pelanggan: kontak.get(dok.kontakId) ?? { id: dok.kontakId, nama: `(kontak #${dok.kontakId} tidak ada di DB)` },
    },
    items,
    ringkasan: { subtotal, diskon, total: bulat(subtotal - diskon) },
    lampiran,
    rantai: { induk, turunan: turunan.map(ringkas), pengiriman: turunan.filter((d) => d.jenis === 'PENGIRIMAN').map(ringkas), siklus },
    tagihan,
  };
}
