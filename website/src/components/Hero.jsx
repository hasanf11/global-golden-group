import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import GoldSilk from '../effects/GoldSilk.jsx';
import { Loop } from '../effects/primitives.jsx';
import { Arrow } from './Icons.jsx';
import { clientLogos, ui, L } from '../data.js';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const h = ui.hero;
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 25]);

  const rise = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 26, filter: 'blur(10px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 1, ease, delay: d },
  });

  return (
    <section className="hero" id="top" ref={ref}>
      <GoldSilk />
      <div className="hero-grain" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p className="eyebrow" {...rise(0.05)}>
            {h.eyebrow}
          </motion.p>
          <h1 className="hero-title hero-title-3">
            {h.lines.map((l, i) => (
              <motion.span key={l} className="line" {...rise(0.12 + i * 0.08)}>
                {i === h.lines.length - 1 ? <em className="gold-text">{l}</em> : l}
              </motion.span>
            ))}
          </h1>
          <motion.p className="hero-lede" {...rise(0.34)}>
            {h.ledeA} <strong>{h.name}</strong> {h.ledeB}
          </motion.p>
          <motion.div className="hero-actions" {...rise(0.44)}>
            <a href={L('/coaching/')} className="btn btn-dark">
              {h.primary} <Arrow className="flip" />
            </a>
            <a href="#services" className="btn btn-ghost">
              {h.secondary}
            </a>
          </motion.div>
          {h.note && <motion.p className="hero-note" {...rise(0.5)}><span className="chip-dot" /> {h.note}</motion.p>}
          <motion.dl className="hero-proof" lang="en" {...rise(0.54)}>
            {h.proof.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="hero-visual">
          <motion.div
            className="hero-frame"
            style={{ y: frameY }}
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease, delay: 0.25 }}
            aria-hidden="true"
          />
          <motion.div className="hero-portrait" style={{ y: portraitY }}>
            <motion.img
              src="/media/people/joumana-studio.webp"
              alt={h.portraitAlt}
              width="1040"
              height="1280"
              fetchpriority="high"
              initial={reduce ? false : { opacity: 0, y: 30, scale: 1.04 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.3, ease, delay: 0.15 }}
            />
          </motion.div>
          <motion.div className="hero-chip chip-a" {...rise(0.7)}>
            <span className="chip-k">{h.name}</span>
            <span className="chip-v">{h.chipRole}</span>
          </motion.div>
          <motion.div className="hero-chip chip-b" {...rise(0.85)}>
            <span className="chip-dot" />
            <span className="chip-v">{h.chipStat}</span>
          </motion.div>
        </div>
      </div>

      <div className="trust">
        <div className="container">
          <p className="trust-label">{h.trust}</p>
        </div>
        <Loop speed={70} className="trust-loop">
          {clientLogos.map((l) => (
            <img key={l} src={`/media/clients/${l}.webp`} alt="" loading="lazy" width="142" height="142" />
          ))}
        </Loop>
      </div>
    </section>
  );
}
