// ═══ PROGRAM 1 · LABA RUGI — SEGMEN VIEW ═══
import { layout, tabel, opsi } from '../../views/layout.js';
import { esc, rupiah } from '../../lib/util.js';
import { appPath } from '../../lib/app-path.js';

const kolomBeban = [
  { h: 'Kode', v: (b) => b.kode }, { h: 'Akun beban', v: (b) => b.nama },
  { h: 'Total', kanan: true, v: (b) => rupiah(b.total) },
];

export function halamanLabaRugi(h) {
  const form = `<form class="baris" method="get" action="${appPath('/laba-rugi')}">
<label>Tingkat<select name="tingkat">${opsi(['harian', 'bulanan', 'tahunan'], h.tingkat)}</select></label>
<label>Nilai (YYYY-MM-DD / YYYY-MM / YYYY)<input name="nilai" value="${esc(h.kunci)}"></label>
<button>Hitung</button></form>`;
  const baris = [['Pendapatan penjualan', h.pendapatan], ['Pembelian / HPP', h.pembelian],
    ['Laba kotor', h.labaKotor], ['Total beban', h.totalBeban], ['LABA BERSIH', h.labaBersih]];
  const kuartal = h.kuartal ? `<h2>Per Kuartal</h2>${tabelKuartal(h.kuartal)}` : '';
  return layout(`Laba Rugi (${h.tingkat})`, `${form}
<p>Periode <b>${esc(h.periode.dari)}</b> s.d. <b>${esc(h.periode.sampai)}</b> ·
${h.jumlahDokumen.penjualan} dokumen penjualan, ${h.jumlahDokumen.pembelian} dokumen pembelian</p>
${tabel([{ h: 'Komponen', v: (r) => r[0] }, { h: 'Jumlah', kanan: true, v: (r) => rupiah(r[1]) }], baris)}
<h2>Rincian Beban</h2>${tabel(kolomBeban, h.rincianBeban, 'Belum ada beban tercatat di TransaksiKas.')}${kuartal}`);
}

function tabelKuartal(kuartal) {
  return tabel([
    { h: 'Kuartal', v: (q) => q.kuartal }, { h: 'Pendapatan', kanan: true, v: (q) => rupiah(q.pendapatan) },
    { h: 'Pembelian', kanan: true, v: (q) => rupiah(q.pembelian) }, { h: 'Laba kotor', kanan: true, v: (q) => rupiah(q.labaKotor) },
    { h: 'Beban', kanan: true, v: (q) => rupiah(q.totalBeban) }, { h: 'Laba bersih', kanan: true, v: (q) => rupiah(q.labaBersih) },
  ], kuartal);
}

export function halamanDashboard({ tahun, kuartal, total }) {
  const form = `<form class="baris" method="get" action="${appPath('/laba-rugi/kuartal')}">
<label>Tahun<input name="tahun" value="${esc(tahun)}" size="6"></label><button>Tampilkan</button></form>`;
  return layout(`Dashboard Kuartal ${tahun}`, `${form}${tabelKuartal([...kuartal, { kuartal: 'TOTAL', ...total }])}
<p class="kosong">Bulan yang sudah lewat dibaca dari Archive; tambahkan ?paksa=1 untuk menghitung ulang.</p>`);
}

export function halamanSemester(h) {
  const baris = [
    ['Pendapatan penjualan', h.pendapatan],
    ['Pembelian / HPP', h.pembelian],
    ['Laba kotor', h.labaKotor],
    ['Total beban', h.totalBeban],
    ['Laba bersih', h.labaBersih],
  ];
  return layout(`Ringkasan Semester ${h.semester} (${h.tahun})`, `
<p>Periode <b>${esc(h.periode.dari)}</b> s.d. <b>${esc(h.periode.sampai)}</b>.</p>
${tabel([{ h: 'Komponen', v: (r) => r[0] }, { h: 'Jumlah', kanan: true, v: (r) => rupiah(r[1]) }], baris)}
<h2>Ringkasan Bulanan</h2>
${tabel([
    { h: 'Bulan', v: (m) => m.kunci },
    { h: 'Pendapatan', kanan: true, v: (m) => rupiah(m.pendapatan) },
    { h: 'Pembelian', kanan: true, v: (m) => rupiah(m.pembelian) },
    { h: 'Laba bersih', kanan: true, v: (m) => rupiah(m.labaBersih) },
  ], h.bulanan)}
<p class="kosong">Semester 1 mencakup Januari–Juni; Semester 2 mencakup Juli–Desember.</p>`);
}
