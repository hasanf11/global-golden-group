// Language selection. English lives at /…, Arabic at /ar/… (separate URLs so search
// engines index both). All copy is in data.en.js / data.ar.js; anything missing from
// the Arabic file falls back to English.
import * as en from './data.en.js';
import * as ar from './data.ar.js';

const SITE_PATH = /^\/(?!media\/|files\/|api\/|assets\/|register\/|favicon)/;

function detect() {
  // Pre-rendering (Node) sets the language explicitly.
  if (typeof window === 'undefined') return globalThis.__GGG_LANG__ === 'ar' ? 'ar' : 'en';
  return /^\/ar(\/|$)/.test(window.location.pathname) ? 'ar' : 'en';
}

export const lang = detect();
export const isAr = lang === 'ar';

/** Localize an internal path: '/about/' -> '/ar/about/' on Arabic pages. */
export function L(path) {
  if (!isAr || typeof path !== 'string' || !SITE_PATH.test(path) || /^\/ar(\/|$)/.test(path)) return path;
  return '/ar' + path;
}

/** Path of the current page in the other language. */
export function otherLangPath(pathname, search = '', hash = '') {
  const clean = pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
  const params = new URLSearchParams(search);
  params.delete('lang');
  const q = params.toString();
  return (isAr ? clean : '/ar' + (clean === '/' ? '/' : clean)) + (q ? `?${q}` : '') + hash;
}

export function setLang(next) {
  if ((next === 'ar') === isAr) return;
  document.documentElement.classList.add('is-switching');
  const { pathname, search, hash } = window.location;
  setTimeout(() => window.location.assign(otherLangPath(pathname, search, hash)), 180);
}

function deepMerge(a, b) {
  if (!b) return a;
  const out = { ...a };
  for (const k of Object.keys(b)) {
    out[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] ? deepMerge(a[k], b[k]) : b[k];
  }
  return out;
}

// Prefix every internal link stored in the content (hrefs, program URLs) on Arabic pages.
function localizeLinks(v, key = '') {
  if (typeof v === 'string') return /href|url$/i.test(key) ? L(v) : v;
  if (Array.isArray(v)) return v.map((x) => localizeLinks(x, key));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, localizeLinks(x, k)]));
  return v;
}

const merged = isAr ? { ...en, ...ar, contact: { ...en.contact, ...ar.contact }, ui: deepMerge(en.ui, ar.ui) } : en;
const D = isAr ? { ...merged, contact: localizeLinks(merged.contact), pages: localizeLinks(merged.pages), teaserItems: localizeLinks(merged.teaserItems), servicePaths: localizeLinks(merged.servicePaths), trainingFormats: localizeLinks(merged.trainingFormats) } : merged;

export const {
  ui, contact, pages, stats, founderHighlights, aiPmp, aiSales, showAiSales, caseStudies, credentials, values, presence,
  regionalDesks, tiers, courses, diplomas, tracks, services, methods, testimonials, gallery, gallery2,
  reels, reelPlaceholders, clientLogos, clientGroups, aiTestimonials, events, interests, processSteps, teaserItems,
  landings, landingUi, seo, coaching, servicePaths, approach, trainingFormats, certInfo, featuredCases, photos, photoCaptions,
} = D;

/** WhatsApp link with a ready-to-send first message (about `topic`, or a general greeting). */
export function waLink(topic) {
  const text = topic ? ui.waGreeting + topic : ui.waGeneric;
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

// Raw access for the pre-render script (SEO metadata, JSON-LD).
export const content = { en, ar };
