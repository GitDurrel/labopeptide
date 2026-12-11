export default function PageTitle({ title, crumbs = [] }) {
  return (
    <div className="page-title">
      <div className="container">
        <h1>{title}</h1>
        {crumbs.length > 0 && <nav className="crumbs">{crumbs.map((c, i) => <span key={i}>{c}</span>)}</nav>}
      </div>
    </div>
  )
}
