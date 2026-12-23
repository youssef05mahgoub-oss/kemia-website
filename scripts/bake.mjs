// Re-renders the pre-made 3D pictures from the real scene. Only needed after changing scene.js.
//   npx vite --mode bake --port 4199 &   then   node scripts/bake.mjs <empty folder>
// Writes PNG frames: poster-phone, poster-desktop and loop-000…. Then:
//   python3 scripts/pack.py <frames> <packed> 600
//   ffmpeg -framerate 24 -i <packed>/loop-%03d.png -vf format=yuva420p -c:v libvpx-vp9 -b:v 0 -crf 48 -auto-alt-ref 0 3d/loop.webm
// (posters and 3d/loop.webp: any WebP converter; loop.webp uses every 2nd frame at 420 px).
import { writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const out = process.argv[2]; const FRAMES = +(process.argv[3] || 240);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const open = async (q) => {
  const page = await browser.newPage({ viewport: { width: 960, height: 960 } });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  await page.goto(`http://localhost:4199/bake.html?${q}`);
  await page.waitForFunction('window.ready', null, { timeout: 120000 });
  return page;
};
const save = async (page, p, name) => writeFileSync(`${out}/${name}.png`, Buffer.from((await page.evaluate((v) => window.shot(v), p)).split(',')[1], 'base64'));
for (const [q, name] of [['mobile', 'poster-phone'], ['desktop', 'poster-desktop']]) { const p = await open(q); await save(p, 0, name); await p.close(); }
const page = await open('mobile&loop');
const from = +(process.argv[4] || 0), to = +(process.argv[5] || FRAMES);
for (let i = from; i < to; i++) await save(page, i / FRAMES, `loop-${String(i).padStart(3, '0')}`);
if (process.argv[6]) await save(page, 1, 'loop-end');
await browser.close();
