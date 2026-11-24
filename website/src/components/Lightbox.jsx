import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import * as I from './Icons.jsx';
import { ui, isAr } from '../data.js';

// Full-screen photo viewer.
// items: [{ src, alt, caption, layoutId? }]. When a layoutId is given, the photo
// zooms out from its thumbnail (shared-element animation) and back on close.
export default function Lightbox({ items, index, onClose: close, onIndex }) {
  const reduce = useReducedMotion();
  const [dir, setDir] = useState(0); // -1 previous, 1 next (for slide direction)
  const closeRef = useRef(null);
  const open = index !== null && index !== undefined;
  const item = open ? items[index] : null;
  const n = items.length;
  // reset so the next photo opens with the zoom-from-thumbnail animation
  const onClose = useCallback(() => { setDir(0); close(); }, [close]);

  const go = useCallback(
    (step) => {
      if (!open) return;
      setDir(step);
      onIndex((index + step + n) % n);
    },
    [open, index, n, onIndex]
  );

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      // arrows follow reading direction
      if (e.key === 'ArrowRight') go(isAr ? -1 : 1);
      if (e.key === 'ArrowLeft') go(isAr ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [open, go, onClose]);

  // preload neighbours so swiping feels instant
  useEffect(() => {
    if (!open) return;
    [1, -1].forEach((s) => {
      const img = new Image();
      img.src = items[(index + s + n) % n].src;
    });
  }, [open, index, items, n]);

  const onDragEnd = (_, info) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (Math.abs(info.offset.y) > 120 && Math.abs(info.offset.y) > Math.abs(info.offset.x)) return onClose();
    if (swipe < -70) go(isAr ? -1 : 1);
    else if (swipe > 70) go(isAr ? 1 : -1);
  };

  const slide = {
    enter: (d) => (reduce ? { opacity: 0 } : { opacity: 0, x: d === 0 ? 0 : d * (isAr ? -1 : 1) * 80, scale: d === 0 ? 0.96 : 1 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (d) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * (isAr ? 1 : -1) * 80 }),
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={item.caption || ui.gallery.eyebrow}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="lb-backdrop" onClick={onClose} />

          <div className="lb-top">
            <span className="lb-count"><bdi>{index + 1} / {n}</bdi></span>
            <button ref={closeRef} className="lb-btn" onClick={onClose} aria-label={ui.close}>
              <I.Close />
            </button>
          </div>

          <div className="lb-stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.figure
                key={index}
                className="lb-figure"
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 260, damping: 30, opacity: { duration: 0.25 } }}
              >
                <motion.img
                  src={item.src}
                  alt={item.alt || item.caption || ''}
                  layoutId={dir === 0 ? item.layoutId : undefined}
                  className="lb-img"
                  drag
                  dragSnapToOrigin
                  dragElastic={0.5}
                  dragMomentum={false}
                  onDragEnd={onDragEnd}
                  draggable={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 32 }}
                />
                {item.caption && (
                  <motion.figcaption initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                    {item.caption}
                  </motion.figcaption>
                )}
              </motion.figure>
            </AnimatePresence>
          </div>

          {n > 1 && (
            <>
              <button className="lb-btn lb-prev" onClick={() => go(-1)} aria-label={ui.prevPhoto}>
                <I.Left className="flip" />
              </button>
              <button className="lb-btn lb-next" onClick={() => go(1)} aria-label={ui.nextPhoto}>
                <I.Right className="flip" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
