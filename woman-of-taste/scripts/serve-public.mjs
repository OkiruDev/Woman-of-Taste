import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../dist/public/', import.meta.url))
const types = {
  '.css': 'text/css', '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.txt': 'text/plain', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.xml': 'application/xml',
}
const publicLinks = /^\/api\/(?:blog(?:\/[^/]+)?|places(?:\/[^/]+)?|ticket\/[^/]+(?:\/qr\.png)?|bookings\/(?:approve|decline)\/[^/]+|refund\/[^/]+|unsubscribe\/[^/]+|track\/(?:open\/[^/]+|click\/[^/]+\/[^/]+))$/

async function fileExists(file) {
  return (await stat(file).catch(() => null))?.isFile() ?? false
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://localhost')
    const pathname = decodeURIComponent(url.pathname)
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end()
    if (pathname === '/api/healthz') return res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"ok":true}')
    if (publicLinks.test(pathname)) {
      const location = new URL(url.pathname + url.search, 'https://bizbrain.okiru.app')
      return res.writeHead(302, { Location: location.href, 'Cache-Control': 'no-store' }).end()
    }
    if (/^\/(?:api|admin)(?:\/|$)/.test(pathname) || /[\\\0]/.test(pathname)) return res.writeHead(404).end()
    const requested = path.resolve(root, '.' + pathname)
    const relative = path.relative(root, requested)
    if (relative.startsWith('..') || path.isAbsolute(relative)) return res.writeHead(404).end()
    const prerendered = path.join(requested, 'index.html')
    const file = await fileExists(requested) ? requested
      : await fileExists(prerendered) ? prerendered
      : path.extname(requested) ? null : path.join(root, 'index.html')
    if (!file || !(await fileExists(file))) return res.writeHead(404).end()
    const headers = {
      'Content-Type': types[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': relative.startsWith('assets' + path.sep) ? 'public, max-age=31536000, immutable' : 'no-cache',
    }
    res.writeHead(200, headers)
    if (req.method === 'HEAD') return res.end()
    createReadStream(file).on('error', () => res.destroy()).pipe(res)
  } catch {
    res.writeHead(400).end()
  }
})
server.listen(Number(process.env.PORT || 3000), '0.0.0.0')
