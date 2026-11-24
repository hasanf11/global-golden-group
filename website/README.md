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
| `/impact/` | Numbers, photo gallery, AI-program participant reviews, testimonials, client wall, Instagram |
| `/contact/` | WhatsApp/email/phone, regional desks, enquiry form |

Page content is composed in `src/pages/index.jsx`; section components live in
`src/components/Sections.jsx`.

## English / Arabic

The language button in the header (and in the phone menu) switches the whole site between
English and Arabic. The choice is remembered on that device, and links can force a language
with `?lang=ar` or `?lang=en` (for example `https://www.gggroup.pro/programs/?lang=ar`).

- **All English text** is in `src/data.en.js`, and **all Arabic text** in `src/data.ar.js`.
  Both have the same structure; change a sentence in one, and change it in the other.
  Anything missing from the Arabic file falls back to English.
- Arabic switches the layout to right-to-left and uses El Messiri (headings) and
  IBM Plex Sans Arabic (text). These fonts only download for Arabic visitors.
- The logo stays in English in both languages.

Sources: the company profile PDF, `img/Diplomas Content/*.docx`, the old site's media, and the
current registration pages at `gggroup.pro/register/` (figures, AI programs, newer photos).

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
```

## Deploy to cPanel

1. Run `npm run build` (or use the committed `dist/` folder).
2. Upload **the contents of `dist/`** into `public_html/`, including the hidden `.htaccess`.
   This adds `index.html`, the `about/ programs/ consulting/ impact/ contact/` folders, `assets/`,
   `media/`, `api/` and `favicon.svg`. Existing folders
   (`register/`, `rcms/`, `files/`, `sitesdata/`) are untouched.
3. The new `.htaccess` sets `DirectoryIndex index.html index.php`, so the new site becomes
   the homepage. It also keeps the HTTPS redirect and PHP handler, and 301-redirects old
   links such as `/?page=contact` to the matching page.
4. **Back up the current `.htaccess` before overwriting it.** To roll back, restore that file
   (or delete `index.html`) and the old PHP site is live again.

The contact form posts to `api/contact.php`, which emails `headquarter@gggroup.pro` using the
server's `mail()`. To change the recipient, edit `TO_EMAIL` in `public/api/contact.php`.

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
