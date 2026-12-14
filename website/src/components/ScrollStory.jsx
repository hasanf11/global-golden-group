import { useEffect, useRef, useState } from 'react';
import {
  motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
} from 'motion/react';
import { Arrow } from './Icons.jsx';
import { stats, ui, L, isAr } from '../data.js';

// Home intro: a scroll-driven 3D line-art animation (canvas 2D, no photos, no WebGL).
// 160 gold points morph between formations that tell Dr. Joumana's work:
// a constellation of people → a classroom facing a strategy board → an org chart
// → a 3D growth chart → a globe of the region. Captions are real HTML.

const N = 160;
// Scroll progress where each formation is held: [start, end] pairs, morphing in between.
const STOPS = [0, 0.08, 0.2, 0.28, 0.42, 0.5, 0.64, 0.72, 0.86, 1];
// Caption windows per chapter [fade in, fully in, start out, gone].
const WINDOWS = [[0.14, 0.2, 0.29, 0.34], [0.36, 0.42, 0.51, 0.56], [0.58, 0.64, 0.73, 0.78], [0.8, 0.86, 2, 2]];

const rnd = (i, n = 1) => { const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return s - Math.floor(s); };

// ---------- formations (unit space, y down) ----------
function make(build, opts = {}) {
  const p = []; const s = []; const e = [];
  const add = (x, y, z, size = 1) => { p.push([x, y, z]); s.push(size); return p.length - 1; };
  const line = (ids, loop = false) => { for (let k = 1; k < ids.length; k++) e.push([ids[k - 1], ids[k]]); if (loop) e.push([ids[ids.length - 1], ids[0]]); };
  build(add, line, e);
  while (p.length < N) { const k = p.length; p.push([(rnd(k, 7) - 0.5) * 3, (rnd(k, 8) - 0.5) * 2.4, (rnd(k, 9) - 0.5) * 2]); s.push(0.35); }
  p.length = N; s.length = N;
  return { p, s, e: e.filter(([a, b]) => a < N && b < N), spin: 0, pitch: 0.2, sway: 0.3, zoom: 1, ...opts };
}

// 0 · a constellation: everyone she has trained
const GALAXY = make((add) => {
  for (let i = 0; i < N; i++) {
    const arm = (i % 3) * ((Math.PI * 2) / 3);
    const r = 0.12 + Math.sqrt(i / N) * 1.35;
    const a = arm + r * 2.4 + (rnd(i) - 0.5) * 0.35;
    add(Math.cos(a) * r, (rnd(i, 2) - 0.5) * 0.14, Math.sin(a) * r, 0.6 + rnd(i, 3) * 1.6);
  }
}, { spin: 0.14, pitch: 0.55, zoom: 0.9 });

// 1 · the classroom: a presenter, a strategy board with a rising chart, rows of participants
const CLASSROOM = make((add, line) => {
  const [x0, x1, y0, y1, z] = [-1.05, 0.95, -1.1, -0.2, -0.85];
  const per = 2 * (x1 - x0) + 2 * (y1 - y0); const nF = 34; const f = [];
  for (let k = 0; k < nF; k++) {
    let d = (k / nF) * per; let x; let y;
    if (d < x1 - x0) { x = x0 + d; y = y0; } else if ((d -= x1 - x0) < y1 - y0) { x = x1; y = y0 + d; } else if ((d -= y1 - y0) < x1 - x0) { x = x1 - d; y = y1; } else { d -= x1 - x0; x = x0; y = y1 - d; }
    f.push(add(x, y, z, 0.8));
  }
  line(f, true);
  const c = [];
  for (let k = 0; k < 14; k++) c.push(add(-0.88 + k * 0.13, -0.32 - (k / 13) * 0.62 + (k % 2 ? 0.07 : 0), z + 0.01, k === 13 ? 2.6 : 1.3));
  line(c);
  const head = add(1.3, -0.62, -0.45, 2.6); const neck = add(1.3, -0.45, -0.45, 1); const hip = add(1.3, 0.0, -0.45, 1);
  const hand = add(0.98, -0.62, -0.62, 1.2); const foot = add(1.32, 0.32, -0.45, 0.8);
  line([head, neck, hip, foot]); line([neck, hand]);
  for (let r = 0; r < 4; r++) {
    const zr = -0.05 + r * 0.42; const desk = [];
    for (let k = 0; k < 10; k++) add(-1.15 + k * 0.255, 0.18 + r * 0.03, zr, 1.7);
    for (let k = 0; k < 16; k++) desk.push(add(-1.25 + k * (2.5 / 15), 0.38 + r * 0.03, zr - 0.13, 0.5));
    line(desk);
  }
}, { pitch: 0.32, zoom: 0.78 });

