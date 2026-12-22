import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['./src/index.ts'],
  unbundle: true,
  dts: false,
  format: 'esm',
  outDir: 'esm',
  platform: 'neutral',
  target: 'es2022',
  fixedExtension: false,
})
