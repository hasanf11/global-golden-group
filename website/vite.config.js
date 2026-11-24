import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Multi-page build: every page is a real HTML file at its own URL (/about/, /programs/ …)
const pages = ['about', 'programs', 'consulting', 'impact', 'contact', 'ai-pmp', 'ai-sales'];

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

export default defineConfig({
  plugins: [react(), devForms()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        ...Object.fromEntries(pages.map((p) => [p, resolve(__dirname, `${p}/index.html`)])),
      },
    },
  },
  server: { host: true },
});
