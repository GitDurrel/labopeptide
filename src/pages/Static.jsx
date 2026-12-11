import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import Seo from '../components/Seo'
import { SITE } from '../config'
import { IconMail, IconTelegram, IconWhatsApp } from '../components/Icons'
import { COAS, IMG } from './content'
import { FeatureCard, FaqList, ScienceBlocks } from './Sections'

export function About() {
  return (
    <>
      <Seo path="/about-us-3/" />
      <section className="intro container">
        <h1>À propos de LABO Peptide</h1>
        <p>Chez LABO Peptide, nous nous engageons à vous proposer les peptides les plus avancés, sûrs et efficaces pour vos objectifs de bien-être, de forme physique et de soin de la peau. Notre mission : allier science et innovation pour proposer des peptides de haute qualité qui renforcent naturellement votre corps.</p>
        <h4>Notre mission</h4>
        <p>Nous voulons améliorer la santé, la beauté et la vitalité grâce à des peptides premium, en associant des formules fondées sur la recherche à un contrôle qualité strict pour des résultats dignes de confiance.</p>
      </section>
      <section className="container section">
        <div className="features three">
          <FeatureCard img={IMG.b8} title="Peptides premium" text="Notre gamme comprend des peptides pour la croissance musculaire, la gestion du poids, l’anti-âge, le soin de la peau et le soutien métabolique. Chaque produit est conçu pour cibler des processus biologiques précis afin d’obtenir des résultats optimaux." />
          <FeatureCard img={IMG.p122} title="Formulations innovantes" text="Nous utilisons des technologies de pointe pour formuler des peptides offrant une stabilité, une absorption et une biodisponibilité maximales. Chaque formule est rigoureusement testée pour garantir efficacité et sécurité." />
          <FeatureCard img={IMG.beta} title="Une marque de confiance" text="LABO Peptide est synonyme de qualité, de transparence et de confiance. Nous nous engageons à informer nos clients et à proposer des produits appuyés par la recherche et les données scientifiques." />
        </div>
      </section>
      <section className="container section">
        <h2 className="section-h center">Notre laboratoire &amp; assurance qualité</h2>
        <p className="lead center">Tous les peptides Labo Peptide sont fabriqués dans des laboratoires de pointe selon des normes de contrôle qualité strictes. Chaque lot est testé pour sa pureté, sa puissance et sa sécurité, pour vous garantir le meilleur à chaque fois.</p>
        <div className="features three">
          <FeatureCard img={IMG.lab} title="Des scientifiques experts" text="Notre équipe de chercheurs et de techniciens de laboratoire développe sans relâche des solutions peptidiques innovantes, alliant science et précision pour des résultats constants." />
          <FeatureCard img={IMG.brand} title="Certifiés & testés" text="Tous nos produits sont testés par des laboratoires indépendants pour garantir conformité, sécurité et fiabilité. La transparence est au cœur de notre activité, pour que chaque achat se fasse en toute confiance." />
          <FeatureCard img={IMG.alpha} title="Engagement client" text="La satisfaction de nos clients est notre priorité : service irréprochable, conseils détaillés et information sur l’utilisation des peptides pour aider chacun à atteindre ses objectifs de santé et de bien-être." />
        </div>
      </section>
      <section className="container section">
        <h2 className="section-h center">Pourquoi choisir LABO Peptide ?</h2>
        <p className="lead center">Nous réunissons science, sécurité et innovation pour proposer des peptides premium dédiés à la santé, à la forme et à la beauté. Faites confiance à LABO Peptide pour des produits de qualité qui transforment votre parcours bien-être.</p>
      </section>
      <ScienceBlocks />
    </>
  )
}

export function Science() {
  return <><Seo path="/our-science/" /><PageTitle title="Notre science" crumbs={[<Link to="/">Accueil</Link>, 'Notre science']} /><ScienceBlocks /></>
}

