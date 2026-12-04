import rawProducts from './products.json'
import rawCategories from './categories.json'
import { ATTR_FR, CATEGORIES_FR, NAMES_FR, TAGS_FR, trOptionText } from './fr'
import d1 from './desc-fr-1.js'
import d2 from './desc-fr-2.js'
import d3 from './desc-fr-3.js'

const DESC_FR = { ...d1, ...d2, ...d3 }
export const trAttr = (n) => ATTR_FR[n] || n
export const trOpt = (o) => trOptionText(o)
export const trTag = (t) => TAGS_FR[t] || t.replace(/\$text\{([^}]*)\}\$/g, '$1')
const catName = (c) => ({ ...c, name: CATEGORIES_FR[c.slug] || c.name })

export const products = rawProducts.map((p) => ({
  ...p,
  name: NAMES_FR[p.name] || p.name.replace(/\s+/g, ' ').trim(),
  categories: p.categories.map(catName),
  short: DESC_FR[p.slug]?.short ?? p.short,
  description: DESC_FR[p.slug]?.description ?? p.description,
}))
export const categories = rawCategories.map(catName)
export const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]))

export function discount(p) {
  const reg = p.regular, sale = p.type === 'variable' && p.variations.length ? Math.min(...p.variations.map((v) => v.price)) : p.price
  const regs = p.type === 'variable' && p.variations.length ? Math.min(...p.variations.map((v) => v.regular)) : reg
  if (!regs || regs <= sale) return 0
  return Math.round((1 - sale / regs) * 100)
}

export function priceInfo(p) {
  if (p.type === 'variable' && p.variations.length) {
    const prices = p.variations.map((v) => v.price)
    const min = Math.min(...prices), max = Math.max(...prices)
    if (min !== max) return { range: [min, max] }
    const v = p.variations[0]
    return { price: v.price, regular: v.regular > v.price ? v.regular : null }
  }
  return { price: p.price, regular: p.regular > p.price ? p.regular : null }
}

export const stripTags = (h) => (h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
