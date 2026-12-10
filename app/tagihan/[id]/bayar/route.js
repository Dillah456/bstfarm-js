import { tanganiAksi } from '@/app/_lib/http.js';
import { catatPelunasan } from '@/src/programs/tagihan/tagihan.model.js';

export async function POST(request, { params }) {
  const { id } = await params;
  return tanganiAksi(request, (input) => catatPelunasan(id, input), `/tagihan/${encodeURIComponent(id)}`);
}
