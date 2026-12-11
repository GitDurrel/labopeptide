import { SITE } from './config.js'

// Réglages SEO : utilisés par le site (composant Seo) et par scripts/sitemap.mjs.
// index: false => la page porte « noindex » et n'apparaît pas dans le sitemap.

export const OG_IMAGE = '/images/og-image.png'
export const absUrl = (path) => SITE.url + path

export const PAGES = {
  '/': { index: true, title: 'Labo Peptide | Peptides de recherche', description: 'Labo Peptide : catalogue de peptides de recherche, informations produits, livraison suivie et service client 7j/7 par e-mail, WhatsApp et Telegram.' },
  '/shop/': { index: true, title: 'Boutique | Labo Peptide', description: 'Parcourez la boutique Labo Peptide : formats, prix et disponibilité de chaque référence. Commande simple par WhatsApp et livraison suivie.' },
  '/about-us-3/': { index: true, title: 'À propos de nous | Labo Peptide', description: 'Découvrez Labo Peptide : notre mission, notre équipe et notre façon de travailler, de la sélection des produits au service client.' },
  '/our-science/': { index: true, title: 'Notre science | Labo Peptide', description: 'Comment Labo Peptide aborde la recherche et le développement des peptides : méthodes, contrôle qualité et questions fréquentes.' },
  '/faqs/': { index: true, title: 'FAQ : questions fréquentes | Labo Peptide', description: 'Conservation, commande, livraison, retours : les réponses de Labo Peptide aux questions les plus fréquentes.' },
  '/contact-us/': { index: true, title: 'Contact | Labo Peptide', description: 'Contactez Labo Peptide par e-mail, WhatsApp, Telegram ou avec le formulaire. Notre équipe répond 7j/7.' },
  '/refund_returns/': { index: true, title: 'Livraison, retours et remboursements | Labo Peptide', description: 'Délais de livraison, retours sous 14 jours, remboursements et échanges : toutes les conditions de Labo Peptide.' },
  '/privacy-policy/': { index: true, title: 'Politique de confidentialité | Labo Peptide', description: 'Données collectées, cookies et droits : la politique de confidentialité de Labo Peptide.' },
  // Certificats établis au nom d'autres sociétés : à remplacer avant de passer à true.
  '/coa/': { index: false, title: 'Certificats d’analyse | Labo Peptide' },
  // Aucun article pour le moment : passer à true avec le premier article.
  '/blog/': { index: false, title: 'Blog | Labo Peptide' },
  '/cart/': { index: false, title: 'Panier | Labo Peptide' },
  '/checkout/': { index: false, title: 'Commande | Labo Peptide' },
  '/wishlist/': { index: false, title: 'Favoris | Labo Peptide' },
  '/compare/': { index: false, title: 'Comparateur | Labo Peptide' },
  '/my-account/': { index: false, title: 'Mon compte | Labo Peptide' },
}

// Seules ces fiches sont proposées à Google. Voir LISTE-PRODUITS-A-VALIDER.md :
// les produits « à retirer » ne doivent pas être ajoutés ici.
// « glutathione-2 » est absent car c'est un doublon de « glutathione » sans description.
export const INDEXED_PRODUCTS = {
  'ghk-cu-50mg-x-10-vials': { title: 'GHK-Cu 50 mg x 10 | Labo Peptide', description: 'GHK-Cu (peptide de cuivre) en lot de 10 x 50 mg : prix, disponibilité et commande chez Labo Peptide.' },
  'ghk-cu-100mg-x-10-vials': { title: 'GHK-Cu 100 mg x 10 | Labo Peptide', description: 'GHK-Cu (peptide de cuivre) en lot de 10 x 100 mg : prix, disponibilité et commande chez Labo Peptide.' },
  'ahk-cu': { title: 'AHK-Cu, peptide de cuivre | Labo Peptide', description: 'AHK-Cu, peptide de cuivre utilisé comme ingrédient cosmétique : prix, disponibilité et commande chez Labo Peptide.' },
  'snap-8': { title: 'SNAP-8, octapeptide cosmétique | Labo Peptide', description: 'SNAP-8, octapeptide de synthèse utilisé comme ingrédient cosmétique topique : formats, prix et disponibilité.' },
  'hyaluronic-acid': { title: 'Acide hyaluronique | Labo Peptide', description: 'Acide hyaluronique, ingrédient cosmétique hydratant : prix, disponibilité et commande chez Labo Peptide.' },
  glutathione: { title: 'Glutathion (GSH) | Labo Peptide', description: 'Glutathion (GSH), tripeptide composé de trois acides aminés : formats, prix et disponibilité chez Labo Peptide.' },
}
