import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import GoldSilk from '../effects/GoldSilk.jsx';
import { Loop } from '../effects/primitives.jsx';
import { Arrow } from './Icons.jsx';
import { clientLogos } from '../data.js';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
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
            Executive Education &amp; Consulting
          </motion.p>
          <h1 className="hero-title">
            <motion.span className="line" {...rise(0.12)}>Power on your</motion.span>
            <motion.span className="line" {...rise(0.22)}>
              <em className="gold-text">full potential.</em>
            </motion.span>
          </h1>
          <motion.p className="hero-lede" {...rise(0.34)}>
            Global Golden Group develops the leaders who build institutions. Led by
            <strong> Dr. Joumana Fakih</strong> — business development and AI strategy expert with 23 years
            of experience — we train executives, transform organizations and bring AI into how they work.
          </motion.p>
          <motion.div className="hero-actions" {...rise(0.44)}>
            <a href="/programs/" className="btn btn-dark">
              Explore programs <Arrow />
            </a>
            <a href="/contact/" className="btn btn-ghost">
              Train your team
            </a>
          </motion.div>
          <motion.dl className="hero-proof" {...rise(0.54)}>
            <div>
              <dt>Harvard</dt>
              <dd>Business &amp; Leadership</dd>
            </div>
            <div>
              <dt>PhD</dt>
              <dd>HR &amp; Organization Dev.</dd>
            </div>
            <div>
              <dt>ATD</dt>
              <dd>Certified Master Coach</dd>
            </div>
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
              alt="Dr. Joumana Fakih, Founder & CEO of Global Golden Group"
              width="1040"
              height="1280"
              fetchpriority="high"
              initial={reduce ? false : { opacity: 0, y: 30, scale: 1.04 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.3, ease, delay: 0.15 }}
            />
          </motion.div>
          <motion.div className="hero-chip chip-a" {...rise(0.7)}>
            <span className="chip-k">Dr. Joumana Fakih</span>
            <span className="chip-v">Founder &amp; CEO</span>
          </motion.div>
          <motion.div className="hero-chip chip-b" {...rise(0.85)}>
            <span className="chip-dot" />
            <span className="chip-v">20,000+ professionals trained</span>
          </motion.div>
        </div>
      </div>

      <div className="trust">
        <div className="container">
          <p className="trust-label">Trusted by governments, international organizations and industry leaders</p>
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
