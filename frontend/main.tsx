import { useCallback, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { City } from './scenes/City'
import { places } from './world/places'
import './ui/style.css'

function App() {
  const [place, setPlace] = useState(places[0])
  const [ready, setReady] = useState(false)
  const loaded = useCallback(() => setReady(true), [])
  const longitude = (8.6875 - place.x / 86250).toFixed(4)
  const latitude = (39.2365 - place.z / 111100).toFixed(4)
  return (
    <main>
      <City place={place} onReady={loaded} />
      <header>
        <div className="brand">
          <img src="/map/santarem.png" alt="" />
          <h1>Santarém Digital</h1>
        </div>
        <label className="view">
          Vista
          <select
            value={place.name}
            onChange={(event) =>
              setPlace(places.find((p) => p.name === event.target.value)!)
            }
          >
            {[...new Set(places.map((p) => p.group))].map((group) => (
              <optgroup key={group} label={group}>
                {places
                  .filter((p) => p.group === group)
                  .map((p) => (
                    <option key={p.name}>{p.name}</option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
      </header>
      {!ready && (
        <p className="loading" role="status">
          A carregar Santarém…
        </p>
      )}
      <footer>
        <section aria-live="polite">
          <div className="coords">
            {latitude}° N · {longitude}° O
          </div>
          <h2>{place.name}</h2>
          <p className="controls">
            Arrastar para rodar · Botão direito para deslocar · Roda ou pinça
            para aproximar
          </p>
        </section>
        <details>
          <summary>© OSM · DGT · Créditos</summary>
          <p>
            Ortofoto 2025 e construções LiDAR 2024 © DGT · CC BY 4.0. Limites
            INE, Censos 2021. Relevo Copernicus DEM. Contornos Microsoft e dados
            © OpenStreetMap contributors.
          </p>
          <a href="/map/credits.txt" target="_blank" rel="noreferrer">
            Fontes e licenças
          </a>
        </details>
      </footer>
    </main>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
