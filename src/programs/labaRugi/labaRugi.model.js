// ═══ PROGRAM 1 · LABA RUGI — SEGMEN MODEL ═══
//
// ┌─ [SYNC-DB] DATA YANG PERLU DISINGKRON KE DATABASE ───────────────────────
// │ Program ini MEMBACA SQL + JSON. Agar angka benar, data berikut harus sudah sinkron:
// │
// │ 1. Dokumen PENJUALAN (jenis PENAGIHAN, status FINAL) -> pendapatan
// │    [SYNC-DB] Tagihan (piutang) harus terbit (lihat program Tagihan: buatDariDokumen).
// │ 2. Dokumen PEMBELIAN (jenis FAKTUR, status FINAL) -> pembelian/HPP
// │    [SYNC-DB] Tagihan (hutang) harus terbit; MutasiStok MASUK + stok Barang/Inventaris naik.
// │ 3. TransaksiKas arah KELUAR pada AkunCOA golongan 'Beban' -> total beban
// │    [SYNC-DB] Setiap pengeluaran beban (gaji, listrik, dll.) WAJIB dicatat ke TransaksiKas
// │              dengan akunCOAId akun Beban; kalau tidak, laba bersih terlalu besar.
// │ 4. RiwayatGaji (status SUDAH_DIBAYAR) -> [SYNC-DB] harus dibuatkan TransaksiKas ke akun
// │    Beban Gaji; program ini TIDAK membaca RiwayatGaji secara langsung.
// │ 5. AkunCOA.golongan harus benar ('Beban'); salah golongan = salah laporan.
// │ 6. Penyusutan aset belum dihitung -> [SYNC-DB] jurnal penyusutan (bila dipakai) dicatat
// │    sebagai TransaksiKas/akun Beban agar ikut terhitung.
// │ 7. HASIL hitung (harian/bulanan/tahunan) disimpan ke Archive JSON, BUKAN ke SQL.
// │    [SYNC-DB] Bila nanti dashboard membutuhkan riwayat di SQL, sinkronkan hasil ini ke tabel
// │    ringkasan (belum ada di ERD).
// │ 8. Hasil bulan yang sudah lewat di-cache. [SYNC-DB] Bila dokumen/kas bulan lampau dikoreksi,
// │    hitung ulang dengan ?paksa=1 agar arsip sama dengan database.
// │ WASPADA: bila pelunasan penjualan juga dicatat sebagai pendapatan di TransaksiKas (akun
// │ golongan Pendapatan), jangan dijumlahkan lagi di sini -> pendapatan ganda.
// └──────────────────────────────────────────────────────────────────────────
import { query } from '../../lib/db.js';
import * as arsip from '../../lib/arsip.js';
import { JENIS_NILAI, STATUS_SAH } from '../../config.js';
import { ErrorInput, bulat, jumlahkan, totalDokumen, rentang, daftarBulan, hariIni } from '../../lib/util.js';

const PROGRAM = 'labaRugi';

/** Inti perhitungan untuk rentang tanggal [dari, sampai]. */
export async function hitungLabaRugi(dari, sampai) {
  const [penjualan, pembelian, beban] = await Promise.all([
    arsip.bacaDokumen({ dari, sampai, arah: 'PENJUALAN', jenis: JENIS_NILAI.PENJUALAN, status: STATUS_SAH }),
    arsip.bacaDokumen({ dari, sampai, arah: 'PEMBELIAN', jenis: JENIS_NILAI.PEMBELIAN, status: STATUS_SAH }),
    query(
      `SELECT a.kode, a.nama, SUM(t.jumlah) AS total
         FROM TransaksiKas t JOIN AkunCOA a ON a.id = t.akunCOAId
        WHERE a.golongan = 'Beban' AND t.arah = 'KELUAR' AND t.tanggal BETWEEN ? AND ?
        GROUP BY a.id, a.kode, a.nama ORDER BY a.kode`,
      [dari, sampai],
    ),
  ]);
  return susun({
    periode: { dari, sampai },
    pendapatan: jumlahkan(penjualan, totalDokumen),
    pembelian: jumlahkan(pembelian, totalDokumen),
    rincianBeban: beban.map((b) => ({ kode: b.kode, nama: b.nama, total: bulat(b.total) })),
    jumlahDokumen: { penjualan: penjualan.length, pembelian: pembelian.length },
  });
}

function susun({ periode, pendapatan, pembelian, rincianBeban, jumlahDokumen }) {
  const totalBeban = jumlahkan(rincianBeban, (b) => b.total);
  const labaKotor = bulat(pendapatan - pembelian);
  return { periode, pendapatan, pembelian, labaKotor, rincianBeban, totalBeban,
    labaBersih: bulat(labaKotor - totalBeban), jumlahDokumen };
}

