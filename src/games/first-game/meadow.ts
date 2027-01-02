export type Point = { x: number; y: number }
export const sites = Array.from({ length: 15 }, (_, i) => ({
  x: 100 + 200 * (i % 5),
  y: 90 + 160 * Math.floor(i / 5),
}))
export const initialGrass = [sites[0], sites[8], sites[12]]

export function eat(grass: Point[], target: Point, random: number) {
  if (!grass.includes(target)) return grass
  const free = sites.filter((site) => !grass.includes(site))
  const replacement = free[Math.floor(random * free.length)]
  return grass.map((site) => (site === target ? replacement : site))
}
