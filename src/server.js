// Entry point: muat .env, jalankan server, dan tutup dengan rapi.
import './lib/env.js';
import { PORT } from './config.js';
import { app } from './app.js';
import { pool } from './lib/db.js';

const server = app.listen(PORT, () => {
  console.log(`Bumi Surya Farm berjalan di http://localhost:${PORT}`);
});

server.on('error', (error) => {
  console.error('Gagal menjalankan server:', error);
  process.exitCode = 1;
});

for (const sinyal of ['SIGINT', 'SIGTERM']) {
  process.on(sinyal, () => {
    console.log(`\n${sinyal} diterima, menutup server...`);
    server.close(async () => {
      try {
        await pool.end();
      } catch (error) {
        console.error('Gagal menutup koneksi database:', error.message);
      }
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 5000).unref();
  });
}
