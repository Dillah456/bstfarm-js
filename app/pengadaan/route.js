import { tangani } from '@/app/_lib/http.js';
import { laporanPengadaan } from '@/src/programs/pengadaan/pengadaan.model.js';
import { halamanPengadaan } from '@/src/programs/pengadaan/pengadaan.view.js';
import { periodeQuery } from '@/src/lib/util.js';

export function GET(request) {
  return tangani(request, async () => {
    const url = new URL(request.url);
    const periode = periodeQuery({
      dari: url.searchParams.get('dari') || undefined,
      sampai: url.searchParams.get('sampai') || undefined,
    });
    const hasil = await laporanPengadaan(periode);
    return { data: hasil, html: halamanPengadaan(hasil) };
  });
}
