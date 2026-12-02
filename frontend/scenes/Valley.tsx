import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { Terrain } from '../world/Terrain'

function CameraControls({ reset }: { reset: number }) {
  const { camera, gl, invalidate } = useThree()
  useEffect(() => {
    camera.position.set(45, 37, 83)
    const orbit = new OrbitControls(camera, gl.domElement)
    orbit.target.set(0, 3, -14)
    orbit.enablePan = false
    orbit.minDistance = 65
    orbit.maxDistance = 145
    orbit.maxPolarAngle = Math.PI * 0.40
    const redraw = () => invalidate()
    orbit.addEventListener('change', redraw)
    orbit.update()
    invalidate()
    return () => {
      orbit.removeEventListener('change', redraw)
      orbit.dispose()
    }
  }, [camera, gl, invalidate, reset])
  return null
}

export function Valley({ reset }: { reset: number }) {
  return <Canvas frameloop="demand" dpr={[1, 2]} camera={{ fov: 47, far: 650 }}
    fallback={<p>Ativa o WebGL 2 no navegador para explorar o terreno.</p>}>
    <fog attach="fog" args={['#e7c7a6', 45, 220]} />
    <hemisphereLight args={['#fff1d2', '#8d8666', 1.65]} />
    <directionalLight position={[-75, 35, -25]} intensity={2.2} color="#ffdbad" />
    <Terrain />
    <CameraControls reset={reset} />
  </Canvas>
}
