import { useRef, useState } from 'react';
import {
  motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
} from 'motion/react';
import { Arrow } from './Icons.jsx';
import { stats, ui, L, isAr } from '../data.js';

// Home intro: a scroll-driven camera flight through a 3D gallery of real GGGroup photos.
// Pure CSS 3D (perspective + translate3d) driven by motion values — no WebGL, no canvas.
// Each chapter is a cluster of photo "panels" at its own depth; the camera stops at each
// cluster while its caption (real HTML) is on screen.

const STEP = 1700; // depth between chapters (px)
const P = '/media/photos/';

// x / y: offsets from the stage centre (vw / vh, before perspective). z: depth inside the
// chapter. w: width (vw). r: rotateY (deg). a: aspect ratio. l: label index (ui.story.labels).
const INTRO = [
  { src: 'img-0719', a: 1317 / 1194, x: 54, y: 0, z: 0, w: 44, r: -12 },
];
const CHAPTERS = [
  [
    { src: 'img-0428', a: 3 / 4, x: 30, y: 2, z: 0, w: 34, r: -8, l: 0 },
    { src: 'img-0720', a: 2 / 3, x: 74, y: -36, z: -500, w: 22, r: -16, l: 1 },
    { src: 'img-0427', a: 3 / 4, x: 52, y: 42, z: 250, w: 20, r: -6 },
    { src: 'img-6102', a: 3 / 4, x: -92, y: -54, z: -700, w: 22, r: 14 },
  ],
  [
    { src: 'img-0760', a: 16 / 9, x: 30, y: 0, z: 0, w: 58, r: -8, l: 3 },
    { src: 'img-0727', a: 9 / 16, x: 76, y: -38, z: -500, w: 20, r: -16, l: 2 },
    { src: 'img-1227', a: 16 / 9, x: 50, y: 44, z: 250, w: 30, r: -6, l: 4 },
    { src: 'img-6771', a: 3 / 2, x: -90, y: -54, z: -700, w: 36, r: 14, l: 5 },
  ],
  [
    { src: 'img-3747', a: 1125 / 729, x: 30, y: 0, z: 0, w: 56, r: -8, l: 6 },
    { src: 'img-6113', a: 4 / 3, x: 74, y: -40, z: -500, w: 36, r: -16, l: 7 },
    { src: 'img-om05', a: 16 / 9, x: 50, y: 44, z: 250, w: 30, r: -6 },
    { src: 'img-1380', a: 16 / 9, x: -90, y: -54, z: -700, w: 36, r: 14 },
  ],
  [
    { src: 'img-1800', a: 16 / 9, x: 30, y: 0, z: 0, w: 58, r: -8, l: 8 },
    { src: 'img-6735', a: 3 / 2, x: 74, y: -40, z: -500, w: 36, r: -16 },
    { src: 'img-8974', a: 4 / 3, x: 50, y: 44, z: 250, w: 28, r: -6 },
    { src: 'img-1818', a: 1600 / 980, x: -90, y: -54, z: -700, w: 36, r: 14 },
  ],
];

// Progress → camera depth. Flat segments are the "stops" where a chapter is read.
const STOPS = [0, 0.06, 0.2, 0.28, 0.42, 0.5, 0.64, 0.72, 0.86, 1];
const DEPTH = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4].map((n) => n * STEP);
// Caption windows per chapter [fade in start, fully in, start out, gone].
const WINDOWS = [[0.13, 0.19, 0.29, 0.34], [0.35, 0.41, 0.51, 0.56], [0.57, 0.63, 0.73, 0.78], [0.79, 0.85, 2, 2]];

// Deterministic "gold dust" so server and client render the same markup.
const DUST = Array.from({ length: 46 }, (_, i) => {
  const r = (n) => { const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return s - Math.floor(s); };
  return { x: (r(1) - 0.5) * 180, y: (r(2) - 0.5) * 110, z: -r(3) * STEP * 4.6 - 200, s: 2 + r(4) * 4, o: 0.25 + r(5) * 0.55 };
});

function Panel({ c, base, cam, label }) {
  const zAbs = base + c.z;
  // distance in front of the camera (negative = ahead)
  const d = useTransform(cam, (v) => zAbs + v);
  const opacity = useTransform(d, [-3600, -2500, -380, 120], [0, 1, 1, 0]);
  const fog = useTransform(d, [-2800, -1000, -500], [0.82, 0.12, 0]);
  return (
    <motion.figure
      className="st-panel"
      style={{ opacity, '--x': c.x, '--y': c.y, '--z': zAbs, '--w': c.w, '--r': c.r, '--a': c.a }}
    >
      <img src={`${P}${c.src}.webp`} alt="" loading={base > -STEP * 2 ? 'eager' : 'lazy'} decoding="async" />
      <span className="st-sheen" aria-hidden="true" />
      <motion.span className="st-fog" style={{ opacity: fog }} aria-hidden="true" />
      {label && <figcaption className="st-label">{label}</figcaption>}
    </motion.figure>
  );
}

