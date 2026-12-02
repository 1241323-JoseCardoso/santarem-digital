import { useMemo, useEffect } from 'react'
import { useLoader } from '@react-three/fiber'
import { CanvasTexture, FileLoader, SRGBColorSpace } from 'three'
import { elevation, type Point } from './geography'

function StreetName({ name, point }: { name: string; point: Point }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas'),
      ctx = canvas.getContext('2d')!
    ctx.font = '600 25px system-ui'
    canvas.width = Math.ceil(ctx.measureText(name).width) + 18
    canvas.height = 44
    ctx.font = '600 25px system-ui'
    ctx.lineWidth = 5
    ctx.strokeStyle = '#25322fe0'
    ctx.fillStyle = '#fffae7'
    ctx.strokeText(name, 8, 30)
    ctx.fillText(name, 8, 30)
    const map = new CanvasTexture(canvas)
    map.colorSpace = SRGBColorSpace
    return map
  }, [name])
  useEffect(() => () => texture.dispose(), [texture])
  return (
    <sprite
      position={[point[0], elevation(...point) + 3, point[1]]}
      scale={[texture.image.width * 0.00031, 0.0136, 1]}
    >
      <spriteMaterial
        map={texture}
        transparent
        depthWrite={false}
        sizeAttenuation={false}
      />
    </sprite>
  )
}

export function StreetNames({ centre }: { centre: Point | null }) {
  const source = useLoader(FileLoader, '/map/roads.json')
  const candidates = useMemo(() => {
    const roads: [string, Point[]][] = JSON.parse(String(source))
    return roads
      .filter(([name, p]) => name && p.length > 1)
      .map(([name, p]) => ({ name, point: p[Math.floor(p.length / 2)] }))
  }, [source])
  if (!centre) return null
  const nearby = candidates
    .map((r) => ({
      ...r,
      d: Math.hypot(r.point[0] - centre[0], r.point[1] - centre[1]),
    }))
    .filter((r) => r.d < 125)
    .sort((a, b) => a.d - b.d)
  const shown: typeof nearby = []
  for (const r of nearby) {
    if (
      shown.every(
        (s) =>
          s.name !== r.name &&
          Math.hypot(s.point[0] - r.point[0], s.point[1] - r.point[1]) > 60,
      )
    )
      shown.push(r)
    if (shown.length === 3) break
  }
  return (
    <>
      {shown.map((s) => (
        <StreetName key={s.name} {...s} />
      ))}
    </>
  )
}
