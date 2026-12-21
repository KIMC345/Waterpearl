// GitHub Pages ne sert que des fichiers existants : /a-propos renverrait une
// erreur 404. On copie donc dist/index.html dans dist/<page>/index.html pour
// chaque page de src/routes.ts, plus un 404.html pour les adresses inconnues.
// Il écrit aussi dist/sitemap.xml (plan du site pour les moteurs de recherche)
// à partir de la même liste, annoncé dans public/robots.txt.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROUTES } from '../src/routes.ts'

const dist = 'dist'
const index = join(dist, 'index.html')

for (const { path } of ROUTES) {
  if (path === '/') continue
  const dir = join(dist, path)
  mkdirSync(dir, { recursive: true })
  copyFileSync(index, join(dir, 'index.html'))
}
copyFileSync(index, join(dist, '404.html'))

// Adresses avec « / » final : c'est la forme que GitHub Pages sert sans redirection.
const SITE = 'https://waterpearlharp.ch'
const urls = ROUTES.map(({ path }) =>
  `  <url><loc>${SITE}${path === '/' ? '/' : `${path}/`}</loc></url>`)
writeFileSync(join(dist, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.join('\n') + '\n</urlset>\n')

console.log(`Pages générées : ${ROUTES.length} (+ 404.html, sitemap.xml)`)
