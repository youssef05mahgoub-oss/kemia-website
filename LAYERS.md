# KEMIA website — layer status (audit 2 Dec 2026)

Track: SITE + AUTOMATION (static Vite site on GitHub Pages; lead form → n8n on Contabo → Google Sheet + Gmail).

| Layer | Applies | Status | Proof | Fix |
|---|---|---|---|---|
| -1 Setup | yes | ✅ | repo on GitHub, 18 commits | — |
| 0 Product plan | yes | ⚠️ | project doc covers brand/offer; no success metric | define metric: consultations booked / month |
| 0A Legal & privacy | yes | ❌ | no privacy page; form collects name, phone, email | privacy page EN + AR, link under the form |
| 1 Design & frontend | yes | ✅ | tokens in style.css, 12-tile grid, phone bar | — |
| 1C Arabic | yes | ✅ | /ar/ own page, RTL, Egyptian copy, hreflang | — |
| 2 Secrets | yes | ✅ | grep: no keys in code (webhook URL is public by design) | — |
| 3 Data (Sheet) | light | ⚠️ | sheet works; 2 test rows left; no backup | delete test rows; weekly copy |
| 4 Access | light | ✅ | sheet shared with service account only | — |
| 5 Hosting & domain | yes | ⚠️ | github.io URL, HTTPS + 301 ok; no domain/email | buy kemialabs.com, connect, hello@ email |
| 6 Background work | light | ✅ | n8n does the work | — |
| 7 Version control & CI | yes | ⚠️ | deploy.yml builds on push; no package-lock.json in repo | commit lockfile |
| 8 Security | yes | ⚠️ | HSTS only; no CSP/frame/referrer headers (GitHub Pages can't set them); npm audit: 1 high, 1 moderate (dev server only) | vite 5.4.21; headers via Cloudflare after domain |
| 8A n8n backend | yes | ❌ | honeypot checked in browser only, never sent to n8n; sheet uses "Let n8n format" (formula injection likely) | honeypot + Turnstile check in n8n; RAW values / apostrophe prefix |
| 9 Rate limiting | yes | ❌ | 13 rapid POSTs to the webhook all processed (400s, no limit) | per-IP limit in n8n or Caddy |
| 10 Caching | yes | ✅ | HTML max-age=600, hashed assets | — |
| 12 Errors & alerts | yes | ❌ | no uptime monitor, no n8n error workflow noted; form error has no fallback contact | UptimeRobot + n8n error alert + WhatsApp/email fallback |
| 13 Backups & recovery | yes | ⚠️ | code in git; n8n workflow and sheet not backed up | export workflow JSON to repo; sheet copy |
| 14 Testing | light | ⚠️ | manual QA only | Playwright smoke test in CI (pages load, form validates) |
| 16 Speed & accessibility | yes | ✅ | Lighthouse 24 Nov: mobile 93/96/100/100 | re-run after domain switch |
| 16A SEO | yes | ⚠️ | title, description, canonical, hreflang, sitemap, robots, JSON-LD, OG all present; on github.io; GitHub default 404 | domain + Search Console + Google Business Profile; custom 404 |
| 17 QA | yes | ✅ | form tested end to end 25 Nov (row + email) | — |
| 17A Go-live | yes | ❌ | not launched on own domain | run 17A checklist with the domain |
| 19 Post-launch | yes | ❌ | no analytics; lead email works | cookieless analytics + events |
| 11, 15, 18, 19A, 6A | no | — | static site, free consultation, not mobile, own brand, no live AI on site | — |
