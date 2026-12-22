// One-off: draws the promenade wave and saves the app icons to public/.
import sharp from 'sharp';
const line = shift => Array.from({ length: 65 }, (_, i) => { const y = i * 9 - 32; return `${i ? 'L' : 'M'}${(256 + shift + 62 * Math.sin((y / 512) * Math.PI * 2.4)).toFixed(1)} ${y}`; }).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#ffb91f"/><path d="${line(0)}" fill="none" stroke="#fff" stroke-width="264"/>${[-114, -57, 0, 57, 114].map(s => `<path d="${line(s)}" fill="none" stroke="#17262b" stroke-width="28"/>`).join('')}</svg>`;
for (const n of [180, 192, 512]) await sharp(Buffer.from(svg), { density: 144 }).resize(n, n).png().toFile(new URL(`../public/icon-${n}.png`, import.meta.url).pathname);
