// Privacy policy pages (/privacy/ and /ar/privacy/), written as static HTML at build time.
// Have a lawyer review it before paid campaigns.
import { SITE, esc } from './render.js';

export const CONTACT_EMAIL = 'hello@kemialabs.com';
export const PRIVACY_UPDATED = { en: '24 December 2026', ar: '24 ديسمبر 2026' };
const ANALYTICS = `<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "d50c24f6f175443caeb5ca2f830fb976"}'></script>`;

// Providers are described by role, never by name (the owner's choice). Keep every statement true to
// what the site really does: if a new kind of provider or a new use is added, add it here.
const mail = `<a href="mailto:${CONTACT_EMAIL}" dir="ltr">${CONTACT_EMAIL}</a>`;

// Each section is [heading, [blocks]]; a block is a paragraph, or an array for a bulleted list.
const P = {
  en: {
    title: 'Privacy Policy — KEMIA',
    desc: 'How KEMIA collects, uses, stores and protects personal data submitted through this website, and the rights available to you.',
    back: '← Back to the site',
    h1: 'Privacy Policy',
    updated: `Last updated: ${PRIVACY_UPDATED.en}`,
    intro: 'KEMIA (“KEMIA”, “we”, “us”) is an artificial intelligence and marketing studio based in Cairo, Egypt. This policy explains how we collect, use, store and protect personal data obtained through this website, and the rights available to you.',
    sections: [
      ['Information we collect', [
        'We collect only the information we need to respond to you and to operate this website securely.',
        [
          '<b>Information you provide.</b> When you submit the contact form: your name, business name, telephone number, email address (optional), the services you are interested in and the content of your message.',
          '<b>Information collected with your submission.</b> The page and language used, the date and time, the time taken to complete the form, and your IP address. This is used to handle your enquiry, detect spam and prevent abuse.',
          '<b>Technical information.</b> Standard data, such as your IP address and browser type, processed when a page is delivered to your device.',
          '<b>Usage statistics.</b> Aggregated figures on visits, pages viewed, referring sites, countries and loading speed. These are not used to identify you or to follow you across other websites.',
        ],
      ]],
      ['Cookies and similar technologies', [
        'This website does not set cookies and does not contain advertising trackers. It may keep a single technical setting in your browser to display the page correctly on your device; this setting contains no personal data and is erased when you close the tab.',
      ]],
      ['How we use your information', [
        'We process personal data for the following purposes:',
        [
          'to respond to your enquiry and arrange a consultation, by telephone, messaging application or email;',
          'to prepare proposals and provide the services you request;',
          'to protect the website and the contact form from spam, fraud and misuse;',
          'to understand how the website performs and to improve it.',
        ],
        'We do not sell personal data, use it to build advertising audiences, or add you to a mailing list without your prior agreement.',
      ]],
      ['Legal basis', [
        'We process the information you submit on the basis of your consent and in order to take the steps you have requested. We process technical and security data on the basis of our legitimate interest in operating a safe and reliable website. You may withdraw your consent at any time; this does not affect processing that has already taken place.',
      ]],
      ['Sharing and service providers', [
        'Access to your information is restricted to the KEMIA team. We also rely on carefully selected third-party providers that process data on our behalf, in the following categories:',
        [
          'website hosting, content delivery and security;',
          'server infrastructure and form processing;',
          'data storage, email and business communication;',
          'website statistics.',
        ],
        'We may also disclose information where required by law or by a competent authority.',
      ]],
      ['International transfers', [
        'Some of our providers operate outside Egypt, so your information may be stored or processed in other countries, under the security and data protection terms that apply to those providers.',
      ]],
      ['Data retention', [
        [
          '<b>Enquiries</b> are kept for up to 24 months after our last contact with you. If you become a client, we keep the records needed to deliver the services and meet our legal obligations.',
          '<b>Spam-prevention records</b> contain your telephone number and a coded value derived from your IP address, and are normally cleared after about one hour.',
          '<b>Technical server records</b>, which may include IP addresses, are deleted automatically, normally within a few weeks.',
        ],
      ]],
      ['Your rights', [
        'Under Egypt’s Personal Data Protection Law (No. 151 of 2020), you may ask us to:',
        [
          'confirm whether we hold your personal data and give you access to it;',
          'correct or update inaccurate information;',
          'delete your information or restrict how it is used;',
          'stop contacting you, or act on the withdrawal of your consent.',
        ],
        'If you are in the European Union or the United Kingdom, you also have the rights provided by the applicable General Data Protection Regulation, including the right to complain to your local supervisory authority.',
        `To exercise any of these rights, write to ${mail}. We respond within 7 days and may ask you to confirm your identity first.`,
      ]],
      ['Security', [
        'Information sent through this website is encrypted in transit, and access to it is limited to authorised members of our team. No method of transmission or storage is completely secure, but we take reasonable measures to protect your data against loss, misuse and unauthorised access.',
      ]],
      ['Children', [
        'This website is intended for businesses and is not directed at persons under the age of 18. We do not knowingly collect their personal data.',
      ]],
      ['Changes to this policy', [
        'We may update this policy from time to time. The current version is always published on this page, with the date of the latest revision shown above.',
      ]],
      ['Contact', [
        `Questions or requests about this policy or your personal data can be sent to ${mail}.`,
      ]],
    ],
  },
  ar: {
    title: 'سياسة الخصوصية — كيميا',
    desc: 'كيف تجمع كيميا البيانات الشخصية المقدَّمة عبر هذا الموقع وتستخدمها وتحفظها وتحميها، والحقوق المتاحة لك.',
    back: '→ العودة إلى الموقع',
    h1: 'سياسة الخصوصية',
    updated: `آخر تحديث: ${PRIVACY_UPDATED.ar}`,
    intro: 'كيميا («كيميا» أو «نحن») استوديو للذكاء الاصطناعي والتسويق مقره القاهرة، مصر. توضح هذه السياسة كيفية جمع البيانات الشخصية التي نحصل عليها من خلال هذا الموقع واستخدامها وحفظها وحمايتها، والحقوق المتاحة لك.',
    sections: [
      ['البيانات التي نجمعها', [
        'لا نجمع إلا البيانات اللازمة للرد عليك ولتشغيل الموقع بصورة آمنة.',
        [
          '<b>البيانات التي تقدمها.</b> عند إرسال نموذج التواصل: الاسم، واسم النشاط التجاري، ورقم الهاتف، والبريد الإلكتروني (اختياري)، والخدمات التي تهمك، ومحتوى رسالتك.',
          '<b>البيانات المصاحبة للإرسال.</b> الصفحة واللغة المستخدمتان، والتاريخ والوقت، والمدة المستغرقة في ملء النموذج، وعنوان بروتوكول الإنترنت (IP). وتُستخدم للتعامل مع استفسارك وكشف الرسائل المزعجة ومنع إساءة الاستخدام.',
          '<b>البيانات التقنية.</b> بيانات معتادة، مثل عنوان بروتوكول الإنترنت ونوع المتصفح، تُعالَج عند عرض الصفحة على جهازك.',
          '<b>إحصاءات الاستخدام.</b> أرقام مجمّعة عن الزيارات والصفحات المعروضة والمواقع المُحيلة والدول وسرعة التحميل. ولا تُستخدم لتحديد هويتك أو لتتبعك عبر مواقع أخرى.',
        ],
      ]],
      ['ملفات تعريف الارتباط والتقنيات المشابهة', [
        'لا يضع هذا الموقع ملفات تعريف ارتباط (كوكيز) ولا يحتوي على أدوات تتبع إعلانية. وقد يحفظ إعدادًا تقنيًا واحدًا في متصفحك لعرض الصفحة على جهازك بصورة سليمة، ولا يتضمن هذا الإعداد أي بيانات شخصية ويُحذف عند إغلاق الصفحة.',
      ]],
      ['كيف نستخدم بياناتك', [
        'نعالج البيانات الشخصية للأغراض الآتية:',
        [
          'الرد على استفسارك وترتيب موعد الاستشارة، عبر الهاتف أو تطبيقات المراسلة أو البريد الإلكتروني؛',
          'إعداد العروض وتقديم الخدمات التي تطلبها؛',
          'حماية الموقع ونموذج التواصل من الرسائل المزعجة والاحتيال وإساءة الاستخدام؛',
          'فهم أداء الموقع والعمل على تحسينه.',
        ],
        'لا نبيع البيانات الشخصية، ولا نستخدمها في تكوين جماهير إعلانية، ولا نضيفك إلى أي قائمة بريدية دون موافقتك المسبقة.',
      ]],
      ['الأساس القانوني', [
        'نعالج البيانات التي تقدمها بناءً على موافقتك ومن أجل اتخاذ الخطوات التي طلبتها، ونعالج البيانات التقنية والأمنية استنادًا إلى مصلحتنا المشروعة في تشغيل موقع آمن وموثوق. ويمكنك سحب موافقتك في أي وقت، دون أن يؤثر ذلك في المعالجة التي تمت قبل السحب.',
      ]],
      ['المشاركة ومقدمو الخدمات', [
        'يقتصر الاطلاع على بياناتك على فريق كيميا. كما نستعين بمقدمي خدمات خارجيين مختارين بعناية يعالجون البيانات نيابةً عنا، ضمن الفئات الآتية:',
        [
          'استضافة الموقع وعرض محتواه وتأمينه؛',
          'البنية التحتية للخوادم ومعالجة النماذج؛',
          'حفظ البيانات والبريد الإلكتروني والتواصل المهني؛',
          'إحصاءات الموقع.',
        ],
        'وقد نفصح عن البيانات أيضًا متى طلب القانون أو جهة مختصة ذلك.',
      ]],
      ['نقل البيانات خارج مصر', [
        'يعمل بعض مقدمي الخدمات لدينا خارج مصر، ولذلك قد تُحفظ بياناتك أو تُعالَج في دول أخرى، وفقًا لشروط الأمان وحماية البيانات السارية لدى هؤلاء المقدمين.',
      ]],
      ['مدة الاحتفاظ بالبيانات', [
        [
          '<b>الاستفسارات</b> تُحفظ لمدة تصل إلى 24 شهرًا من آخر تواصل بيننا. وإذا أصبحت عميلًا، نحتفظ بالسجلات اللازمة لتقديم الخدمات والوفاء بالتزاماتنا القانونية.',
          '<b>سجلات منع الرسائل المزعجة</b> تتضمن رقم هاتفك ورمزًا مشتقًا من عنوان بروتوكول الإنترنت، وتُحذف عادةً بعد نحو ساعة.',
          '<b>السجلات التقنية للخوادم</b>، التي قد تتضمن عناوين بروتوكول الإنترنت، تُحذف تلقائيًا، وعادةً خلال أسابيع قليلة.',
        ],
      ]],
      ['حقوقك', [
        'بموجب قانون حماية البيانات الشخصية المصري (رقم 151 لسنة 2020)، يمكنك أن تطلب منا:',
        [
          'تأكيد ما إذا كنا نحتفظ ببياناتك الشخصية، وإتاحة الاطلاع عليها؛',
          'تصحيح البيانات غير الدقيقة أو تحديثها؛',
          'حذف بياناتك أو تقييد استخدامها؛',
          'التوقف عن التواصل معك، أو تنفيذ سحب موافقتك.',
        ],
        'وإذا كنت في الاتحاد الأوروبي أو المملكة المتحدة، فلك أيضًا الحقوق التي تمنحها اللائحة العامة لحماية البيانات (GDPR) المطبَّقة، ومنها حق تقديم شكوى إلى الجهة الرقابية المحلية.',
        `لممارسة أي من هذه الحقوق، راسلنا على ${mail}. نرد خلال 7 أيام، وقد نطلب منك تأكيد هويتك أولًا.`,
      ]],
      ['أمن البيانات', [
        'تُشفَّر البيانات المرسلة عبر هذا الموقع أثناء نقلها، ويقتصر الوصول إليها على أعضاء فريقنا المصرح لهم. ولا توجد وسيلة نقل أو حفظ آمنة تمامًا، لكننا نتخذ تدابير معقولة لحماية بياناتك من الفقد وسوء الاستخدام والوصول غير المصرح به.',
      ]],
      ['الأطفال', [
        'هذا الموقع مخصص للأنشطة التجارية، وغير موجه إلى من هم دون سن 18 عامًا، ولا نجمع بياناتهم الشخصية عن علم.',
      ]],
      ['التعديلات على هذه السياسة', [
        'قد نحدّث هذه السياسة من وقت لآخر. وتُنشر النسخة السارية دائمًا على هذه الصفحة، مع بيان تاريخ آخر مراجعة أعلاه.',
      ]],
      ['التواصل معنا', [
        `يمكن إرسال الأسئلة أو الطلبات المتعلقة بهذه السياسة أو ببياناتك الشخصية إلى ${mail}.`,
      ]],
    ],
  },
};

