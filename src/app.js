import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import next from 'next';

const projectDir = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new RangeError(`PORT tidak valid: ${process.env.PORT}`);
}

process.chdir(projectDir);
process.env.APP_ROOT_DIR = projectDir;

const app = next({ dev: false, dir: projectDir, port });
await app.prepare();

const server = createServer(app.getRequestHandler());
server.on('error', (error) => {
  console.error('Gagal menjalankan server Next.js:', error);
  process.exitCode = 1;
});
server.listen(port, () => {
  console.log(`Bumi Surya Farm berjalan pada port ${port} di /officials`);
});
