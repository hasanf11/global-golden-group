import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Logo } from './Logo.jsx';
import { pages, contact } from '../data.js';
import { Arrow, ArrowUpRight, Close, WhatsApp } from './Icons.jsx';

export default function Header({ page }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const nav = pages.filter((p) => p.id !== 'contact');

  return (
    <>
      <a className="announce" href={contact.aiPmpUrl}>
        <span className="announce-badge">New</span>
        <span className="announce-text">AI-Powered Project Management (AI-PMP) — start learning today</span>
        <ArrowUpRight width={16} height={16} />
      </a>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="/" className="header-logo" aria-label="Global Golden Group — home">
            <Logo compact />
          </a>
          <nav className="header-nav" aria-label="Main">
            {nav.map((n) => (
              <a key={n.id} href={n.href} className={page === n.id ? 'is-active' : ''} aria-current={page === n.id ? 'page' : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="header-cta">
            <a href="/contact/" className="btn btn-dark btn-sm">
              Book a consultation
            </a>
            <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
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
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-menu-top">
              <a href="/" aria-label="Home"><Logo compact /></a>
              <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
                <Close />
              </button>
            </div>
            <nav className="mobile-menu-nav">
              {[{ id: 'home', label: 'Home', href: '/' }, ...pages].map((n, i) => (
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
              <a href={contact.aiPmpUrl} className="btn btn-gold btn-block">
                Start AI-PMP <Arrow />
              </a>
              <a href={`https://wa.me/${contact.whatsapp}`} className="btn btn-ghost btn-block" target="_blank" rel="noopener">
                <WhatsApp /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
