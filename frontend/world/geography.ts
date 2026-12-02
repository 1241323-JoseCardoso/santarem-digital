import grid from './elevation.json'

export type Point = [number, number]
export const tileWidth = 800
export const tileDepth = 625
export function tileOrigin(tile: number): Point {
  return [
    grid.origin[0] + (tile % 12) * tileWidth,
    grid.origin[1] + Math.floor(tile / 12) * tileDepth,
  ]
}

export const photoBorder = 80

// Copernicus GLO-30, resampled to a local 25 m grid, stored in decimetres.
export function elevation(x: number, z: number) {
  const maxRow = grid.values.length / grid.width - 1
  const u = Math.max(
    0,
    Math.min(grid.width - 1.001, (x - grid.origin[0]) / grid.step),
  )
  const v = Math.max(
    0,
    Math.min(maxRow - 0.001, (z - grid.origin[1]) / grid.step),
  )
  const col = Math.floor(u),
    row = Math.floor(v),
    fx = u - col,
    fz = v - row
  const index = row * grid.width + col
  const blendRow = (i: number) =>
    grid.values[i] * (1 - fx) + grid.values[i + 1] * fx
  return (blendRow(index) * (1 - fz) + blendRow(index + grid.width) * fz) / 10
}
