// Production server for hosts like Railway / Render / any Node host.
// Serves the pre-rendered site from dist/ with security headers, applies the same
// redirects as public/.htaccess, and handles the forms at POST /api/contact (SMTP).
//
// Environment variables:
//   PORT            set automatically by Railway
//   SMTP_HOST       e.g. mail.gggroup.pro (her mail server) or smtp.gmail.com
//   SMTP_PORT       465 (SSL) or 587 (STARTTLS)
//   SMTP_USER       mailbox used to send, e.g. website@gggroup.pro
//   SMTP_PASS       that mailbox's password
//   MAIL_TO         where enquiries go (default contact@gggroup.pro)
//   MAIL_CC         copy of every enquiry (default jfakih@gggroup.pro; empty = none)
//   MAIL_FROM       sender address (default SMTP_USER)
//   CANONICAL_HOST  default www.gggroup.pro (bare domain redirects here)
import http from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import nodemailer from 'nodemailer';

const ROOT = resolve('dist');
const PORT = Number(process.env.PORT) || 3000;
const MAIL_TO = process.env.MAIL_TO || 'contact@gggroup.pro';
const MAIL_CC = process.env.MAIL_CC ?? 'jfakih@gggroup.pro';
const CANONICAL_HOST = process.env.CANONICAL_HOST || 'www.gggroup.pro';
const MAX_BODY = 64 * 1024;

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; " +
    "media-src 'self'; connect-src 'self'; frame-src https://www.instagram.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests",
};

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4',
  '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
};

// Old links -> new pages (mirrors public/.htaccess)
const PATH_REDIRECTS = {
  '/register/ai-pmp.php': '/ai-pmp/',
  '/register/register-pmp.php': '/ai-pmp/#register',
  '/register/register.php': '/training/',
  '/index.php': '/',
};
const OLD_PAGES = [
  [/^(about)$/, '/about/'],
  [/^(diplomas|diploma-details|course-plan|course-details|search-courses|upcoming-courses|learning-methods|method-details)$/, '/training/'],
  [/^(services)$/, '/company-development/'],
  [/^(our-clients|clients-say|portfolio|portfolio-details|bulliten|bulliten-details)$/, '/impact/'],
  [/^(contact|subscribe|membership)$/, '/contact/'],
  [/^(home)$/, '/'],
];
// Never serve these, even if such files were ever copied into dist/
const BLOCKED = /(^|\/)\.|\.(sql|log|bak|old|orig|ini|sh|zip|docx?|env|map|php)$|(^|\/)(rcms|error_log)(\/|$)/i;

const smtpReady = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
const transport = smtpReady
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: (Number(process.env.SMTP_PORT) || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

// Per-IP rate limit: 5 submissions / 10 minutes (memory is pruned every 10 minutes)
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => t > now - 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}
setInterval(() => {
  const cutoff = Date.now() - 600_000;
  for (const [ip, list] of hits) if (!list.some((t) => t > cutoff)) hits.delete(ip);
}, 600_000).unref();

function send(res, code, headers = {}, body = '') {
  res.writeHead(code, { ...SECURITY_HEADERS, ...headers });
  res.end(body);
}
const json = (res, code, body) => send(res, code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, JSON.stringify(body));
const redirect = (res, to, code = 301) => send(res, code, { Location: to });
const oneLine = (v, max) => String(v ?? '').replace(/[\r\n\t\0]+/g, ' ').trim().slice(0, max);
const text = (v, max) => String(v ?? '').replace(/\r|\0/g, '').trim().slice(0, max);
const bareHost = (h) => String(h || '').toLowerCase().replace(/:\d+$/, '').replace(/^www\./, '');

