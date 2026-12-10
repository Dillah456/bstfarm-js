import { tangani } from '@/app/_lib/http.js';
import { ambilDetail } from '@/src/programs/detailPenjualan/detailPenjualan.model.js';
import { halamanDetail } from '@/src/programs/detailPenjualan/detailPenjualan.view.js';

export async function GET(request, { params }) {
  const { id } = await params;
  return tangani(request, async () => {
    const hasil = await ambilDetail(id);
    return { data: hasil, html: halamanDetail(hasil) };
  });
}
