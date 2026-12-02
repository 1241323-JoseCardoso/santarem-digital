import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { Terrain } from '../world/Terrain'
import { StreetNames } from '../world/StreetNames'
import {
  elevation,
  tileOrigin,
  tileWidth,
  tileDepth,
  type Point,
} from '../world/geography'
import tiles from '../world/tiles.json'
import type { Place } from '../world/places'

function CityView({ place, onReady }: { place: Place; onReady: () => void }) {
  const { camera, gl, invalidate } = useThree()
  const orbit = useRef<OrbitControls | null>(null)
  const [detailTiles, setDetailTiles] = useState<number[]>([])
  const [close, setClose] = useState(false)
  const [labelCentre, setLabelCentre] = useState<Point | null>(null)
  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement)
    orbit.current = controls
    controls.minDistance = 40
    controls.maxDistance = 6400
    controls.screenSpacePanning = false
    controls.maxPolarAngle = Math.PI * 0.438
    function sync() {
      const target = controls.target
      const x = Math.max(-2440, Math.min(5440, target.x))
      const z = Math.max(-4370, Math.min(2966, target.z))
      const y = elevation(x, z)
      camera.position.x += x - target.x
      camera.position.z += z - target.z
      camera.position.y += y - target.y
      target.set(x, y, z)
      camera.position.y = Math.max(
        elevation(camera.position.x, camera.position.z) + 7,
        camera.position.y,
      )
      camera.lookAt(target)
      const distance = controls.getDistance()
      setClose(distance < 950)
      const nearest = tiles
        .map((tile) => {
          const [u, v] = tileOrigin(tile)
          return {
            tile,
            d: Math.hypot(x - u - tileWidth / 2, z - v - tileDepth / 2),
          }
        })
        .sort((a, b) => a.d - b.d)
        .slice(0, 8)
        .map((n) => n.tile)
      setDetailTiles((current) =>
        current.join() === nearest.join() ? current : nearest,
      )
      const centre: Point | null =
        distance < 300
          ? [Math.round(x / 25) * 25, Math.round(z / 25) * 25]
          : null
      setLabelCentre((old) =>
        old?.toString() === centre?.toString() ? old : centre,
      )
      invalidate()
    }
    controls.addEventListener('change', sync)
    onReady()
    return () => {
      controls.removeEventListener('change', sync)
      controls.dispose()
      orbit.current = null
    }
  }, [camera, gl, invalidate, onReady])
  useEffect(() => {
    const { x, z, distance } = place,
      y = elevation(x, z)
    orbit.current!.target.set(x, y, z)
    camera.position.set(
      x + distance * 0.38,
      y + distance * 0.57,
      z + distance * 0.74,
    )
    orbit.current!.update()
    invalidate()
  }, [place, camera, invalidate])
  return (
    <>
      <Terrain detailTiles={detailTiles} close={close} />
      <StreetNames centre={labelCentre} />
    </>
  )
}

export function City({
  place,
  onReady,
}: {
  place: Place
  onReady: () => void
}) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.6]}
      camera={{ fov: 43, near: 1, far: 18000 }}
      fallback={<p>É necessário WebGL 2 para apresentar a cidade.</p>}
    >
      <fog attach="fog" args={['#9aa89c', 3100, 10500]} />
      <hemisphereLight args={['#fff2dc', '#a3a992', 1.65]} />
      <directionalLight
        position={[-600, 950, -420]}
        intensity={1.5}
        color="#fff4e3"
      />
      <Suspense fallback={null}>
        <CityView place={place} onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