async function handleForm(req, res) {
  if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'method' });
  if (Number(req.headers['content-length'] || 0) > MAX_BODY) return json(res, 413, { ok: false, error: 'size' });

  // only accept submissions sent from this website
  const origin = req.headers.origin;
  if (origin) {
    let oh = '';
    try { oh = new URL(origin).host; } catch { /* invalid */ }
    if (!oh || bareHost(oh) !== bareHost(req.headers['x-forwarded-host'] || req.headers.host)) return json(res, 403, { ok: false, error: 'origin' });
  }

  // read the body with a hard size cap
  const chunks = [];
  let size = 0;
  try {
    for await (const c of req) {
      size += c.length;
      if (size > MAX_BODY) return json(res, 413, { ok: false, error: 'size' });
      chunks.push(c);
    }
  } catch {
    return json(res, 400, { ok: false, error: 'body' });
  }
  let form;
  try {
    form = await new Request('http://local/api/contact', { method: 'POST', headers: { 'content-type': req.headers['content-type'] || '' }, body: Buffer.concat(chunks) }).formData();
  } catch {
    return json(res, 400, { ok: false, error: 'body' });
  }
  if (form.get('website')) return json(res, 200, { ok: true }); // honeypot
  const elapsed = Number(form.get('t') || 0);
  if (elapsed > 0 && elapsed < 1500) return json(res, 200, { ok: true }); // too fast to be human

  const f = {
    name: oneLine(form.get('name'), 120), title: oneLine(form.get('title'), 120), company: oneLine(form.get('company'), 160),
    phone: oneLine(form.get('phone'), 40), email: oneLine(form.get('email'), 160), country: oneLine(form.get('country'), 120),
    interest: oneLine(form.get('interest'), 200), program: oneLine(form.get('program'), 120), message: text(form.get('message'), 3000),
  };
  if (!f.name || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(f.email)) return json(res, 422, { ok: false, error: 'validation' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  if (limited(ip)) return json(res, 429, { ok: false, error: 'rate' });

  const kind = f.program ? 'Registration' : 'Website enquiry';
  const rows = [
    ['Program', f.program], ['Interest', f.interest], ['Name', f.name], ['Job title', f.title], ['Organization', f.company],
    ['Email', f.email], ['Phone', f.phone], ['Country/City', f.country],
  ].filter(([, v]) => v);
  const body = [`New ${kind.toLowerCase()} from gggroup.pro`, '', ...rows.map(([k, v]) => `${(k + ':').padEnd(15)}${v}`), '',
    f.message ? `${f.program ? 'Suggested topics' : 'Message'}:\n${f.message}` : ''].join('\n');

  if (!transport) {
    console.warn('[form] SMTP is not configured; submission logged only:\n' + body);
    return json(res, 500, { ok: false, error: 'mail-not-configured' });
  }
  try {
    await transport.sendMail({
      from: `Global Golden Group Website <${process.env.MAIL_FROM || process.env.SMTP_USER}>`,
      to: MAIL_TO,
      ...(MAIL_CC ? { cc: MAIL_CC } : {}),
      replyTo: f.email,
      subject: `${kind}: ${f.program || f.interest || 'General'} — ${f.name}`,
      text: body,
    });
    // Confirmation to the person who filled in the form (English + Arabic); never blocks the reply.
    const about = f.program ? ` (${f.program})` : f.interest ? ` (${f.interest})` : '';
    transport.sendMail({
      from: `Global Golden Group <${process.env.MAIL_FROM || process.env.SMTP_USER}>`,
      to: f.email,
      subject: 'We received your request — Global Golden Group',
      text: [`Hello ${f.name},`, '', `Thank you for contacting Global Golden Group. We have received your request${about}.`,
        'Our team will contact you within one business day.', '', 'For anything urgent, message us on WhatsApp: +961 3 643 382', '',
        'Global Golden Group', 'https://gggroup.pro', '', '—', '', `مرحبًا ${f.name}،`,
        'شكرًا لتواصلك مع Global Golden Group. وصلنا طلبك وسيتواصل معك فريقنا خلال يوم عمل واحد.',
        'للتواصل السريع عبر واتساب: +961 3 643 382'].join('\n'),
    }).catch((err) => console.error('[form] confirmation failed:', err.message));
    return json(res, 200, { ok: true });
  } catch (err) {
    console.error('[form] sendMail failed:', err.message);
    return json(res, 500, { ok: false, error: 'mail' });
  }
}

async function serveFile(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch { return notFound(req, res); }
  if (rel.includes('\0') || BLOCKED.test(rel)) return notFound(req, res);
  let file = normalize(join(ROOT, rel));
  if (file !== ROOT && !file.startsWith(ROOT + sep)) return notFound(req, res);
  try {
    let s = await stat(file);
    if (s.isDirectory()) {
      if (!pathname.endsWith('/')) return redirect(res, pathname + '/');
      file = join(file, 'index.html');
      s = await stat(file);
    }
    const ext = extname(file).toLowerCase();
    const immutable = pathname.startsWith('/assets/') || pathname.startsWith('/media/');

    // Pages contain full addresses of the real domain (preview image, canonical, sitemap).
    // On a temporary address (e.g. *.up.railway.app) swap in that address so link
    // previews and links work there too. On www.gggroup.pro nothing changes.
    if (['.html', '.xml', '.txt'].includes(ext) && req.siteOrigin && req.siteOrigin !== `https://${CANONICAL_HOST}`) {
      const body = (await readFile(file, 'utf8')).split(`https://${CANONICAL_HOST}`).join(req.siteOrigin);
      res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': TYPES[ext], 'Content-Length': Buffer.byteLength(body), 'Cache-Control': 'no-cache' });
      return res.end(req.method === 'HEAD' ? undefined : body);
    }
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Content-Length': s.size,
      'Cache-Control': ['.html', '.xml', '.txt'].includes(ext) ? 'no-cache' : immutable ? 'public, max-age=31536000, immutable' : 'public, max-age=3600',
    });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).pipe(res);
  } catch {
    notFound(req, res);
  }
}

