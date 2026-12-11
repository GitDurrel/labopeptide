export const SITE = {
  name: 'PEPTIDE DES LABORATOIRES',
  brand: 'Labo Peptide',
  url: 'https://labopeptide.com', // adresse officielle, sans / final (canonical, sitemap)
  email: 'support@labopeptide.com',
  phone: '+33753012117',
  whatsapp: '33753012117',
  telegram: 'https://t.me/+16367758198',
  topbar: 'Bonjour cher client, bienvenue dans le plus grand groupe de peptides',
  logo: '/images/logo.svg',
  logoLight: '/images/logo-light.svg',
  socials: {
    facebook: '#', x: '#', pinterest: '#', linkedin: '#', telegram: 'https://t.me/+16367758198',
  },
}

export const money = (n) => Number(n || 0).toFixed(2).replace('.', ',') + '\u00a0€'

export function waLink(text) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
}

export function waProductText(p, priceLabel) {
  return `Bonjour Labo Peptide, je souhaite commander les produits suivants\r\n\r\n*${p.name}*\n*Prix :* ${priceLabel}\n*Lien :* ${window.location.origin}/product/${p.slug}/\r\n\r\nMerci !`
}
