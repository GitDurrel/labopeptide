import { IconStar } from './Icons'
import { money } from '../config'
import { priceInfo } from '../data'

export function Stars({ rating, count }) {
  return (
    <div className="stars" title={`Noté ${rating.toFixed(2).replace('.', ',')} sur 5`}>
      <span className="stars-bg">{[0, 1, 2, 3, 4].map((i) => <IconStar key={i} />)}</span>
      <span className="stars-fg" style={{ width: `${(rating / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <IconStar key={i} />)}</span>
      {count != null && <span className="stars-count">({count})</span>}
    </div>
  )
}

export function Price({ p, variation }) {
  if (variation) {
    return (
      <span className="price">
        {variation.regular > variation.price && <del>{money(variation.regular)}</del>}
        <ins>{money(variation.price)}</ins>
      </span>
    )
  }
  const info = priceInfo(p)
  if (info.range) return <span className="price"><ins>{money(info.range[0])} – {money(info.range[1])}</ins></span>
  return (
    <span className="price">
      {info.regular && <del>{money(info.regular)}</del>}
      <ins>{money(info.price)}</ins>
    </span>
  )
}

export function priceLabel(p, v) {
  if (v) return (v.regular > v.price ? `~${money(v.regular)}~ ` : '') + money(v.price)
  const info = priceInfo(p)
  if (info.range) return `${money(info.range[0])} – ${money(info.range[1])}`
  return (info.regular ? `~${money(info.regular)}~ ` : '') + money(info.price)
}

export function PageTitle({ title, crumbs = [] }) {
  return (
    <div className="page-title">
      <div className="container">
        <h1>{title}</h1>
        {crumbs.length > 0 && <nav className="crumbs">{crumbs.map((c, i) => <span key={i}>{c}</span>)}</nav>}
      </div>
    </div>
  )
}
