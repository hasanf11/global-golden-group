# Global Golden Group: new website

A modern, mobile-first multi-page site for **gggroup.pro**, built with React + Vite.
It compiles to plain static files that drop into the existing cPanel `public_html`
next to the current site.

## Pages

Each page is a real HTML file at its own URL (good for Google and link previews):

| URL | Content |
|---|---|
| `/` | Hero, key numbers, founder intro, AI programs, program highlights, photo strip, testimonials |
| `/about/` | Founder story & credentials, results, vision/mission/values, membership |
| `/programs/` | AI-PMP & AI in Sales (full details), signature diploma, 8 course outlines, 9 diplomas, 99 searchable certification courses, learning methods |
| `/consulting/` | Services, how we work, testimonials |
| `/impact/` | Numbers, photo gallery, institutional impact case studies, participant reviews, testimonials, client wall, Instagram |
| `/contact/` | WhatsApp/email/phone, regional desks, enquiry form |
| `/coaching/` | One-to-one executive coaching landing page (from her Arabic brief) with a free-session booking form — share this link on WhatsApp/Instagram |

Page content is composed in `src/pages/index.jsx`; section components live in
`src/components/Sections.jsx`.

## English / Arabic

English pages live at `/…` and Arabic pages at `/ar/…` (for example `/ar/ai-pmp/`), so search
engines index both languages. The language button links to the same page in the other language.
Old `?lang=ar` links redirect to the `/ar/` pages.

- **All English text** is in `src/data.en.js`, and **all Arabic text** in `src/data.ar.js`.
  Both have the same structure; change a sentence in one, and change it in the other.
  Anything missing from the Arabic file falls back to English.
- Arabic switches the layout to right-to-left and uses El Messiri (headings) and
  IBM Plex Sans Arabic (text). These fonts only download for Arabic visitors.
- The logo stays in English in both languages.

Sources: the company profile PDF, `img/Diplomas Content/*.docx`, the old site's media, and the
current registration pages at `gggroup.pro/register/` (figures, AI programs, newer photos).

## Program pages (replace the old /register/ pages)

- `/ai-pmp/`: AI-Powered Project Management Professional, with a registration form
- `/ai-sales/`: AI in Sales bootcamp — **paused** (`showAiSales = false` in `src/data.en.js`); the URL redirects to `/programs/`. To bring it back, set it to `true` and add `'ai-sales'` back to the page lists in `vite.config.js`, `scripts/prerender.mjs` and `scripts/sitemap.mjs`

Content for both is in `landings` in `src/data.en.js` / `src/data.ar.js`. Old links redirect:
`/register/ai-pmp.php` → `/ai-pmp/`, `/register/register-pmp.php` → `/ai-pmp/#register`,
`/register/` → `/ai-sales/`, `/register/register.php` → `/ai-sales/#register`, and the old site's
`/?page=…` links → the matching new page.

## SEO

`npm run build` pre-renders every page (English + Arabic) to real HTML (`scripts/prerender.mjs`),
so search engines and link previews see the full content without running JavaScript. Each page has:
its own title and description (`seo` in `src/data.en.js` / `src/data.ar.js`), a canonical URL,
`hreflang` links between the English and Arabic versions, Open Graph / Twitter preview tags, and
JSON-LD structured data (organization, founder, breadcrumbs; Course + FAQ on the program pages).
The build also writes `sitemap.xml` and `robots.txt`.

**After launch:** add the site to Google Search Console and Bing Webmaster Tools, submit
`https://www.gggroup.pro/sitemap.xml`, and create a Google Business Profile for the Baabda office.

## Security

- Security headers on every response (Content-Security-Policy, HSTS, X-Frame-Options, nosniff,
  Referrer-Policy, Permissions-Policy, COOP) — in `public/.htaccess` (cPanel) and `server.js` (Railway).
- One canonical address: `https://www.gggroup.pro` (bare domain and http redirect).
- Forms: honeypot field, time-on-form check, same-site origin check, 64 KB size limit, 5 submissions
  per 10 minutes per visitor, header-injection-safe email.
- Old/sensitive files are blocked (old CMS, database dumps, logs, backups, dot-files); unknown
  pages return a real 404.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173 — forms are printed in the terminal, not emailed
npm run build      # outputs to dist/
```

## Forms

Every form posts to `/api/contact` and emails **contact@gggroup.pro** (registrations include
program, country/city, job title and suggested topics). Spam protection: hidden honeypot field and
5 submissions per 10 minutes per visitor.

## Hosting option A: Railway (or any Node host)

1. railway.com → **New Project** → **Deploy from GitHub repo** → `golden-global-group`.
2. Open the service → **Settings**:
   - **Source → Root Directory:** `website`
   - **Source → Branch:** the branch that holds the new site (currently `claude/compassionate-darwin-l4g64b`)
   - Build/start commands come from `railway.json` (`npm run build`, then `npm start`).
3. **Settings → Networking → Generate Domain** for a temporary `*.up.railway.app` address.
   On any address other than `www.gggroup.pro` the server tells search engines not to index it.
4. Forms need email settings (**Variables**): `SMTP_HOST`, `SMTP_PORT` (465), `SMTP_USER`, `SMTP_PASS`,
   optional `MAIL_TO` / `MAIL_FROM`. Until then, forms show the "email us / WhatsApp" fallback message.
5. Real domain later: **Networking → Custom Domain** → add `www.gggroup.pro` and `gggroup.pro`, create the
   DNS records Railway shows, and **leave the MX (email) records alone**.

Every push to that branch redeploys automatically. `server.js` serves the site with security
headers, applies the same redirects as `.htaccess`, and sends form email.

## Hosting option B: cPanel (current host)

1. Run `npm run build` (or use the committed `dist/` folder).
2. **Back up `public_html`**, then upload **the contents of `dist/`** into `public_html/`, including
   the hidden `.htaccess`. Forms use `api/contact.php` and the server's `mail()`.
3. Once the new site is confirmed working, the old files (`index.php`, the other old `.php` pages,
   `rcms/`, `register/`, etc.) can be deleted. The redirects keep old links working.

## Adding Dr. Joumana's reels

1. Export each reel as MP4 (ideally under 8 MB, 720×1280) and add a cover image.
2. Put both in `public/media/reels/`.
3. List them in `src/data.js`:

```js
export const reels = [
  { video: 'leadership-tip-1.mp4', poster: 'leadership-tip-1.webp', title: 'How great leaders delegate' },
];
```

Reels autoplay muted when scrolled into view, with a tap-to-unmute button. While the list
is empty, the section shows photo cards that link to her Instagram.

## Adding photos

Put new images in `public/media/gallery/` as `.webp` (about 1400px wide) and add them to
`gallery` / `gallery2` in `src/data.js`.
