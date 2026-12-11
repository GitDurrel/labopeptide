import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <section className="container section empty">
      <Seo title="Page introuvable | Labo Peptide" index={false} />
      <h1 className="big404">404</h1>
      <h3>Page introuvable.</h3>
      <p>Il semble que rien ne se trouve à cette adresse.</p>
      <Link className="btn" to="/">Retour à l’accueil</Link>
    </section>
  )
}
