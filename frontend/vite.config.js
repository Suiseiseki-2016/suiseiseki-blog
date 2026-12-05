import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { dirname, resolve } from 'path'
import { STATIC_ROUTE_META, renderSeoHeadTags } from './src/seo/siteMeta.js'

// Read server.port and frontend.port from config.yaml
// Use proxy so browser only talks to same origin (localhost:3000), Vite proxy forwards to backend.
let serverPort = '8080'
let devPort = 3000
const configPath = resolve(__dirname, '../config.yaml')
if (existsSync(configPath)) {
  const content = readFileSync(configPath, 'utf8')
  serverPort = content.match(/^server:\s*\n\s*port:\s*["']?(\d+)/m)?.[1] || '8080'
  const frontPort = content.match(/^frontend:\s*\n[\s\S]*?port:\s*["']?(\d+)/m)?.[1] || '3000'
  devPort = parseInt(frontPort, 10)
}

const backendTarget = `http://127.0.0.1:${serverPort}`

function staticSeoRoutesPlugin() {
  return {
    name: 'static-seo-routes',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist')
      const indexHtmlPath = resolve(distDir, 'index.html')
      if (!existsSync(indexHtmlPath)) return

      const baseHtml = readFileSync(indexHtmlPath, 'utf8')
      const markerRe = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/
      if (!markerRe.test(baseHtml)) {
        throw new Error('Missing SEO_HEAD_START/SEO_HEAD_END markers in dist/index.html')
      }

      const routeOutputs = {
        '/': indexHtmlPath,
        '/work': resolve(distDir, 'work/index.html'),
        '/showcase/lecture-note': resolve(distDir, 'showcase/lecture-note/index.html'),
        '/resume': resolve(distDir, 'resume/index.html'),
      }

      for (const [routePath, outFile] of Object.entries(routeOutputs)) {
        const meta = STATIC_ROUTE_META[routePath]
        if (!meta) continue
        const headTags = `<!-- SEO_HEAD_START -->\n    ${renderSeoHeadTags(meta)}\n    <!-- SEO_HEAD_END -->`
        const rendered = baseHtml.replace(markerRe, () => headTags)
        mkdirSync(dirname(outFile), { recursive: true })
        writeFileSync(outFile, rendered, 'utf8')
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), staticSeoRoutesPlugin()],
  server: {
    host: '0.0.0.0',
    port: devPort,
    strictPort: true,
    allowedHosts: ['www.aeoluswu.info', 'aeoluswu.info'],
    proxy: {
      '/api': {
        target: backendTarget,
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