export const privacyUrl = (lang) => (lang === 'ar' ? `${SITE}ar/privacy/` : `${SITE}privacy/`);

export function privacyHTML(lang) {
  const p = P[lang];
  const ar = lang === 'ar';
  const up = ar ? '../../' : '../';
  const home = ar ? '../' : '../';
  const other = ar ? `${up}privacy/` : '../ar/privacy/';
  const block = (x) => (Array.isArray(x) ? `<ul>${x.map((i) => `<li>${i}</li>`).join('')}</ul>` : `<p>${x}</p>`);
  const body = p.sections.map(([h, items], n) => `
      <section>
        <h2><span>${n + 1}.</span> ${esc(h)}</h2>
        ${items.map(block).join('\n        ')}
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
    .intro { padding-bottom: 32px; border-bottom: 1px solid rgba(12,12,13,.14); }
    h2 { display: flex; gap: .45em; font-size: 21px; line-height: 1.35; margin: 40px 0 10px; }
    h2 span { color: var(--molten-text); min-width: 1.5em; }
    section p { margin: 0 0 12px; }
    ul { margin: 0 0 14px; padding-inline-start: 22px; }
    li { margin: 0 0 8px; padding-inline-start: 4px; }
    li::marker { color: var(--molten-text); }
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
  </main>
  <footer>© ${new Date().getFullYear()} ${ar ? 'كيميا' : 'KEMIA'}</footer>
  ${ANALYTICS}
</body>
</html>
`;
}
