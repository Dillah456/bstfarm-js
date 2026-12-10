import { tangani } from '@/app/_lib/http.js';
import { detailTagihan } from '@/src/programs/tagihan/tagihan.model.js';
import { halamanDetail } from '@/src/programs/tagihan/tagihan.view.js';

export async function GET(request, { params }) {
  const { id } = await params;
  return tangani(request, async () => {
    const hasil = await detailTagihan(id);
    return { data: hasil, html: halamanDetail(hasil) };
  });
}
