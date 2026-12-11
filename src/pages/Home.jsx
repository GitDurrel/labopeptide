import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data'
import ProductCard from '../components/ProductCard'
import Carousel from '../components/Carousel'
import { IconArrowCircle } from '../components/Icons'
import { IMG } from './content'
import Seo from '../components/Seo'
import { SITE } from '../config'
import { absUrl, OG_IMAGE } from '../seo'

const HOME_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': absUrl('/#organization'), name: SITE.brand, url: absUrl('/'), logo: absUrl(OG_IMAGE), email: SITE.email, telephone: SITE.phone },
    { '@type': 'WebSite', '@id': absUrl('/#website'), name: SITE.brand, url: absUrl('/'), inLanguage: 'fr', publisher: { '@id': absUrl('/#organization') } },
  ],
}

function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map((t, i) => <button key={t} className={i === active ? 'on' : ''} onClick={() => onChange(i)}>{t}</button>)}
    </div>
  )
}

export default function Home() {
  const [t1, setT1] = useState(0)
  const [t2, setT2] = useState(0)
  const lists = useMemo(() => {
    const byReviews = [...products].sort((a, b) => b.reviews - a.reviews || b.rating - a.rating)
    const byRating = [...products].sort((a, b) => b.rating - a.rating)
    const popular = products.filter((p) => p.categories.some((c) => c.slug === 'popular-peptides'))
    const byDiscount = [...products].sort((a, b) => (b.regular - b.price) / (b.regular || 1) - (a.regular - a.price) / (a.regular || 1))
    return { latest: products, byReviews, byRating, popular, byDiscount }
  }, [])
  const tab1 = [lists.latest, lists.byReviews, lists.byRating, lists.popular][t1].slice(0, 30)
  const tab2 = [lists.latest, lists.popular, lists.byReviews][t2].slice(0, 6)
  const saleHero = lists.byDiscount.find((p) => p.slug === '5-amino-1mq') || lists.byDiscount[0]
  const grid = [...products].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })).slice(0, 18)

  return (
    <>
      <Seo path="/" jsonLd={HOME_LD} />
      <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(4,47,30,.62),rgba(4,47,30,.62)),url(${IMG.lab})` }}>
        <div className="container">
          <h1>Peptides de recherche premium</h1>
          <p>Qualité garantie, livraison rapide et pureté vérifiée</p>
        </div>
      </section>

      <section className="container section">
        <div className="panel">
          <div className="panel-head"><Tabs tabs={['Populaires', 'Meilleures ventes', 'Très demandés', 'Incontournables']} active={t1} onChange={setT1} /></div>
          <Carousel key={t1}>{tab1.map((p) => <ProductCard key={p.slug} p={p} hot />)}</Carousel>
        </div>
      </section>

      <section className="container section about-home">
        <img src={IMG.lab} alt="Laboratoire Labo Peptide" loading="lazy" decoding="async" />
        <div>
          <p className="eyebrow">Notre entreprise</p>
          <h2>À PROPOS DE LABO PEPTIDE</h2>
          <p className="about-text">LaboPeptide™ est un fournisseur de confiance de peptides de recherche premium, offrant qualité, régularité et fiabilité aux chercheurs du monde entier. Nous travaillons exclusivement avec des fabricants certifiés OMS/BPF et conformes à la norme ISO 9001:2015 afin de garantir les plus hauts standards de pureté et une intégrité irréprochable des produits. Notre exigence d’excellence nous permet de proposer un rapport qualité-prix exceptionnel tout en maintenant une qualité de premier plan. LaboPeptide™ est fier de soutenir la communauté scientifique avec des produits fiables et des ressources de recherche à jour qui contribuent à faire progresser l’étude des peptides et des protéines.</p>
          <Link className="btn btn-dark" to="/about-us-3/">En savoir plus <IconArrowCircle /></Link>
        </div>
      </section>

      <section className="container section sale-split">
        <div>
          <h3 className="section-h">Promotions</h3>
          <ProductCard p={saleHero} large />
        </div>
        <div>
          <div className="panel-head plain">
            <h3 className="section-h inline">Offres spéciales</h3>
            <Tabs tabs={['Nouveautés', 'À la une', 'Meilleures ventes']} active={t2} onChange={setT2} />
          </div>
          <div className="grid grid-3">{tab2.map((p) => <ProductCard key={p.slug} p={p} hot />)}</div>
        </div>
      </section>

      <section className="container section">
        <div className="grid-title"><h3>Tous nos peptides les plus vendus</h3></div>
        <div className="grid grid-6 bordered">{grid.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        <p className="center"><Link className="btn" to="/shop/">Voir tous les produits</Link></p>
      </section>
    </>
  )
}
