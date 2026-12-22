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
const isVoice = f => relative(OUT, f).startsWith('audio/');
const voices = paths.filter(isVoice).map(f => relative(OUT, f));
const files = paths.filter(f => !isVoice(f)).map(f => relative(OUT, f)).map(f => (f === 'index.html' ? './' : f.split('/').map(encodeURIComponent).join('/')));

writeFileSync(join(OUT, 'sw.js'), `const PREFIX = 'portugues-', CACHE = PREFIX + '${version}';
const FILES = ${JSON.stringify(files)};
// Voice files never change under the same name, so they stay on the device when the app itself updates.
const VOICE = PREFIX + 'voice', VOICES = ${JSON.stringify(voices)};
async function keepVoices() {
  const c = await caches.open(VOICE), full = VOICES.map(f => new URL(f, self.registration.scope).href);
  const have = new Set((await c.keys()).map(r => r.url));
  for (const u of have) if (!full.includes(u)) await c.delete(u);
  const missing = full.filter(u => !have.has(u));
  for (let i = 0; i < missing.length; i += 6) await Promise.all(missing.slice(i, i + 6).map(u => c.add(u).catch(() => {})));
}
let busy = null;
self.addEventListener('message', e => { if (e.data === 'audio') e.waitUntil(busy ??= keepVoices().finally(() => { busy = null; })); });
// Safari asks for audio in pieces and refuses a whole file, so the kept file is cut to the piece it wants.
async function voice(request) {
  const kept = await (await caches.open(VOICE)).match(request.url);
  if (!kept) return fetch(request);
  const range = /bytes=(\\d+)-(\\d*)/.exec(request.headers.get('range') ?? '');
  if (!range) return kept;
  const all = await kept.arrayBuffer(), from = +range[1], to = Math.min(range[2] ? +range[2] : Infinity, all.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + all.byteLength } });
  return new Response(all.slice(from, to + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': String(to - from + 1), 'Content-Range': 'bytes ' + from + '-' + to + '/' + all.byteLength } });
}
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE && k !== VOICE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (e.request.url.startsWith(self.registration.scope + 'audio/')) { e.respondWith(voice(e.request)); return; }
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
console.log(`sw.js: ${files.length} files + ${voices.length} voice files, version ${version}`);
