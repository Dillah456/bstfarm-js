import { esc } from '../lib/util.js';
import { appPath } from '../lib/app-path.js';

class Raw { constructor(s) { this.s = s; } }
/** Tandai string HTML yang sudah aman agar tidak di-escape lagi. */
export const raw = (s) => new Raw(s);
const sel = (v) => (v instanceof Raw ? v.s : esc(v));

const MENU = [
  ['/laba-rugi/kuartal', 'Dashboard'], ['/laba-rugi', 'Laba Rugi'], ['/aset', 'Aset'],
  ['/tagihan', 'Tagihan'], ['/pengadaan', 'Pengadaan'], ['/penjualan', 'Penjualan'],
];

const CSS = `body{font:14px/1.5 system-ui,sans-serif;margin:0;color:#1f2937;background:#f8fafc}
nav{background:#14532d;padding:.6rem 1rem;display:flex;gap:1rem;flex-wrap:wrap}nav a{color:#fff;text-decoration:none}
main{max-width:1100px;margin:1rem auto;padding:0 1rem}h1{font-size:1.4rem}h2{font-size:1.1rem;margin-top:1.6rem}
.gulir{overflow-x:auto}table{border-collapse:collapse;width:100%;background:#fff}
th,td{border:1px solid #e5e7eb;padding:.4rem .6rem;text-align:left}th{background:#f1f5f9}.kanan{text-align:right}
form.baris{display:flex;gap:.5rem;flex-wrap:wrap;align-items:end;margin:.6rem 0}
label{display:flex;flex-direction:column;font-size:12px;gap:2px}input,select,button{padding:.35rem .5rem;font:inherit}
button{cursor:pointer}.kosong{color:#6b7280}.lencana{background:#e5e7eb;border-radius:4px;padding:0 .4rem}
.kartu{display:inline-block;background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:.5rem 1rem;margin:0 .5rem .5rem 0}`;

export const layout = (judul, isi) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(judul)} - Akuntansi Kebun</title>
<style>${CSS}</style></head><body><nav>${MENU.map(([h, t]) => `<a href="${appPath(h)}">${t}</a>`).join('')}</nav>
<main><h1>${esc(judul)}</h1>${isi}</main></body></html>`;

/** kolom: [{ h: 'Judul', kanan?: true, v: (baris) => teks | raw(html) }] */
export function tabel(kolom, baris, kosong = 'Tidak ada data.') {
  if (!baris.length) return `<p class="kosong">${esc(kosong)}</p>`;
  const kls = (k) => (k.kanan ? ' class="kanan"' : '');
  return `<div class="gulir"><table><thead><tr>${kolom.map((k) => `<th${kls(k)}>${esc(k.h)}</th>`).join('')}</tr></thead>
<tbody>${baris.map((b) => `<tr>${kolom.map((k) => `<td${kls(k)}>${sel(k.v(b))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export const kartu = (label, nilai) => `<div class="kartu"><div>${esc(label)}</div><b>${esc(nilai)}</b></div>`;
export const opsi = (daftar, terpilih) =>
  daftar.map((o) => `<option value="${esc(o)}"${o === terpilih ? ' selected' : ''}>${esc(o)}</option>`).join('');
