import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import restaurants from './restaurants.json'
import { ZIP_CENTROIDS, distanceMiles } from './zips.js'

const CATEGORIES = ['All', 'Indian', 'Vegetarian', 'Mexican', 'Stir Fry', 'Chinese', 'Venezuelan']

export default function Home() {
  const [category, setCategory] = useState('All')
  const [zip, setZip] = useState('')
  const [radius, setRadius] = useState(10)
  const [zipError, setZipError] = useState('')

  const filtered = useMemo(() => {
    let list = restaurants

    if (category !== 'All') {
      list = list.filter(r => r.cuisine === category)
    }

    if (zip && /^\d{5}$/.test(zip)) {
      const userPoint = ZIP_CENTROIDS[zip]
      if (userPoint) {
        list = list
          .map(r => {
            const rPoint = ZIP_CENTROIDS[r.zip]
            const dist = rPoint ? distanceMiles(userPoint, rPoint) : null
            return { ...r, distance: dist }
          })
          .filter(r => r.distance !== null && r.distance <= radius)
          .sort((a, b) => a.distance - b.distance)
      }
    }

    return list
  }, [category, zip, radius])

  function handleZipChange(e) {
    const val = e.target.value.replace(/\D/g, '').slice(0, 5)
    setZip(val)
    if (val.length === 5 && !ZIP_CENTROIDS[val]) {
      setZipError('Outside our coverage (SF, Santa Clara, Alameda, Santa Cruz)')
    } else {
      setZipError('')
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <h1 className="brand">Curated</h1>
        <p className="tagline">A handpicked guide to restaurants worth your time in and around the Bay Area</p>
      </header>

      <div className="controls">
        <div className="cats">
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={'cat' + (category === c ? ' on' : '')}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="filter-row">
          <input
            className="zip"
            type="text"
            inputMode="numeric"
            placeholder="Enter zip code"
            value={zip}
            onChange={handleZipChange}
          />
          <select className="radius" value={radius} onChange={e => setRadius(Number(e.target.value))}>
            <option value={5}>within 5 mi</option>
            <option value={10}>within 10 mi</option>
            <option value={25}>within 25 mi</option>
          </select>
        </div>
        {zipError && <div className="err">{zipError}</div>}
      </div>

      <div className="grid">
        {filtered.length === 0 && (
          <div className="empty">No restaurants match your filters.</div>
        )}
        {filtered.map(r => (
          <Link key={r.id} to={`/r/${r.id}`} className="card">
            <div className="thumb" style={{ backgroundImage: `url(${r.image})` }}>
              <div className="thumb-fallback">{r.name.charAt(0)}</div>
            </div>
            <div className="card-body">
              <div className="card-top">
                <h3 className="r-name">{r.name}</h3>
                <span className="rating">★ {r.rating}</span>
              </div>
              <div className="card-meta">
                <span className="cuisine">{r.cuisine}</span>
                {typeof r.distance === 'number' && (
                  <span className="dist">{r.distance < 0.5 ? 'nearby' : `${r.distance.toFixed(1)} mi`}</span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <footer className="foot">© Curated · Built with care</footer>
    </div>
  )
}
