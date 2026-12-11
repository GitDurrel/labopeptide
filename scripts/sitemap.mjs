// Génère public/sitemap.xml et public/robots.txt (lancé automatiquement par « npm run build »).
import { readFileSync, writeFileSync } from 'node:fs'
import { absUrl, INDEXED_PRODUCTS, PAGES } from '../src/seo.js'

const file = (p) => new URL('../' + p, import.meta.url)
const slugs = new Set(JSON.parse(readFileSync(file('src/data/products.json'), 'utf8')).map((p) => p.slug))

const paths = Object.keys(PAGES).filter((p) => PAGES[p].index)
for (const slug of Object.keys(INDEXED_PRODUCTS)) {
  if (slugs.has(slug)) paths.push(`/product/${slug}/`)
  else console.warn(`sitemap : produit introuvable, ignoré : ${slug}`)
}

writeFileSync(file('public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${absUrl(p)}</loc></url>`).join('\n')}
</urlset>
`)
// Les pages « noindex » ne sont pas bloquées ici : Google doit pouvoir les lire pour voir la consigne.
writeFileSync(file('public/robots.txt'), `User-agent: *
Allow: /

Sitemap: ${absUrl('/sitemap.xml')}
`)
console.log(`sitemap : ${paths.length} adresses`)
