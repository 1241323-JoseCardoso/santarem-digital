import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Valley } from './scenes/Valley'
import streetIndex from './world/streets.json'
import './ui/style.css'

const places = [
  {name:'Ponte Dom Luís I', position:[1650,430,1100]},
  {name:'São Domingos', position:[-1016,-206,830]},
  {name:'Centro histórico', position:[820,45,950]},
  {name:'Vista geral', position:[160,0,4100]},
]
const streets: Record<string, number[]> = streetIndex
function App() {
  const [focus,setFocus] = useState(places[0].position)
  const [active,setActive] = useState(places[0].name)
  const [query,setQuery] = useState('')
  function visit(name: string, position: number[]) {
    setFocus([...position])
    setActive(name)
  }
  return <main>
    <Valley focus={focus}/>
    <header><span>ATLAS URBANO · PROTÓTIPO 3D</span><h1>Santarém Digital</h1></header>
    <aside><img src="/map/santarem.png" alt="Símbolo de Santarém"/>
      <label htmlFor="street">Explorar uma rua</label>
      <input id="street" list="streets" placeholder="Nome da rua…" value={query} onChange={e=>{
        const name = e.target.value
        setQuery(name)
        if (Object.hasOwn(streets,name)) visit(name,[...streets[name],220])
      }}/>
      <datalist id="streets">{Object.keys(streets).map(n=><option key={n} value={n}/>)}</datalist>
      <nav aria-label="Vistas do mapa">{places.map(p=><button key={p.name} aria-pressed={active===p.name} onClick={()=>{setQuery('');visit(p.name,p.position)}}>{p.name}</button>)}</nav>
    </aside>
    <footer><div><span>VISTA SELECIONADA</span><h2>{active}</h2><p>Arrasta para rodar · Botão direito para deslocar · Roda para aproximar</p></div>
    <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors · ODbL</a></footer>
  </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