/** Gabungkan beberapa hasil (mis. 3 bulan -> 1 kuartal). */
function gabung(daftar, periode) {
  const beban = new Map();
  for (const h of daftar) for (const b of h.rincianBeban) {
    const x = beban.get(b.kode) ?? { kode: b.kode, nama: b.nama, total: 0 };
    x.total = bulat(x.total + b.total);
    beban.set(b.kode, x);
  }
  return susun({
    periode,
    pendapatan: jumlahkan(daftar, (h) => h.pendapatan),
    pembelian: jumlahkan(daftar, (h) => h.pembelian),
    rincianBeban: [...beban.values()].sort((a, b) => a.kode.localeCompare(b.kode)),
    jumlahDokumen: {
      penjualan: daftar.reduce((a, h) => a + h.jumlahDokumen.penjualan, 0),
      pembelian: daftar.reduce((a, h) => a + h.jumlahDokumen.pembelian, 0),
    },
  });
}

// ── Proses terpisah: harian, bulanan, tahunan ───────────────────────────

/** HARIAN: selalu dihitung ulang, langsung disimpan ke Archive harian. */
export async function hitungHarian(tanggal) {
  const { dari, sampai } = rentang('harian', tanggal);
  const hasil = { tingkat: 'harian', kunci: tanggal, ...(await hitungLabaRugi(dari, sampai)) };
  // [SYNC-DB] hasil harian hanya tersimpan di JSON; belum ada tabel SQL untuk riwayatnya.
  await arsip.simpanHasil(PROGRAM, 'harian', tanggal, hasil);
  return hasil;
}

/** BULANAN: bulan yang sudah lewat memakai arsip; bulan berjalan selalu dihitung ulang. */
export async function hitungBulanan(bulan, { paksa = false } = {}) {
  const { dari, sampai } = rentang('bulanan', bulan);
  const selesai = bulan < hariIni().slice(0, 7);
  if (selesai && !paksa) {
    const arsipan = await arsip.bacaHasil(PROGRAM, 'bulanan', bulan);
    if (arsipan) return arsipan;
  }
  const hasil = { tingkat: 'bulanan', kunci: bulan, ...(await hitungLabaRugi(dari, sampai)) };
  await arsip.simpanHasil(PROGRAM, 'bulanan', bulan, hasil);
  return hasil;
}

/** SEMESTER: S1 merangkum Januari–Juni, S2 merangkum Juli–Desember. */
export async function hitungSemester(tahun, semester, { paksa = false } = {}) {
  rentang('tahunan', tahun);
  const nomorSemester = Number(semester);
  if (nomorSemester !== 1 && nomorSemester !== 2) throw new ErrorInput('semester harus 1 atau 2');

  const bulanAwal = nomorSemester === 1 ? 1 : 7;
  const bulanAkhir = bulanAwal + 5;
  const kunci = `${tahun}-S${nomorSemester}`;
  const selesai = `${tahun}-${String(bulanAkhir).padStart(2, '0')}` < hariIni().slice(0, 7);
  if (selesai && !paksa) {
    const arsipan = await arsip.bacaHasil(PROGRAM, 'semester', kunci);
    if (arsipan) return arsipan;
  }

  const bulanan = [];
  for (let bulan = bulanAwal; bulan <= bulanAkhir; bulan += 1) {
    bulanan.push(await hitungBulanan(`${tahun}-${String(bulan).padStart(2, '0')}`, { paksa }));
  }
  const periode = {
    dari: `${tahun}-${String(bulanAwal).padStart(2, '0')}-01`,
    sampai: rentang('bulanan', `${tahun}-${String(bulanAkhir).padStart(2, '0')}`).sampai,
  };
  const hasil = {
    tingkat: 'semester',
    kunci,
    tahun,
    semester: nomorSemester,
    ...gabung(bulanan, periode),
    bulanan,
  };
  await arsip.simpanHasil(PROGRAM, 'semester', kunci, hasil);
  return hasil;
}

/** TAHUNAN: menjumlahkan 12 hasil bulanan; sekaligus menyusun Q1–Q4 untuk dashboard. */
export async function hitungTahunan(tahun, opsi = {}) {
  rentang('tahunan', tahun);
  const bulan = [];
  for (const b of daftarBulan(tahun)) bulan.push(await hitungBulanan(b, opsi));
  const kuartal = [0, 1, 2, 3].map((q) => ({
    kuartal: `Q${q + 1}`,
    ...gabung(bulan.slice(q * 3, q * 3 + 3), {
      dari: rentang('bulanan', daftarBulan(tahun)[q * 3]).dari,
      sampai: rentang('bulanan', daftarBulan(tahun)[q * 3 + 2]).sampai,
    }),
  }));
  const hasil = { tingkat: 'tahunan', kunci: tahun, ...gabung(bulan, rentang('tahunan', tahun)), kuartal };
  await arsip.simpanHasil(PROGRAM, 'tahunan', tahun, hasil);
  return hasil;
}

/** Data Dashboard: kontrol Q1–Q4 pada satu tahun. */
export async function dashboardKuartal(tahun, opsi = {}) {
  const t = await hitungTahunan(tahun, opsi);
  const { kuartal, ...total } = t;
  return { tahun, kuartal, total };
}
