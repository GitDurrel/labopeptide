import { Link } from 'react-router-dom'
import { useStore } from '../store'
import BuyBox from './BuyBox'
import { Stars } from './Bits'
import { IconClose } from './Icons'
import { bySlug } from '../data'

export default function QuickView({ slug }) {
  const { setQuickView } = useStore()
  const p = bySlug[slug]
  if (!p) return null
  return (
    <div className="modal-wrap" onClick={() => setQuickView(null)}>
      <div className="modal quickview" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setQuickView(null)} aria-label="Fermer"><IconClose /></button>
        <img src={p.images[0]} alt={p.name} loading="lazy" decoding="async" />
        <div>
          <h2>{p.name}</h2>
          <Stars rating={p.rating} count={p.reviews} />
          <div className="rich" dangerouslySetInnerHTML={{ __html: p.short }} />
          <BuyBox p={p} />
          <Link className="more" to={`/product/${p.slug}/`}>Voir le produit</Link>
        </div>
      </div>
    </div>
  )
}
