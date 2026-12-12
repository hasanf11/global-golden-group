import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Loop } from '../effects/primitives.jsx';
import { Arrow } from './Icons.jsx';
import { clientLogos, ui, L } from '../data.js';

const ease = [0.22, 1, 0.36, 1];

// Cinematic home intro. The scene is Dr. Joumana's own photo split into two layers:
// the office (background, with her area filled in) and her cut-out (foreground).
// Moving them at different speeds (pointer + scroll) gives a quiet 2.5D depth effect.
// Both images share the same size and object-position, so they always line up.
// The relative shift is kept small (≈12px) so the filled-in area behind her never shows.
export default function Hero() {
  const h = ui.hero;
  const reduce = useReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgScrollY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40]);
  const fgScrollY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 28]);

  // pointer position, -0.5..0.5, eased with a spring
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 20, mass: 0.6 });
  const bgX = useTransform(sx, (v) => v * -10);
  const fgX = useTransform(sx, (v) => v * -22);
  const bgPY = useTransform(sy, (v) => v * -6);
  const fgPY = useTransform(sy, (v) => v * -12);
  const bgY = useTransform([bgScrollY, bgPY], ([a, b]) => a + b);
  const fgY = useTransform([fgScrollY, fgPY], ([a, b]) => a + b);

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { px.set(0); py.set(0); };

  const rise = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 26, filter: 'blur(10px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 1, ease, delay: d },
  });

  return (
    <section className="hero hero-cine" id="top" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="cine-wrap">
      <div className="cine-stage">
        <motion.div
          className="cine-layer cine-bg"
          style={{ x: bgX, y: bgY }}
          initial={reduce ? false : { scale: 1.14, filter: 'blur(8px)' }}
          animate={{ scale: 1.04, filter: 'blur(0.6px)' }}
          transition={{ duration: 2.4, ease }}
        >
          <img
            src="/media/hero/office-bg.webp"
            srcSet="/media/hero/office-bg-m.webp 960w, /media/hero/office-bg.webp 1600w"
            sizes="100vw"
            alt=""
            width="1600"
            height="900"
            fetchpriority="high"
          />
        </motion.div>
        <motion.div
          className="cine-layer cine-fg"
          style={{ x: fgX, y: fgY }}
          initial={reduce ? false : { opacity: 0, y: 36, scale: 1.08 }}
          animate={{ opacity: 1, y: 0, scale: 1.04 }}
          transition={{ duration: 1.5, ease, delay: 0.45 }}
        >
          <img
            src="/media/hero/joumana-fg.webp"
            srcSet="/media/hero/joumana-fg-m.webp 960w, /media/hero/joumana-fg.webp 1600w"
            sizes="100vw"
            alt={h.portraitAlt}
            width="1600"
            height="900"
            fetchpriority="high"
          />
        </motion.div>
        <div className="cine-sweep" aria-hidden="true" />
        <div className="cine-shade" aria-hidden="true" />
        <motion.div className="cine-caption" {...rise(1.1)}>
          <span className="chip-k">{h.name}</span>
          <span className="chip-v">{h.chipRole}</span>
        </motion.div>
      </div>

      <div className="container hero-grid cine-grid">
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
