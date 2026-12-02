import { useMemo } from 'react'
import {
  BoxGeometry,
  Color,
  Float32BufferAttribute,
  Quaternion,
  Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { elevation } from './geography'

export function Bridge() {
  const mesh = useMemo(() => {
    const west = [1201.79, 222],
      east = [2301.58, 697]
    const dx = east[0] - west[0],
      dz = east[1] - west[1],
      length = Math.hypot(dx, dz)
    const deckWest = Math.max(
      16,
      elevation(...(west as [number, number])) + 0.6,
    )
    const deckEast = Math.max(
      13,
      elevation(...(east as [number, number])) + 0.6,
    )
    const pieces: BoxGeometry[] = []
    function beam(a: Vector3, b: Vector3, w: number, d: number, shade: string) {
      const delta = b.clone().sub(a)
      const part = new BoxGeometry(w, delta.length(), d)
      part.applyQuaternion(
        new Quaternion().setFromUnitVectors(
          new Vector3(0, 1, 0),
          delta.normalize(),
        ),
      )
      part.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)
      const color = new Color(shade),
        count = part.attributes.position.count
      part.setAttribute(
        'color',
        new Float32BufferAttribute(
          Array.from({ length: count }, () => [
            color.r,
            color.g,
            color.b,
          ]).flat(),
          3,
        ),
      )
      pieces.push(part)
    }
    function point(t: number, side: number, offset: number) {
      return new Vector3(
        west[0] + dx * t - (dz / length) * side,
        deckWest + (deckEast - deckWest) * t + offset,
        west[1] + dz * t + (dx / length) * side,
      )
    }
    // Deck and markings use identical cross-sections aligned in plan and elevation.
    function deck(
      width: number,
      thickness: number,
      side: number,
      y: number,
      color: string,
    ) {
      const p = point(0, side, y),
        q = point(1, side, y)
      const box = new BoxGeometry(length, thickness, width)
      box.rotateZ(Math.atan2(q.y - p.y, length))
      box.rotateY(-Math.atan2(dz, dx))
      box.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2)
      const c = new Color(color)
      box.setAttribute(
        'color',
        new Float32BufferAttribute(
          Array.from({ length: 24 }, () => [c.r, c.g, c.b]).flat(),
          3,
        ),
      )
      pieces.push(box)
    }
    deck(10, 1, 0, -0.5, '#615e58')
    deck(0.17, 0.03, 0, 0.03, '#e4d6ab')
    for (const side of [-5, 5]) {
      deck(0.9, 0.22, side, 0, '#c4bcb0')
      for (const y of [-5.8, -0.4, 1]) deck(0.35, 0.38, side, y, '#974d39')
      for (let j = 0; j < 132; j++) {
        beam(
          point(j / 132, side, -5.7),
          point((j + 1) / 132, side, -0.45),
          0.34,
          0.34,
          '#a75b43',
        )
        beam(
          point(j / 132, side, -0.45),
          point((j + 1) / 132, side, -5.7),
          0.3,
          0.3,
          '#a75b43',
        )
        beam(
          point(j / 132, side, -5.7),
          point(j / 132, side, 1),
          0.3,
          0.3,
          '#894533',
        )
      }
    }
    for (let i = 0; i <= 22; i++) {
      const cap = point(i / 22, 0, -5.8),
        foot = cap.clone()
      foot.y = Math.min(elevation(foot.x, foot.z) - 1, cap.y - 1)
      const pier = new BoxGeometry(4.5, cap.y - foot.y, 10.8)
      pier.rotateY(-Math.atan2(dz, dx))
      pier.translate(cap.x, (cap.y + foot.y) / 2, cap.z)
      const c = new Color('#bba98c')
      pier.setAttribute(
        'color',
        new Float32BufferAttribute(
          Array.from({ length: 24 }, () => [c.r, c.g, c.b]).flat(),
          3,
        ),
      )
      pieces.push(pier)
    }
    const result = mergeGeometries(pieces)
    pieces.forEach((part) => part.dispose())
    return result
  }, [])
  return (
    <mesh geometry={mesh}>
      <meshLambertMaterial vertexColors />
    </mesh>
  )
}
