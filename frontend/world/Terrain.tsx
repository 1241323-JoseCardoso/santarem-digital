import { useMemo } from 'react'
import { Color, Float32BufferAttribute, PlaneGeometry } from 'three'

// A fictional river valley sculpted from a subdivided plane, in local units.
function riverCentre(z: number) {
  return 18 * Math.sin(z / 46) + 10 * Math.cos(z / 23)
}

function surface(x: number, z: number) {
  const bank = Math.abs(x - riverCentre(z)) - 5
  const waves = 7 + 4 * Math.sin(x / 16 + z / 32) + 3 * Math.cos(z / 13 - x / 30)
  const ridge = 6 * Math.sin(x / 41 + z / 27) ** 2
  return -1 + Math.max(0, Math.min(1, bank / 24)) * (waves + ridge)
}

export function Terrain() {
  const geometry = useMemo(() => {
    const land = new PlaneGeometry(480, 480, 240, 240)
    land.rotateX(-Math.PI / 2)
    const points = land.attributes.position
    const colors = []
    const grass = new Color('#71754a'), soil = new Color('#aa865e')
    const color = new Color()
    for (let i = 0; i < points.count; i++) {
      const x = points.getX(i), z = points.getZ(i)
      const height = surface(x, z)
      points.setY(i, height)
      const field = Math.sin(x / 4 + z / 11) * Math.cos(z / 6)
      color.copy(grass).lerp(soil, Math.min(1, 0.18 + height / 30 + field * 0.15))
      colors.push(color.r, color.g, color.b)
    }
    land.setAttribute('color', new Float32BufferAttribute(colors, 3))
    land.computeVertexNormals()
    return land
  }, [])

  return <>
    <mesh geometry={geometry}><meshStandardMaterial vertexColors flatShading /></mesh>
    <mesh rotation-x={-Math.PI / 2}><planeGeometry args={[480, 480]} /><meshStandardMaterial color="#7da6a0" roughness={0.28} /></mesh>
  </>
}
