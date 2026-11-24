// Language selection. All copy lives in data.en.js (English) and data.ar.js (Arabic);
// anything missing from the Arabic file falls back to English.
import * as en from './data.en.js';
import * as ar from './data.ar.js';

const KEY = 'ggg-lang';

function detect() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'ar' || q === 'en') {
      localStorage.setItem(KEY, q);
      return q;
    }
    const saved = localStorage.getItem(KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    /* storage blocked: default to English */
  }
  return 'en';
}

export const lang = typeof window === 'undefined' ? 'en' : detect();
export const isAr = lang === 'ar';

export function setLang(next) {
  try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
  const url = new URL(window.location.href);
  url.searchParams.delete('lang');
  document.documentElement.classList.add('is-switching');
  setTimeout(() => window.location.replace(url.toString()), 180);
}

const D = isAr ? { ...en, ...ar, contact: { ...en.contact, ...ar.contact }, ui: deepMerge(en.ui, ar.ui) } : en;

function deepMerge(a, b) {
  if (!b) return a;
  const out = { ...a };
  for (const k of Object.keys(b)) {
    out[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] ? deepMerge(a[k], b[k]) : b[k];
  }
  return out;
}

export const {
  ui, contact, pages, stats, founderHighlights, aiPmp, aiSales, credentials, values, presence,
  regionalDesks, tiers, courses, diplomas, tracks, services, methods, testimonials, gallery, gallery2,
  reels, reelPlaceholders, clientLogos, aiTestimonials, events, interests, processSteps, teaserItems,
  landings, landingUi,
} = D;
