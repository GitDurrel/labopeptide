import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { SITE, money, waLink } from '../config'
import { Price as ProductPrice } from '../components/Bits'
import PageTitle from '../components/PageTitle'
import Seo from '../components/Seo'
import { IconClose, IconWhatsApp } from '../components/Icons'
import { bySlug, trOpt } from '../data'
import ProductCard from '../components/ProductCard'

function orderText(cart, subtotal, form) {
  const lines = cart.map((i) => `*${i.name}*${i.variation ? ` (${i.variation})` : ''} × ${i.qty} = ${money(i.price * i.qty)}`)
  let t = `Bonjour Labo Peptide, je souhaite commander les produits suivants\r\n\r\n${lines.join('\n')}\n\n*Total :* ${money(subtotal)}`
  if (form) {
    t += `\n\n*Coordonnées*\n${form.first} ${form.last}\n${form.address}\n${form.zip} ${form.city}\n${form.country}\nTéléphone : ${form.phone}\nE-mail : ${form.email}`
    if (form.notes) t += `\nRemarques : ${form.notes}`
  }
  return t + '\r\n\r\nMerci !'
}

export function Cart() {
  const { cart, updateQty, removeItem, subtotal } = useStore()
  return (
    <>
      <Seo path="/cart/" />
      <PageTitle title="Panier" crumbs={[<Link to="/">Accueil</Link>, 'Panier']} />
      <div className="container section">
        {cart.length === 0 ? (
          <div className="empty">
            <p>Votre panier est vide.</p>
            <Link className="btn" to="/shop/">Retour à la boutique</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <table className="cart-table">
              <thead><tr><th /><th /><th>Produit</th><th>Prix</th><th>Quantité</th><th>Sous-total</th></tr></thead>
              <tbody>
                {cart.map((i) => (
                  <tr key={i.key}>
                    <td><button className="rm" aria-label="Retirer" onClick={() => removeItem(i.key)}><IconClose /></button></td>
                    <td><img src={i.image} alt="" loading="lazy" decoding="async" /></td>
                    <td data-label="Produit"><Link to={`/product/${i.slug}/`}>{i.name}</Link>{i.variation && <small>Spécification : {i.variation}</small>}</td>
                    <td data-label="Prix">{money(i.price)}</td>
                    <td data-label="Quantité"><div className="qty">
                      <button onClick={() => updateQty(i.key, i.qty - 1)}>−</button>
                      <input type="number" value={i.qty} min="1" onChange={(e) => updateQty(i.key, +e.target.value || 1)} aria-label="Quantité" />
                      <button onClick={() => updateQty(i.key, i.qty + 1)}>+</button>
                    </div></td>
                    <td data-label="Sous-total"><strong>{money(i.price * i.qty)}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="totals">
              <h3>Total du panier</h3>
              <p><span>Sous-total</span><strong>{money(subtotal)}</strong></p>
              <p><span>Total</span><strong>{money(subtotal)}</strong></p>
              <Link className="btn wide" to="/checkout/">Valider la commande</Link>
              <a className="btn-wa wide" href={waLink(orderText(cart, subtotal))} target="_blank" rel="noreferrer"><IconWhatsApp /> Commander via WhatsApp</a>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export function Checkout() {
  const { cart, subtotal, clearCart } = useStore()
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ first: '', last: '', country: '', address: '', city: '', zip: '', phone: '', email: '', notes: '' })
  const f = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })
  const submit = (e) => {
    e.preventDefault()
    window.open(waLink(orderText(cart, subtotal, form)), '_blank', 'noopener')
    clearCart(); setDone(true)
  }
  return (
    <>
      <Seo path="/checkout/" />
      <PageTitle title="Commande" crumbs={[<Link to="/">Accueil</Link>, 'Commande']} />
      <div className="container section">
        {done ? (
          <div className="empty"><h3>Merci, votre commande a bien été envoyée.</h3><p>Notre équipe vous la confirmera sur WhatsApp ou par e-mail ({SITE.email}).</p><Link className="btn" to="/shop/">Continuer mes achats</Link></div>
        ) : cart.length === 0 ? (
          <div className="empty"><p>Votre panier est vide.</p><Link className="btn" to="/shop/">Retour à la boutique</Link></div>
        ) : (
          <form className="checkout" onSubmit={submit}>
            <div>
              <h3>Coordonnées de livraison</h3>
              <div className="form-grid">
                <label>Prénom *<input required {...f('first')} /></label>
                <label>Nom *<input required {...f('last')} /></label>
                <label className="full">Pays / région *<input required {...f('country')} /></label>
                <label className="full">Adresse *<input required {...f('address')} /></label>
                <label>Ville *<input required {...f('city')} /></label>
                <label>Code postal<input {...f('zip')} /></label>
                <label>Téléphone *<input required type="tel" {...f('phone')} /></label>
                <label>Adresse e-mail *<input required type="email" {...f('email')} /></label>
                <label className="full">Remarques sur la commande (facultatif)<textarea rows="4" {...f('notes')} /></label>
              </div>
            </div>
            <div className="totals">
              <h3>Votre commande</h3>
              {cart.map((i) => <p key={i.key}><span>{i.name}{i.variation && ` – ${i.variation}`} × {i.qty}</span><strong>{money(i.price * i.qty)}</strong></p>)}
              <p><span>Sous-total</span><strong>{money(subtotal)}</strong></p>
              <p className="grand"><span>Total</span><strong>{money(subtotal)}</strong></p>
              <p className="note">Votre commande est transmise à notre équipe sur WhatsApp, qui vous confirmera la disponibilité, la livraison et le paiement.</p>
              <button className="btn wide">Passer la commande</button>
            </div>
          </form>
        )}
      </div>
    </>
  )
}

export function Wishlist() {
  const { wishlist } = useStore()
  const items = wishlist.map((s) => bySlug[s]).filter(Boolean)
  return (
    <>
      <Seo path="/wishlist/" />
      <PageTitle title="Favoris" crumbs={[<Link to="/">Accueil</Link>, 'Favoris']} />
      <div className="container section">
        {items.length ? <div className="grid grid-4 bordered">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
          : <div className="empty"><h3>Votre liste de favoris est vide.</h3><p>Vous n’avez encore ajouté aucun produit à vos favoris.</p><Link className="btn" to="/shop/">Retour à la boutique</Link></div>}
      </div>
    </>
  )
}

export function Compare() {
  const { compare, toggleCompare } = useStore()
  const items = compare.map((s) => bySlug[s]).filter(Boolean)
  return (
    <>
      <Seo path="/compare/" />
      <PageTitle title="Comparateur" crumbs={[<Link to="/">Accueil</Link>, 'Comparateur']} />
      <div className="container section">
        {items.length ? (
          <div className="compare-wrap"><table className="compare">
            <tbody>
              <tr><th /> {items.map((p) => <td key={p.slug}><button className="link" onClick={() => toggleCompare(p.slug)}>Retirer</button><img src={p.images[0]} alt="" loading="lazy" decoding="async" /><Link to={`/product/${p.slug}/`}>{p.name}</Link></td>)}</tr>
              <tr><th>Prix</th>{items.map((p) => <td key={p.slug}><ProductPrice p={p} /></td>)}</tr>
              <tr><th>Note</th>{items.map((p) => <td key={p.slug}>{p.rating.toFixed(2).replace('.', ',')} / 5 ({p.reviews})</td>)}</tr>
              <tr><th>Options</th>{items.map((p) => <td key={p.slug}>{p.attributes.map((a) => a.options.map(trOpt).join(', ')).join(' | ') || '—'}</td>)}</tr>
              <tr><th>Disponibilité</th>{items.map((p) => <td key={p.slug}>{p.inStock ? 'En stock' : 'Rupture de stock'}</td>)}</tr>
            </tbody>
          </table></div>
        ) : <div className="empty"><h3>Le comparateur est vide.</h3><p>Aucun produit n’a été ajouté. Ajoutez des produits pour pouvoir les comparer.</p><Link className="btn" to="/shop/">Retour à la boutique</Link></div>}
      </div>
    </>
  )
}
export function Account() {
  const [msg, setMsg] = useState('')
  const sub = (e) => { e.preventDefault(); setMsg('L’espace client sera bientôt disponible. En attendant, commandez via WhatsApp ou la page de commande.') }
  return (
    <>
      <Seo path="/my-account/" />
      <PageTitle title="Mon compte" crumbs={[<Link to="/">Accueil</Link>, 'Mon compte']} />
      <div className="container section account">
        {msg && <p className="notice full">{msg}</p>}
        <form onSubmit={sub}>
          <h3>Connexion</h3>
          <label>Identifiant ou adresse e-mail *<input required /></label>
          <label>Mot de passe *<input type="password" required /></label>
          <label className="check"><input type="checkbox" /> Se souvenir de moi</label>
          <button className="btn">Se connecter</button>
          <a href={`mailto:${SITE.email}?subject=Mot de passe oublié`}>Mot de passe oublié ?</a>
        </form>
        <form onSubmit={sub}>
          <h3>Créer un compte</h3>
          <label>Adresse e-mail *<input type="email" required /></label>
          <p className="note">Un lien pour créer votre mot de passe sera envoyé à votre adresse e-mail.</p>
          <button className="btn">S’inscrire</button>
        </form>
      </div>
    </>
  )
}
