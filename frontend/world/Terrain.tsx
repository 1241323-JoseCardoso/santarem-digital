import { useEffect, useMemo, useState } from 'react'
import { useLoader, useThree } from '@react-three/fiber'
import {
  DoubleSide,
  FileLoader,
  PlaneGeometry,
  RepeatWrapping,
  SRGBColorSpace,
  Texture,
  TextureLoader,
} from 'three'
import { buildBlocks, type Footprint } from './buildings'
import {
  elevation,
  photoBorder,
  tileWidth,
  tileDepth,
  tileOrigin,
} from './geography'
import { Vegetation } from './vegetation'
import { Bridge } from './Bridge'
import tiles from './tiles.json'

type Quality = 'low' | 'mid' | 'high'
const previews = tiles.map((tile) => `/map/photo/${tile}-low.webp`)

function useAerial(tile: number, quality: Quality, low: Texture) {
  const [detail, setDetail] = useState<Texture | null>(null)
  const { invalidate } = useThree()
  low.colorSpace = SRGBColorSpace
  useEffect(() => {
    if (quality === 'low') return
    let active = true
    const suffix = quality === 'high' ? '' : '-mid'
    const loaded = new TextureLoader().load(
      `/map/photo/${tile}${suffix}.webp`,
      (texture) => {
        if (!active) return
        texture.colorSpace = SRGBColorSpace
        texture.anisotropy = 8
        setDetail(texture)
        invalidate()
      },
    )
    return () => {
      active = false
      setDetail(null)
      loaded.dispose()
    }
  }, [tile, quality, invalidate])
  return quality !== 'low' && detail ? detail : low
}

function TerrainTile({
  tile,
  footprints,
  quality,
  preview,
}: {
  tile: number
  footprints: Footprint[]
  quality: Quality
  preview: Texture
}) {
  const aerial = useAerial(tile, quality, preview)
  const facades = useLoader(TextureLoader, [
    '/map/house.webp',
    '/map/apartment.webp',
    '/map/school.webp',
  ])
  for (const facade of facades) {
    facade.wrapS = facade.wrapT = RepeatWrapping
    facade.colorSpace = SRGBColorSpace
  }
  const mesh = useMemo(() => {
    const origin = tileOrigin(tile)
    const ground = new PlaneGeometry(
      tileWidth,
      tileDepth,
      tileWidth / 25,
      tileDepth / 25,
    )
    ground.rotateX(-Math.PI / 2)
    ground.translate(origin[0] + tileWidth / 2, 0, origin[1] + tileDepth / 2)
    const points = ground.attributes.position
    for (let i = 0; i < points.count; i++)
      points.setY(i, elevation(points.getX(i), points.getZ(i)))
    const uv = ground.attributes.uv
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(
        i,
        (uv.getX(i) * tileWidth + photoBorder) / (tileWidth + 2 * photoBorder),
        (uv.getY(i) * tileDepth + photoBorder) / (tileDepth + 2 * photoBorder),
      )
    }
    ground.computeVertexNormals()
    const blocks = buildBlocks(footprints, origin)
    return { ground, ...blocks }
  }, [tile, footprints])
  return (
    <>
      <mesh geometry={mesh.ground}>
        <meshBasicMaterial map={aerial} alphaTest={0.35} />
      </mesh>
      <mesh geometry={mesh.roofs}>
        <meshBasicMaterial map={aerial} side={DoubleSide} />
      </mesh>
      {mesh.walls.map(
        (wall, i) =>
          wall.attributes.position.count > 0 && (
            <mesh key={i} geometry={wall}>
              <meshBasicMaterial
                map={facades[i]}
                vertexColors
                side={DoubleSide}
              />
            </mesh>
          ),
      )}
    </>
  )
}

function Landscape() {
  const texture = useLoader(TextureLoader, '/map/context.webp')
  texture.colorSpace = SRGBColorSpace
  const mesh = useMemo(() => {
    const ground = new PlaneGeometry(9600, 8750, 384, 350)
    ground.rotateX(-Math.PI / 2)
    ground.translate(1600, 0, -625)
    const p = ground.attributes.position
    for (let i = 0; i < p.count; i++)
      p.setY(i, elevation(p.getX(i), p.getZ(i)) - 1.5)
    return ground
  }, [])
  return (
    <mesh geometry={mesh}>
      <meshBasicMaterial map={texture} />
    </mesh>
  )
}

const empty: Footprint[] = []
export function Terrain({
  detailTiles,
  close,
}: {
  detailTiles: number[]
  close: boolean
}) {
  const sources = useLoader(FileLoader, [
    '/map/buildings.json',
    '/map/trees.json',
  ])
  const [blocks, trees] = useMemo(
    () => sources.map((s) => JSON.parse(String(s))),
    [sources],
  )
  const low = useLoader(TextureLoader, previews)
  return (
    <>
      <Landscape />
      {tiles.map((tile, i) => {
        const rank = detailTiles.indexOf(tile)
        const quality = rank < 0 ? 'low' : close && rank < 2 ? 'high' : 'mid'
        return (
          <TerrainTile
            key={tile}
            tile={tile}
            quality={quality}
            preview={low[i]}
            footprints={blocks[tile] ?? empty}
          />
        )
      })}
      <Vegetation trees={trees} />
      <Bridge />
    </>
  )
}
