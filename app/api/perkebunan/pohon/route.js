import { tangani, tanganiAksi } from '@/app/_lib/http.js';
import * as M from '@/src/programs/kontrol_Kebun/kontrol_Kebun.model.js';
import * as V from '@/src/programs/kontrol_Kebun/kontrol_Kebun.view.js';

export function GET(request) {
  return tangani(request, async () => {
    const url = new URL(request.url);
    const data = await M.daftarPohon({
      status: url.searchParams.get('status') || undefined,
      q: url.searchParams.get('q') || undefined,
    });
    return { data, html: V.halamanDaftarPohon(data) };
  });
}

export function POST(request) {
  return tanganiAksi(request, (input) => M.tambahPohon(input), '/perkebunan');
}
