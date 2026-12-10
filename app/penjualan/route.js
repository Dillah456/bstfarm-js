import { tangani } from '@/app/_lib/http.js';
import { laporanPenjualan } from '@/src/programs/penjualan/penjualan.model.js';
import { halamanPenjualan } from '@/src/programs/penjualan/penjualan.view.js';
import { periodeQuery } from '@/src/lib/util.js';

export function GET(request) {
  return tangani(request, async () => {
    const url = new URL(request.url);
    const periode = periodeQuery({
      dari: url.searchParams.get('dari') || undefined,
      sampai: url.searchParams.get('sampai') || undefined,
    });
    const hasil = await laporanPenjualan(periode);
    return { data: hasil, html: halamanPenjualan(hasil) };
  });
}
