import { useMemo, useState } from 'react'
import { useStore } from '../store'
import { Price } from './Bits'
import { WhatsAppButton } from './ProductCard'
import { IconCompare, IconHeart } from './Icons'
import { trAttr, trOpt } from '../data'

export default function BuyBox({ p }) {
  const { addToCart, wishlist, toggleWishlist, compare, toggleCompare } = useStore()
  const [sel, setSel] = useState({})
  const [qty, setQty] = useState(1)
  const variable = p.type === 'variable'
  const variation = useMemo(() => {
    if (!variable) return null
    return p.variations.find((v) => p.attributes.every((a) => v.attrs[a.name] === sel[a.name])) || null
  }, [sel, p, variable])
  const canBuy = !variable || variation
  const add = () => {
    if (!canBuy) return
    addToCart({
      slug: p.slug, name: p.name, image: p.images[0], qty,
      price: variation ? variation.price : p.price,
      variationId: variation?.id, variation: variation ? Object.values(variation.attrs).map(trOpt).join(', ') : undefined,
    })
  }
  return (
    <div className="buybox">
      <p className="buy-price"><Price p={p} variation={variation} /></p>
      {variable && (
        <table className="variations"><tbody>
          {p.attributes.map((a) => (
            <tr key={a.name}>
              <th><label htmlFor={'a-' + a.name}>{trAttr(a.name)} :</label></th>
              <td>
                <select id={'a-' + a.name} value={sel[a.name] || ''} onChange={(e) => setSel({ ...sel, [a.name]: e.target.value })}>
                  <option value="">Choisir une option</option>
                  {a.options.map((o) => <option key={o} value={o}>{trOpt(o)}</option>)}
                </select>
                {Object.keys(sel).some((k) => sel[k]) && <button className="reset" onClick={() => setSel({})}>Effacer</button>}
              </td>
            </tr>
          ))}
        </tbody></table>
      )}
      <div className="cart-row">
        <div className="qty">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Diminuer">−</button>
          <input type="number" min="1" value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))} aria-label="Quantité" />
          <button onClick={() => setQty(qty + 1)} aria-label="Augmenter">+</button>
        </div>
        <button className="btn" disabled={!canBuy} onClick={add}>Ajouter au panier</button>
      </div>
      <WhatsAppButton p={p} variation={variation} className="wide" />
      <div className="buy-links">
        <button onClick={() => toggleCompare(p.slug)}><IconCompare /> {compare.includes(p.slug) ? 'Retirer du comparateur' : 'Comparer'}</button>
        <button onClick={() => toggleWishlist(p.slug)}><IconHeart filled={wishlist.includes(p.slug)} /> {wishlist.includes(p.slug) ? 'Voir les favoris' : 'Ajouter aux favoris'}</button>
      </div>
    </div>
  )
}
