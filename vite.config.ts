import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import babel from '@rolldown/plugin-babel'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

import { theme } from './src/theme/theme.ts'
import { themeToCss } from './src/theme/theme.utils.ts'

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url))

const themeCss = (): Plugin => ({
  name: 'theme-css',
  async buildStart() {
    const file = fromRoot('./src/theme/theme.css')
    const css = themeToCss(theme)
    if ((await readFile(file, 'utf8').catch(() => '')) !== css) {
      await writeFile(file, css)
    }
  },
})

const apiProxy = { '/api': process.env.API_URL ?? 'http://localhost:8080' }

export default defineConfig({
  plugins: [
    themeCss(),
    tanstackRouter({
      autoCodeSplitting: true,
      generatedRouteTree: './src/router/routeTree.gen.ts',
      quoteStyle: 'single',
      routesDirectory: './src/router/routes',
    }),
    react(),
    babel({ presets: [reactCompilerPreset({ target: '19' })] }),
  ],
  preview: { proxy: apiProxy },
  resolve: {
    // Keep in sync with compilerOptions.paths in tsconfig.app.json
    alias: {
      '@/api': fromRoot('./src/api'),
      '@/assets': fromRoot('./src/assets'),
      '@/atoms': fromRoot('./src/components/atoms'),
      '@/hooks': fromRoot('./src/hooks'),
      '@/molecules': fromRoot('./src/components/molecules'),
      '@/organisms': fromRoot('./src/components/organisms'),
      '@/pages': fromRoot('./src/pages'),
      '@/providers': fromRoot('./src/providers'),
      '@/router': fromRoot('./src/router'),
      '@/templates': fromRoot('./src/components/templates'),
      '@/theme': fromRoot('./src/theme'),
      '@/utils': fromRoot('./src/utils'),
    },
  },
  server: { proxy: apiProxy },
  test: { include: ['tests/**/*.test.ts'] },
})
