// ═══ PROGRAM 2 · MANAJEMEN ASET — SEGMEN VIEW ═══
import { layout, tabel, kartu, opsi, raw } from '../../views/layout.js';
import { esc, rupiah } from '../../lib/util.js';
import { appPath } from '../../lib/app-path.js';
import { KONDISI } from './aset.model.js';

export function halamanAset({ filter, aset, ringkasan }) {
  const formFilter = `<form class="baris" method="get" action="${appPath('/aset')}">
<label>Kondisi<select name="kondisi"><option value="">(semua)</option>${opsi(KONDISI, filter)}</select></label><button>Filter</button></form>`;
  const formTambah = `<h2>Tambah Aset</h2><form class="baris" method="post" action="${appPath('/aset')}">
<label>ID akun COA (golongan Aset)<input name="akunCOAId" type="number" min="1" required></label>
<label>Nama<input name="nama" required></label>
<label>Nilai perolehan<input name="nilai_perolehan" type="number" min="0.01" step="0.01" required></label>
<label>Tanggal perolehan<input name="tanggal_perolehan" type="date" required></label>
<label>Kondisi<select name="kondisi">${opsi(KONDISI.filter((k) => k !== 'DILEPAS'), 'BAIK')}</select></label>
<button>Simpan</button></form>`;
  const aksi = (a) => (a.kondisi === 'DILEPAS' ? '-' : raw(`
<form class="baris" method="post" action="${appPath(`/aset/${a.id}/kondisi`)}" style="margin:0;display:inline-flex">
<select name="kondisi">${opsi(KONDISI.filter((k) => k !== 'DILEPAS'), a.kondisi)}</select><button>Ubah</button></form>
<form method="post" action="${appPath(`/aset/${a.id}/lepas`)}" style="display:inline"><button>Lepas</button></form>`));
  return layout('Manajemen Aset', `${formFilter}
${kartu('Aset aktif', ringkasan.jumlahAktif)}${kartu('Nilai perolehan aktif', rupiah(ringkasan.nilaiPerolehanAktif))}
${ringkasan.perKondisi.map((k) => kartu(k.kondisi, `${k.jumlah} · ${rupiah(k.nilai)}`)).join('')}
${tabel([
    { h: 'ID', v: (a) => a.id }, { h: 'Nama', v: (a) => a.nama },
    { h: 'Akun', v: (a) => `${a.kodeAkun} ${a.namaAkun}` }, { h: 'Tgl perolehan', v: (a) => a.tanggal_perolehan },
    { h: 'Nilai perolehan', kanan: true, v: (a) => rupiah(a.nilai_perolehan) },
    { h: 'Kondisi', v: (a) => raw(`<span class="lencana">${esc(a.kondisi)}</span>`) }, { h: 'Aksi', v: aksi },
  ], aset)}${formTambah}`);
}
