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

export function CountUp({ to, suffix = '', duration = 2.2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className="countup">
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

// Seamless horizontal loop (logos, photos). Content is duplicated once.
export function Loop({ children, speed = 40, reverse = false, className = '' }) {
  return (
    <div className={`loop ${className}`} style={{ '--loop-speed': `${speed}s` }}>
      <div className={`loop-track ${reverse ? 'is-reverse' : ''}`}>
        <div className="loop-group">{children}</div>
        <div className="loop-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
