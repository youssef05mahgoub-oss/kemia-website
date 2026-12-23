// Renders the social share image (og.jpg): the aerial render with the headline on top.
// Run after `vite build`, with `npx vite preview --port 4173` serving the built site.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const img = `data:image/webp;base64,${readFileSync('render/plan.webp').toString('base64')}`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto('http://localhost:4173/', { waitUntil: 'load' });
await page.evaluate(async (src) => {
  document.body.innerHTML = `<div style="position:fixed;inset:0;background:#0a0a0b;color:#fff;overflow:hidden">
    <img src="${src}" style="position:absolute;left:-60px;top:-30px;width:1320px;height:auto">
    <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(8,8,8,.92) 0%,rgba(8,8,8,.62) 38%,rgba(8,8,8,0) 72%)"></div>
    <div style="position:absolute;left:56px;right:56px;bottom:46px">
      <div style="font:900 92px/.92 'Archivo Variable';font-stretch:112%;letter-spacing:-.045em">Sell it before<br>it’s <span style="color:#FF4A1C">built.</span></div>
      <div style="margin-top:24px;display:flex;justify-content:space-between;align-items:baseline;font:600 25px 'Manrope Variable'"><span>3D rendering, 360° tours, apps, websites and AI</span><span style="font:900 40px 'Archivo Variable';font-stretch:125%;letter-spacing:-.03em">KEMIA</span></div>
    </div></div>`;
  await document.querySelector('img').decode();
  await Promise.all(["900 92px 'Archivo Variable'", "600 25px 'Manrope Variable'"].map((f) => document.fonts.load(f)));
}, img);
await page.waitForTimeout(500);
await page.screenshot({ path: 'og.jpg', type: 'jpeg', quality: 84 });
await browser.close();
console.log('og.jpg written');
