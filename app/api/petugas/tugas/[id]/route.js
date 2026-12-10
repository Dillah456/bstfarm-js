import { tangani, bacaInput } from '@/app/_lib/http.js';
import * as M from '@/src/programs/petugas/petugas.model.js';

export function PATCH(request, context) {
  return tangani(request, async () => {
    const { id } = await context.params;
    return { data: await M.ubahTugas(id, await bacaInput(request)) };
  });
}
