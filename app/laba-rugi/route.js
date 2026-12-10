import { tangani } from '@/app/_lib/http.js';
import * as M from '@/src/programs/labaRugi/labaRugi.model.js';
import * as V from '@/src/programs/labaRugi/labaRugi.view.js';
import { ErrorInput, hariIni } from '@/src/lib/util.js';

const bawaan = {
  harian: () => hariIni(),
  bulanan: () => hariIni().slice(0, 7),
  tahunan: () => hariIni().slice(0, 4),
};

export function GET(request) {
  return tangani(request, async () => {
    const url = new URL(request.url);
    const tingkat = url.searchParams.get('tingkat') ?? 'bulanan';
    if (!bawaan[tingkat]) throw new ErrorInput('tingkat harus harian, bulanan, atau tahunan');
    const nilai = url.searchParams.get('nilai') || bawaan[tingkat]();
    const opsi = { paksa: url.searchParams.get('paksa') === '1' };
    const hasil = tingkat === 'harian' ? await M.hitungHarian(nilai)
      : tingkat === 'bulanan' ? await M.hitungBulanan(nilai, opsi)
        : await M.hitungTahunan(nilai, opsi);
    return { data: hasil, html: V.halamanLabaRugi(hasil) };
  });
}
