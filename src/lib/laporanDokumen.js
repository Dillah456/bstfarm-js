// Penyusun laporan dokumen (dipakai Pengadaan = PEMBELIAN dan Penjualan = PENJUALAN).
import * as arsip from './arsip.js';
import * as master from './master.js';
import { JENIS_NILAI, STATUS_SAH } from '../config.js';
import { bulat, jumlahkan, totalDokumen, totalItem } from './util.js';

export async function susunLaporan({ arah, dari, sampai }) {
  const jenisNilai = JENIS_NILAI[arah];
  const sah = await arsip.bacaDokumen({ dari, sampai, arah, status: STATUS_SAH });
  const nilai = sah.filter((d) => d.jenis === jenisNilai);

  const [kontak, barang, tagihan] = await Promise.all([
    master.kontakByIds(nilai.map((d) => d.kontakId)),
    master.barangByIds(nilai.flatMap((d) => (d.items ?? []).map((i) => i.barangId))),
    master.tagihanByDokumen(nilai.map((d) => d.id)),
  ]);

  const daftar = nilai.map((d) => {
    const tg = tagihan.get(d.id);
    return {
      id: d.id, nomor: d.nomor, tanggal: d.tanggal, kontakId: d.kontakId,
      namaKontak: kontak.get(d.kontakId)?.nama ?? `(kontak #${d.kontakId} tidak ada di DB)`,
      total: totalDokumen(d),
      statusTagihan: tg?.status ?? 'BELUM_ADA_TAGIHAN',
      sisa: tg ? tg.sisa : null,
    };
  });

  const perKontak = new Map();
  const perProduk = new Map();
  for (const d of nilai) {
    const k = perKontak.get(d.kontakId) ??
      { kontakId: d.kontakId, nama: kontak.get(d.kontakId)?.nama ?? `(#${d.kontakId})`, jumlahDokumen: 0, total: 0 };
    k.jumlahDokumen += 1;
    k.total = bulat(k.total + totalDokumen(d));
    perKontak.set(d.kontakId, k);
    for (const it of d.items ?? []) {
      const b = barang.get(it.barangId);
      const p = perProduk.get(it.barangId) ??
        { barangId: it.barangId, nama: b?.nama ?? `(barang #${it.barangId})`, satuan: b?.satuan ?? '', kuantitas: 0, nilai: 0 };
      p.kuantitas = bulat(p.kuantitas + Number(it.kuantitas));
      p.nilai = bulat(p.nilai + totalItem(it));
      perProduk.set(it.barangId, p);
    }
  }

  const dokumenLain = {};
  for (const d of sah) if (d.jenis !== jenisNilai) dokumenLain[d.jenis] = (dokumenLain[d.jenis] ?? 0) + 1;

  const urut = (m, f) => [...m.values()].sort((a, b) => f(b) - f(a));
  return {
    arah, jenisNilai, periode: { dari, sampai },
    ringkasan: {
      jumlahDokumen: daftar.length,
      total: jumlahkan(daftar, (r) => r.total),
      sisaTagihan: jumlahkan(daftar.filter((r) => r.sisa != null), (r) => r.sisa),
      tanpaTagihan: daftar.filter((r) => r.sisa == null).length,
    },
    daftar, perKontak: urut(perKontak, (x) => x.total), perProduk: urut(perProduk, (x) => x.nilai), dokumenLain,
  };
}
