import { useMemo } from 'react'
import { useLoader } from '@react-three/fiber'
import { BufferGeometry, Color, FileLoader, Float32BufferAttribute, ShapeUtils, SRGBColorSpace, TextureLoader, Vector2 } from 'three'

type Footprint = [number, [number, number][]]

function cityGeometry(footprints: Footprint[]) {
  const vertices: number[] = [], colors: number[] = []
  function triangle(a: number[], b: number[], c: number[], color: Color) {
    vertices.push(...a, ...b, ...c)
    for (let i = 0; i < 3; i++) colors.push(color.r, color.g, color.b)
  }
  const wall = new Color('#e5dbc6')
  const roofs = ['#b47259', '#c18664', '#b6ac99'].map(c => new Color(c))
  footprints.forEach(([height, points], index) => {
    const ring = points.map(([x,z]) => new Vector2(x,z))
    for (const [a,b,c] of ShapeUtils.triangulateShape(ring, [])) {
      triangle(...([c,b,a].map(i => [ring[i].x,height,ring[i].y]) as [number[],number[],number[]]), roofs[index % roofs.length])
    }
    points.forEach(([x,z], i) => {
      const [u,v] = points[(i+1) % points.length]
      triangle([x,0,z],[x,height,z],[u,height,v],wall)
      triangle([x,0,z],[u,height,v],[u,0,v],wall)
    })
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(vertices,3))
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3))
  geometry.computeVertexNormals()
  return geometry
}

export function Terrain() {
  const atlas = useLoader(TextureLoader, '/map/ground.webp')
  atlas.colorSpace = SRGBColorSpace
  atlas.anisotropy = 8
  const source = useLoader(FileLoader, '/map/buildings.json')
  const buildings = useMemo(() => cityGeometry(JSON.parse(String(source))), [source])
  return <>
    <mesh rotation-x={-Math.PI/2}><planeGeometry args={[6400,5000]}/><meshBasicMaterial map={atlas}/></mesh>
    <mesh geometry={buildings}><meshStandardMaterial side={2} vertexColors/></mesh>
    <Bridge/>
  </>
}

function Bridge() {
  // Endpoints of OSM way 156254222 in metres relative to the map origin.
  const west = [1201.79, 222], east = [2301.58, 697]
  const dx = east[0]-west[0], dz = east[1]-west[1]
  const length = Math.hypot(dx,dz), bays = 22, span = length/bays
  return <group position={[(west[0]+east[0])/2,0,(west[1]+east[1])/2]} rotation-y={-Math.atan2(dz,dx)}>
    <mesh position-y={16}><boxGeometry args={[length,1,10]}/><meshStandardMaterial color="#706e68"/></mesh>
    {Array.from({length:bays+1},(_,i) => <mesh key={i} position={[-length/2+i*span,7,0]}>
      <boxGeometry args={[4,14,11]}/><meshStandardMaterial color="#c7bca4"/></mesh>)}
    {[-5,5].map(z => <group key={z} position-z={z}>
      {[10,16].map(y => <mesh key={y} position-y={y}><boxGeometry args={[length,1.3,1]}/><meshStandardMaterial color="#944a37"/></mesh>)}
      {Array.from({length:bays*4},(_,i) => <mesh key={i} position={[-length/2+(i+.5)*span/4,13,0]} rotation-z={(i%2?1:-1)*Math.atan2(6,span/4)}>
        <boxGeometry args={[Math.hypot(span/4,6),.85,.85]}/><meshStandardMaterial color="#ac6043"/></mesh>)}
    </group>)}
  </group>
}
