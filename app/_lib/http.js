import { ErrorInput, esc } from '@/src/lib/util.js';
import { appPath } from '@/src/lib/app-path.js';
import { layout } from '@/src/views/layout.js';

function wantsJson(request) {
  const url = new URL(request.url);
  return url.searchParams.get('format') === 'json'
    || request.headers.get('content-type')?.includes('application/json')
    || !request.headers.get('accept')?.includes('text/html');
}

export function tangani(request, aksi) {
  return Promise.resolve()
    .then(aksi)
    .then(({ data, html }) => {
      if (wantsJson(request)) return Response.json(data);
      return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    })
    .catch((error) => {
      const status = error.status ?? 500;
      if (status >= 500) console.error(error);
      const message = status >= 500 ? 'Terjadi kesalahan pada server' : error.message;
      if (wantsJson(request)) return Response.json({ error: message }, { status });
      return new Response(layout(`Kesalahan ${status}`, `<p>${esc(message)}</p>`), {
        status,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    });
}

export async function bacaInput(request) {
  if (request.headers.get('content-type')?.includes('application/json')) {
    try {
      return await request.json();
    } catch (error) {
      if (error instanceof SyntaxError) throw new ErrorInput('Body JSON tidak valid');
      throw error;
    }
  }
  return Object.fromEntries(await request.formData());
}

export async function tanganiAksi(request, aksi, tujuan) {
  try {
    const hasil = await aksi(await bacaInput(request));
    if (wantsJson(request)) return Response.json(hasil, { status: 201 });
    return Response.redirect(new URL(appPath(tujuan), request.url), 303);
  } catch (error) {
    const status = error.status ?? 500;
    if (status >= 500) console.error(error);
    const message = status >= 500 ? 'Terjadi kesalahan pada server' : error.message;
    if (wantsJson(request)) return Response.json({ error: message }, { status });
    return new Response(layout(`Kesalahan ${status}`, `<p>${esc(message)}</p>`), {
      status,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }
}
