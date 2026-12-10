import { tangani, tanganiAksi } from '@/app/_lib/http.js';
import * as M from '@/src/programs/petugas/petugas.model.js';
import * as V from '@/src/programs/petugas/petugas.view.js';

export function GET(request) {
  return tangani(request, async () => {
    const url = new URL(request.url);
    const data = await M.daftarTugas({
      tanggal: url.searchParams.get('tanggal') || undefined,
      status: url.searchParams.get('status') || undefined,
    });
    return { data, html: V.halamanTugas(data) };
  });
}

export function POST(request) {
  return tanganiAksi(request, (input) => M.tambahTugas(input), '/perkebunan.html#jadwal-tugas');
}
