import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { discount, stripTags } from '../data'
import { Stars, Price, priceLabel } from './Bits'
import { IconCompare, IconEye, IconHeart, IconWhatsApp } from './Icons'
import { waLink, waProductText } from '../config'

export function WhatsAppButton({ p, variation, className = '' }) {
  return (
    <a className={'btn-wa ' + className} target="_blank" rel="noreferrer" href={waLink(waProductText(p, priceLabel(p, variation)))}>
      <IconWhatsApp /> Commander via WhatsApp
    </a>
  )
}

export function AddButton({ p }) {
  const { addToCart } = useStore()
  if (p.type === 'variable') return <Link className="btn btn-sm" to={`/product/${p.slug}/`}>Choix des options</Link>
  return (
    <button className="btn btn-sm" onClick={() => addToCart({ slug: p.slug, name: p.name, image: p.images[0], price: p.price, qty: 1 })}>
      Ajouter au panier
    </button>
  )
}

export default function ProductCard({ p, hot = false, showExcerpt = false, large = false }) {
  const { wishlist, toggleWishlist, toggleCompare, compare, setQuickView } = useStore()
  const off = discount(p)
  const url = `/product/${p.slug}/`
  return (
    <div className={'card' + (large ? ' card-large' : '')}>
      <div className="card-media">
        <div className="badges">
          {off > 0 && <span className="badge badge-off">-{off}%</span>}
          {hot && <span className="badge badge-hot">Hot</span>}
        </div>
        <Link to={url}><img src={p.images[0]} alt={p.name} loading="lazy" decoding="async" /></Link>
        <div className="card-actions">
          <button title="Comparer" className={compare.includes(p.slug) ? 'on' : ''} onClick={() => toggleCompare(p.slug)}><IconCompare /></button>
          <button title="Aperçu rapide" onClick={() => setQuickView(p.slug)}><IconEye /></button>
          <button title="Ajouter aux favoris" className={wishlist.includes(p.slug) ? 'on' : ''} onClick={() => toggleWishlist(p.slug)}><IconHeart filled={wishlist.includes(p.slug)} /></button>
        </div>
      </div>
      <div className="card-body">
        <h3 className="card-title"><Link to={url}>{p.name}</Link></h3>
        <div className="card-cats">
          {p.categories.map((c, i) => <span key={c.slug}>{i > 0 && ', '}<Link to={`/product-category/${c.slug}/`}>{c.name}</Link></span>)}
        </div>
        {!large && <Stars rating={p.rating} count={p.reviews} />}
        <Price p={p} />
        {!large && <AddButton p={p} />}
        <WhatsAppButton p={p} />
        {showExcerpt && p.short && <p className="card-excerpt">{stripTags(p.short).slice(0, 220)}</p>}
      </div>
    </div>
  )
}
