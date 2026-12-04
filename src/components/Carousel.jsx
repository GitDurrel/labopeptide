import { useEffect, useRef, useState } from 'react'
import { IconChevron } from './Icons'

export default function Carousel({ children, perView = 6, nav = true, dots = true }) {
  const items = Array.isArray(children) ? children : [children]
  const [per, setPer] = useState(perView)
  const [page, setPage] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth
      setPer(w < 560 ? 2 : w < 900 ? 3 : w < 1200 ? Math.min(4, perView) : perView)
    }
    calc(); window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [perView])
  const pages = Math.max(1, Math.ceil(items.length / per))
  const cur = Math.min(page, pages - 1)
  return (
    <div className="carousel">
      {nav && pages > 1 && (
        <div className="carousel-nav">
          <button aria-label="Précédent" onClick={() => setPage((cur - 1 + pages) % pages)}><IconChevron dir="left" /></button>
          <button aria-label="Suivant" onClick={() => setPage((cur + 1) % pages)}><IconChevron /></button>
        </div>
      )}
      <div className="carousel-viewport" ref={ref}>
        <div className="carousel-track" style={{ transform: `translateX(-${cur * 100}%)` }}>
          {items.map((c, i) => <div className="carousel-slide" style={{ flex: `0 0 ${100 / per}%` }} key={i}>{c}</div>)}
        </div>
      </div>
      {dots && pages > 1 && (
        <div className="carousel-dots">
          {Array.from({ length: pages }).map((_, i) => <button key={i} className={i === cur ? 'on' : ''} onClick={() => setPage(i)} aria-label={`Page ${i + 1}`} />)}
        </div>
      )}
    </div>
  )
}
