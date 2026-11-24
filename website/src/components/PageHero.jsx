import { motion, useReducedMotion } from 'motion/react';
import GoldSilk from '../effects/GoldSilk.jsx';
import { ui, L } from '../data.js';

const ease = [0.22, 1, 0.36, 1];

// Compact hero used at the top of every inner page.
export default function PageHero({ eyebrow, title, accent = [], lede, crumb, image, imageAlt = '', children }) {
  const reduce = useReducedMotion();
  const rise = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 22, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, ease, delay: d },
  });
  const words = title.split(' ');

  return (
    <section className={`page-hero ${image ? 'has-image' : ''}`}>
      <GoldSilk className="is-soft" />
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          <motion.nav className="crumbs" aria-label="Breadcrumb" {...rise(0)}>
            <a href={L('/')}>{ui.home}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb}</span>
          </motion.nav>
          <motion.p className="eyebrow" {...rise(0.05)}>{eyebrow}</motion.p>
          <motion.h1 className="page-title" {...rise(0.12)}>
            {words.map((w, i) => (
              <span key={i}>
                {accent.includes(i) ? <em className="gold-text">{w}</em> : w}
                {i < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </motion.h1>
          {lede && <motion.p className="page-lede" {...rise(0.22)}>{lede}</motion.p>}
          {children && <motion.div className="page-hero-extra" {...rise(0.3)}>{children}</motion.div>}
        </div>
        {image && (
          <motion.div
            className="page-hero-img"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.15 }}
          >
            <img src={image} alt={imageAlt} fetchpriority="high" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
