import { useEffect, useRef } from 'react';

// Interactive field of gold dots (for dark sections). Dots near the pointer brighten
// and swell; an idle diagonal wave keeps the field alive on touch devices.

export default function DotGrid({ gap = 26, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, dots = [];
    const ptr = { x: -9999, y: -9999 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const g = w < 640 ? gap * 0.85 : gap;
      for (let y = g / 2; y < h; y += g) for (let x = g / 2; x < w; x += g) dots.push(x, y);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
    };
    const onLeave = () => { ptr.x = ptr.y = -9999; };
    window.addEventListener('pointermove', onMove, { passive: true });
    canvas.parentElement?.addEventListener('pointerleave', onLeave);

    let raf = 0, visible = false;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    const R = 150;
    function frame(t) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < dots.length; i += 2) {
        const x = dots[i], y = dots[i + 1];
        const dx = x - ptr.x, dy = y - ptr.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const near = d < R ? 1 - d / R : 0;
        const wave = reduce ? 0 : (Math.sin((x + y) * 0.012 - t * 0.0012) + 1) / 2;
        const a = 0.14 + wave * 0.16 + near * 0.75;
        const s = 1 + wave * 0.5 + near * 1.8;
        ctx.fillStyle = `rgba(212,175,55,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function loop(t) {
      raf = 0;
      if (!visible) return;
      frame(t);
      if (!reduce) raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [gap]);

  return <canvas ref={ref} className={`dot-grid ${className}`} aria-hidden="true" />;
}
