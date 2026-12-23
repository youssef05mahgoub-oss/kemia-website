// Privacy policy pages (/privacy/ and /ar/privacy/), written as static HTML at build time.
// Plain-language summary of what the site actually collects. Have a lawyer review before paid campaigns.
import { SITE, esc } from './render.js';

export const CONTACT_EMAIL = 'kemialabs@gmail.com';
export const PRIVACY_UPDATED = { en: '3 December 2026', ar: '3 ديسمبر 2026' };
const ANALYTICS = `<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "2d0a3e9093d84fa8bf7dcdd42dcec75d"}'></script>`;

const P = {
  en: {
    title: 'Privacy policy — KEMIA',
    desc: 'What KEMIA collects through its website and contact form, why, who processes it, how long we keep it and how to ask us to delete it.',
    back: '← Back to the site',
    h1: 'Privacy policy',
    updated: `Last updated: ${PRIVACY_UPDATED.en}`,
    intro: 'KEMIA is an AI studio in Cairo, Egypt. This page explains, in plain words, what happens to the information you share with us through this website.',
    sections: [
      ['What we collect', [
        '<b>What you type into the contact form:</b> your name, business name, phone number, email (optional), the services you pick and your message.',
        '<b>Added automatically when you send the form:</b> the page and language you used, the time you sent it, how long the form took to fill in, and your IP address. We use these only to stop spam and fake submissions.',
        '<b>When you visit:</b> our host, Cloudflare, processes standard technical data (such as IP addresses) to deliver and protect the site.',
        '<b>Visit statistics:</b> we use Cloudflare Web Analytics to count visits, see which pages are read and how fast they load. It sets no cookies, does not build a profile of you and does not follow you to other sites.',
        'The site sets no cookies and has no advertising trackers.',
      ]],
      ['Why we use it', [
        'To reply to your request and book your free consultation, on WhatsApp, by email or by phone.',
        'To keep the contact form safe from spam and abuse.',
        'We never sell your details, never use them to build advertising audiences, and never add you to a mailing list without asking first.',
      ]],
      ['Who handles it for us', [
        '<b>Our automation server</b> (n8n, hosted by Contabo) receives the form.',
        '<b>Google</b> stores your request in a Google Sheet only our team can open, and sends us an email notification through Gmail.',
        '<b>Cloudflare</b> hosts this website.',
        '<b>Cloudflare</b> counts visits anonymously (Web Analytics).',
        '<b>WhatsApp (Meta)</b>, when we message you there.',
        'These companies may store data outside Egypt, under their own security and privacy terms.',
      ]],
      ['How long we keep it', [
        'The spam check keeps only a scrambled code made from your IP address, and clears it after about an hour, when the next message arrives. Technical logs on our server, which can include the IP address, are removed automatically after a few weeks.',
        'Your request is kept for up to 24 months after our last contact, so we can follow up. If you become a client, we keep what the work requires.',
      ]],
      ['Your rights', [
        `You can ask us to show, correct or delete your details, or stop contacting you, at any time. Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> and we will reply within 7 days.`,
        'Egypt\'s Personal Data Protection Law (No. 151 of 2020) gives you these rights. If you write to us from the EU or UK, you also have the rights given by the GDPR.',
      ]],
      ['Security', [
        'Every connection to this site and our form is encrypted (HTTPS). Access to your details is limited to the KEMIA team.',
      ]],
      ['Children', [
        'This website is meant for business owners and is not aimed at anyone under 18.',
      ]],
      ['Changes', [
        'If we change how we use your details, we will update this page and the date at the top.',
      ]],
    ],
    contact: `Questions? <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`,
  },
  ar: {
    title: 'سياسة الخصوصية — كيميا',
    desc: 'إيه البيانات اللي كيميا بتجمعها من الموقع وفورم التواصل، ليه، مين بيتعامل معاها، بنحتفظ بيها قد إيه، وإزاي تطلب مسحها.',
    back: '→ ارجع للموقع',
    h1: 'سياسة الخصوصية',
    updated: `آخر تحديث: ${PRIVACY_UPDATED.ar}`,
    intro: 'كيميا استوديو ذكاء اصطناعي في القاهرة. الصفحة دي بتشرح ببساطة إيه اللي بيحصل للمعلومات اللي بتشاركها معانا من خلال الموقع.',
    sections: [
      ['بنجمع إيه', [
        '<b>اللي بتكتبه في فورم التواصل:</b> اسمك، اسم البيزنس، رقم الموبايل، الإيميل (اختياري)، الخدمات اللي اخترتها، ورسالتك.',
        '<b>بيتضاف تلقائياً لما تبعت الفورم:</b> الصفحة واللغة اللي استخدمتها، وقت الإرسال، الوقت اللي خدته في ملء الفورم، وعنوان الـ IP بتاعك. بنستخدمهم بس عشان نوقف السبام والطلبات المزيفة.',
        '<b>لما تزور الموقع:</b> الاستضافة بتاعتنا (Cloudflare) بتستخدم بيانات تقنية عادية (زي عناوين الـ IP) عشان توصّلك الموقع وتحميه.',
        '<b>إحصائيات الزيارات:</b> بنستخدم Cloudflare Web Analytics عشان نعرف عدد الزيارات، الصفحات اللي بتتقري، وسرعة تحميلها. مش بيستخدم كوكيز، ومش بيعمل ملف عنك، ومش بيتابعك على مواقع تانية.',
        'الموقع مش بيستخدم كوكيز ومفيهوش أي أدوات تتبع إعلانية.',
      ]],
      ['بنستخدمها ليه', [
        'عشان نرد على طلبك ونحدد ميعاد الاستشارة المجانية، على الواتساب أو الإيميل أو التليفون.',
        'عشان نحمي فورم التواصل من السبام وإساءة الاستخدام.',
        'عمرنا ما هنبيع بياناتك، ولا هنستخدمها في جماهير إعلانية، ولا هنضيفك لأي قائمة بريدية من غير ما نسألك الأول.',
      ]],
      ['مين بيتعامل معاها بالنيابة عننا', [
        '<b>سيرفر الأوتوميشن بتاعنا</b> (n8n، مستضاف عند Contabo) هو اللي بيستقبل الفورم.',
        '<b>جوجل</b> بتحفظ طلبك في Google Sheet محدش يقدر يفتحه غير فريقنا، وبتبعتلنا إشعار بالإيميل عن طريق Gmail.',
        '<b>Cloudflare</b> بيستضيف الموقع.',
        '<b>Cloudflare</b> بيعد الزيارات من غير ما يعرف أنت مين (Web Analytics).',
        '<b>واتساب (Meta)</b> لما نكلمك هناك.',
        'الشركات دي ممكن تحفظ البيانات خارج مصر، حسب شروط الأمان والخصوصية الخاصة بيها.',
      ]],
      ['بنحتفظ بيها قد إيه', [
        'فحص السبام بيحتفظ بكود مشفّر بس معمول من عنوان الـ IP بتاعك، وبيتمسح بعد حوالي ساعة لما توصل الرسالة اللي بعدها. والسجلات التقنية على السيرفر، واللي ممكن يكون فيها عنوان الـ IP، بتتمسح تلقائياً بعد كام أسبوع.',
        'طلبك بيفضل محفوظ لحد 24 شهر من آخر تواصل بينا عشان نقدر نتابع معاك. ولو بقيت عميل، بنحتفظ باللي الشغل محتاجه.',
      ]],
      ['حقوقك', [
        `من حقك في أي وقت تطلب تشوف بياناتك أو تصححها أو تمسحها، أو تطلب إننا نبطّل نتواصل معاك. ابعتلنا على <a href="mailto:${CONTACT_EMAIL}" dir="ltr">${CONTACT_EMAIL}</a> وهنرد عليك خلال 7 أيام.`,
        'الحقوق دي بيديهالك قانون حماية البيانات الشخصية المصري (رقم 151 لسنة 2020). ولو بتكلمنا من الاتحاد الأوروبي أو بريطانيا، ليك كمان الحقوق اللي بيديهالك الـ GDPR.',
      ]],
      ['الأمان', [
        'كل اتصال بالموقع وبالفورم مشفّر (HTTPS)، والوصول لبياناتك مقصور على فريق كيميا.',
      ]],
      ['الأطفال', [
        'الموقع ده معمول لأصحاب البيزنس، ومش موجّه لأي حد أقل من 18 سنة.',
      ]],
      ['التعديلات', [
        'لو غيّرنا طريقة استخدامنا لبياناتك، هنحدّث الصفحة دي والتاريخ اللي فوق.',
      ]],
    ],
    contact: `عندك سؤال؟ <a href="mailto:${CONTACT_EMAIL}" dir="ltr">${CONTACT_EMAIL}</a>`,
  },
};

