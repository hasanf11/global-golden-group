// Build step: render every page to static HTML (English at /…, Arabic at /ar/…),
// with per-page SEO metadata, hreflang alternates and JSON-LD structured data.
// Also writes sitemap.xml and robots.txt. Run after `vite build` and the SSR build.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://www.gggroup.pro';
const DIST = resolve('dist');
const SSR = resolve('dist-ssr/entry-server.js');
const PAGES = ['home', 'about', 'programs', 'consulting', 'impact', 'contact', 'ai-pmp', 'ai-sales'];
const pathOf = (id) => (id === 'home' ? '/' : `/${id}/`);
const urlOf = (id, lang) => SITE + (lang === 'ar' ? '/ar' : '') + pathOf(id);
const fileOf = (id, lang) => join(DIST, lang === 'ar' ? 'ar' : '', id === 'home' ? '' : id, 'index.html');
const today = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function structuredData(id, lang, d) {
  const { content, landings, courses } = d;
  const en = content.en;
  const org = {
    '@type': 'EducationalOrganization',
    '@id': `${SITE}/#organization`,
    name: 'Global Golden Group',
    alternateName: 'GGGROUP',
    url: `${SITE}/`,
    logo: `${SITE}/media/icon-180.png`,
    image: `${SITE}/media/og.jpg`,
    email: en.contact.email,
    telephone: en.contact.phones[0],
    address: { '@type': 'PostalAddress', streetAddress: 'Mar Mkhayel Boulevard Bldg, 6th Floor, Hazmiyeh', addressLocality: 'Baabda', addressCountry: 'LB' },
    areaServed: ['LB', 'AE', 'OM', 'GB', 'CA', 'US'],
    founder: { '@id': `${SITE}/#founder` },
    sameAs: [en.contact.instagramFounder, en.contact.linkedin, en.contact.facebook, en.contact.youtube],
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: en.contact.phones[0], email: en.contact.email, availableLanguage: ['English', 'Arabic'] }],
  };
  const person = {
    '@type': 'Person',
    '@id': `${SITE}/#founder`,
    name: 'Dr. Joumana Fakih',
    jobTitle: 'Founder & CEO',
    worksFor: { '@id': `${SITE}/#organization` },
    image: `${SITE}/media/people/joumana-studio.webp`,
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Harvard University' }, { '@type': 'CollegeOrUniversity', name: 'American University of Beirut' }],
    knowsAbout: ['Leadership', 'Human Resources', 'Organization Development', 'Project Management', 'Artificial Intelligence in Business', 'Strategic Planning'],
    sameAs: [en.contact.instagramFounder, en.contact.linkedin],
  };
  const graph = [org, person];
  const home = lang === 'ar' ? 'الرئيسية' : 'Home';

  if (id === 'home') {
    graph.push({ '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Global Golden Group', inLanguage: ['en', 'ar'], publisher: { '@id': `${SITE}/#organization` } });
  } else {
    const items = [{ name: home, url: urlOf('home', lang) }];
    if (id === 'ai-pmp' || id === 'ai-sales') items.push({ name: d.ui.pageHeroes.programs.crumb, url: urlOf('programs', lang) });
    const label = id === 'ai-pmp' ? 'AI-PMP' : id === 'ai-sales' ? landings.aiSales.title : d.ui.pageHeroes[id]?.crumb || id;
    items.push({ name: label, url: urlOf(id, lang) });
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.url })) });
  }

  if (id === 'programs') {
    graph.push({
      '@type': 'ItemList',
      itemListElement: courses.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Course', name: c.title, description: c.summary, provider: { '@id': `${SITE}/#organization` }, inLanguage: ['ar', 'en'] },
      })),
    });
  }

  if (id === 'ai-pmp' || id === 'ai-sales') {
    const p = id === 'ai-pmp' ? landings.aiPmp : landings.aiSales;
    const price = p.price.replace(/[^0-9.]/g, '');
    graph.push({
      '@type': 'Course',
      '@id': `${urlOf(id, lang)}#course`,
      name: p.title,
      description: p.lede,
      url: urlOf(id, lang),
      inLanguage: 'ar',
      provider: { '@id': `${SITE}/#organization` },
      instructor: { '@id': `${SITE}/#founder` },
      image: SITE + p.heroImg,
      offers: { '@type': 'Offer', price, priceCurrency: 'USD', category: 'Paid', availability: 'https://schema.org/InStock', url: `${urlOf(id, lang)}#register` },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        courseWorkload: 'PT6H',
        instructor: { '@id': `${SITE}/#founder` },
      },
    });
    graph.push({
      '@type': 'FAQPage',
      mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function applyHead(html, { id, lang, d, body }) {
  const title = d.ui.titles[id] || d.ui.titles.home;
  const desc = d.seo[id] || d.seo.home;
  const url = id === 'notfound' ? null : urlOf(id, lang);
  const locale = lang === 'ar' ? 'ar_LB' : 'en_US';
  const altLocale = lang === 'ar' ? 'en_US' : 'ar_LB';

  html = html
    .replace(/<html lang="[^"]*"[^>]*>/, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(desc)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(title.split(' | ')[0])}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(desc)}" />`)
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace(/\s*<link rel="canonical"[^>]*>/, '')
    .replace(/\s*<meta property="og:url"[^>]*>/, '');

  const head = [];
  if (url) {
    head.push(`<link rel="canonical" href="${url}" />`);
    head.push(`<link rel="alternate" hreflang="en" href="${urlOf(id, 'en')}" />`);
    head.push(`<link rel="alternate" hreflang="ar" href="${urlOf(id, 'ar')}" />`);
    head.push(`<link rel="alternate" hreflang="x-default" href="${urlOf(id, 'en')}" />`);
    head.push(`<meta property="og:url" content="${url}" />`);
    head.push(`<meta property="og:locale" content="${locale}" />`);
    head.push(`<meta property="og:locale:alternate" content="${altLocale}" />`);
    head.push(`<meta name="twitter:title" content="${esc(title.split(' | ')[0])}" />`);
    head.push(`<meta name="twitter:description" content="${esc(desc)}" />`);
    head.push(`<meta name="twitter:image" content="${SITE}/media/og.jpg" />`);
    head.push(`<meta name="robots" content="index, follow, max-image-preview:large" />`);
    head.push(jsonLd(structuredData(id, lang, d)));
  } else {
    head.push(`<meta name="robots" content="noindex" />`);
  }
  if (id === 'home') head.push(`<link rel="preload" as="image" href="/media/people/joumana-studio.webp" type="image/webp" fetchpriority="high" />`);
  html = html.replace(/\s*<link rel="preload" as="image"[^>]*>/, '');
  html = html.replace('</head>', `    ${head.join('\n    ')}\n  </head>`);

  // pre-rendered page markup
  html = html.replace(/<div id="root" data-page="[^"]*"><\/div>/, `<div id="root" data-page="${id}">${body}</div>`);
  // the noscript fallback is no longer needed: the content is in the HTML
  html = html.replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '');
  return html;
}

async function main() {
  const templates = {};
  for (const id of [...PAGES, 'notfound']) {
    templates[id] = await readFile(id === 'notfound' ? join(DIST, '404.html') : fileOf(id, 'en'), 'utf8');
  }

  let count = 0;
  for (const lang of ['en', 'ar']) {
    globalThis.__GGG_LANG__ = lang;
    // a fresh module instance per language (the language is chosen at import time)
    const mod = await import(`${pathToFileURL(SSR).href}?lang=${lang}`);
    const d = mod.data;
    for (const id of PAGES) {
      const body = mod.render(id);
      const html = applyHead(templates[id], { id, lang, d, body });
      const file = fileOf(id, lang);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, html);
      count++;
    }
    if (lang === 'en') {
      const body = mod.render('notfound');
      await writeFile(join(DIST, '404.html'), applyHead(templates.notfound, { id: 'notfound', lang, d, body }));
    }
  }

  // sitemap with language alternates
  const urls = PAGES.flatMap((id) =>
    ['en', 'ar'].map(
      (lang) => `  <url>
    <loc>${urlOf(id, lang)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${id === 'home' || id.startsWith('ai-') ? 'weekly' : 'monthly'}</changefreq>
    <priority>${id === 'home' ? '1.0' : id.startsWith('ai-') || id === 'programs' ? '0.9' : '0.7'}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${urlOf(id, 'en')}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${urlOf(id, 'ar')}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(id, 'en')}" />
  </url>`
    )
  );
  await writeFile(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
  );
  await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);

  await rm(resolve('dist-ssr'), { recursive: true, force: true });
  console.log(`pre-rendered ${count} pages + 404, sitemap.xml (${urls.length} URLs), robots.txt`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
