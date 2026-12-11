import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { categories, priceInfo, products } from '../data'
import ProductCard from '../components/ProductCard'
import PageTitle from '../components/PageTitle'
import Seo from '../components/Seo'

const PER_PAGE = 24
const minPrice = (p) => { const i = priceInfo(p); return i.range ? i.range[0] : i.price }

export default function Shop() {
  const { cat } = useParams()
  const [params, setParams] = useSearchParams()
  const q = params.get('s') || ''
  const [sort, setSort] = useState('menu_order')
  const [page, setPage] = useState(1)
  const category = categories.find((c) => c.slug === cat)

  const list = useMemo(() => {
    let l = products
    if (cat) l = l.filter((p) => p.categories.some((c) => c.slug === cat))
    if (q) { const s = q.toLowerCase(); l = l.filter((p) => p.name.toLowerCase().includes(s) || p.tags.some((t) => t.toLowerCase().includes(s))) }
    const sorted = [...l]
    if (sort === 'popularity') sorted.sort((a, b) => b.reviews - a.reviews)
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    if (sort === 'price') sorted.sort((a, b) => minPrice(a) - minPrice(b))
    if (sort === 'price-desc') sorted.sort((a, b) => minPrice(b) - minPrice(a))
    if (sort === 'menu_order') sorted.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
    return sorted
  }, [cat, q, sort])

  const pages = Math.ceil(list.length / PER_PAGE)
  const cur = Math.min(page, Math.max(1, pages))
  const shown = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE)
  const title = category ? category.name : q ? `Résultats de recherche : « ${q} »` : 'Boutique'

  return (
    <>
      {cat || q
        ? <Seo path={cat && `/product-category/${cat}/`} title={`${title} | Labo Peptide`} index={false} />
        : <Seo path="/shop/" />}
      <PageTitle title={title} crumbs={[<Link to="/">Accueil</Link>, category ? <Link to="/shop/">Boutique</Link> : null, category?.name].filter(Boolean)} />
      <div className="container shop">
        <aside className="shop-side">
          <h4>Catégories</h4>
          <ul>
            <li><Link className={!cat ? 'on' : ''} to="/shop/">Tous les produits <span>{products.length}</span></Link></li>
            {categories.map((c) => <li key={c.slug}><Link className={cat === c.slug ? 'on' : ''} to={`/product-category/${c.slug}/`}>{c.name} <span>{c.count}</span></Link></li>)}
          </ul>
        </aside>
        <div className="shop-main">
          <div className="shop-bar">
            <p>Affichage de {list.length ? (cur - 1) * PER_PAGE + 1 : 0} à {Math.min(cur * PER_PAGE, list.length)} sur {list.length} résultats
              {q && <button className="link" onClick={() => setParams({})}> (effacer la recherche)</button>}</p>
            <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1) }} aria-label="Tri des produits">
              <option value="menu_order">Tri par défaut</option>
              <option value="popularity">Tri par popularité</option>
              <option value="rating">Tri par note moyenne</option>
              <option value="price">Tri par prix croissant</option>
              <option value="price-desc">Tri par prix décroissant</option>
            </select>
          </div>
          {shown.length ? <div className="grid grid-4 bordered">{shown.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
            : <p className="notice">Aucun produit ne correspond à votre sélection.</p>}
          {pages > 1 && (
            <div className="pagination">
              {Array.from({ length: pages }).map((_, i) => <button key={i} className={cur === i + 1 ? 'on' : ''} onClick={() => { setPage(i + 1); window.scrollTo(0, 0) }}>{i + 1}</button>)}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
