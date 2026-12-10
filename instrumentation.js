export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || globalThis.__mocScheduler) return;
  const { mulaiSchedulerMoc } = await import('./src/Model_MOC.js');
  globalThis.__mocScheduler = mulaiSchedulerMoc();
}
