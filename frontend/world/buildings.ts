import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  ShapeUtils,
  Vector2,
} from 'three'
import {
  elevation,
  photoBorder,
  tileWidth,
  tileDepth,
  type Point,
} from './geography'

export type Footprint = [number, Point[][], number]
type Surface = { position: number[]; uv: number[]; color: number[] }

function geometry(surface: Surface) {
  const mesh = new BufferGeometry()
  mesh.setAttribute('position', new Float32BufferAttribute(surface.position, 3))
  mesh.setAttribute('uv', new Float32BufferAttribute(surface.uv, 2))
  mesh.setAttribute('color', new Float32BufferAttribute(surface.color, 3))
  mesh.computeVertexNormals()
  return mesh
}

// Split roof triangles along the ridge so both roof slopes meet at the same height.
function halfPlane(polygon: Vector2[], side: (p: Vector2) => number) {
  const result: Vector2[] = []
  polygon.forEach((p, i) => {
    const q = polygon[(i + 1) % polygon.length],
      a = side(p),
      b = side(q)
    if (a >= 0) result.push(p)
    if (a * b < 0) result.push(p.clone().lerp(q, a / (a - b)))
  })
  return result
}

export function buildBlocks(footprints: Footprint[], [west, north]: Point) {
  const facades: Surface[] = Array.from({ length: 3 }, () => ({
    position: [],
    uv: [],
    color: [],
  }))
  const roofs: Surface = { position: [], uv: [], color: [] }
  const palette = ['#f4eade', '#f0efea', '#e5d6bd', '#e5d9d4', '#dfccb7'].map(
    (s) => new Color(s),
  )
  footprints.forEach(([height, rings, style], index) => {
    const walls = facades[style]
    const loops = rings.map((points) =>
      points.map(([x, z]) => new Vector2(x, z)),
    )
    const outline = loops[0]
    const base =
      outline.reduce((sum, p) => sum + elevation(p.x, p.y), 0) / outline.length
    const edges = outline.map((p, i) =>
      outline[(i + 1) % outline.length].clone().sub(p),
    )
    const longest = edges.reduce((a, b) =>
      a.lengthSq() > b.lengthSq() ? a : b,
    )
    const normal = new Vector2(-longest.y, longest.x).normalize()
    const offsets = outline.map((p) => normal.dot(p))
    const low = Math.min(...offsets),
      high = Math.max(...offsets),
      middle = (low + high) / 2
    const span = high - low
    const pitched =
      style === 0 &&
      loops.length === 1 &&
      height < 13 &&
      span >= 4 &&
      span < 22 &&
      outline.length <= 12
    const side = (p: Vector2) => normal.dot(p) - middle
    const top = (p: Vector2) =>
      base +
      height +
      (pitched ? Math.max(0, span / 2 - Math.abs(side(p))) * 0.32 : 0)
    const flat = loops.flat()
    for (const indices of ShapeUtils.triangulateShape(
      outline,
      loops.slice(1),
    )) {
      const tri = indices.map((i) => flat[i])
      const faces = pitched
        ? [halfPlane(tri, side), halfPlane(tri, (p) => -side(p))]
        : [tri]
      for (const face of faces)
        for (let j = 1; j + 1 < face.length; j++) {
          for (const p of [face[0], face[j + 1], face[j]]) {
            roofs.position.push(p.x, top(p), p.y)
            roofs.uv.push(
              (p.x - west + photoBorder) / (tileWidth + 2 * photoBorder),
              1 - (p.y - north + photoBorder) / (tileDepth + 2 * photoBorder),
            )
            roofs.color.push(1, 1, 1)
          }
        }
    }
    const tone = palette[index % palette.length]
    for (const loop of loops)
      loop.forEach((a, i) => {
        const b = loop[(i + 1) % loop.length]
        const cut =
          side(a) * side(b) < 0 && pitched
            ? [a, a.clone().lerp(b, side(a) / (side(a) - side(b))), b]
            : [a, b]
        const repeats = Math.max(
          1,
          Math.round(a.distanceTo(b) / (style === 2 ? 5 : 6.4)),
        )
        for (let j = 0; j + 1 < cut.length; j++) {
          const start = cut[j],
            end = cut[j + 1]
          for (const [p, upper] of [
            [start, false],
            [start, true],
            [end, true],
            [start, false],
            [end, true],
            [end, false],
          ] as const) {
            const y = upper ? top(p) : Math.min(base, elevation(p.x, p.y)) - 1.2
            walls.position.push(p.x, y, p.y)
            walls.uv.push(
              (repeats * a.distanceTo(p)) / Math.max(0.01, a.distanceTo(b)),
              (y - base) / 3.1,
            )
            const length = Math.max(0.01, a.distanceTo(b))
            const orientation = ShapeUtils.isClockWise(loop) ? -1 : 1
            const sunlight =
              (orientation * ((b.y - a.y) * -0.81 + (a.x - b.x) * 0.59)) /
              length
            const ambient = (0.81 + 0.17 * sunlight) * (upper ? 1 : 0.85)
            walls.color.push(
              tone.r * ambient,
              tone.g * ambient,
              tone.b * ambient,
            )
          }
        }
      })
  })
  return { walls: facades.map(geometry), roofs: geometry(roofs) }
}
