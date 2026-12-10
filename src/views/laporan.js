// Tampilan laporan dokumen bersama (Pengadaan & Penjualan).
import { layout, tabel, kartu, raw } from './layout.js';
import { esc, rupiah } from '../lib/util.js';

export function halamanLaporan({ judul, aksi, labelKontak, linkDetail }, d) {
  const form = `<form class="baris" method="get" action="${aksi}">
<label>Dari<input type="date" name="dari" value="${esc(d.periode.dari)}"></label>
<label>Sampai<input type="date" name="sampai" value="${esc(d.periode.sampai)}"></label>
<button>Tampilkan</button></form>`;
  const r = d.ringkasan;
  const lain = Object.entries(d.dokumenLain).map(([j, n]) => `${j}: ${n}`).join(', ') || '-';
  const isi = `${form}
${kartu('Jumlah dokumen', r.jumlahDokumen)}${kartu('Total', rupiah(r.total))}${kartu('Sisa tagihan', rupiah(r.sisaTagihan))}
${r.tanpaTagihan ? `<p class="kosong">${r.tanpaTagihan} dokumen belum memiliki Tagihan di database.</p>` : ''}
<p class="kosong">Dokumen lain pada periode (tidak dihitung sebagai nilai): ${esc(lain)}</p>
<h2>Daftar ${esc(d.jenisNilai)}</h2>
${tabel([
    { h: 'Nomor', v: (x) => (linkDetail ? raw(`<a href="${linkDetail}/${encodeURIComponent(x.id)}">${esc(x.nomor ?? x.id)}</a>`) : x.nomor ?? x.id) },
    { h: 'Tanggal', v: (x) => x.tanggal },
    { h: labelKontak, v: (x) => x.namaKontak },
    { h: 'Total', kanan: true, v: (x) => rupiah(x.total) },
    { h: 'Status tagihan', v: (x) => x.statusTagihan },
    { h: 'Sisa', kanan: true, v: (x) => (x.sisa == null ? '-' : rupiah(x.sisa)) },
  ], d.daftar)}
<h2>Per ${esc(labelKontak)}</h2>
${tabel([
    { h: labelKontak, v: (x) => x.nama }, { h: 'Dokumen', kanan: true, v: (x) => x.jumlahDokumen },
    { h: 'Total', kanan: true, v: (x) => rupiah(x.total) },
  ], d.perKontak)}
<h2>Per Produk</h2>
${tabel([
    { h: 'Produk', v: (x) => x.nama }, { h: 'Kuantitas', kanan: true, v: (x) => `${x.kuantitas} ${x.satuan}` },
    { h: 'Nilai', kanan: true, v: (x) => rupiah(x.nilai) },
  ], d.perProduk)}`;
  return layout(judul, isi);
}
