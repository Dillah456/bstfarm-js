// Base path opsional untuk deployment di subpath (mis. reverse proxy).
// Kosong berarti aplikasi berjalan di akar domain.
export const APP_BASE_PATH = (process.env.APP_BASE_PATH ?? '').replace(/\/+$/, '');

export function appPath(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (!APP_BASE_PATH) return normalizedPath;
  if (normalizedPath === APP_BASE_PATH || normalizedPath.startsWith(`${APP_BASE_PATH}/`)) {
    return normalizedPath;
  }
  return `${APP_BASE_PATH}${normalizedPath}`;
}
