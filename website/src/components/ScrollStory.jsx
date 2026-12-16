import { useEffect, useRef, useState } from 'react';
import {
  motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
} from 'motion/react';
import { Arrow } from './Icons.jsx';
import { stats, ui, L } from '../data.js';

// Home intro: a 3D film rendered in Blender (classroom → curriculum board → companies
// growing → AI core → everything connected), scrubbed frame by frame with the scroll.
// Frames are pre-rendered stills drawn on a canvas; captions are real HTML.

const COUNT = 200;
const SRC = (set, i) => `/media/story/${set}/f-${String(i).padStart(3, '0')}.webp`;
// Caption windows per chapter, in scroll progress [fade in, fully in, start out, gone].
// Aligned to the film: classroom f14–44, board f50–86, companies f96–132, AI f138–172, finale f182–200.
const WINDOWS = [
  [0.07, 0.1, 0.19, 0.22],
  [0.24, 0.27, 0.39, 0.42],
  [0.46, 0.49, 0.62, 0.65],
  [0.67, 0.7, 0.83, 0.86],
  [0.88, 0.91, 2, 2],
];

// Load frames coarse-to-fine (every 16th, then 8th, …) so scrubbing works early.
function loadOrder() {
  const seen = new Set(); const out = [];
  for (const step of [32, 16, 8, 4, 2, 1]) for (let i = 1; i <= COUNT; i += step) if (!seen.has(i)) { seen.add(i); out.push(i); }
  return out;
}

function useFrames(canvasRef, p, reduce) {
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || reduce) return undefined;
    const ctx = cv.getContext('2d');
    const set = window.innerWidth <= 760 ? 'm' : 'd';
    const imgs = new Array(COUNT + 1);
    let alive = true; let last = -1; let raf = 0;

    const nearest = (i) => {
      for (let d = 0; d < COUNT; d++) {
        if (imgs[i - d]?.ok) return imgs[i - d];
        if (imgs[i + d]?.ok) return imgs[i + d];
      }
      return null;
    };
    const draw = (force) => {
      const i = Math.min(COUNT, Math.max(1, Math.round(1 + p.get() * (COUNT - 1))));
      if (i === last && !force) return;
      const im = nearest(i); if (!im) return;
      last = imgs[i]?.ok ? i : -1;
      const w = cv.width; const h = cv.height;
      const s = Math.max(w / im.naturalWidth, h / im.naturalHeight);
      const dw = im.naturalWidth * s; const dh = im.naturalHeight * s;
      ctx.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr);
      draw(true);
    };
    const ro = new ResizeObserver(resize); ro.observe(cv);
    const unsub = p.on('change', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(false); }); });

    // network-friendly loading: a few at a time, coarse to fine
    const queue = loadOrder(); let active = 0;
    const next = () => {
      while (alive && active < 6 && queue.length) {
        const i = queue.shift(); const im = new Image(); active++;
        im.decoding = 'async';
        im.onload = () => { im.ok = true; imgs[i] = im; active--; draw(true); next(); };
        im.onerror = () => { active--; next(); };
        im.src = SRC(set, i);
      }
    };
    next();
    return () => { alive = false; ro.disconnect(); unsub(); cancelAnimationFrame(raf); };
  }, [canvasRef, p, reduce]);
}

function Finale({ s }) {
  return (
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
  );
}

function ChapterBody({ ch, last, s }) {
  return (
    <>
      <p className="st-tag">{ch.tag}</p>
      <h2 className="st-title">{ch.title}</h2>
      <p className="st-text">{ch.text}</p>
      {ch.chips && <ul className="st-chips">{ch.chips.map((c) => <li key={c}>{c}</li>)}</ul>}
      {last && <Finale s={s} />}
    </>
  );
}

function Caption({ ch, win, p, i, last, s }) {
  const opacity = useTransform(p, win, [0, 1, 1, 0]);
  const y = useTransform(p, win, [40, 0, 0, -30]);
  const filter = useTransform(p, win, ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(6px)']);
  return (
    <motion.div className="st-cap" style={{ opacity, y, filter }}>
      <ChapterBody ch={ch} last={last} s={s} />
      <span className="st-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
    </motion.div>
  );
}

// Still version for visitors who prefer reduced motion: key frames + text.
const STILLS = [40, 80, 128, 150, 200];
function StoryStatic({ s }) {
  return (
    <section className="story story-static" aria-label={s.aria}>
      <div className="container">
        <p className="st-kicker"><span />{s.kicker}</p>
        <h2 className="st-hero-title"><span>{s.title[0]}</span> <em>{s.title[1]}</em></h2>
        {s.chapters.map((ch, i) => (
          <div className="st-static-row" key={ch.tag}>
            <div><ChapterBody ch={ch} last={i === s.chapters.length - 1} s={s} /></div>
            <img src={SRC('m', STILLS[i])} alt="" loading="lazy" width="800" height="450" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ScrollStory() {
  const s = ui.story;
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.5, restDelta: 0.0005 });
  useFrames(canvasRef, p, reduce);

  const introO = useTransform(p, [0, 0.04, 0.07], [1, 1, 0]);
  const introY = useTransform(p, [0, 0.07], [0, -60]);
  const hintO = useTransform(p, [0, 0.03], [1, 0]);
  const rail = useTransform(p, [0.07, 0.91], [0, 1]);

  // the pre-rendered HTML is the animated version; swap to the still one after hydration
  const [still, setStill] = useState(false);
  useEffect(() => setStill(!!reduce), [reduce]);

  const [active, setActive] = useState(-1);
  useMotionValueEvent(p, 'change', (v) => {
    const i = WINDOWS.findIndex(([a, , , d]) => v >= a && v < d);
    if (i !== active) setActive(i);
  });

  if (still) return <StoryStatic s={s} />;

  const skip = () => {
    const el = ref.current;
    if (el) window.scrollTo({ top: el.offsetTop + el.offsetHeight - 40, behavior: 'smooth' });
  };

  return (
    <section className="story" ref={ref} aria-label={s.aria}>
      <div className="st-stage">
        <div className="st-bg" aria-hidden="true" />
        <div className="st-film" aria-hidden="true">
          <img className="st-poster" src={SRC('d', 1)} alt="" fetchPriority="high" />
          <canvas className="st-canvas" ref={canvasRef} />
        </div>
        <div className="st-vignette" aria-hidden="true" />

        <div className="container st-copy">
          <motion.div className="st-intro" style={{ opacity: introO, y: introY }}>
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
