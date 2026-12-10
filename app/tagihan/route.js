import { tangani } from '@/app/_lib/http.js';
import * as M from '@/src/programs/tagihan/tagihan.model.js';
import * as V from '@/src/programs/tagihan/tagihan.view.js';

export function GET(request) {
  return tangani(request, async () => {
    const url = new URL(request.url);
    const hasil = await M.daftarTagihan({
      status: url.searchParams.get('status') || undefined,
      jenis: url.searchParams.get('jenis') || undefined,
    });
    return { data: hasil, html: V.halamanDaftar(hasil) };
  });
}