export function Faqs() {
  return (
    <>
      <Seo path="/faqs/" />
      <PageTitle title="FAQ" crumbs={[<Link to="/">Accueil</Link>, 'FAQ']} />
      <section className="container section narrow">
        <h4 className="boxed-title">Questions fréquentes</h4>
        <p className="lead center">Bienvenue sur la FAQ de LABO Peptide ! Vous trouverez ici les réponses aux questions les plus fréquentes sur nos produits, notre science, la livraison et bien plus. Parcourez notre sélection pour tout savoir sur les peptides.</p>
        <FaqList />
      </section>
    </>
  )
}

export function Certificate() {
  const [big, setBig] = useState(null)
  return (
    <>
      <Seo path="/coa/" />
      <PageTitle title="Certificats d’analyse" crumbs={[<Link to="/">Accueil</Link>, 'Certificats']} />
      <section className="container section">
        <div className="coa-grid">{COAS.map((c) => <button key={c} onClick={() => setBig(c)}><img src={c} alt="Certificat d’analyse" loading="lazy" decoding="async" /></button>)}</div>
      </section>
      {big && <div className="modal-wrap" onClick={() => setBig(null)}><img className="lightbox" src={big} alt="Certificat d’analyse" loading="lazy" decoding="async" /></div>}
    </>
  )
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' })
  const f = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })
  const submit = (e) => {
    e.preventDefault()
    const body = `${form.message}\n\n${form.name}\n${form.email}\n${form.phone}\n${form.company}`
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Message de ' + form.name)}&body=${encodeURIComponent(body)}`
  }
  return (
    <>
      <Seo path="/contact-us/" />
      <PageTitle title="Contactez-nous" crumbs={[<Link to="/">Accueil</Link>, 'Contact']} />
      <section className="container section contact">
        <div className="contact-info">
          <h4>Nos coordonnées</h4>
          <a className="contact-line wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer"><IconWhatsApp /> WhatsApp <span>+{SITE.whatsapp}</span></a>
          <a className="contact-line tg" href={SITE.telegram} target="_blank" rel="noreferrer"><IconTelegram /> Telegram <span>@labopeptide</span></a>
          <a className="contact-line mail" href={`mailto:${SITE.email}`}><IconMail /> E-mail <span>{SITE.email}</span></a>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h4>Une question ? Écrivez-nous</h4>
          <div className="form-grid">
            <label>Votre nom<input required {...f('name')} /></label>
            <label>Votre e-mail<input required type="email" {...f('email')} /></label>
            <label>Téléphone<input type="tel" {...f('phone')} /></label>
            <label>Société<input {...f('company')} /></label>
            <label className="full">Votre message<textarea rows="6" required {...f('message')} /></label>
          </div>
          <button className="btn">Envoyer</button>
        </form>
      </section>
    </>
  )
}

