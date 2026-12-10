import { tanganiAksi } from '@/app/_lib/http.js';
import { lepasAset } from '@/src/programs/aset/aset.model.js';

export async function POST(request, { params }) {
  const { id } = await params;
  return tanganiAksi(request, () => lepasAset(id), '/aset');
}
