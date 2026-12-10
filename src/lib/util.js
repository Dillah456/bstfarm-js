export class ErrorInput extends Error {
  constructor(pesan) { super(pesan); this.status = 400; }
}
export class ErrorTidakDitemukan extends Error {
  constructor(pesan) { super(pesan); this.status = 404; }
}

/** Bungkus handler async agar error masuk ke error handler Express. */
export const bungkus = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// ── Angka ───────────────────────────────────────────────────────────────
// Nominal disimpan sebagai Number dibulatkan 2 desimal (cukup untuk skala ini).
export const bulat = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
export const jumlahkan = (arr, f = (x) => x) =>
  bulat(arr.reduce((a, x) => a + Number(f(x) || 0), 0));

// Total baris item = kuantitas x harga - diskon.
// [ASUMSI] DokumenItem.diskon adalah NOMINAL per baris (bukan persen). Konfirmasi.
export const totalItem = (it) =>
  bulat(Number(it.kuantitas) * Number(it.harga) - Number(it.diskon || 0));
export const totalDokumen = (d) => jumlahkan(d.items ?? [], totalItem);

export const rupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
    .format(Number(n ?? 0));

// ── Teks & validasi ─────────────────────────────────────────────────────
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const angka = (v, nama = 'id') => {
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0) throw new ErrorInput(`${nama} harus bilangan bulat positif`);
  return n;
};
export const nominal = (v, nama = 'jumlah') => {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) throw new ErrorInput(`${nama} harus lebih dari 0`);
  return bulat(n);
};
export const teks = (v, nama, maks = 150) => {
  const s = String(v ?? '').trim();
  if (!s) throw new ErrorInput(`${nama} wajib diisi`);
  if (s.length > maks) throw new ErrorInput(`${nama} maksimal ${maks} karakter`);
  return s;
};
export const tanggalValid = (v, nama = 'tanggal') => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v ?? '') || Number.isNaN(Date.parse(v)))
    throw new ErrorInput(`${nama} harus berformat YYYY-MM-DD`);
  return v;
};

// ── Tanggal & periode ───────────────────────────────────────────────────
const p2 = (n) => String(n).padStart(2, '0');
const hariTerakhir = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();

/** Tanggal hari ini (WIB) 'YYYY-MM-DD'. */
export const hariIni = () =>
  new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' });

export const selisihHari = (dari, sampai) =>
  Math.round((Date.parse(sampai) - Date.parse(dari)) / 86400000);

/** Ubah (tingkat, nilai) -> {dari, sampai}. tingkat: harian | bulanan | tahunan. */
export function rentang(tingkat, nilai) {
  let m;
  switch (tingkat) {
    case 'harian':
      return { dari: tanggalValid(nilai, 'nilai harian'), sampai: nilai };
    case 'bulanan':
      m = /^(\d{4})-(\d{2})$/.exec(nilai ?? '');
      if (!m || +m[2] < 1 || +m[2] > 12) throw new ErrorInput('nilai bulanan harus YYYY-MM');
      return { dari: `${nilai}-01`, sampai: `${nilai}-${p2(hariTerakhir(+m[1], +m[2]))}` };
    case 'tahunan':
      if (!/^\d{4}$/.test(nilai ?? '')) throw new ErrorInput('nilai tahunan harus YYYY');
      return { dari: `${nilai}-01-01`, sampai: `${nilai}-12-31` };
    default:
      throw new ErrorInput('tingkat harus harian, bulanan, atau tahunan');
  }
}
export const daftarBulan = (tahun) => Array.from({ length: 12 }, (_, i) => `${tahun}-${p2(i + 1)}`);

/** Baca ?dari=&sampai= ; bawaan: awal bulan ini s.d. hari ini. */
export function periodeQuery(q) {
  const h = hariIni();
  const dari = q.dari ? tanggalValid(q.dari, 'dari') : `${h.slice(0, 7)}-01`;
  const sampai = q.sampai ? tanggalValid(q.sampai, 'sampai') : h;
  if (dari > sampai) throw new ErrorInput('dari tidak boleh setelah sampai');
  return { dari, sampai };
}

// ── Respons ─────────────────────────────────────────────────────────────
/** JSON bila ?format=json atau klien tidak menerima HTML; selain itu render View. */
export function kirim(req, res, data, render) {
  if (req.query.format === 'json' || !req.accepts('html')) return res.json(data);
  return res.type('html').send(render(data));
}
/** Setelah aksi tulis: JSON (201) untuk klien API, redirect untuk form HTML. */
export function selesai(req, res, data, lokasi) {
  if (req.is('json')) return res.status(201).json(data);
  return res.redirect(303, lokasi);
}
