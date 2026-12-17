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
// draws the nearest frame, and publishes the playhead so the captions follow it.
// Frames near the playhead are kept as decoded bitmaps, so drawing never waits on a decode.
function useFilm(canvasRef, target, head, reduce) {
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || reduce) return undefined;
    const ctx = cv.getContext('2d', { alpha: false });
    const set = window.innerWidth <= 760 ? 'm' : 'd';
    const srcW = set === 'd' ? 1920 : 960;
    const AHEAD = set === 'd' ? 14 : 40; // decoded frames kept each side of the playhead
    const imgs = new Array(COUNT + 2); // loaded (compressed) frames
    const bmps = new Map(); // frame → ImageBitmap, only near the playhead
    const pending = new Set();
    const canBitmap = typeof createImageBitmap === 'function';
    let alive = true; let raf = 0; let then = 0; let last = null; let at0 = 0;
    let cur = target.get();
    head.set(cur);

    const frameAt = (v) => Math.round(1 + Math.min(1, Math.max(0, v)) * (COUNT - 1));
    const pick = (i) => bmps.get(i) || imgs[i];
    const nearest = (i) => {
      for (let d = 0; d < COUNT; d++) {
        const a = pick(i - d) || pick(i + d);
        if (a) return a;
      }
      return null;
    };
    const draw = (force) => {
      // one whole frame at a time: blending neighbours ghosts when the camera moves
      const i = frameAt(cur);
      const im = pick(i) || nearest(i); if (!im) return;
      if (im === last && !force) return;
      last = im;
      const w = cv.width; const h = cv.height;
      const iw = im.naturalWidth || im.width; const ih = im.naturalHeight || im.height;
      const s = Math.max(w / iw, h / ih);
      ctx.drawImage(im, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s);
    };
    // keep bitmaps for the frames around the playhead, nearest first; free the rest
    const prime = () => {
      if (!canBitmap || !alive) return;
      const c = frameAt(cur); at0 = c;
      for (const [i, bm] of bmps) {
        if (Math.abs(i - c) > AHEAD + 4) { bm.close(); bmps.delete(i); }
      }
      for (let d = 0; d <= AHEAD && pending.size < 4; d++) {
        for (const i of [c + d, c - d]) {
          if (i < 1 || i > COUNT || !imgs[i] || bmps.has(i) || pending.has(i) || pending.size >= 4) continue;
          pending.add(i);
          createImageBitmap(imgs[i]).then((bm) => {
            pending.delete(i);
            if (!alive || Math.abs(i - frameAt(cur)) > AHEAD + 4) { bm.close(); return; }
            bmps.set(i, bm);
            if (i === frameAt(cur)) draw(true);
            prime();
          }, () => { pending.delete(i); });
        }
      }
    };
    const tick = (now) => {
      raf = 0;
      const dt = then ? Math.min(64, now - then) : 16.7; then = now;
      const goal = target.get(); const d = goal - cur;
      cur = Math.abs(d) < 0.00003 ? goal : cur + d * (1 - (1 - EASE) ** (dt / 16.7));
      head.set(cur);
      draw(false);
      if (Math.abs(frameAt(cur) - at0) >= 3) prime();
      if (cur !== goal) raf = requestAnimationFrame(tick); else { then = 0; prime(); }
    };
    const kick = () => { if (!raf && alive) raf = requestAnimationFrame(tick); };
    const resize = () => {
      // backing store in device pixels, but never larger than the source frames:
      // a 1:1 copy is the cheapest draw
      const k = Math.min(window.devicePixelRatio || 1, Math.max(1, srcW / Math.max(1, cv.clientWidth)));
      cv.width = Math.round(cv.clientWidth * k); cv.height = Math.round(cv.clientHeight * k);
      ctx.imageSmoothingQuality = 'high';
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
          if (Math.abs(i - frameAt(cur)) <= AHEAD) prime();
        }, () => {}).finally(() => { active--; next(); });
      }
    };
    next();
    return () => {
      alive = false; ro.disconnect(); unsub(); cancelAnimationFrame(raf);
      for (const bm of bmps.values()) bm.close();
      bmps.clear();
    };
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
