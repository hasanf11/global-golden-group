// sitemap.xml and robots.txt content — used by the build (prerender.mjs) and by `npm run dev`.
export const SITE = 'https://www.gggroup.pro';
export const PAGES = ['home', 'about', 'company-development', 'training', 'coaching', 'impact', 'contact', 'ai-pmp']; // 'ai-sales' paused
const pathOf = (id) => (id === 'home' ? '/' : `/${id}/`);
export const urlOf = (id, lang, site = SITE) => site + (lang === 'ar' ? '/ar' : '') + pathOf(id);

export function sitemapXml(site = SITE) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = PAGES.flatMap((id) =>
    ['en', 'ar'].map(
      (lang) => `  <url>
    <loc>${urlOf(id, lang, site)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${id === 'home' || id.startsWith('ai-') ? 'weekly' : 'monthly'}</changefreq>
    <priority>${id === 'home' ? '1.0' : id === 'coaching' || id === 'company-development' || id === 'training' ? '0.9' : '0.7'}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${urlOf(id, 'en', site)}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${urlOf(id, 'ar', site)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(id, 'en', site)}" />
  </url>`
    )
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export const robotsTxt = (site = SITE) => `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`;
