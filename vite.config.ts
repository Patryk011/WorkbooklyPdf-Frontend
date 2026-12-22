import { execFileSync } from 'node:child_process'
import { copyFile, cp, readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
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

// pdf.js loads fonts, character maps and image decoders by file name, so they are served under /pdfjs unhashed.
const pdfAssets = (): Plugin => {
  const root = fromRoot('./node_modules/pdfjs-dist')

  return {
    name: 'pdf-assets',
    configureServer: ({ middlewares }) => {
      middlewares.use('/pdfjs', (request, response, next) => {
        const file = join(root, new URL(request.url ?? '/', 'http://localhost').pathname)
        readFile(file).then((data) => response.end(data), next)
      })
    },
    async generateBundle() {
      const folders = ['cmaps', 'iccs', 'standard_fonts', 'wasm']
      const names = await Promise.all(
        folders.map(async (folder) => (await readdir(join(root, folder))).map((name) => join(folder, name))),
      )
      await Promise.all(
        names.flat().map(async (name) => {
          const source = await readFile(join(root, name))
          this.emitFile({ fileName: `pdfjs/${name}`, source, type: 'asset' })
        }),
      )
    },
  }
}

// The public demo: mock/browser.mjs replaces the backend, and the sample books are plain files next to the app.
const demoSite = (): Plugin => {
  let outDir = ''

  return {
    name: 'demo-site',
    apply: (_, { mode }) => mode === 'demo',
    configResolved: (config) => {
      outDir = fromRoot(config.build.outDir)
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html.replace('<script', '<script type="module" src="/mock/browser.mjs"></script>\n    <script'),
    },
    async closeBundle() {
      await cp(fromRoot('./demo/everyday-english'), join(outDir, 'demo/everyday-english'), { recursive: true })
      execFileSync('zip', ['-qr', join(outDir, 'demo/travel-english.zip'), 'travel-english'], {
        cwd: fromRoot('./demo'),
      })
      // GitHub Pages serves 404.html for unknown paths, which lets the router open deep links.
      await copyFile(join(outDir, 'index.html'), join(outDir, '404.html'))
    },
  }
}

const apiProxy = { '/api': process.env.API_URL ?? 'http://localhost:8080' }

export default defineConfig({
  plugins: [
    themeCss(),
    pdfAssets(),
    demoSite(),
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
