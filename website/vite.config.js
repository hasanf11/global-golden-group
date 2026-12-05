import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { sitemapXml, robotsTxt } from './scripts/sitemap.mjs';

// Multi-page build: every page is a real HTML file at its own URL (/about/, /training/ …).
// scripts/prerender.mjs then renders each page (English + Arabic at /ar/…) to static HTML.
const pages = ['about', 'company-development', 'training', 'coaching', 'impact', 'contact', 'ai-pmp']; // 'ai-sales' paused

// Local development only: accept form posts at /api/contact and print them in the
// terminal instead of sending email (real sending happens in api/contact.php or server.js).
const devForms = () => {
  const handler = (req, res, next) => {
    if (!req.url.startsWith('/api/contact') || req.method !== 'POST') return next();
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      const fields = [...body.matchAll(/name="([^"]+)"\r\n\r\n([^\r]*)/g)].map(([, k, v]) => `${k}: ${v}`);
      console.log('\n[dev] form submission (not emailed in development):\n  ' + fields.join('\n  '));
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: true, dev: true }));
    });
  };
  return {
    name: 'dev-forms',
    configureServer(server) { server.middlewares.use(handler); },
    configurePreviewServer(server) { server.middlewares.use(handler); },
  };
};

// Dev only: serve Arabic URLs (/ar/…) from the same page files, like the real servers do.
// Dev: serve sitemap.xml and robots.txt (the build writes them as files).
const devSeoFiles = () => ({
  name: 'dev-seo-files',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = req.url.split('?')[0];
      if (path === '/sitemap.xml') { res.setHeader('Content-Type', 'application/xml; charset=utf-8'); return res.end(sitemapXml()); }
      if (path === '/robots.txt') { res.setHeader('Content-Type', 'text/plain; charset=utf-8'); return res.end(robotsTxt()); }
      next();
    });
  },
});

const devArabic = () => ({
  name: 'dev-arabic',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const m = req.url.match(/^\/ar(\/[^?#]*)?(\?.*)?$/);
      if (m) req.url = (m[1] || '/') + (m[2] || '');
      next();
    });
  },
});

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), devForms(), devArabic(), devSeoFiles()],
  build: isSsrBuild
    ? { outDir: 'dist-ssr', emptyOutDir: true }
    : {
        outDir: 'dist',
        assetsDir: 'assets',
        cssCodeSplit: false,
        // keep fonts as files (the Content-Security-Policy does not allow inline data: fonts)
        assetsInlineLimit: (file) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
        rollupOptions: {
          input: {
            home: resolve(__dirname, 'index.html'),
            notfound: resolve(__dirname, '404.html'),
            ...Object.fromEntries(pages.map((p) => [p, resolve(__dirname, `${p}/index.html`)])),
          },
        },
      },
  server: { host: true },
}));