// 2 · company development: an organisation chart
const ORG = make((add, line, e) => {
  const root = add(0, -1.1, 0, 3.2);
  const l1 = [-1, 0, 1].map((x) => add(x, -0.48, 0, 2.4));
  const l2 = Array.from({ length: 9 }, (_, j) => add(-1.3 + j * 0.325, 0.12, ((j % 3) - 1) * 0.32, 1.8));
  const l3 = Array.from({ length: 27 }, (_, k) => add(-1.42 + k * (2.84 / 26), 0.74, ((k % 3) - 1) * 0.42, 1.15));
  l1.forEach((n) => e.push([root, n]));
  l2.forEach((n, j) => e.push([l1[Math.floor(j / 3)], n]));
  l3.forEach((n, k) => e.push([l2[Math.floor(k / 3)], n]));
}, { pitch: 0.12, pulse: true, zoom: 0.92 });
// the remaining points become dots along the reporting lines
(() => {
  let k = 40;
  ORG.e.forEach(([a, b]) => {
    for (let t = 1; t <= 3 && k < N; t++, k++) {
      const A = ORG.p[a]; const B = ORG.p[b]; const u = t / 4;
      ORG.p[k] = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u];
      ORG.s[k] = 0.45;
    }
  });
})();

// 3 · business coaching: a 3D bar chart with a growth curve
const GROWTH = make((add, line) => {
  const base = 0.9;
  const ax = []; for (let k = 0; k < 12; k++) ax.push(add(-1.45 + k * (2.9 / 11), base, 0.3, 0.6)); line(ax);
  const ay = []; for (let k = 0; k < 10; k++) ay.push(add(-1.45, base - k * 0.22, 0.3, 0.6)); line(ay);
  for (let i = 0; i < 7; i++) {
    const x = -1.05 + i * 0.36; const h = 0.28 + i * 0.25 + (i === 3 ? -0.08 : 0); const w = 0.11; const d = 0.12;
    const v = [];
    for (const yy of [base, base - h]) for (const [dx, dz] of [[-w, -d], [w, -d], [w, d], [-w, d]]) v.push(add(x + dx, yy, dz, 0.9));
    line([v[0], v[1], v[2], v[3]], true); line([v[4], v[5], v[6], v[7]], true);
    for (let q = 0; q < 4; q++) line([v[q], v[q + 4]]);
  }
  const cv = [];
  for (let k = 0; k < 22; k++) { const u = k / 21; cv.push(add(-1.25 + u * 2.55, 0.55 - Math.pow(u, 1.7) * 1.85, -0.3, k === 21 ? 3.2 : 1.3)); }
  line(cv);
  for (let k = 0; k < 60; k++) add(0.7 + rnd(k, 4) * 0.8, -1.4 + rnd(k, 5) * 0.9, -0.3 + (rnd(k, 6) - 0.5) * 0.8, 0.5);
}, { pitch: 0.28, sway: 0.42, zoom: 0.8 });

