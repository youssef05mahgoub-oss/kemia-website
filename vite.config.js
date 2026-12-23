import { defineConfig } from 'vite';
import { readFileSync, existsSync } from 'node:fs';
import { T } from './i18n.js';
import { esc, servicesHTML, chipsHTML, headHTML, robotsTxt, sitemapXml } from './render.js';
import { privacyHTML } from './privacy.js';
import { notFoundHTML } from './notfound.js';
import { headersFile } from './headers.js';

// Fills every [data-i18n] element, the service tiles and the <head> for one language,
// so search engines (and visitors without JavaScript) get the full text of each page.
function localize(html, lang) {
  const t = T[lang];
  html = html.replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`);
  html = html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, `<!--seo-->${headHTML(lang)}<!--/seo-->`);
  html = html.replace(/(<!--svc-->)[\s\S]*?(<!--\/svc-->)/, `$1${servicesHTML(lang)}$2`);
  html = html.replace(/(<!--chips-->)[\s\S]*?(<!--\/chips-->)/, `$1${chipsHTML(lang)}$2`);
  html = html.replace(/(<([a-z0-9]+)\b[^>]*?\bdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g,
    (m, open, tag, key, inner, close) => (t[key] == null ? m : open + esc(t[key]) + close));
  html = html.replace(/(\bdata-i18n-label="([^"]+)"\s+aria-label=")[^"]*"/g, (m, pre, key) => `${pre}${esc(t[key])}"`);
  html = html.replace(/(\bdata-i18n-alt="([^"]+)"\s+alt=")[^"]*"/g, (m, pre, key) => `${pre}${esc(t[key])}"`);
  return html;
}

function kemiaPages() {
  return {
    name: 'kemia-pages',
    enforce: 'post',
    transformIndexHtml: { order: 'pre', handler: (html) => localize(html, 'en') },
    generateBundle: { order: 'post', handler(_, bundle) {
      const en = bundle['index.html'];
      // Arabic page lives one folder down, so every relative URL gains a "../".
      let ar = localize(String(en.source), 'ar')
        .replace(/(href|src|content)="\.\/(?!ar\/)/g, '$1="../')
        .replace(/srcset="([^"]*)"/g, (m, v) => `srcset="${v.replace(/(^|,\s*)\.\//g, '$1../')}"`)
        .replace(/href="\.\.\/ar\/" hreflang="ar"/g, 'href="../" hreflang="en"')
        .replace(/href="\.\/ar\/" hreflang="ar"/g, 'href="../" hreflang="en"')
        .replace(/href="\.\.\/privacy\/"/g, 'href="./privacy/"');
      this.emitFile({ type: 'asset', fileName: 'ar/index.html', source: ar });
      this.emitFile({ type: 'asset', fileName: 'privacy/index.html', source: privacyHTML('en') });
      this.emitFile({ type: 'asset', fileName: 'ar/privacy/index.html', source: privacyHTML('ar') });
      for (const [name, src] of [
        ['manrope.woff2', 'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2'],
        ['plex-arabic-400.woff2', 'node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff2'],
        ['plex-arabic-600.woff2', 'node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-600-normal.woff2'],
      ]) this.emitFile({ type: 'asset', fileName: `fonts/${name}`, source: readFileSync(src) });
      this.emitFile({ type: 'asset', fileName: '404.html', source: notFoundHTML() });
      this.emitFile({ type: 'asset', fileName: '_headers', source: headersFile() });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml(new Date().toISOString().slice(0, 10)) });
      for (const f of ['apple-touch-icon.png', 'og.jpg', 'kemia-logo.svg', 'kemia-mark.svg', 'favicon.svg']) {
        if (existsSync(f)) this.emitFile({ type: 'asset', fileName: f, source: readFileSync(f) });
      }
    } },
  };
}

export default defineConfig(({ mode }) => ({
  define: { __BAKE__: JSON.stringify(mode === 'bake') },
  base: './',
  publicDir: false,
  plugins: [kemiaPages()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: { three: ['three'], motion: ['gsap', 'lenis'] },
      },
    },
  },
}));
