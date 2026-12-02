import schools from './schools.json'

export type Place = {
  name: string
  group: string
  x: number
  z: number
  distance: number
}
export const places: Place[] = [
  { name: 'Centro histórico', group: 'Cidade', x: 430, z: 110, distance: 880 },
  {
    name: 'Ribeira de Santarém',
    group: 'Cidade',
    x: 1270,
    z: -45,
    distance: 580,
  },
  { name: 'São Domingos', group: 'Cidade', x: -1016, z: -206, distance: 640 },
  {
    name: 'Vale de Estacas',
    group: 'Cidade',
    x: -160,
    z: -1070,
    distance: 740,
  },
  {
    name: 'Ponte Dom Luís I',
    group: 'Património e equipamentos',
    x: 1660,
    z: 430,
    distance: 910,
  },
  {
    name: 'Jardim das Portas do Sol',
    group: 'Património e equipamentos',
    x: 994,
    z: 323,
    distance: 330,
  },
  {
    name: 'Igreja da Graça',
    group: 'Património e equipamentos',
    x: 640,
    z: 195,
    distance: 200,
  },
  {
    name: 'Mercado Municipal',
    group: 'Património e equipamentos',
    x: 62,
    z: -174,
    distance: 200,
  },
  {
    name: 'Terminal Rodoviário',
    group: 'Património e equipamentos',
    x: -47,
    z: 29,
    distance: 210,
  },
  ...Object.entries(schools).map(([name, [x, z]]) => ({
    name,
    group: 'Escolas',
    x,
    z,
    distance: name.includes('Secundária') ? 245 : 170,
  })),
]
