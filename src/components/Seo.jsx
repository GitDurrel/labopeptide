import { useEffect } from 'react'
import { SITE } from '../config'
import { absUrl, OG_IMAGE, PAGES } from '../seo'

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector)
  if (!value) { el?.remove(); return }
  if (!el) { el = create(); document.head.appendChild(el) }
  el.setAttribute(attr, value)
}

function setMeta(key, name, value) {
  setTag(`meta[${key}="${name}"]`, () => { const m = document.createElement('meta'); m.setAttribute(key, name); return m }, 'content', value)
}

// Met à jour le <head> de la page. `path` suffit pour les pages décrites dans src/seo.js ;
// les fiches produits et catégories passent leurs propres valeurs.
export default function Seo({ path, title, description, image = OG_IMAGE, type = 'website', index, jsonLd }) {
  const page = PAGES[path] || {}
  const t = title || page.title || SITE.brand
  const d = description || page.description || ''
  const indexable = index ?? page.index ?? false
  const ld = jsonLd ? JSON.stringify(jsonLd) : ''
  useEffect(() => {
    const url = path ? absUrl(path) : ''
    document.title = t
    setMeta('name', 'description', d)
    setMeta('name', 'robots', indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow')
    setTag('link[rel="canonical"]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l }, 'href', url)
    setMeta('property', 'og:title', t)
    setMeta('property', 'og:description', d)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', absUrl(image))
    document.getElementById('page-jsonld')?.remove()
    if (ld) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'; s.id = 'page-jsonld'; s.textContent = ld
      document.head.appendChild(s)
    }
  }, [path, t, d, indexable, type, image, ld])
  return null
}
