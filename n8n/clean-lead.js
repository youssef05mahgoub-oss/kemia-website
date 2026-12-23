// Clean and check one website lead before it goes into the sheet.
const req = $input.first().json;
const b = req.body || {};
const h = req.headers || {};
const clip = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Arabic (٠١٢) and Persian (۰۱۲) digits count as normal digits.
const latin = (s) => String(s ?? '').replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x6f0);

const name = clip(b.name, 120);
const phone = clip(latin(b.phone), 40);
const email = clip(b.email, 160);
const business = clip(b.business, 160);
const services = clip(b.services, 300);
const message = String(b.message ?? '').trim().slice(0, 2000);
const lang = b.language === 'ar' ? 'Arabic' : 'English';
const digits = phone.replace(/\D/g, '');
// International form for the wa.me link: 010…, 10…, 0020 10…, +20 010… all become 2010….
const intl = (raw) => {
  const d = raw.replace(/^00/, '').replace(/^200(?=\d{9,10}$)/, '20');
  if (/^1[0125]\d{8}$/.test(d)) return '20' + d;
  if (/^0\d{8,10}$/.test(d)) return '20' + d.slice(1);
  return d;
};
const wa = intl(digits);
const now = Date.now();
const received = DateTime.now().setZone('Africa/Cairo').toFormat('yyyy-MM-dd HH:mm');

// 1. Bots: the hidden honeypot field is filled, or the page's fill timer is missing
//    (scripts that post straight to this webhook never run the page's code).
const fillMs = Number(b.fillMs);
const bot = clip(b.website, 200) !== '' || b.fillMs === undefined || !Number.isFinite(fillMs);

// 2. Rate limits, kept in this workflow's static data:
//    max 5 leads per visitor per 10 minutes, max 300 per hour overall. Only accepted leads count,
//    so refused attempts can't use up the limit and lock real visitors out.
//    The last x-forwarded-for entry is the one our own server adds; earlier ones can be faked.
const addr = clip(String(h['x-forwarded-for'] || h['x-real-ip'] || '').split(',').pop(), 60) || 'unknown';
let hash = 2166136261; // only a one-way code of the address is kept, never the address itself
for (const c of addr + 'kemia') hash = Math.imul(hash ^ c.charCodeAt(0), 16777619) >>> 0;
const ip = hash.toString(36);
const store = $getWorkflowStaticData('global');
const hits = (store.hits || []).filter((x) => now - x.t < 3600e3);
const perIp = hits.filter((x) => x.ip === ip && now - x.t < 600e3).length;
const limited = !bot && (perIp >= 5 || hits.length >= 300);

// 3. Form rules (same as the page) and double submits (same number within 2 minutes).
//    A mistyped optional email never costs the lead: it is saved as typed and flagged.
const formOk = name.length > 0 && digits.length >= 8;
const emailOk = !email || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
const recent = (store.phones || []).filter((x) => now - x.t < 120e3);
const duplicate = recent.some((x) => x.p === wa);
const decision = bot ? 'bot' : limited ? 'limited' : !formOk ? 'invalid' : duplicate ? 'duplicate' : 'ok';
if (decision === 'ok') { recent.push({ p: wa, t: now }); hits.push({ ip, t: now }); }
store.phones = recent;
store.hits = hits;

const status = fillMs < 2500 ? 'New (sent very fast, check)' : !emailOk ? 'New (check email)' : 'New';

// Lead email body; every value is escaped so nothing typed into the form can inject HTML.
const row = (k, v) => `<tr><td valign="top"><b>${k}</b></td><td>${v}</td></tr>`;
const mailHtml = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">'
  + '<h2 style="margin:0 0 12px">New lead from the KEMIA website</h2>'
  + '<table cellpadding="6" style="border-collapse:collapse">'
  + row('Received', esc(received) + ' (Cairo)')
  + row('Name', esc(name))
  + row('Business', esc(business) || '-')
  + row('WhatsApp', `<a href="https://wa.me/${wa}">${esc(phone)}</a>`)
  + row('Email', esc(email) || '-')
  + row('Services', esc(services) || '-')
  + row('Language', lang)
  + row('Message', esc(message).replace(/\n/g, '<br>') || '-')
  + '</table>'
  + (status !== 'New' ? `<p style="color:#b9320d"><b>${esc(status)}</b></p>` : '')
  + '<p><a href="https://docs.google.com/spreadsheets/d/1fwF59pGMnuuLja4k9_ndB4shOlxD9yI1SPPK1WKhaoI">Open the leads sheet</a></p>'
  + '</div>';

return [{ json: {
  valid: decision === 'ok',
  decision,
  Received: received,
  Name: name,
  Business: business,
  WhatsApp: phone,
  Email: email,
  Services: services,
  Message: message,
  Language: lang,
  Page: clip(b.page, 200),
  Status: status,
  mailHtml,
} }];
