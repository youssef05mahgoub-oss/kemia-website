# KEMIA — website

Bilingual (English / Egyptian Arabic) 3D website for KEMIA, an AI studio in Cairo.

- **Stack:** Vite, Three.js (3D scene), GSAP + ScrollTrigger (scroll choreography), Lenis (smooth scroll), self-hosted fonts (Fontsource).
- **Languages:** two pre-rendered pages, English at `/` and Arabic at `/ar/`, linked with hreflang. All copy lives in `i18n.js`; the build (`vite.config.js` + `render.js`) writes it into the HTML so search engines see every word.
- **SEO files:** the build also writes `robots.txt`, `sitemap.xml`, canonical tags and structured data (business + FAQ). Change `SITE` in `render.js` when the custom domain is connected.
- **3D on every device:** the live 3D is built out of sight after the page opens, times itself, picks the best of 4 quality levels the device can hold, and appears when ready. Devices that can't hold even the lightest level (or have no graphics chip) get a pre-rendered loop (`3d/loop.*`). Add `?stats` to the URL to see which one a phone got, `?loop` or `?force3d=0..3` to force one. After changing `scene.js`, re-render the loop: see `scripts/bake.mjs`.
- **Contact form:** posts to the n8n webhook in `main.js` (`WEBHOOK`), which appends a row to the "KEMIA — Website leads" Google Sheet.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Hosting

kemialabs.com runs on Cloudflare (Worker `kemia-website`, static files only). Every push to `main` builds and publishes it: build command `npm run build`, deploy command `npx wrangler deploy`. To undo a bad release: Cloudflare > Workers & Pages > kemia-website > Deployments > roll back.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure; every text element has a `data-i18n` key |
| `i18n.js` | English + Arabic copy and the list of services |
| `style.css` | Brand tokens, layout, responsive and RTL rules |
| `scene.js` | The 3D "philosopher's stone": chrome core, keycap ring, chains, debris |
| `render.js` | Builds the service tiles, form chips, `<head>` tags, robots.txt and sitemap for each language |
| `lite.js`, `3d/` | Pre-rendered loop of the 3D object, for weak devices |
| `main.js` | Loader, smooth scroll, section → 3D states, language switch, chat demo, form |
| `kemia-logo.svg`, `kemia-mark.svg`, `favicon.svg` | Logo, mark and browser icon |
| `og.mjs`, `og.jpg` | Social share image, and the script that renders it from the hero (re-run it when the hero changes) |
| `wrangler.jsonc` | Cloudflare hosting settings |
| `headers.js` | Security and caching headers, written to `dist/_headers`. If the site ever loads something from a new address, add it to the policy here or browsers will block it |
| `.github/workflows/deploy.yml` | Publishes the same build to GitHub Pages, kept as a standby copy |

## Brand

| Token | Hex |
| --- | --- |
| Paper | `#EEECE6` |
| Ink | `#0C0C0D` |
| Molten (accent) | `#FF4A1C` |
| Gold | `#D8A93B` |
| Elixir (glow) | `#8AF5FF` |

Type: Archivo (display, variable width), Manrope (body), JetBrains Mono (labels), Alexandria + IBM Plex Sans Arabic (Arabic).

## 3D rendering showcase

- `tour.js` + `render/`: aerial → fly-in film → villa → 360° rooms, and the grey model / final render slider. It loads only when a visitor gets near the section.
- Villas, rooms and the direction each room opens on are listed at the top of `tour.js`; all wording is in `i18n.js` (`rdr.*`).
- 360° images are 4096×2048 equirectangular WebP. Fly-in films start on the aerial picture and end exactly on the villa picture, so there is no visible cut. Phones get the `-720` films.
- A link with `data-pick="render"` ticks that service in the contact form.