// 4 · across the region: a wireframe globe with linked hubs
const GLOBE = make((add) => {
  const R = 1.18; const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2; const r = Math.sqrt(1 - y * y); const a = i * g;
    add(Math.cos(a) * r * R, y * R, Math.sin(a) * r * R, 0.9);
  }
}, { spin: 0.18, pitch: 0.32, pulse: true });
(() => {
  const P = GLOBE.p; const seen = new Set();
  for (let i = 0; i < N; i++) {
    const d = P.map((q, j) => [j, (q[0] - P[i][0]) ** 2 + (q[1] - P[i][1]) ** 2 + (q[2] - P[i][2]) ** 2]).sort((x, y) => x[1] - y[1]);
    for (const [j] of d.slice(1, 3)) { const k = i < j ? `${i}-${j}` : `${j}-${i}`; if (!seen.has(k)) { seen.add(k); GLOBE.e.push([i, j]); } }
  }
  // hubs: Beirut, Amman, Riyadh, Doha, Dubai, Muscat, Cairo (lat, lon)
  GLOBE.hubs = [[33.9, 35.5], [31.9, 35.9], [24.7, 46.7], [25.3, 51.5], [25.2, 55.3], [23.6, 58.4], [30, 31.2]].map(([la, lo]) => {
    const phi = (la * Math.PI) / 180; const th = (lo * Math.PI) / 180 - 0.9;
    const v = [Math.cos(phi) * Math.cos(th) * 1.18, -Math.sin(phi) * 1.18, Math.cos(phi) * Math.sin(th) * 1.18];
    let best = 0; let bd = 9;
    P.forEach((q, j) => { const dd = (q[0] - v[0]) ** 2 + (q[1] - v[1]) ** 2 + (q[2] - v[2]) ** 2; if (dd < bd) { bd = dd; best = j; } });
    P[best] = v; GLOBE.s[best] = 3; return best;
  });
})();

const FORMS = [GALAXY, CLASSROOM, ORG, GROWTH, GLOBE];

