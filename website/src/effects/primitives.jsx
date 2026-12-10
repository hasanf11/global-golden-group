import { Fragment, useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1];

// Fade + rise + un-blur when scrolled into view.
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}

// Headline that reveals word by word.
export function SplitWords({ text, className = '', delay = 0, as = 'h2', accent = [] }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-word" aria-hidden="true">
            <motion.span
              className={accent.includes(i) ? 'gold-text' : undefined}
              variants={{
                hidden: reduce ? { opacity: 1 } : { y: '110%', opacity: 0 },
                show: { y: '0%', opacity: 1, transition: { duration: 0.9, ease } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

export function CountUp({ to, prefix = '', suffix = '', duration = 2.2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  // start at the final value so pre-rendered HTML (and search engines) show real numbers
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className="countup">
      {prefix}
      {val.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

// Card with a soft gold light that follows the pointer.
export function Spotlight({ children, className = '', as: Tag = 'div', ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Tag className={`spotlight ${className}`} onPointerMove={onMove} {...rest}>
      {children}
    </Tag>
  );
}

// Seamless horizontal loop that drifts on its own and can be dragged / flicked
// with mouse or finger. After release it keeps the flick's momentum, then eases
// back to its normal drift. Content is duplicated once for a seamless wrap.
export function Loop({ children, speed = 40, reverse = false, className = '' }) {
  const wrap = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const el = wrap.current, tr = track.current;
    if (!el || !tr) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rtl = document.documentElement.dir === 'rtl';
    const dir = (reverse ? 1 : -1) * (rtl ? -1 : 1); // -1 drifts left, +1 drifts right
    let W = 0, x = 0, v = 0, base = 0, hover = false, visible = true;
    let drag = null, raf = 0, last = performance.now(), moved = 0;

    const measure = () => {
      W = tr.firstElementChild.getBoundingClientRect().width;
      base = reduce ? 0 : (W / speed) * dir;
      if (!drag && v === 0) v = base;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(tr.firstElementChild);

    const wrapX = () => {
      if (W <= 0) return;
      while (x <= -W) x += W;
      while (x > 0) x -= W;
    };
    const render = () => { tr.style.transform = `translate3d(${x}px,0,0)`; };

    const tick = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag) {
        const target = hover ? base * 0.25 : base;
        v += (target - v) * (1 - Math.exp(-dt * 1.6)); // ease back to cruising speed
        x += v * dt;
        wrapX();
        render();
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
    io.observe(el);

    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      drag = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, lastT: performance.now(), vel: 0, startY: e.clientY, captured: false };
      moved = 0;
    };
    const onMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.lastX;
      if (!drag.captured) {
        // only take over horizontal gestures; let vertical scrolling through
        if (Math.abs(e.clientX - drag.startX) < 4) return;
        if (Math.abs(e.clientY - drag.startY) > Math.abs(e.clientX - drag.startX)) { drag = null; return; }
        drag.captured = true;
        el.setPointerCapture?.(e.pointerId);
        el.classList.add('is-dragging');
      }
      const now = performance.now();
      const dtm = Math.max(1, now - drag.lastT);
      drag.vel = drag.vel * 0.6 + (dx / dtm) * 1000 * 0.4;
      drag.lastX = e.clientX;
      drag.lastT = now;
      moved += Math.abs(dx);
      x += dx;
      wrapX();
      render();
    };
    const onUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.captured) {
        const idle = performance.now() - drag.lastT > 90; // finger rested before release
        v = idle ? base : Math.max(-4000, Math.min(4000, drag.vel));
        el.classList.remove('is-dragging');
      }
      drag = null;
      start();
    };
    // a drag should not also count as a click on a photo or link
    const onClick = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } };
    const onDragStart = (e) => e.preventDefault(); // stop native image dragging
    const onEnter = (e) => { if (e.pointerType === 'mouse') hover = true; };
    const onLeave = () => { hover = false; };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('click', onClick, true);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('dragstart', onDragStart);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('dragstart', onDragStart);
    };
  }, [speed, reverse]);

  return (
    <div ref={wrap} className={`loop ${className}`}>
      <div ref={track} className="loop-track" dir="ltr">
        <div className="loop-group">{children}</div>
        <div className="loop-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
