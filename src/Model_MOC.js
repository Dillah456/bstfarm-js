import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ARCHIVE_DIR } from './config.js';

const ZONA_WAKTU = 'Asia/Jakarta';
const FILE_HARIAN = 'MOC_DokumenHarian.json';
const FILE_MINGGUAN = 'MOC_DokumenMingguan.json';

function bacaKonfigurasi() {
  const waktu = process.env.MOC_RUN_TIME ?? '23:59';
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(waktu)) {
    throw new Error('MOC_RUN_TIME harus berformat HH:mm (WIB)');
  }
  const nilaiElapsed = process.env.MOC_ELAPSED_DAYS ?? '1';
  if (!/^\d+$/.test(nilaiElapsed) || !Number.isSafeInteger(Number(nilaiElapsed))) {
    throw new Error('MOC_ELAPSED_DAYS harus bilangan bulat >= 0');
  }
  return { waktu, elapsedDays: Number(nilaiElapsed) };
}

async function bacaJson(file) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function tulisJsonAtomik(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const sementara = `${file}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(sementara, JSON.stringify(data, null, 2));
  await fs.rename(sementara, file);
}

const tanggalWib = (date) => date.toLocaleDateString('sv-SE', { timeZone: ZONA_WAKTU });

function geserTanggal(tanggal, jumlahHari) {
  const [tahun, bulan, hari] = tanggal.split('-').map(Number);
  return new Date(Date.UTC(tahun, bulan - 1, hari + jumlahHari)).toISOString().slice(0, 10);
}

function tanggalEntri(entri) {
  const tanggal = String(entri.timestamp ?? entri.tanggal ?? '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal) ||
      new Date(`${tanggal}T00:00:00Z`).toISOString().slice(0, 10) !== tanggal) {
    throw new Error(`Tanggal entri MOC tidak valid: ${JSON.stringify(entri)}`);
  }
  return tanggal;
}

function hariKerja(tanggal) {
  const hari = new Date(`${tanggal}T00:00:00Z`).getUTCDay();
  return hari >= 1 && hari <= 5;
}

function kunciEntri(entri) {
  if (entri.lampiranId != null) return `lampiran:${entri.lampiranId}`;
  if (entri.id != null) return `id:${entri.id}`;
  return JSON.stringify(entri);
}

export async function pindahkanMocHarian({
  now = new Date(),
  archiveDir = ARCHIVE_DIR,
  elapsedDays = bacaKonfigurasi().elapsedDays,
} = {}) {
  if (!Number.isSafeInteger(elapsedDays) || elapsedDays < 0) {
    throw new Error('elapsedDays harus bilangan bulat >= 0');
  }

  const dirHarian = path.join(archiveDir, 'harian');
  const fileHarian = path.join(dirHarian, FILE_HARIAN);
  const fileMingguan = path.join(dirHarian, FILE_MINGGUAN);
  const harian = await bacaJson(fileHarian);
  const mingguan = await bacaJson(fileMingguan);
  if (!Array.isArray(harian) || !Array.isArray(mingguan)) {
    throw new Error('Berkas MOC harian dan mingguan harus berisi array JSON');
  }

  const batasTanggal = geserTanggal(tanggalWib(now), -elapsedDays);
  const dipindahkan = [];
  const tersisa = [];
  for (const entri of harian) {
    const tanggal = tanggalEntri(entri);
    if (hariKerja(tanggal) && tanggal <= batasTanggal) dipindahkan.push(entri);
    else tersisa.push(entri);
  }
  if (dipindahkan.length === 0) return { dipindahkan: 0, batasTanggal };

  const kunciMingguan = new Set(mingguan.map(kunciEntri));
  const gabunganMingguan = [...mingguan];
  for (const entri of dipindahkan) {
    const kunci = kunciEntri(entri);
    if (!kunciMingguan.has(kunci)) {
      gabunganMingguan.push(entri);
      kunciMingguan.add(kunci);
    }
  }

  await tulisJsonAtomik(fileMingguan, gabunganMingguan);
  await tulisJsonAtomik(fileHarian, tersisa);
  return { dipindahkan: dipindahkan.length, batasTanggal };
}

function jedaKeWaktuBerikutnya(waktu, now = new Date()) {
  const [jam, menit] = waktu.split(':').map(Number);
  const [tahun, bulan, hari] = tanggalWib(now).split('-').map(Number);
  let target = Date.UTC(tahun, bulan - 1, hari, jam - 7, menit);
  if (target <= now.getTime()) target += 86400000;
  return target - now.getTime();
}

export function mulaiSchedulerMoc() {
  const { waktu, elapsedDays } = bacaKonfigurasi();
  let timer;
  let dihentikan = false;
  const jadwalkanBerikutnya = () => {
    if (dihentikan) return;
    timer = setTimeout(async () => {
      try {
        if (hariKerja(tanggalWib(new Date()))) {
          const hasil = await pindahkanMocHarian({ elapsedDays });
          console.log(`[Model_MOC] ${hasil.dipindahkan} entri dipindahkan (batas ${hasil.batasTanggal}).`);
        }
      } catch (error) {
        console.error('[Model_MOC] Gagal memindahkan MOC harian:', error);
      } finally {
        jadwalkanBerikutnya();
      }
    }, jedaKeWaktuBerikutnya(waktu));
  };
  jadwalkanBerikutnya();
  console.log(`[Model_MOC] Scheduler aktif setiap hari kerja pukul ${waktu} WIB; elapsed day ${elapsedDays}.`);
  return () => {
    dihentikan = true;
    clearTimeout(timer);
  };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  mulaiSchedulerMoc();
}