export const privacyUrl = (lang) => (lang === 'ar' ? `${SITE}ar/privacy/` : `${SITE}privacy/`);

export function privacyHTML(lang) {
  const p = P[lang];
  const ar = lang === 'ar';
  const up = ar ? '../../' : '../';
  const home = ar ? '../' : '../';
  const other = ar ? `${up}privacy/` : '../ar/privacy/';
  const body = p.sections.map(([h, items]) => `
      <section>
        <h2>${esc(h)}</h2>
        ${items.map((i) => `<p>${i}</p>`).join('\n        ')}
      </section>`).join('');
  return `<!doctype html>
<html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}" />
  <link rel="canonical" href="${privacyUrl(lang)}" />
  <link rel="alternate" hreflang="en" href="${privacyUrl('en')}" />
  <link rel="alternate" hreflang="ar" href="${privacyUrl('ar')}" />
  <link rel="alternate" hreflang="x-default" href="${privacyUrl('en')}" />
  <link rel="icon" href="${up}favicon.svg" type="image/svg+xml" />
  <meta name="theme-color" content="#0A0A0B" />
  <style>
    @font-face { font-family: 'Manrope'; src: url('${up}fonts/manrope.woff2') format('woff2'); font-weight: 200 800; font-display: swap; }
    @font-face { font-family: 'Plex Arabic'; src: url('${up}fonts/plex-arabic-400.woff2') format('woff2'); font-weight: 400; font-display: swap; }
    @font-face { font-family: 'Plex Arabic'; src: url('${up}fonts/plex-arabic-600.woff2') format('woff2'); font-weight: 600 800; font-display: swap; }
    :root { --ink: #0C0C0D; --paper: #EEECE6; --molten: #FF4A1C; --molten-text: #B9320D; --muted: #55534d; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.7 ${ar ? "'Plex Arabic', 'Manrope'" : "'Manrope'"}, system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif; }
    a { color: var(--molten-text); text-underline-offset: 3px; }
    header { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px clamp(16px, 5vw, 56px); border-bottom: 1px solid rgba(12,12,13,.12); }
    .brand { display: flex; align-items: center; gap: 10px; color: var(--ink); text-decoration: none; font: 800 20px/1 'Manrope', system-ui, sans-serif; letter-spacing: .04em; }
    .brand img { height: 28px; width: 28px; display: block; }
    header nav { display: flex; gap: 18px; font-size: 15px; }
    header nav a { color: var(--ink); text-decoration: none; padding: 10px 0; }
    header nav a:hover { color: var(--molten-text); }
    main { max-width: 760px; margin: 0 auto; padding: 48px clamp(16px, 5vw, 32px) 80px; }
    h1 { font-size: clamp(36px, 7vw, 56px); line-height: 1.05; margin: 0 0 10px; letter-spacing: ${ar ? '0' : '-0.02em'}; }
    .updated { color: var(--muted); font-size: 14px; margin: 0 0 28px; }
    .intro { font-size: 19px; }
    h2 { font-size: 22px; margin: 40px 0 8px; }
    h2::before { content: ''; display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--molten); margin-inline-end: 10px; vertical-align: middle; }
    section p { margin: 0 0 10px; }
    .contact { margin-top: 48px; padding-top: 24px; border-top: 1px solid rgba(12,12,13,.12); }
    footer { text-align: center; color: var(--muted); font-size: 13px; padding: 0 16px 40px; }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="${home}"><img src="${up}kemia-mark.svg" alt="" width="28" height="28" /><span>KEMIA</span></a>
    <nav><a href="${home}">${esc(p.back)}</a><a href="${other}" hreflang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'عربي'}</a></nav>
  </header>
  <main>
    <h1>${esc(p.h1)}</h1>
    <p class="updated">${esc(p.updated)}</p>
    <p class="intro">${esc(p.intro)}</p>${body}
    <p class="contact">${p.contact}</p>
  </main>
  <footer>© ${new Date().getFullYear()} ${ar ? 'كيميا' : 'KEMIA'}</footer>
  ${ANALYTICS}
</body>
</html>
`;
}
