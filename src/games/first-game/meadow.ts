export type Point = { x: number; y: number }
export const sites = Array.from({ length: 15 }, (_, i) => ({
  x: 100 + 200 * (i % 5),
  y: 90 + 160 * Math.floor(i / 5),
}))

type Patch = { site: Point; scale: number }

function patch(site: Point, random: () => number): Patch {
  // Whole percentages make both 25% and 100% attainable.
  return { site, scale: (25 + Math.floor(random() * 76)) / 100 }
}

export function initialGrass(random = Math.random) {
  return [sites[0], sites[8], sites[12]].map((site) => patch(site, random))
}

export function eat(grass: Patch[], target: Point, random = Math.random) {
  if (!grass.some(({ site }) => site === target)) return grass
  const free = sites.filter((site) => !grass.some((p) => p.site === site))
  const replacement = patch(free[Math.floor(random() * free.length)], random)
  return grass.map((p) => (p.site === target ? replacement : p))
}
