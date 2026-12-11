import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { SITE, money } from '../config'
import { useStore } from '../store'
import {
  IconCart, IconClose, IconFacebook, IconLinkedin, IconMail, IconMenu, IconPinterest, IconSearch, IconTelegram, IconWhatsApp, IconX, IconHeart,
} from './Icons'

const QuickView = lazy(() => import('./QuickView'))

export const NAV = [
  ['/', 'Accueil'], ['/about-us-3/', 'À propos'], ['/contact-us/', 'Contact'], ['/our-science/', 'Notre science'],
  ['/shop/', 'Boutique'], ['/coa/', 'Certificats'], ['/faqs/', 'FAQ'], ['/refund_returns/', 'Retours et remboursements'],
]

function SearchForm({ onDone }) {
  const [q, setQ] = useState('')
  const nav = useNavigate()
  return (
    <form className="search" onSubmit={(e) => { e.preventDefault(); nav(`/shop/?s=${encodeURIComponent(q)}`); onDone && onDone() }}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher des produits" aria-label="Rechercher des produits" />
      <button aria-label="Rechercher"><IconSearch /></button>
    </form>
  )
}

function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeItem, subtotal } = useStore()
  return (
    <>
      <div className={'overlay' + (cartOpen ? ' show' : '')} onClick={() => setCartOpen(false)} />
      <aside className={'drawer' + (cartOpen ? ' open' : '')}>
        <div className="drawer-head"><h3>Panier</h3><button onClick={() => setCartOpen(false)}><IconClose /> Fermer</button></div>
        {cart.length === 0 ? (
          <div className="drawer-empty">
            <IconCart />
            <p>Aucun produit dans le panier.</p>
            <Link className="btn" to="/shop/" onClick={() => setCartOpen(false)}>Retour à la boutique</Link>
          </div>
        ) : (
          <>
            <ul className="mini-cart">
              {cart.map((i) => (
                <li key={i.key}>
                  <img src={i.image} alt="" loading="lazy" decoding="async" />
                  <div>
                    <Link to={`/product/${i.slug}/`} onClick={() => setCartOpen(false)}>{i.name}</Link>
                    {i.variation && <small>{i.variation}</small>}
                    <span>{i.qty} × {money(i.price)}</span>
                  </div>
                  <button aria-label="Retirer" onClick={() => removeItem(i.key)}><IconClose /></button>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <p className="subtotal"><strong>Sous-total :</strong> <span>{money(subtotal)}</span></p>
              <Link className="btn btn-outline" to="/cart/" onClick={() => setCartOpen(false)}>Voir le panier</Link>
              <Link className="btn" to="/checkout/" onClick={() => setCartOpen(false)}>Commander</Link>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

function AgeGate() {
  const [state, setState] = useState(() => { try { return localStorage.getItem('mia_age') } catch { return null } })
  if (state === 'ok') return null
  const ok = () => { try { localStorage.setItem('mia_age', 'ok') } catch { /* ignore */ } setState('ok') }
  return (
    <div className="modal-wrap age">
      <div className="modal age-box">
        {state === 'no' ? (
          <>
            <h2>Accès interdit</h2>
            <p>Votre accès est restreint en raison de votre âge.</p>
          </>
        ) : (
          <>
            <h2>Avez-vous plus de 18 ans ?</h2>
            <p>Vous devez avoir 18 ans ou plus pour consulter ce site. Veuillez confirmer votre âge pour entrer.</p>
            <div className="age-btns">
              <button className="btn" onClick={ok}>J’ai 18 ans ou plus</button>
              <button className="btn btn-light" onClick={() => setState('no')}>J’ai moins de 18 ans</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function CookieBar() {
  const [hide, setHide] = useState(() => { try { return localStorage.getItem('mia_cookie') === '1' } catch { return false } })
  if (hide) return null
  return (
    <div className="cookie">
      <p>Nous utilisons des cookies pour améliorer votre expérience sur notre site. En poursuivant votre navigation, vous acceptez leur utilisation.</p>
      <button className="btn" onClick={() => { try { localStorage.setItem('mia_cookie', '1') } catch { /* ignore */ } setHide(true) }}>Accepter</button>
    </div>
  )
}

function Floating() {
  return (
    <div className="floating">
      <a className="f-wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><IconWhatsApp /></a>
      <a className="f-tg" href={SITE.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><IconTelegram /></a>
      <a className="f-mail" href={`mailto:${SITE.email}`} aria-label="Email"><IconMail /></a>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img className="logo footer-logo" src={SITE.logoLight} alt={SITE.name} width="497" height="100" loading="lazy" decoding="async" />
          <p className="footer-mission">Notre mission : allier science et innovation pour proposer des peptides de haute qualité qui renforcent naturellement votre corps.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><Link to="/">Accueil</Link></li><li><Link to="/about-us-3/">À propos</Link></li><li><Link to="/contact-us/">Contact</Link></li>
            <li><Link to="/our-science/">Notre science</Link></li><li><Link to="/coa/">Certificats</Link></li><li><Link to="/shop/">Boutique</Link></li>
          </ul>
        </div>
        <div>
          <h4>Liens utiles</h4>
          <ul>
            <li><Link to="/refund_returns/">Retours et remboursements</Link></li><li><Link to="/privacy-policy/">Politique de confidentialité</Link></li>
            <li><Link to="/my-account/">Mon compte</Link></li><li><Link to="/checkout/">Commander</Link></li><li><Link to="/cart/">Panier</Link></li><li><Link to="/blog/">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4>Nous contacter</h4>
          <ul>
            <li><a href={`mailto:${SITE.email}`}>E-mail : {SITE.email}</a></li>
            <li><a href={`tel:${SITE.phone}`}>Téléphone : {SITE.phone}</a></li>
            <li>7j/7 – 24h/24</li>
          </ul>
        </div>
      </div>
      <div className="newsletter container">
        <h4>Inscrivez-vous et restez connecté à Labo Peptide</h4>
        <form onSubmit={(e) => { e.preventDefault(); e.target.reset(); alert('Merci pour votre inscription !') }}>
          <input type="email" required placeholder="Votre e-mail" aria-label="E-mail" />
          <button className="btn">S’inscrire</button>
        </form>
        <small>Utilisé conformément à notre <Link to="/privacy-policy/">politique de confidentialité</Link></small>
      </div>
      <div className="copyright">© {new Date().getFullYear()} {SITE.brand} Tous droits réservés.</div>
    </footer>
  )
}

export default function Layout() {
  const { count, setCartOpen, wishlist, setQuickView, quickView } = useStore()
  const [menu, setMenu] = useState(false)
  const loc = useLocation()
  useEffect(() => { window.scrollTo(0, 0); setMenu(false); setQuickView(null) }, [loc.pathname]) // eslint-disable-line
  return (
    <>
      <div className="topbar">
        <div className="container topbar-in">
          <span>{SITE.topbar}</span>
          <div className="socials">
            <a href={SITE.socials.facebook} aria-label="Facebook"><IconFacebook /></a>
            <a href={SITE.socials.x} aria-label="X"><IconX /></a>
            <a href={SITE.socials.pinterest} aria-label="Pinterest"><IconPinterest /></a>
            <a href={SITE.socials.linkedin} aria-label="LinkedIn"><IconLinkedin /></a>
            <a href={SITE.socials.telegram} aria-label="Telegram"><IconTelegram /></a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-in">
          <button className="burger" onClick={() => setMenu(true)} aria-label="Menu"><IconMenu /></button>
          <Link to="/" className="brand"><img className="logo" src={SITE.logo} alt={SITE.name} width="497" height="100" /></Link>
          <SearchForm />
          <div className="header-tools">
            <Link to="/wishlist/" className="tool wish" aria-label="Favoris"><IconHeart />{wishlist.length > 0 && <em>{wishlist.length}</em>}</Link>
            <button className="tool cart-btn" onClick={() => setCartOpen(true)} aria-label="Panier"><IconCart /><em>{count}</em></button>
            <a className="btn btn-dark tg-btn" href={SITE.telegram} target="_blank" rel="noreferrer">Rejoindre Telegram</a>
          </div>
        </div>
        <nav className="mainnav">
          <div className="container">
            {NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          </div>
        </nav>
      </header>
      <div className={'overlay' + (menu ? ' show' : '')} onClick={() => setMenu(false)} />
      <aside className={'mobile-menu' + (menu ? ' open' : '')}>
        <SearchForm onDone={() => setMenu(false)} />
        {NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
        <NavLink to="/wishlist/">Favoris</NavLink>
        <NavLink to="/my-account/">Mon compte</NavLink>
      </aside>
      <main>
        <Suspense fallback={<div className="page-loading" role="status" aria-label="Chargement" />}><Outlet /></Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <Floating />
      {quickView && <Suspense fallback={null}><QuickView slug={quickView} /></Suspense>}
      <nav className="mobile-bar">
        <Link to="/shop/">Boutique</Link>
        <Link to="/wishlist/">Favoris <em>{wishlist.length}</em></Link>
        <button onClick={() => setCartOpen(true)}>Panier <em>{count}</em></button>
        <Link to="/my-account/">Compte</Link>
      </nav>
      <CookieBar />
      <AgeGate />
    </>
  )
}
