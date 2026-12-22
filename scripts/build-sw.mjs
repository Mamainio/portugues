// Runs after `next build`: lists every exported file and writes a service worker that keeps them on the device.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const OUT = new URL('../out', import.meta.url).pathname;
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const paths = walk(OUT).filter(f => !/(sw\.js|\.txt|\.map|404\.html|\.DS_Store)$/.test(f) && !/\/(404|_not-found)\//.test(f)).sort();
const hash = createHash('sha256');
for (const f of paths) hash.update(relative(OUT, f)).update(readFileSync(f));
const version = hash.digest('hex').slice(0, 12);
const files = paths.map(f => relative(OUT, f)).map(f => (f === 'index.html' ? './' : f.split('/').map(encodeURIComponent).join('/')));

writeFileSync(join(OUT, 'sw.js'), `const PREFIX = 'portugues-', CACHE = PREFIX + '${version}';
const FILES = ${JSON.stringify(files)};
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === 'navigate';
  e.respondWith((async () => {
    const cached = await (await caches.open(CACHE)).match(page ? './' : e.request, { ignoreSearch: true });
    // Pages prefer the network, so a new version shows up on the next online visit.
    if (page) {
      try { const r = await fetch(e.request, { signal: AbortSignal.timeout(3000) }); if (r.ok) return r; } catch {}
      return cached ?? Response.error();
    }
    return cached ?? fetch(e.request);
  })());
});
`);
console.log(`sw.js: ${files.length} files, version ${version}`);