function Caption({ ch, win, p, i, last, s }) {
  const opacity = useTransform(p, win, [0, 1, 1, 0]);
  const y = useTransform(p, win, [40, 0, 0, -30]);
  const filter = useTransform(p, win, ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(6px)']);
  return (
    <motion.div className="st-cap" style={{ opacity, y, filter }}>
      <p className="st-tag">{ch.tag}</p>
      <h2 className="st-title">{ch.title}</h2>
      <p className="st-text">{ch.text}</p>
      {last && (
        <>
          <dl className="st-stats">
            {[stats[1], stats[2], stats[4]].map((st) => (
              <div key={st.label}>
                <dt>{st.prefix || ''}{st.value.toLocaleString('en-US')}{st.suffix}</dt>
                <dd>{st.label}</dd>
              </div>
            ))}
          </dl>
          <div className="st-actions">
            <a className="btn btn-gold" href={L('/coaching/')}>{s.cta} <Arrow className="flip" width={18} height={18} /></a>
            <a className="btn st-ghost" href={L('/training/')}>{s.cta2}</a>
          </div>
        </>
      )}
      <span className="st-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
    </motion.div>
  );
}

// Static version for visitors who prefer reduced motion.
function StoryStatic({ s }) {
  return (
    <section className="story story-static" aria-label={s.aria}>
      <div className="container">
        <p className="st-kicker">{s.kicker}</p>
        <h2 className="st-hero-title">{s.title[0]} <em>{s.title[1]}</em></h2>
        {s.chapters.map((ch, i) => (
          <div className="st-static-row" key={ch.tag}>
            <div>
              <p className="st-tag">{ch.tag}</p>
              <h3 className="st-title">{ch.title}</h3>
              <p className="st-text">{ch.text}</p>
            </div>
            <img src={`${P}${CHAPTERS[i][0].src}.webp`} alt="" loading="lazy" />
          </div>
        ))}
        <div className="st-actions">
          <a className="btn btn-gold" href={L('/coaching/')}>{s.cta} <Arrow className="flip" width={18} height={18} /></a>
          <a className="btn st-ghost" href={L('/training/')}>{s.cta2}</a>
        </div>
      </div>
    </section>
  );
}

export default function ScrollStory() {
  const s = ui.story;
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6, restDelta: 0.0005 });
  const cam = useTransform(p, STOPS, DEPTH);
  const camT = useTransform(cam, (v) => `translate3d(0,0,${v}px)`);

  // gentle camera tilt with the mouse
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rx = useSpring(useTransform(ty, (v) => v * -2.2), { stiffness: 60, damping: 18 });
  const ry = useSpring(useTransform(tx, (v) => v * 3.2 * (isAr ? -1 : 1)), { stiffness: 60, damping: 18 });

  const introO = useTransform(p, [0, 0.07, 0.12], [1, 1, 0]);
  const introY = useTransform(p, [0, 0.12], [0, -60]);
  const introS = useTransform(p, [0, 0.12], [1, 0.92]);
  const hintO = useTransform(p, [0, 0.03], [1, 0]);
  const rail = useTransform(p, [0.06, 0.86], [0, 1]);
  const vignette = useTransform(p, [0, 0.12, 0.9, 1], [0.9, 0.55, 0.55, 0.75]);

  const [active, setActive] = useState(-1);
  useMotionValueEvent(p, 'change', (v) => {
    const i = WINDOWS.findIndex(([a, , , d]) => v >= a && v < d);
    if (i !== active) setActive(i);
  });

  if (reduce) return <StoryStatic s={s} />;

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    tx.set(e.clientX / window.innerWidth - 0.5);
    ty.set(e.clientY / window.innerHeight - 0.5);
  };
  const skip = () => {
    const el = ref.current;
    if (el) window.scrollTo({ top: el.offsetTop + el.offsetHeight - 40, behavior: 'smooth' });
  };

  return (
    <section className="story" ref={ref} aria-label={s.aria} onPointerMove={onMove} onPointerLeave={() => { tx.set(0); ty.set(0); }}>
      <div className="st-stage">
        <div className="st-bg" aria-hidden="true" />
        <motion.div className="st-cam" style={{ rotateX: rx, rotateY: ry }} aria-hidden="true">
          <motion.div className="st-world" style={{ transform: camT }}>
            <div className="st-floor" />
            {DUST.map((d, i) => (
              <span key={i} className="st-dust" style={{ '--x': d.x, '--y': d.y, '--z': d.z, '--s': d.s, opacity: d.o }} />
            ))}
            {INTRO.map((c) => <Panel key={c.src} c={c} base={-1000} cam={cam} />)}
            {CHAPTERS.map((list, ci) =>
              list.map((c) => (
                <Panel key={c.src} c={c} base={-(ci + 1) * STEP - 700} cam={cam} label={c.l != null ? s.labels[c.l] : null} />
              )),
            )}
          </motion.div>
        </motion.div>
        <motion.div className="st-vignette" style={{ opacity: vignette }} aria-hidden="true" />

        <div className="container st-copy">
          <motion.div className="st-intro" style={{ opacity: introO, y: introY, scale: introS }}>
            <p className="st-kicker"><span />{s.kicker}</p>
            <h2 className="st-hero-title">
              <motion.span initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}>{s.title[0]}</motion.span>
              <motion.em initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}>{s.title[1]}</motion.em>
            </h2>
          </motion.div>
          {s.chapters.map((ch, i) => (
            <Caption key={ch.tag} ch={ch} win={WINDOWS[i]} p={p} i={i} last={i === s.chapters.length - 1} s={s} />
          ))}
        </div>

        <motion.div className="st-hint" style={{ opacity: hintO }} aria-hidden="true">
          <span>{s.hint}</span><i />
        </motion.div>

        <div className="st-rail" aria-hidden="true">
          <div className="st-rail-track"><motion.div className="st-rail-fill" style={{ scaleY: rail }} /></div>
          {s.chapters.map((ch, i) => (
            <span key={ch.tag} className={`st-rail-dot ${active >= i ? 'is-on' : ''} ${active === i ? 'is-cur' : ''}`} style={{ top: `${(i / (s.chapters.length - 1)) * 100}%` }}>
              <em>{ch.tag.split('·')[1]?.trim()}</em>
            </span>
          ))}
        </div>

        <button type="button" className="st-skip" onClick={skip}>{s.skip} <Arrow className="st-skip-arrow" width={14} height={14} /></button>
      </div>
    </section>
  );
}
