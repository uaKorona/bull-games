import { build, preview } from 'vite'
import { resolve } from 'node:path'

// Keep alternate settings and build artifacts outside the deployable dist directory.
for (const [variant, port] of [
  ['disabled', 4181],
  ['unmarked', 4182],
] as const) {
  const outDir = resolve('node_modules/.vite', variant)
  const alias =
    variant === 'disabled'
      ? { find: /^\.\.\/config$/, replacement: resolve('e2e/disabled.ts') }
      : {
          find: /^\.\.\/\.\.\/games\/registry$/,
          replacement: resolve('e2e/unmarked.ts'),
        }
  await build({ resolve: { alias: [alias] }, build: { outDir } })
  await preview({
    build: { outDir },
    preview: { host: '127.0.0.1', port, strictPort: true },
  })
}
