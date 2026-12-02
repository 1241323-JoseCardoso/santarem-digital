import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Valley } from './scenes/Valley'
import './ui/style.css'

function App() {
  const [reset, setReset] = useState(0)
  return <main>
    <Valley reset={reset} />
    <header><span>EXPLORAÇÃO 3D</span><h1>Santarém Digital</h1></header>
    <footer><div><span>ESTUDO DE TERRENO</span><p>Arrasta para rodar · Roda ou pinça para aproximar</p></div>
      <button onClick={() => setReset(value => value + 1)}>Repor vista ↺</button></footer>
  </main>
}
createRoot(document.getElementById('root')!).render(<App />)
