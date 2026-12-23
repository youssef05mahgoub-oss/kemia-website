# KEMIA website — layer status (re-audit 3 Dec 2026, updated after launch prep)

Track: SITE + AUTOMATION (static Vite site on Cloudflare; lead form → n8n on Contabo → Google Sheet + Gmail).

| Layer | Applies | Status | Proof | Fix |
|---|---|---|---|---|
| -1 Setup | yes | ✅ | repo on GitHub, lockfile committed | — |
| 0 Product plan | yes | ⚠️ | no written success metric | define: consultations booked / month |
| 0A Legal & privacy | yes | ✅ | /privacy/ + /ar/privacy/ live, linked under form + footer, mentions analytics | lawyer read before paid ads |
| 1 Design & frontend | yes | ✅ | unchanged | — |
| 1C Arabic | yes | ✅ | new copy (fallback, consent, privacy) in Egyptian Arabic, RTL checked | — |
| 2 Secrets | yes | ✅ | no keys in code; Turnstile secret not needed yet | — |
| 3 Data (Sheet) | light | ✅ | test rows removed (only real leads left); Google keeps version history | — |
| 4 Access | light | ✅ | sheet shared with service account only | — |
| 5 Hosting & domain | yes | ✅ | kemialabs.com on Cloudflare Workers static files, auto-deploy from `main`; GitHub Pages kept as standby (Dec 2026) | — |
| 6 Background work | light | ✅ | n8n | — |
| 7 Version control & CI | yes | ✅ | every change committed; build now runs scripts/check-dist.mjs and blocks deploy if a key part is missing | — |
| 8 Security | yes | ✅ | CSP, HSTS, frame, nosniff, referrer and permissions headers from `headers.js`, checked on every build | npm audit dev-server warnings (need Vite 6+) |
| 8A n8n backend | yes | ✅ | direct bot POST → 400 (3 Dec); honeypot + timer server-side; RAW sheet writes; escaped email | Turnstile after domain |
| 9 Rate limiting | yes | ✅ | 6th submit in 10 min → 429 (2 Dec) | — |
| 10 Caching | yes | ✅ | unchanged | — |
| 12 Errors & alerts | yes | ✅ | test alert received in KEMIA inbox (3 Dec); UptimeRobot on site + n8n; Google login app already In production | — |
| 13 Backups & recovery | yes | ✅ | code in git; both n8n workflows exported to Documents\\KEMIA\\backups (3 Dec); sheet version history | re-export after workflow changes |
| 14 Testing | light | ✅ | automatic site check on every build (pages, SEO tags, form protection, privacy, analytics, sitemap) | — |
| 16 Speed & accessibility | yes | ✅ | Lighthouse 3 Dec (lab): a11y 96 / SEO 100 home + Arabic, privacy 100/100 | fix one colour-contrast item; re-run on domain |
| 16A SEO | yes | ⚠️ | tags/sitemap OK (privacy pages added); github.io address; GitHub default 404; no Search Console | domain, 404 page, Search Console, Google Business Profile |
| 17 QA | yes | ✅ | real form → row + email in KEMIA inbox (3 Dec) | — |
| 17A Go-live | yes | ❌ | waiting on domain | 17A checklist |
| 19 Post-launch | yes | ⚠️ | Cloudflare Web Analytics live (cookieless, visits only); leads in sheet + email; no click tracking | weekly review habit; optional Umami for clicks |
| 11, 15, 18, 19A, 6A | no | — | static site, free consultation, not mobile, own brand, no live AI on site | — |
