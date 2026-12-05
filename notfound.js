// The 404 page GitHub Pages shows for any address that doesn't exist.
// Self-contained (no build assets), because it can be served from any depth of the site.
export function notFoundHTML() {
  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex" />
  <title>Page not found — KEMIA</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px;
      background: #0A0A0B; color: #EEECE6; font: 18px/1.5 system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif; }
    main { max-width: 560px; text-align: center; }
    .mark { width: 72px; height: 72px; margin: 0 auto 28px; }
    .code { font-size: 14px; letter-spacing: .2em; color: #D8A93B; margin: 0 0 8px; }
    h1 { font-size: clamp(28px, 6vw, 44px); line-height: 1.1; margin: 0 0 12px; }
    p { margin: 0 0 8px; color: #B8B3A8; }
    .ar { direction: rtl; font-family: Tahoma, "Segoe UI", sans-serif; margin-top: 20px; }
    nav { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 32px; }
    a { display: inline-block; padding: 12px 22px; border-radius: 999px; text-decoration: none; font-weight: 600; }
    a.home { background: #FF4A1C; color: #0A0A0B; }
    a.alt { border: 1px solid #3A3833; color: #EEECE6; }
    a:focus-visible { outline: 2px solid #D8A93B; outline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    <svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="none" stroke="#D8A93B" stroke-width="3"/><path d="M50 16 L80 68 L20 68 Z" fill="none" stroke="#D8A93B" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="50" r="7" fill="#FF4A1C"/></svg>
    <p class="code">404</p>
    <h1>This page didn’t turn to gold.</h1>
    <p>The address may be mistyped, or the page has moved.</p>
    <p class="ar" lang="ar">الصفحة دي مش موجودة. يمكن اللينك فيه غلطة، أو الصفحة اتنقلت.</p>
    <nav>
      <a class="home" href="/">Back to KEMIA</a>
      <a class="alt" href="/ar/" lang="ar">الصفحة العربي</a>
    </nav>
  </main>
</body>
</html>
`;
}
