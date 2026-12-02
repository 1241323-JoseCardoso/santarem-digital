import { useLayoutEffect, useMemo, useRef } from 'react'
import {
  Color,
  Float32BufferAttribute,
  IcosahedronGeometry,
  InstancedMesh,
  Object3D,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { elevation } from './geography'

function crownGeometry() {
  const parts = Array.from({ length: 6 }, (_, i) => {
    const part = new IcosahedronGeometry(i === 0 ? 0.8 : 0.59, i === 0 ? 1 : 0)
    const angle = (i * Math.PI * 2) / 5
    part.scale(1, 0.95, 1)
    part.translate(
      i === 0 ? 0 : Math.cos(angle) * 0.49,
      i === 0 ? 0.35 : 0.06 * Math.sin(angle * 2),
      i === 0 ? 0 : Math.sin(angle) * 0.48,
    )
    const points = part.attributes.position,
      colors = []
    for (let j = 0; j < points.count; j++) {
      const x = points.getX(j),
        y = points.getY(j),
        z = points.getZ(j)
      const grain = Math.sin(x * 14 + y * 7) * Math.sin(z * 12 - x * 6)
      points.setXYZ(
        j,
        x * (1 + 0.08 * grain),
        y * (1 + 0.1 * grain),
        z * (1 + 0.07 * grain),
      )
      const light = 0.78 + 0.17 * y + 0.06 * grain
      colors.push(light, light, light * 0.96)
    }
    part.setAttribute('color', new Float32BufferAttribute(colors, 3))
    part.computeVertexNormals()
    return part
  })
  const geometry = mergeGeometries(parts)
  parts.forEach((p) => p.dispose())
  return geometry
}

export function Vegetation({ trees }: { trees: [number, number, number][] }) {
  const crowns = useRef<InstancedMesh>(null)
  const trunks = useRef<InstancedMesh>(null)
  const foliage = useMemo(crownGeometry, [])
  useLayoutEffect(() => {
    if (!crowns.current || !trunks.current) return
    const transform = new Object3D(),
      color = new Color()
    const greens = ['#799074', '#6f8569', '#8c986e', '#849781', '#70866c']
    trees.forEach(([x, z, r], i) => {
      const y = elevation(x, z)
      transform.position.set(x, y + r * 0.73, z)
      transform.scale.set(r * 0.075, r * 1.5, r * 0.075)
      transform.updateMatrix()
      trunks.current!.setMatrixAt(i, transform.matrix)
      transform.position.y = y + r * 1.32
      transform.rotation.y = i * 2.39996
      transform.scale.set(r, r * (0.85 + (i % 5) * 0.11), r * 0.94)
      transform.updateMatrix()
      crowns.current!.setMatrixAt(i, transform.matrix)
      crowns.current!.setColorAt(i, color.set(greens[i % greens.length]))
    })
    for (const m of [crowns.current, trunks.current]) {
      m.instanceMatrix.needsUpdate = true
      m.computeBoundingSphere()
    }
    if (crowns.current.instanceColor)
      crowns.current.instanceColor.needsUpdate = true
  }, [trees])
  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, trees.length]}>
        <cylinderGeometry args={[0.65, 1, 1, 5]} />
        <meshLambertMaterial color="#807462" />
      </instancedMesh>
      <instancedMesh ref={crowns} args={[foliage, undefined, trees.length]}>
        <meshLambertMaterial vertexColors />
      </instancedMesh>
    </>
  )
}
