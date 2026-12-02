import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { Terrain } from '../world/Terrain'

function CameraControls({ focus }: { focus: number[] }) {
  const { camera, gl, invalidate } = useThree()
  useEffect(() => {
    const [x, z, distance] = focus
    camera.position.set(x - distance * .25, distance * .85, z + distance * .65)
    const orbit = new OrbitControls(camera, gl.domElement)
    orbit.target.set(x, 0, z)
    orbit.enablePan = true
    orbit.minDistance = 35
    orbit.maxDistance = 4500
    orbit.maxPolarAngle = Math.PI * 0.40
    const redraw = () => invalidate()
    orbit.addEventListener('change', redraw)
    orbit.update()
    invalidate()
    return () => {
      orbit.removeEventListener('change', redraw)
      orbit.dispose()
    }
  }, [camera, gl, invalidate, focus])
  return null
}

export function Valley({ focus }: { focus: number[] }) {
  return <Canvas frameloop="demand" dpr={[1, 2]} camera={{ fov: 47, near: 1, far: 14000 }}
    fallback={<p>Ativa o WebGL 2 no navegador para explorar o terreno.</p>}>
    <fog attach="fog" args={['#e7c7a6', 3200, 7800]} />
    <hemisphereLight args={['#fff1d2', '#8d8666', 1.65]} />
    <directionalLight position={[-75, 35, -25]} intensity={2.2} color="#ffdbad" />
    <Terrain />
    <CameraControls focus={focus} />
  </Canvas>
}
