// Production server for hosts like Railway / Render / any Node host.
// Serves the built site from dist/, applies the same redirects as public/.htaccess,
// and handles the contact + registration forms at POST /api/contact by email (SMTP).
//
// Environment variables:
//   PORT            set automatically by Railway
//   SMTP_HOST       e.g. mail.gggroup.pro (her cPanel mail server) or smtp.gmail.com
//   SMTP_PORT       465 (SSL) or 587 (STARTTLS)
//   SMTP_USER       mailbox used to send, e.g. website@gggroup.pro
//   SMTP_PASS       that mailbox's password
//   MAIL_TO         where enquiries go (default headquarter@gggroup.pro)
//   MAIL_FROM       sender address (default SMTP_USER)
import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import nodemailer from 'nodemailer';

const ROOT = resolve('dist');
const PORT = Number(process.env.PORT) || 3000;
const MAIL_TO = process.env.MAIL_TO || 'headquarter@gggroup.pro';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4',
  '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
};

// Old links -> new pages (mirrors public/.htaccess)
const PATH_REDIRECTS = {
  '/register/ai-pmp.php': '/ai-pmp/',
  '/register/register-pmp.php': '/ai-pmp/#register',
  '/register/register.php': '/ai-sales/#register',
  '/register': '/ai-sales/',
  '/register/': '/ai-sales/',
  '/register/index.php': '/ai-sales/',
};
const OLD_PAGES = [
  [/^(about)$/, '/about/'],
  [/^(diplomas|diploma-details|course-plan|course-details|search-courses|upcoming-courses|learning-methods|method-details)$/, '/programs/'],
  [/^(services)$/, '/consulting/'],
  [/^(our-clients|clients-say|portfolio|portfolio-details|bulliten|bulliten-details)$/, '/impact/'],
  [/^(contact|subscribe|membership)$/, '/contact/'],
  [/^(home)$/, '/'],
];

const smtpReady = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
const transport = smtpReady
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: (Number(process.env.SMTP_PORT) || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

// Simple per-IP rate limit: 5 submissions / 10 minutes
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => t > now - 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const json = (res, code, body) => {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(body));
};
const oneLine = (v, max) => String(v ?? '').replace(/[\r\n\t\0]+/g, ' ').trim().slice(0, max);
const text = (v, max) => String(v ?? '').replace(/\r|\0/g, '').trim().slice(0, max);

async function handleForm(req, res) {
  if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'method' });
  let form;
  try {
    // Parse multipart/url-encoded bodies with the built-in Fetch API (Node 18+).
    const request = new Request('http://local/api/contact', { method: 'POST', headers: req.headers, body: req, duplex: 'half' });
    form = await request.formData();
  } catch {
    return json(res, 400, { ok: false, error: 'body' });
  }
  if (form.get('website')) return json(res, 200, { ok: true }); // honeypot

  const f = {
    name: oneLine(form.get('name'), 120), title: oneLine(form.get('title'), 120), company: oneLine(form.get('company'), 160),
    phone: oneLine(form.get('phone'), 40), email: oneLine(form.get('email'), 160), country: oneLine(form.get('country'), 120),
    interest: oneLine(form.get('interest'), 200), program: oneLine(form.get('program'), 120), message: text(form.get('message'), 3000),
  };
  if (!f.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return json(res, 422, { ok: false, error: 'validation' });

  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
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
      replyTo: f.email,
      subject: `${kind}: ${f.program || f.interest || 'General'} — ${f.name}`,
      text: body,
    });
    return json(res, 200, { ok: true });
  } catch (err) {
    console.error('[form] sendMail failed:', err.message);
    return json(res, 500, { ok: false, error: 'mail' });
  }
}

async function serveFile(req, res, pathname) {
  let file = normalize(join(ROOT, decodeURIComponent(pathname)));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  try {
    let s = await stat(file);
    if (s.isDirectory()) {
      if (!pathname.endsWith('/')) { res.writeHead(301, { Location: pathname + '/' }); return res.end(); }
      file = join(file, 'index.html');
      s = await stat(file);
    }
    const ext = extname(file).toLowerCase();
    const immutable = pathname.startsWith('/assets/') || pathname.startsWith('/media/');
    res.writeHead(200, {
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Content-Length': s.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : immutable ? 'public, max-age=31536000, immutable' : 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(302, { Location: '/' });
    res.end();
  }
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, 'http://local');
    const p = url.pathname;

    if (p === '/api/contact' || p === '/api/contact/' || p === '/api/contact.php') return handleForm(req, res);

    if (PATH_REDIRECTS[p]) { res.writeHead(301, { Location: PATH_REDIRECTS[p] }); return res.end(); }

    if ((p === '/' || p === '/index.php') && url.searchParams.has('page')) {
      const old = url.searchParams.get('page');
      const hit = OLD_PAGES.find(([re]) => re.test(old));
      res.writeHead(301, { Location: hit ? hit[1] : '/' });
      return res.end();
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
    return serveFile(req, res, p);
  })
  .listen(PORT, () => {
    console.log(`Global Golden Group site on http://localhost:${PORT}` + (smtpReady ? '' : '  (SMTP not configured: forms will not send email)'));
  });
