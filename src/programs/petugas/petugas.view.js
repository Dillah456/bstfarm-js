import { esc } from '../../lib/util.js';

export function halamanTugas(hasil) {
  const baris = hasil.tugas.map((tugas) => `
    <tr>
      <td>${esc(tugas.tanggal)}</td>
      <td>${esc(tugas.jamMulai)}–${esc(tugas.jamSelesai)}</td>
      <td>${esc(tugas.kegiatan)}</td>
      <td>${esc(tugas.blok || '-')}</td>
      <td>${esc(tugas.petugas)}</td>
      <td>${esc(tugas.status)}</td>
    </tr>`).join('');
  return `<!doctype html><html lang="id"><meta charset="utf-8"><title>Jadwal dan Tugas</title>
    <body><h1>Jadwal dan Tugas</h1><p>Total: ${hasil.ringkasan.total}</p>
    <table><thead><tr><th>Tanggal</th><th>Waktu</th><th>Kegiatan</th><th>Blok</th><th>Petugas</th><th>Status</th></tr></thead>
    <tbody>${baris || '<tr><td colspan="6">Belum ada tugas terjadwal.</td></tr>'}</tbody></table></body></html>`;
}
