/** Is everything on this device, so the app works on a plane? The files are kept by the service worker (scripts/build-sw.mjs). */
import table from '@/data/audio.json';

export type OfflineState = { kind: 'ready' } | { kind: 'unsupported' } | { kind: 'saving'; saved: number; total: number };
const VOICE = 'portugues-voice';

export async function offlineState(): Promise<OfflineState> {
  if (!('serviceWorker' in navigator) || !('caches' in window)) return { kind: 'unsupported' };
  const wanted = [...new Set(Object.values(table).flat())];
  try {
    const names = await caches.keys(); // reading first, because opening a missing cache would create it
    const urls = async (name: string) => (await (await caches.open(name)).keys()).map(r => r.url);
    const kept = new Set((names.includes(VOICE) ? await urls(VOICE) : []).map(u => /([^/]+)\.mp3$/.exec(u)?.[1]));
    const saved = wanted.filter(f => kept.has(f)).length;
    const pages = await Promise.all(names.filter(n => n.startsWith('portugues-') && n !== VOICE).map(urls));
    const worker = (await navigator.serviceWorker.getRegistration())?.active;
    if (worker && saved === wanted.length && pages.some(p => p.length > 0)) return { kind: 'ready' };
    worker?.postMessage('audio'); // continues a download that was cut off
    return { kind: 'saving', saved, total: wanted.length };
  } catch { return { kind: 'unsupported' }; } // private browsing can refuse storage
}
