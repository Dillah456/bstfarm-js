import { tangani, tanganiAksi } from '@/app/_lib/http.js';
import * as M from '@/src/programs/aset/aset.model.js';
import * as V from '@/src/programs/aset/aset.view.js';

export function GET(request) {
  return tangani(request, async () => {
    const kondisi = new URL(request.url).searchParams.get('kondisi') || undefined;
    const hasil = await M.daftarAset({ kondisi });
    return { data: hasil, html: V.halamanAset(hasil) };
  });
}

export function POST(request) {
  return tanganiAksi(request, (input) => M.tambahAset(input), '/aset');
}
