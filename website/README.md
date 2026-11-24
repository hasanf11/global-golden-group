# Global Golden Group: new website

A modern, mobile-first one-page site for **gggroup.pro**, built with React + Vite.
It compiles to plain static files that drop into the existing cPanel `public_html`
next to the current site.

## What's inside

| Section | Content source |
|---|---|
| Hero (animated gold silk background, founder portrait) | Company profile PDF |
| Client logo loop | `public_html/img/gg our clinets` |
| Founder, vision, mission, values | Company profile PDF |
| Strategic Business & Leadership Diploma (Bronze / Silver / Golden) | Company profile PDF |
| AI-PMP feature (links to `/register/ai-pmp.php`) | Existing registration page |
| 8 detailed programs (tap → full course sheet), 9 diplomas, 99 certification courses (searchable) | `img/Diplomas Content/*.docx` + profile |
| Consulting services, learning methods | Company profile PDF |
| Impact photo gallery | `sitesdata/media_orig` (real training photos) |
| Testimonials, membership, contact + regional desks | Company profile PDF |
| Instagram reels | `src/data.js → reels` (see below) |

**All text lives in `src/data.js`.** Edit it there; no component changes needed.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
```

## Deploy to cPanel

1. Run `npm run build` (or use the committed `dist/` folder).
2. Upload **the contents of `dist/`** into `public_html/`, including the hidden `.htaccess`.
   This adds `index.html`, `assets/`, `media/`, `api/` and `favicon.svg`. Existing folders
   (`register/`, `rcms/`, `files/`, `sitesdata/`) are untouched.
3. The new `.htaccess` sets `DirectoryIndex index.html index.php`, so the new site becomes
   the homepage. It also keeps the HTTPS redirect and PHP handler, and 301-redirects old
   links such as `/?page=contact` to the matching section.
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
