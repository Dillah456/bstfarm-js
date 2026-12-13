// ═══ PROGRAM 3 · TAGIHAN & PELUNASAN — SEGMEN VIEW ═══
import { layout, tabel, kartu, opsi, raw } from '../../views/layout.js';
import { esc, rupiah, hariIni } from '../../lib/util.js';
import { appPath } from '../../lib/app-path.js';
import { STATUS } from './tagihan.model.js';

const barisUmur = (umur) => Object.entries(umur).map(([jenis, b]) => ({ jenis, ...b }));

export function halamanDaftar({ filter, tagihan, umur }) {
  const formFilter = `<form class="baris" method="get" action="${appPath('/tagihan')}">
<label>Jenis<select name="jenis"><option value="">(semua)</option>${opsi(['PIUTANG', 'HUTANG'], filter.jenis)}</select></label>
<label>Status<select name="status"><option value="">(semua)</option>${opsi(STATUS, filter.status)}</select></label><button>Filter</button></form>`;
  const formDokumen = `<form class="baris" method="post" action="${appPath('/tagihan/dari-dokumen')}">
<label>ID dokumen JSON (FINAL)<input name="dokumenId" required></label><button>Terbitkan tagihan</button></form>`;
  const bayar = (t) => (t.status === 'LUNAS' ? '-' : raw(`<form class="baris" method="post" action="${appPath(`/tagihan/${t.id}/bayar`)}" style="margin:0">
<input name="akunCOAId" type="number" min="1" placeholder="ID akun kas" required style="width:7rem">
<input name="jumlah" type="number" min="0.01" step="0.01" placeholder="jumlah" value="${esc(t.sisa)}" required style="width:8rem">
<input name="tanggal" type="date" value="${hariIni()}"><button>Bayar</button></form>`));
  return layout('Tagihan & Pelunasan', `${formFilter}
<h2>Umur Tagihan (sisa &gt; 0)</h2>
${tabel([
    { h: 'Jenis', v: (b) => b.jenis }, { h: 'Belum jatuh tempo', kanan: true, v: (b) => rupiah(b.belumJatuhTempo) },
    { h: '1-30 hari', kanan: true, v: (b) => rupiah(b['1-30']) }, { h: '31-60', kanan: true, v: (b) => rupiah(b['31-60']) },
    { h: '61-90', kanan: true, v: (b) => rupiah(b['61-90']) }, { h: '>90', kanan: true, v: (b) => rupiah(b['>90']) },
    { h: 'Total', kanan: true, v: (b) => rupiah(b.total) },
  ], barisUmur(umur))}
<h2>Daftar Tagihan</h2>
${tabel([
    { h: 'ID', v: (t) => raw(`<a href="${appPath(`/tagihan/${t.id}`)}">${t.id}</a>`) }, { h: 'Jenis', v: (t) => t.jenis },
    { h: 'Dokumen', v: (t) => t.dokumenId }, { h: 'Kontak', v: (t) => t.namaKontak },
    { h: 'Jumlah', kanan: true, v: (t) => rupiah(t.jumlah) }, { h: 'Sisa', kanan: true, v: (t) => rupiah(t.sisa) },
    { h: 'Jatuh tempo', v: (t) => t.jatuh_tempo }, { h: 'Terlambat', kanan: true, v: (t) => (t.hariTerlambat ? `${t.hariTerlambat} hr` : '-') },
    { h: 'Status', v: (t) => t.status }, { h: 'Pelunasan', v: bayar },
  ], tagihan)}
<h2>Terbitkan dari Dokumen</h2>${formDokumen}`);
}

export function halamanDetail(t) {
  return layout(`Tagihan #${t.id}`, `${kartu('Jenis', t.jenis)}${kartu('Kontak', t.namaKontak)}${kartu('Jumlah', rupiah(t.jumlah))}
${kartu('Sisa', rupiah(t.sisa))}${kartu('Status', t.status)}${kartu('Jatuh tempo', t.jatuh_tempo)}
<p>Dokumen sumber: <b>${esc(t.dokumenId)}</b></p>
<h2>Riwayat Pembayaran</h2>
${tabel([
    { h: 'Tanggal', v: (p) => p.tanggal }, { h: 'Arah', v: (p) => p.arah }, { h: 'Akun', v: (p) => `${p.kodeAkun} ${p.namaAkun}` },
    { h: 'Jumlah', kanan: true, v: (p) => rupiah(p.jumlah) },
  ], t.pembayaran, 'Belum ada pembayaran.')}<p><a href="${appPath('/tagihan')}">Kembali</a></p>`);
}
