import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQS, FEATURED, IMG } from './content'
import { IconChevron } from '../components/Icons'

export function FeatureCard({ img, title, text }) {
  return (
    <div className="feature">
      <div className="feature-img"><img src={img} alt={title} loading="lazy" decoding="async" /></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

export function FaqList({ items = FAQS }) {
  const [open, setOpen] = useState(-1)
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div key={q} className={'faq-item' + (open === i ? ' open' : '')}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><IconChevron dir={open === i ? 'up' : 'down'} /> {q}</button>
          {open === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  )
}

export function ScienceBlocks() {
  return (
    <>
      <section className="science-hero container">
        <img src={IMG.brand} alt="LABO Peptide" loading="lazy" decoding="async" />
        <p>Découvrez la science qui se cache derrière nos peptides, formulés pour la performance, la santé et la longévité. Fondés sur la recherche, conçus pour des résultats.</p>
      </section>
      <section className="container section">
        <h2 className="section-h center">Peptides à la une</h2>
        <div className="features">{FEATURED.map(([img, t, d]) => <FeatureCard key={t} img={img} title={t} text={d} />)}</div>
      </section>
      <section className="container section rnd">
        <img src={IMG.lab} alt="Laboratoire" loading="lazy" decoding="async" />
        <div className="boxed">
          <h4>Recherche &amp; développement</h4>
          <p>Nos peptides sont développés dans des laboratoires de pointe par des scientifiques experts. Chaque lot est soumis à des tests rigoureux de pureté, de puissance et d’efficacité.</p>
          <p>Nous utilisons des techniques de biologie moléculaire de pointe pour concevoir des peptides qui ciblent des voies spécifiques, afin de garantir des résultats sûrs et optimaux à nos clients.</p>
          <p>De la conception à la production, notre recherche s’appuie sur des formulations fondées sur les preuves et sur l’optimisation de la biodisponibilité.</p>
        </div>
      </section>
      <section className="container section">
        <h4 className="boxed-title">Questions fréquentes</h4>
        <FaqList />
      </section>
      <section className="container section">
        <div className="cta">
          <h4>Prêt à explorer la science ?</h4>
          <p>Découvrez nos peptides premium formulés pour la performance, la santé et le bien-être.</p>
          <Link className="btn btn-light" to="/shop/">Visiter la boutique</Link>
        </div>
      </section>
    </>
  )
}