// ---------- renderer ----------
function useStoryCanvas(canvasRef, p, tx, ty, reduce) {
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || reduce) return undefined;
    const ctx = cv.getContext('2d');
    let w = 0; let h = 0; let raf = 0; let visible = true;
    const t0 = performance.now();
    const buf = new Float32Array(N * 4); // screen x, screen y, depth, perspective scale

    // glowing point sprite
    const sprite = document.createElement('canvas'); sprite.width = 64; sprite.height = 64;
    const sg = sprite.getContext('2d'); const gr = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,246,220,1)'); gr.addColorStop(0.18, 'rgba(243,229,184,0.95)'); gr.addColorStop(0.42, 'rgba(212,175,55,0.35)'); gr.addColorStop(1, 'rgba(212,175,55,0)');
    sg.fillStyle = gr; sg.fillRect(0, 0, 64, 64);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(cv);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
    io.observe(cv);

    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

    function edges(F, alpha, time, cx, cy, scale) {
      if (alpha < 0.01) return;
      ctx.strokeStyle = `rgba(231,204,122,${0.34 * alpha})`; ctx.lineWidth = 1; ctx.beginPath();
      for (const [i, j] of F.e) { ctx.moveTo(buf[i * 4], buf[i * 4 + 1]); ctx.lineTo(buf[j * 4], buf[j * 4 + 1]); }
      ctx.stroke();
      if (F.pulse) { // light travelling along the lines
        ctx.globalAlpha = alpha;
        F.e.forEach(([i, j], n) => {
          if (n % 3) return;
          const u = (time * 0.45 + n * 0.371) % 1;
          const x = buf[i * 4] + (buf[j * 4] - buf[i * 4]) * u; const y = buf[i * 4 + 1] + (buf[j * 4 + 1] - buf[i * 4 + 1]) * u;
          ctx.drawImage(sprite, x - 5, y - 5, 10, 10);
        });
        ctx.globalAlpha = 1;
      }
      if (F.hubs) { // arcs between the region's hubs
        ctx.strokeStyle = `rgba(243,229,184,${0.55 * alpha})`; ctx.lineWidth = 1.2; ctx.beginPath();
        const H = F.hubs;
        for (let n = 0; n < H.length; n++) {
          const i = H[n]; const j = H[(n + 2) % H.length];
          const mx = (buf[i * 4] + buf[j * 4]) / 2; const my = (buf[i * 4 + 1] + buf[j * 4 + 1]) / 2;
          ctx.moveTo(buf[i * 4], buf[i * 4 + 1]);
          ctx.quadraticCurveTo(mx + (mx - cx) * 0.35, my + (my - cy) * 0.35 - scale * 0.25, buf[j * 4], buf[j * 4 + 1]);
        }
        ctx.stroke();
      }
    }

    function frame(now) {
      raf = 0;
      if (!visible) return;
      const time = (now - t0) / 1000;
      const prog = p.get();
      let a = 4; let b = 4; let m = 0;
      for (let k = 0; k < 4; k++) {
        const s0 = STOPS[2 * k + 1]; const s1 = STOPS[2 * k + 2];
        if (prog <= s0) { a = k; b = k; m = 0; break; }
        if (prog < s1) { a = k; b = k + 1; m = ease((prog - s0) / (s1 - s0)); break; }
      }
      const A = FORMS[a]; const B = FORMS[b];
      const mobile = w <= 960;
      const cx = mobile ? w / 2 : w * (isAr ? 0.32 : 0.68);
      const cy = mobile ? h * 0.32 : h * 0.55;
      const scale = (mobile ? Math.min(w * 0.3, h * 0.19) : Math.min(w * 0.21, h * 0.31)) * (A.zoom + (B.zoom - A.zoom) * m);
      const D = 3.4;
      const yawA = A.spin ? A.spin * time : Math.sin(time * 0.3) * A.sway;
      const yawB = B.spin ? B.spin * time : Math.sin(time * 0.3) * B.sway;
      const pitch = A.pitch + (B.pitch - A.pitch) * m + ty.get() * 0.25;
      const yawG = tx.get() * 0.45 * (isAr ? -1 : 1);
      const cA = Math.cos(yawA); const sA = Math.sin(yawA); const cB = Math.cos(yawB); const sB = Math.sin(yawB);
      const cG = Math.cos(yawG); const sG = Math.sin(yawG); const cP = Math.cos(pitch); const sP = Math.sin(pitch);
      const swirl = Math.sin(m * Math.PI);

      ctx.clearRect(0, 0, w, h);

      // blueprint floor grid, moving with the scroll
      ctx.strokeStyle = 'rgba(231,204,122,0.07)'; ctx.lineWidth = 1; ctx.beginPath();
      const hor = cy + scale * 0.2;
      for (let i = -12; i <= 12; i++) { ctx.moveTo(cx + i * 26, hor); ctx.lineTo(cx + i * w * 0.18, h); }
      const off = (prog * 8 + time * 0.05) % 1;
      for (let i = 0; i < 14; i++) { const u = (i + off) / 14; const y = hor + (h - hor) * u * u; ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();

      for (let i = 0; i < N; i++) {
        const pa = A.p[i]; const pb = B.p[i];
        const ax = pa[0] * cA - pa[2] * sA; const az = pa[0] * sA + pa[2] * cA;
        const bx = pb[0] * cB - pb[2] * sB; const bz = pb[0] * sB + pb[2] * cB;
        let x = ax + (bx - ax) * m; let y = pa[1] + (pb[1] - pa[1]) * m; let z = az + (bz - az) * m;
        if (swirl > 0.001) { const q = i * 2.399; x += Math.cos(q + time) * swirl * 0.5; y += Math.sin(q * 1.3) * swirl * 0.35; z += Math.sin(q + time) * swirl * 0.5; }
        const gx = x * cG - z * sG; const gz = x * sG + z * cG;
        const ry = y * cP - gz * sP; const rz = y * sP + gz * cP;
        const k = D / (D + rz);
        buf[i * 4] = cx + gx * scale * k; buf[i * 4 + 1] = cy + ry * scale * k; buf[i * 4 + 2] = rz; buf[i * 4 + 3] = k;
      }

      ctx.globalCompositeOperation = 'lighter';
      edges(A, a === b ? 1 : (1 - m) ** 2, time, cx, cy, scale);
      if (a !== b) edges(B, m ** 2, time, cx, cy, scale);
      for (let i = 0; i < N; i++) {
        const k = buf[i * 4 + 3]; const z = buf[i * 4 + 2];
        const size = (A.s[i] + (B.s[i] - A.s[i]) * m) * 7 * k;
        if (size < 0.6) continue;
        ctx.globalAlpha = Math.max(0.18, Math.min(1, 0.85 - z * 0.35));
        ctx.drawImage(sprite, buf[i * 4] - size, buf[i * 4 + 1] - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [canvasRef, p, tx, ty, reduce]);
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

function Caption({ ch, win, p, i, last, s }) {
  const opacity = useTransform(p, win, [0, 1, 1, 0]);
  const y = useTransform(p, win, [40, 0, 0, -30]);
  const filter = useTransform(p, win, ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(6px)']);
  return (
    <motion.div className="st-cap" style={{ opacity, y, filter }}>
      <p className="st-tag">{ch.tag}</p>
      <h2 className="st-title">{ch.title}</h2>
      <p className="st-text">{ch.text}</p>
      {last && <Finale s={s} />}
      <span className="st-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
    </motion.div>
  );
}

// Still version for visitors who prefer reduced motion.
function StoryStatic({ s }) {
  return (
    <section className="story story-static" aria-label={s.aria}>
      <div className="container">
        <p className="st-kicker"><span />{s.kicker}</p>
        <h2 className="st-hero-title"><span>{s.title[0]}</span> <em>{s.title[1]}</em></h2>
        <div className="st-static-grid">
          {s.chapters.map((ch) => (
            <div key={ch.tag}>
              <p className="st-tag">{ch.tag}</p>
              <h3 className="st-title">{ch.title}</h3>
              <p className="st-text">{ch.text}</p>
            </div>
          ))}
        </div>
        <Finale s={s} />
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
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.6, restDelta: 0.0005 });

  const txRaw = useMotionValue(0);
  const tyRaw = useMotionValue(0);
  const tx = useSpring(txRaw, { stiffness: 50, damping: 16 });
  const ty = useSpring(tyRaw, { stiffness: 50, damping: 16 });
  useStoryCanvas(canvasRef, p, tx, ty, reduce);

  const introO = useTransform(p, [0, 0.08, 0.13], [1, 1, 0]);
  const introY = useTransform(p, [0, 0.13], [0, -60]);
  const hintO = useTransform(p, [0, 0.03], [1, 0]);
  const rail = useTransform(p, [0.08, 0.86], [0, 1]);

  // swap to the still version only after hydration (the pre-rendered HTML is the animated one)
  const [still, setStill] = useState(false);
  useEffect(() => setStill(!!reduce), [reduce]);

  const [active, setActive] = useState(-1);
  useMotionValueEvent(p, 'change', (v) => {
    const i = WINDOWS.findIndex(([a, , , d]) => v >= a && v < d);
    if (i !== active) setActive(i);
  });

  if (still) return <StoryStatic s={s} />;

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    txRaw.set(e.clientX / window.innerWidth - 0.5);
    tyRaw.set(e.clientY / window.innerHeight - 0.5);
  };
  const skip = () => {
    const el = ref.current;
    if (el) window.scrollTo({ top: el.offsetTop + el.offsetHeight - 40, behavior: 'smooth' });
  };

  return (
    <section className="story" ref={ref} aria-label={s.aria} onPointerMove={onMove} onPointerLeave={() => { txRaw.set(0); tyRaw.set(0); }}>
      <div className="st-stage">
        <div className="st-bg" aria-hidden="true" />
        <canvas className="st-canvas" ref={canvasRef} aria-hidden="true" />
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