async function notFound(req, res) {
  try {
    const file = join(ROOT, '404.html');
    const s = await stat(file);
    res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': TYPES['.html'], 'Content-Length': s.size, 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).pipe(res);
  } catch {
    send(res, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Not found');
  }
}

http
  .createServer(async (req, res) => {
    try {
      const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').toLowerCase();
      const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0];
      const onRealDomain = bareHost(host) === bareHost(CANONICAL_HOST);

      // one canonical address: https://www.gggroup.pro
      if (onRealDomain && (host.replace(/:\d+$/, '') !== CANONICAL_HOST || proto === 'http')) {
        return redirect(res, `https://${CANONICAL_HOST}${req.url}`);
      }
      if (proto === 'https') res.setHeader('Strict-Transport-Security', 'max-age=31536000');
      // Temporary addresses (e.g. *.up.railway.app) must not be indexed by search engines;
      // only the real domain is. This switches itself off once the real domain is connected.
      if (!onRealDomain) res.setHeader('X-Robots-Tag', 'noindex, nofollow');

      const url = new URL(req.url, 'http://local');
      const p = url.pathname;
      if (host) req.siteOrigin = `${proto === 'http' || (!proto && /^(localhost|127\.)/.test(host)) ? 'http' : 'https'}://${host}`;

      if (p === '/api/contact' || p === '/api/contact/' || p === '/api/contact.php') return handleForm(req, res);
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { Allow: 'GET, HEAD' });
      if (p === '/robots.txt' && !onRealDomain) {
        return send(res, 200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' }, 'User-agent: *\nDisallow: /\n');
      }

      // old ?lang= links -> /ar/… pages
      const lang = url.searchParams.get('lang');
      if (lang === 'ar' || lang === 'en') {
        url.searchParams.delete('lang');
        const bare = p.replace(/^\/ar(?=\/|$)/, '') || '/';
        const target = lang === 'ar' ? '/ar' + (bare === '/' ? '/' : bare) : bare;
        const q = url.searchParams.toString();
        return redirect(res, target + (q ? `?${q}` : ''));
      }

      if (PATH_REDIRECTS[p]) return redirect(res, PATH_REDIRECTS[p]);
      if (p === '/register' || p.startsWith('/register/')) return redirect(res, '/training/');
      // AI in Sales bootcamp is paused
      { const m = p.match(/^(\/ar)?\/ai-sales(\/.*)?$/); if (m) return redirect(res, (m[1] || '') + '/training/'); }
      // Renamed pages
      { const m = p.match(/^(\/ar)?\/(programs|consulting)(\/.*)?$/); if (m) return redirect(res, (m[1] || '') + (m[2] === 'programs' ? '/training/' : '/company-development/'), 301); }

      if ((p === '/' || p === '/index.php') && url.searchParams.has('page')) {
        const old = url.searchParams.get('page');
        const hit = OLD_PAGES.find(([re]) => re.test(old));
        return redirect(res, hit ? hit[1] : '/');
      }

      return serveFile(req, res, p);
    } catch (err) {
      console.error('[server]', err);
      if (!res.headersSent) send(res, 500, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Server error');
    }
  })
  .listen(PORT, () => {
    console.log(`Global Golden Group site on http://localhost:${PORT}` + (smtpReady ? '' : '  (SMTP not configured: forms will not send email)'));
  });
