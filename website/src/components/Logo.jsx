import { useId } from 'react';

// Vector version of the Global Golden Group mark (gold G inside a square frame).
export function LogoMark({ size = 40, className = '', frame = true, light = false }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Global Golden Group"
    >
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light ? '#F7E7B0' : '#8C6A1C'} />
          <stop offset="0.35" stopColor="#D4AF37" />
          <stop offset="0.55" stopColor="#F6E3A1" />
          <stop offset="0.75" stopColor="#C9A13B" />
          <stop offset="1" stopColor={light ? '#E8C766' : '#7A5C14'} />
        </linearGradient>
      </defs>
      {frame && (
        <rect x="5" y="5" width="90" height="90" rx="3" fill="none" stroke={`url(#g${id})`} strokeWidth="3" />
      )}
      <path
        d="M68.4 34.6 A24 24 0 1 0 70.8 62"
        fill="none"
        stroke={`url(#g${id})`}
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <rect x="50" y="46.75" width="27.5" height="6.5" fill={`url(#g${id})`} />
    </svg>
  );
}

export function Logo({ light = false, compact = false }) {
  return (
    <span className={`logo ${light ? 'is-light' : ''}`}>
      <LogoMark size={compact ? 34 : 40} light={light} />
      <span className="logo-words">
        <span className="logo-name">Global Golden Group</span>
        {!compact && <span className="logo-sub">Power on your full potential</span>}
      </span>
    </span>
  );
}
