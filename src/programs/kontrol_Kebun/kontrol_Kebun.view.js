import { esc } from '../../lib/util.js';

const formatAngka = (angka) => (angka === null || angka === undefined ? '-' : esc(angka));

export function halamanDaftarPohon(hasil) {
  const rows = hasil.pohon.map((pohon) => `
    <tr>
      <td>${esc(pohon.id)}</td>
      <td>${esc(pohon.nama_varietas)}</td>
      <td>${esc(pohon.status)}</td>
      <td>${formatAngka(pohon.tinggi)}</td>
      <td>${formatAngka(pohon.ph)}</td>
    </tr>`).join('');
  return `<!doctype html><html lang="id"><meta charset="utf-8"><title>Data Pohon</title>
    <body><h1>Data Pohon</h1><p>Total pohon: ${hasil.ringkasan.total}</p>
    <table><thead><tr><th>ID</th><th>Varietas</th><th>Status</th><th>Tinggi (m)</th><th>pH</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="5">Belum ada data pohon.</td></tr>'}</tbody></table></body></html>`;
}
