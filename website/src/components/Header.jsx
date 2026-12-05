import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Logo } from './Logo.jsx';
import { pages, contact, ui, isAr, setLang, L, waLink } from '../data.js';
import { Arrow, ArrowUpRight, Close, WhatsApp, Globe } from './Icons.jsx';

function LangButton({ className = '', page }) {
  // A real link (crawlable) to the same page in the other language.
  const base = !page || page === 'home' || page === 'notfound' ? '/' : `/${page}/`;
  const href = isAr ? base : '/ar' + base;
  return (
    <a
      href={href}
      hrefLang={isAr ? 'en' : 'ar'}
      className={`lang-btn ${className}`}
      onClick={(e) => { e.preventDefault(); setLang(isAr ? 'en' : 'ar'); }}
      aria-label={ui.langSwitchLabel}
      lang={isAr ? 'en' : 'ar'}
    >
      <Globe width={16} height={16} />
      <span className="lang-long">{ui.langSwitch}</span>
      <span className="lang-short" aria-hidden="true">{ui.langShort}</span>
    </a>
  );
}

// Pages whose top section is dark: header uses light text until the page scrolls.
const DARK_PAGES = ['ai-pmp', 'ai-sales', 'coaching'];

export default function Header({ page }) {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Dark sections the header can pass over: it switches to dark glass there.
    const dark = [...document.querySelectorAll('.aipmp, .lp-hero, .lp-closing-band, .highlights, .footer, .member-card, .lb')];
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      const y = document.querySelector('.header')?.getBoundingClientRect().bottom ?? 72;
      const probe = y - 20;
      setOverDark(dark.some((el) => { const r = el.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; }));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const nav = [{ id: 'home', label: ui.home, href: L('/') }, ...pages.filter((p) => p.id !== 'contact')];

  return (
    <>
      <a className="announce" href={contact.coachingUrl}>
        <span className="announce-badge">{ui.announceBadge}</span>
        <span className="announce-text">{ui.announce}</span>
        <ArrowUpRight className="flip" width={16} height={16} />
      </a>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${(!scrolled && DARK_PAGES.includes(page)) || (scrolled && overDark) ? 'is-on-dark' : ''}`}>
        <div className="container header-inner">
          <a href={L('/')} className="header-logo" aria-label={`Global Golden Group — ${ui.home}`}>
            <Logo compact />
          </a>
          <nav className="header-nav" aria-label="Main">
            {nav.map((n) => (
              <a key={n.id} href={n.href} className={`${page === n.id ? 'is-active' : ''} ${n.id === 'home' ? 'nav-home' : ''}`} aria-current={page === n.id ? 'page' : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="header-cta">
            <LangButton page={page} />
            <a href={L('/contact/')} className="btn btn-dark btn-sm header-book">
              {ui.bookConsult}
            </a>
            <button className="burger" aria-label={ui.openMenu} aria-expanded={open} onClick={() => setOpen(true)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={ui.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-menu-top">
              <a href={L('/')} aria-label={ui.home}><Logo compact /></a>
              <button className="icon-btn" aria-label={ui.closeMenu} onClick={() => setOpen(false)}>
                <Close />
              </button>
            </div>
            <nav className="mobile-menu-nav">
              {nav.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={n.href}
                  className={page === n.id ? 'is-active' : ''}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="mm-num">0{i + 1}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu-foot">
              <LangButton className="lang-btn-block" page={page} />
              <a href={contact.coachingUrl} className="btn btn-gold btn-block">
                {ui.bookCoaching} <Arrow className="flip" />
              </a>
              <a href={L('/contact/')} className="btn btn-dark btn-block">
                {ui.bookConsult}
              </a>
              <a href={waLink()} className="btn btn-ghost btn-block" target="_blank" rel="noopener">
                <WhatsApp /> {ui.chatWhatsApp}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
