// Runs after every build (npm run build). If anything important is missing, the build fails
// and GitHub Actions does not deploy, so a broken page can never replace the live site.
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const fails = [];
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : (fails.push(`missing file: ${p}`), ''));
const need = (cond, msg) => { if (!cond) fails.push(msg); };

const pages = {
  'dist/index.html': { lang: 'en', dir: 'ltr' },
  'dist/ar/index.html': { lang: 'ar', dir: 'rtl' },
};
for (const [file, { lang, dir }] of Object.entries(pages)) {
  const html = read(file);
  need(html.includes(`<html lang="${lang}" dir="${dir}">`), `${file}: wrong lang/dir`);
  need(/<title>[^<]{10,}<\/title>/.test(html), `${file}: no title`);
  need(html.includes('rel="canonical"') && html.includes('hreflang="ar"') && html.includes('hreflang="en"'), `${file}: canonical/hreflang missing`);
  need(html.includes('application/ld+json'), `${file}: structured data missing`);
  need((html.match(/<h1[\s>]/g) || []).length === 1, `${file}: should have exactly one h1`);
  need(html.includes('data-form') && html.includes('name="website"'), `${file}: contact form or honeypot missing`);
  need(html.includes('href="./privacy/"'), `${file}: privacy link missing`);
  need(html.includes('hello@kemialabs.com'), `${file}: KEMIA email fallback missing`);
  need(html.includes('cloudflareinsights.com/beacon.min.js'), `${file}: analytics snippet missing`);
  need(!/noindex/i.test(html), `${file}: page is set to noindex`);
  need(html.includes('href="https://kemialabs.com/'), `${file}: canonical is not on kemialabs.com`);
}

for (const file of ['dist/privacy/index.html', 'dist/ar/privacy/index.html']) {
  const html = read(file);
  need(html.includes('hello@kemialabs.com'), `${file}: contact email missing`);
  need(html.includes('rel="canonical"'), `${file}: canonical missing`);
}

const js = existsSync('dist/assets') ? readdirSync('dist/assets').filter((f) => f.endsWith('.js')).map((f) => readFileSync(`dist/assets/${f}`, 'utf8')).join('\n') : '';
need(js.includes('/webhook/kemia-website-lead'), 'form webhook address missing from the bundle');
need(js.includes('fillMs'), 'form spam timer missing from the bundle');

const assets = existsSync('dist/assets') ? readdirSync('dist/assets') : [];
for (const f of ['plan', 'villa-beach', 'villa-lagoon', 'villa-garden', 'fly-beach', 'room-beach-living', 'garden-model']) need(assets.some((x) => x.startsWith(f)), `3D rendering showcase file missing: ${f}`);
for (const f of ['loop']) need(assets.some((x) => x.startsWith(f)), `3D fallback picture missing: ${f}`);

const notFound = read('dist/404.html');
need(notFound.includes('href="/"') && notFound.includes('href="/ar/"') && /noindex/.test(notFound), '404 page missing links home or noindex');

const headers = read('dist/_headers');
for (const h of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Frame-Options', 'nosniff']) need(headers.includes(h), `security header missing: ${h}`);
need(existsSync('dist/og.jpg'), 'share image og.jpg missing');

const sitemap = read('dist/sitemap.xml');
need((sitemap.match(/<loc>/g) || []).length >= 4, 'sitemap should list home, /ar/ and both privacy pages');
need(read('dist/robots.txt').includes('Sitemap:'), 'robots.txt has no sitemap line');

// The only email address on the public pages should be the KEMIA one (library code is skipped).
const all = [...Object.keys(pages), 'dist/privacy/index.html', 'dist/ar/privacy/index.html'].map(read).join('\n') + (js.match(/CONTACT_EMAIL\s*=\s*"[^"]*"|mailto:[^"'`]+/g) || []).join('\n');
const emails = [...new Set(all.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g) || [])].filter((e) => !/^hello@kemialabs\.com$/.test(e) && !/@(example|sentry)\./.test(e));
need(emails.length === 0, `unexpected email address on the site: ${emails.join(', ')}`);

if (fails.length) {
  console.error(`\n✖ Site check failed (${fails.length}):\n  - ${fails.join('\n  - ')}\n`);
  process.exit(1);
}
console.log('✓ Site check passed: pages, SEO tags, form protection, privacy, analytics, sitemap.');
