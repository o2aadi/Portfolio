/**
 * Prefix root-relative public asset URLs with Vite's BASE_URL so they resolve
 * both at `/` locally and under a subpath (e.g. `/portfolio/`) on GitHub Pages.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.slice(1)}`;
}
