import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';

// 3D tilt card, adapted from React Bits "Tilted Card" (reactbits.dev, MIT).
// Follows the pointer with spring physics, lifts on hover, adds a moving light
// reflection and a caption that trails the cursor. On touch screens it tilts
// gently while being dragged; with reduced motion it stays flat.
const spring = { damping: 30, stiffness: 100, mass: 2 };

export default function TiltedCard({
  src,
  alt,
  width,
  height,
  caption,
  badge,
  rotateAmplitude = 12,
  scaleOnHover = 1.04,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const scale = useSpring(1, spring);
  const tipOpacity = useSpring(0);
  const tipRotate = useSpring(0, { stiffness: 350, damping: 30, mass: 1 });
  const glareX = useSpring(50, spring);
  const glareY = useSpring(50, spring);
  const glare = useTransform([glareX, glareY], ([gx, gy]) =>
    `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 55%)`);
  const lastY = useRef(0);

  function move(e) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const ox = e.clientX - r.left - r.width / 2;
    const oy = e.clientY - r.top - r.height / 2;
    rotateX.set((oy / (r.height / 2)) * -rotateAmplitude);
    rotateY.set((ox / (r.width / 2)) * rotateAmplitude);
    glareX.set(((e.clientX - r.left) / r.width) * 100);
    glareY.set(((e.clientY - r.top) / r.height) * 100);
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
    tipRotate.set(-(oy - lastY.current) * 0.6);
    lastY.current = oy;
  }
  function enter(e) {
    if (reduce) return;
    scale.set(scaleOnHover);
    if (e.pointerType === 'mouse') tipOpacity.set(1);
  }
  function leave() {
    scale.set(1);
    tipOpacity.set(0);
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
    tipRotate.set(0);
  }

  return (
    <figure
      ref={ref}
      className="tilt"
      onPointerMove={move}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerCancel={leave}
      onPointerUp={(e) => e.pointerType !== 'mouse' && leave()}
    >
      <motion.div className="tilt-inner" style={{ rotateX, rotateY, scale }}>
        <img className="tilt-img" src={src} alt={alt} width={width} height={height} loading="lazy" draggable="false" />
        <motion.div className="tilt-glare" style={{ background: glare }} aria-hidden="true" />
        {badge && <div className="tilt-badge">{badge}</div>}
      </motion.div>
      {caption && (
        <motion.figcaption className="tilt-tip" style={{ x, y, opacity: tipOpacity, rotate: tipRotate }} aria-hidden="true">
          <span>{caption}</span>
        </motion.figcaption>
      )}
    </figure>
  );
}
