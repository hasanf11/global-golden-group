import { useEffect, useRef, useState } from 'react';
import {
  motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform,
} from 'motion/react';
import { Arrow } from './Icons.jsx';
import { stats, ui, L } from '../data.js';

// Home intro: a 3D film rendered in Blender (classroom → curriculum board → companies
// growing → AI core → everything connected), scrubbed frame by frame with the scroll.
// Frames are pre-rendered stills drawn on a canvas; captions are real HTML.

const COUNT = 300;
const SRC = (set, i) => `/media/story2/${set}/f-${String(i).padStart(3, '0')}.webp`;
const at = (frame) => (frame - 1) / (COUNT - 1); // film frame → scroll progress
// Caption windows per chapter, in progress [fade in, fully in, start out, gone], timed to the
// film's acts: classroom f30–90, board f90–150, companies f150–215, AI f215–265, finale f265–300.
const WINDOWS = [
  [at(34), at(40), at(84), at(92)],
  [at(98), at(104), at(144), at(152)],
  [at(160), at(168), at(206), at(214)],
  [at(220), at(228), at(256), at(264)],
  [at(270), at(278), 2, 2],
];
const EASE = 0.12; // share of the remaining distance covered per 60 Hz frame

// Load frames coarse-to-fine (every 32nd, then 16th, …) so scrubbing works early.
function loadOrder() {
  const seen = new Set(); const out = [];
  for (const step of [32, 16, 8, 4, 2, 1]) for (let i = 1; i <= COUNT; i += step) if (!seen.has(i)) { seen.add(i); out.push(i); }
  if (!seen.has(COUNT)) out.splice(1, 0, COUNT);
  return out;
}

// Drives the film: eases a playhead toward the scroll position on every animation frame,
// cross-fades the two nearest frames, and publishes the playhead so the captions follow it.
function useFilm(canvasRef, target, head, reduce) {
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || reduce) return undefined;
    const ctx = cv.getContext('2d', { alpha: false });
    const set = window.innerWidth <= 760 ? 'm' : 'd';
    const imgs = new Array(COUNT + 2);
    let alive = true; let raf = 0; let then = 0; let lastKey = '';
    let cur = target.get();
    head.set(cur);

    const nearest = (i) => {
      for (let d = 0; d < COUNT; d++) {
        if (imgs[i - d]) return imgs[i - d];
        if (imgs[i + d]) return imgs[i + d];
      }
      return null;
    };
    const paint = (im, alpha) => {
      const w = cv.width; const h = cv.height;
      const s = Math.max(w / im.naturalWidth, h / im.naturalHeight);
      const dw = im.naturalWidth * s; const dh = im.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };
    const draw = (force) => {
      const f = 1 + Math.min(1, Math.max(0, cur)) * (COUNT - 1);
      const i0 = Math.floor(f); const t = f - i0; const i1 = Math.min(COUNT, i0 + 1);
      const a = imgs[i0]; const b = imgs[i1];
      const key = a && b ? `${i0}:${Math.round(t * 48)}` : `n${i0}`;
      if (key === lastKey && !force) return;
      const base = a || nearest(i0); if (!base) return;
      lastKey = key;
      ctx.imageSmoothingQuality = 'high';
      paint(base, 1);
      if (a && b && b !== a && t > 0.02) paint(b, t); // sub-frame cross-fade
      ctx.globalAlpha = 1;
    };
    const tick = (now) => {
      raf = 0;
      const dt = then ? Math.min(64, now - then) : 16.7; then = now;
      const goal = target.get(); const d = goal - cur;
      cur = Math.abs(d) < 0.00003 ? goal : cur + d * (1 - (1 - EASE) ** (dt / 16.7));
      head.set(cur);
      draw(false);
      if (cur !== goal) raf = requestAnimationFrame(tick); else then = 0;
    };
    const kick = () => { if (!raf && alive) raf = requestAnimationFrame(tick); };
    const resize = () => {
      // backing store: device pixels, capped (2560 wide is already past the 1920 source)
      const k = Math.min(window.devicePixelRatio || 1, 2, 2560 / Math.max(1, cv.clientWidth));
      cv.width = Math.round(cv.clientWidth * k); cv.height = Math.round(cv.clientHeight * k);
      draw(true);
    };
    const ro = new ResizeObserver(resize); ro.observe(cv);
    const unsub = target.on('change', kick);

    // network-friendly loading: a few at a time, coarse to fine; decoded before first use
    const queue = loadOrder(); let active = 0;
    const next = () => {
      while (alive && active < 6 && queue.length) {
        const i = queue.shift(); const im = new Image(); active++;
        im.decoding = 'async';
        im.src = SRC(set, i);
        im.decode().then(() => {
          if (!alive) return;
          imgs[i] = im; draw(true);
        }, () => {}).finally(() => { active--; next(); });
      }
    };
    next();
    return () => { alive = false; ro.disconnect(); unsub(); cancelAnimationFrame(raf); };
  }, [canvasRef, target, head, reduce]);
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
const STILLS = [62, 130, 206, 246, 300];
function StoryStatic({ s }) {
  return (
    <section className="story story-static" aria-label={s.aria}>
      <div className="container">
        <p className="st-kicker"><span />{s.kicker}</p>
        <h2 className="st-hero-title"><span>{s.title[0]}</span> <em>{s.title[1]}</em></h2>
        {s.chapters.map((ch, i) => (
          <div className="st-static-row" key={ch.tag}>
            <div><ChapterBody ch={ch} last={i === s.chapters.length - 1} s={s} /></div>
            <img src={SRC('m', STILLS[i])} alt="" loading="lazy" width="960" height="540" />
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
  const p = useMotionValue(0); // the film's eased playhead; captions follow it
  useFilm(canvasRef, scrollYProgress, p, reduce);

  const introO = useTransform(p, [0, at(18), at(28)], [1, 1, 0]);
  const introY = useTransform(p, [0, at(28)], [0, -60]);
  const hintO = useTransform(p, [0, at(10)], [1, 0]);
  const rail = useTransform(p, [WINDOWS[0][1], WINDOWS[4][1]], [0, 1]);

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