export function Refund() {
  return (
    <>
      <Seo path="/refund_returns/" />
      <section className="intro container">
        <h1>Livraison, retours &amp; remboursements</h1>
        <p>Votre satisfaction et votre confiance sont au cœur de tout ce que nous faisons.</p>
      </section>
      <section className="container section policy">
        <div>
          <h2>Politique de livraison</h2>
          <p>Nous mettons un point d’honneur à ce que chaque commande LABO PEPTIDE soit traitée avec soin et livrée le plus rapidement possible. Dès la confirmation de votre commande, notre équipe en commence la préparation pour une expédition rapide.</p>
          <ul>
            <li><strong>Délai de traitement :</strong> les commandes sont généralement traitées sous 1 à 3 jours ouvrés.</li>
            <li><strong>Livraison nationale :</strong> livraison estimée sous 3 à 7 jours ouvrés après expédition.</li>
            <li><strong>Livraison internationale :</strong> disponible vers la plupart des pays. La livraison peut prendre 7 à 14 jours ouvrés selon la destination et le dédouanement.</li>
            <li><strong>Suivi :</strong> dès l’expédition, un lien de suivi vous est envoyé par e-mail ou sur WhatsApp.</li>
            <li><strong>Retards :</strong> des facteurs extérieurs (douane, transporteur) peuvent légèrement allonger les délais. Nous vous tiendrons toujours informé.</li>
          </ul>
          <p>Chaque colis est préparé avec précision, avec le même soin que celui que nous apportons à nos formulations.</p>
        </div>
        <div>
          <h2>Politique de retour</h2>
          <p>Votre confiance compte plus que tout. Si, pour une raison quelconque, vous n’êtes pas satisfait de votre commande, nous sommes là pour trouver une solution.</p>
          <ul>
            <li>Les retours sont acceptés dans les 14 jours suivant la réception de l’article.</li>
            <li>Les articles doivent être inutilisés, non ouverts et dans leur emballage d’origine.</li>
            <li>En raison de la nature des produits de soin et à base de peptides, les articles ouverts ou utilisés ne peuvent pas être retournés pour des raisons d’hygiène.</li>
            <li>Pour effectuer un retour, contactez notre service client en indiquant votre numéro de commande et le motif du retour.</li>
            <li>Une fois le retour accepté, nous vous communiquerons les instructions et l’adresse de retour.</li>
          </ul>
        </div>
        <div>
          <h2>Politique de remboursement</h2>
          <p>Après réception et vérification de l’article retourné, nous vous informerons de l’acceptation ou du refus de votre remboursement.</p>
          <ul>
            <li>Les remboursements acceptés sont traités sous 5 à 10 jours ouvrés.</li>
            <li>Le remboursement est effectué via le moyen de paiement utilisé lors de la commande.</li>
            <li>Le cas échéant, un remboursement partiel peut être accordé pour les articles qui ne sont pas dans leur état d’origine ou retournés hors délai.</li>
            <li>Les frais de livraison ne sont pas remboursables, sauf erreur de notre part.</li>
            <li>Si votre remboursement n’apparaît pas après le délai indiqué, vérifiez auprès de votre banque ou de votre prestataire de paiement avant de nous contacter.</li>
          </ul>
        </div>
        <div>
          <h2>Échanges</h2>
          <p>Nous remplaçons uniquement les articles défectueux ou endommagés à la réception. Pour demander un échange, contactez notre équipe dans les 7 jours suivant la réception de votre commande. Une preuve du dommage pourra être demandée pour accélérer le traitement.</p>
        </div>
      </section>
    </>
  )
}

export function Privacy() {
  return (
    <>
      <Seo path="/privacy-policy/" />
      <PageTitle title="Politique de confidentialité" crumbs={[<Link to="/">Accueil</Link>, 'Confidentialité']} />
      <section className="container section narrow policy">
        <div>
          <h2>Qui sommes-nous</h2>
          <p>L’adresse de notre site est labopeptide.com. Pour toute question relative à vos données, contactez-nous à <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          <h2>Données collectées</h2>
          <p>Lorsque vous passez commande ou nous contactez, nous collectons les informations que vous fournissez (nom, adresse, téléphone, e-mail) uniquement pour traiter votre commande et répondre à votre demande. Votre panier, vos favoris et vos préférences sont stockés localement dans votre navigateur.</p>
          <h2>Cookies</h2>
          <p>Nous utilisons des cookies pour améliorer votre expérience sur notre site. En poursuivant votre navigation, vous acceptez leur utilisation.</p>
          <h2>Vos droits</h2>
          <p>Vous pouvez à tout moment demander l’accès à vos données personnelles ou leur suppression en nous contactant.</p>
        </div>
      </section>
    </>
  )
}

export function Blog() {
  return (
    <>
      <Seo path="/blog/" />
      <PageTitle title="Blog" crumbs={[<Link to="/">Accueil</Link>, 'Blog']} />
      <section className="container section"><div className="empty"><p>Aucun article pour le moment.</p><Link className="btn" to="/our-science/">Découvrir notre science</Link></div></section>
    </>
  )
}
