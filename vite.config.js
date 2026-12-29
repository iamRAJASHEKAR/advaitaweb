import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { applyRouteHtml, normalizeRoutePath } from './scripts/apply-route-html.mjs'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

function pathAwareSeoHtml() {
  return {
    name: 'path-aware-seo-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const routePath = normalizeRoutePath(ctx.originalUrl || ctx.path)
        return applyRouteHtml(html, routePath)
      },
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const routePath = normalizeRoutePath(req.url || '/')
        if (routePath === '/' || routePath.includes('.')) return next()
        const candidates = [
          path.join(rootDir, 'dist', `${routePath.slice(1)}.html`),
          path.join(rootDir, 'dist', routePath.slice(1), 'index.html'),
        ]
        const filePath = candidates.find((candidate) => fs.existsSync(candidate))
        if (!filePath) return next()
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(fs.readFileSync(filePath))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pathAwareSeoHtml()],
  build: {
    manifest: true,
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
})
