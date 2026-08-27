/** Préfixe le chemin avec la base Vite pour GitHub Pages */
export function assetPath(path: string): string {
  const base = import.meta.env.BASE_URL
  const clean = path.startsWith('/') ? path.slice(1) : path
  return `${base}${clean}`
}
