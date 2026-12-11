import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { bySlug, products, trTag } from '../data'
import { Stars } from '../components/Bits'
import BuyBox from '../components/BuyBox'
import ProductCard from '../components/ProductCard'
import Carousel from '../components/Carousel'
import { IconFacebook, IconLinkedin, IconPinterest, IconTelegram, IconX } from '../components/Icons'
import NotFound from './NotFound'
import Seo from '../components/Seo'
import { absUrl, INDEXED_PRODUCTS } from '../seo'

// Pas de note ni d'avis ici : Google exige des avis authentiques et lisibles sur la page.
function productLd(p, path, description) {
  const prices = p.variations.length ? p.variations.map((v) => v.price) : [p.price]
  const min = Math.min(...prices), max = Math.max(...prices)
  const offer = { priceCurrency: 'EUR', url: absUrl(path), availability: `https://schema.org/${p.inStock ? 'InStock' : 'OutOfStock'}` }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product', name: p.name, description, image: p.images.map(absUrl), ...(p.sku && { sku: p.sku }),
        offers: min === max ? { '@type': 'Offer', price: min, ...offer } : { '@type': 'AggregateOffer', lowPrice: min, highPrice: max, offerCount: prices.length, ...offer },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [['Accueil', '/'], ['Boutique', '/shop/'], [p.name, path]].map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absUrl(to) })),
      },
    ],
  }
}

export default function Product() {
  const { slug } = useParams()
  const p = bySlug[slug]
  const [tab, setTab] = useState(0)
  const [zoom, setZoom] = useState(false)
  if (!p) return <NotFound />
  const idx = products.indexOf(p)
  const prev = products[idx - 1], next = products[idx + 1]
  const mainCat = p.categories.find((c) => c.slug !== 'popular-peptides') || p.categories[0]
  const related = products.filter((x) => x !== p && x.categories.some((c) => p.categories.some((d) => d.slug === c.slug))).slice(0, 8)
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const path = `/product/${p.slug}/`
  const seo = INDEXED_PRODUCTS[p.slug]
  return (
    <div className="container product-page">
      <Seo path={path} title={seo?.title || `${p.name} | Labo Peptide`} description={seo?.description} image={p.images[0]} type="product" index={!!seo} jsonLd={seo && productLd(p, path, seo.description)} />
      <div className="product-top">
        <div className={'gallery' + (zoom ? ' zoom' : '')} onClick={() => setZoom(!zoom)}>
          <img src={p.images[0]} alt={p.name} loading="lazy" decoding="async" />
        </div>
        <div className="summary">
          <div className="summary-nav">
            <nav className="crumbs"><Link to="/">Accueil</Link>{mainCat && <Link to={`/product-category/${mainCat.slug}/`}>{mainCat.name}</Link>}<span>{p.name}</span></nav>
            <div>
              {prev && <Link to={`/product/${prev.slug}/`} title={prev.name}>‹</Link>}
              <Link to="/shop/" title="Retour aux produits">▦</Link>
              {next && <Link to={`/product/${next.slug}/`} title={next.name}>›</Link>}
            </div>
          </div>
          {!p.inStock && <span className="badge badge-hot">Rupture de stock</span>}
          <h1>{p.name}</h1>
          <Stars rating={p.rating} count={p.reviews} />
          <div className="rich short" dangerouslySetInnerHTML={{ __html: p.short }} />
          <BuyBox p={p} />
          <div className="meta">
            {p.sku && <p><strong>Réf. :</strong> {p.sku}</p>}
            <p><strong>Catégories :</strong> {p.categories.map((c, i) => <span key={c.slug}>{i > 0 && ', '}<Link to={`/product-category/${c.slug}/`}>{c.name}</Link></span>)}</p>
            {p.tags.length > 0 && <p><strong>Étiquettes :</strong> {p.tags.map(trTag).join(', ')}</p>}
            <p className="share"><strong>Partager :</strong>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label="Facebook"><IconFacebook /></a>
              <a href={`https://x.com/share?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label="X"><IconX /></a>
              <a href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label="Pinterest"><IconPinterest /></a>
              <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconLinkedin /></a>
              <a href={`https://telegram.me/share/url?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label="Telegram"><IconTelegram /></a>
            </p>
          </div>
        </div>
      </div>

      <div className="ptabs">
        {['Description', `Avis (${p.reviews})`, 'Livraison'].map((t, i) => <button key={t} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>{t}</button>)}
      </div>
      <div className="ptab-body">
        {tab === 0 && <div className="rich" dangerouslySetInnerHTML={{ __html: p.description || p.short }} />}
        {tab === 1 && (
          <div className="reviews">
            <div className="reviews-summary"><strong>{p.rating.toFixed(2).replace('.', ',')}</strong><Stars rating={p.rating} /><span>Basé sur {p.reviews} avis</span></div>
            <p>Seuls les clients connectés ayant acheté ce produit peuvent laisser un avis.</p>
          </div>
        )}
        {tab === 2 && (
          <div className="rich">
            <p>Les commandes sont généralement traitées sous 1 à 3 jours ouvrés. La livraison nationale est estimée à 3 à 7 jours ouvrés après expédition ; la livraison internationale est disponible vers la plupart des pays (7 à 14 jours ouvrés selon la destination et le dédouanement).</p>
            <p>Dès l’expédition, un lien de suivi vous est envoyé par e-mail ou sur WhatsApp. Consultez notre <Link to="/refund_returns/">politique de livraison, retours et remboursements</Link> pour tous les détails.</p>
          </div>
        )}
      </div>

      {related.length > 0 && (
        <section className="section">
          <h3 className="section-h">Produits similaires</h3>
          <Carousel perView={4}>{related.map((r) => <ProductCard key={r.slug} p={r} />)}</Carousel>
        </section>
      )}
    </div>
  )
}
