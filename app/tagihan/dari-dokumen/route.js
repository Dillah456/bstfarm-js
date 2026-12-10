import { tanganiAksi } from '@/app/_lib/http.js';
import { buatDariDokumen } from '@/src/programs/tagihan/tagihan.model.js';

export function POST(request) {
  return tanganiAksi(request, (input) => buatDariDokumen(input.dokumenId), '/tagihan');
}
