import { useParams, Link } from 'react-router-dom'
import restaurants from './restaurants.json'

export default function Detail() {
  const { id } = useParams()
  const r = restaurants.find(x => x.id === id)

  if (!r) {
    return (
      <div className="page">
        <Link to="/" className="back">← Back</Link>
        <p style={{ marginTop: 40 }}>Restaurant not found.</p>
      </div>
    )
  }

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.address)}`
  const telLink = r.phone ? `tel:${r.phone.replace(/\D/g, '')}` : null

  return (
    <div className="page detail">
      <Link to="/" className="back">← Back</Link>

      <div className="detail-hero" style={{ backgroundImage: `url(${r.image})` }}>
        <div className="detail-hero-fallback">{r.name.charAt(0)}</div>
      </div>

      <div className="detail-body">
        <div className="detail-head">
          <h1 className="detail-name">{r.name}</h1>
          <span className="rating big">★ {r.rating}</span>
        </div>
        <p className="cuisine-line">{r.cuisine}</p>

        <div className="info">
          <div className="info-row">
            <span className="info-label">Address</span>
            <span className="info-val">{r.address}</span>
          </div>
          {r.phone && (
            <div className="info-row">
              <span className="info-label">Phone</span>
              <span className="info-val">{r.phone}</span>
            </div>
          )}
        </div>

        <div className="actions">
          {r.address && <a className="btn primary" href={mapsLink} target="_blank" rel="noreferrer">Open in Maps</a>}
          {r.phone && <a className="btn" href={telLink}>Call</a>}
          {r.website && <a className="btn" href={r.website} target="_blank" rel="noreferrer">Visit website</a>}
        </div>
      </div>
    </div>
  )
}
