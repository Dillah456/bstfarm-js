// ═══ PROGRAM 6 · DETAIL PENJUALAN — SEGMEN VIEW ═══
import { layout, tabel, kartu, raw } from '../../views/layout.js';
import { esc, rupiah } from '../../lib/util.js';
import { appPath } from '../../lib/app-path.js';

const tautan = (d) => raw(`<a href="${appPath(`/penjualan/detail/${encodeURIComponent(d.id)}`)}">${esc(d.nomor ?? d.id)}</a>`);
const kolomDok = [
  { h: 'Nomor', v: tautan }, { h: 'Jenis', v: (d) => d.jenis }, { h: 'Tanggal', v: (d) => d.tanggal },
  { h: 'Status', v: (d) => d.status }, { h: 'Total', kanan: true, v: (d) => rupiah(d.total) },
];

export function halamanDetail(d) {
  const { dokumen: k, items, ringkasan: r, lampiran, rantai, tagihan } = d;
  const isiTagihan = tagihan
    ? `${kartu('Tagihan', `#${tagihan.id}`)}${kartu('Sisa', rupiah(tagihan.sisa))}${kartu('Status', tagihan.status)}${kartu('Jatuh tempo', tagihan.jatuh_tempo)}
${tabel([{ h: 'Tanggal', v: (p) => p.tanggal }, { h: 'Arah', v: (p) => p.arah }, { h: 'Jumlah', kanan: true, v: (p) => rupiah(p.jumlah) }],
      tagihan.pembayaran, 'Belum ada pembayaran.')}`
    : '<p class="kosong">Belum ada Tagihan di database untuk dokumen ini.</p>';
  return layout(`Detail Penjualan ${k.nomor ?? k.id}`, `
${kartu('Jenis', k.jenis)}${kartu('Tanggal', k.tanggal)}${kartu('Status', k.status)}${kartu('Pelanggan', k.pelanggan.nama)}${kartu('Jatuh tempo', k.jatuhTempo ?? '-')}
<h2>Item</h2>
${tabel([
    { h: 'Barang', v: (i) => i.namaBarang }, { h: 'Deskripsi', v: (i) => i.deskripsi ?? '' },
    { h: 'Kuantitas', kanan: true, v: (i) => `${i.kuantitas} ${i.satuan}` }, { h: 'Harga', kanan: true, v: (i) => rupiah(i.harga) },
    { h: 'Diskon', kanan: true, v: (i) => rupiah(i.diskon ?? 0) }, { h: 'Total', kanan: true, v: (i) => rupiah(i.total) },
  ], items)}
<p class="kanan">Subtotal ${rupiah(r.subtotal)} · Diskon ${rupiah(r.diskon)} · <b>Total ${rupiah(r.total)}</b></p>
<h2>Tagihan &amp; Pembayaran</h2>${isiTagihan}
<h2>Rantai Dokumen</h2>
${rantai.siklus ? '<p class="kosong">Peringatan: terdeteksi siklus pada parentDokumenId.</p>' : ''}
<h3>Induk</h3>${tabel(kolomDok, rantai.induk, 'Tidak ada dokumen induk.')}
<h3>Turunan</h3>${tabel(kolomDok, rantai.turunan, 'Tidak ada dokumen turunan.')}
<h2>Lampiran</h2>
${tabel([{ h: 'Berkas', v: (l) => l.fileName }, { h: 'Path', v: (l) => l.path }, { h: 'Ukuran (byte)', kanan: true, v: (l) => l.fileSize },
    { h: 'Waktu', v: (l) => l.timestamp }], lampiran, 'Tidak ada lampiran.')}
<p><a href="${appPath('/penjualan')}">Kembali ke Laporan Penjualan</a></p>`);
}
