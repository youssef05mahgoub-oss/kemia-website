// Response headers for every page, written to dist/_headers (read by Cloudflare).
// Caching: Cloudflare applies these rules to "not found" answers too, so a long cache on scripts
// or styles could leave a visitor with a broken page if they arrive mid-update. Those keep the
// default (always re-checked); only fonts and media, which have fallbacks, are kept for a week.
// If the site ever loads something from a new address, add that address to the CSP below.
const csp = [
  "default-src 'none'",
  "script-src 'self' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self' https://vmi3330209.contaboserver.net https://cloudflareinsights.com",
  "manifest-src 'self'",
  "form-action 'self'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

export const headersFile = () => `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin

/assets/*.woff2
  ! Cache-Control
  Cache-Control: public, max-age=604800

/assets/*.webp
  ! Cache-Control
  Cache-Control: public, max-age=604800

/assets/*.mp4
  ! Cache-Control
  Cache-Control: public, max-age=604800

/assets/*.webm
  ! Cache-Control
  Cache-Control: public, max-age=604800

/fonts/*
  ! Cache-Control
  Cache-Control: public, max-age=604800

https://:sub.workers.dev/*
  X-Robots-Tag: noindex

https://:project.:account.workers.dev/*
  X-Robots-Tag: noindex
`;
