import { tangani } from '@/app/_lib/http.js';
import * as M from '@/src/programs/labaRugi/labaRugi.model.js';
import { halamanSemester } from '@/src/programs/labaRugi/labaRugi.view.js';
import { hariIni } from '@/src/lib/util.js';

export function GET(request) {
  return tangani(request, async () => {
    const url = new URL(request.url);
    const hasil = await M.hitungSemester(
      url.searchParams.get('tahun') || hariIni().slice(0, 4),
      url.searchParams.get('semester') || '1',
      { paksa: url.searchParams.get('paksa') === '1' },
    );
    return { data: hasil, html: halamanSemester(hasil) };
  });
}
