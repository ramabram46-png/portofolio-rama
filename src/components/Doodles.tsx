// Fusion A (17 Des 2026) — hand-drawn stickers & doodles, inline SVG only.
// No AI-generated images: every mark is a vector drawn here, in the site's
// orange / signal-yellow / cream palette.
import type { CSSProperties } from 'react';

/** Four-point sparkle star, like the doodles in the Fusion A mockup. */
export function Sparkle({ size = 22, color = '#FFD60A', style }: { size?: number; color?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" style={style}>
      <path d="M12 0c1.1 6.6 4.3 9.8 12 12-7.7 2.2-10.9 5.4-12 12-1.1-6.6-4.3-9.8-12-12C7.7 9.8 10.9 6.6 12 0z" />
    </svg>
  );
}

/** Plus / cross doodle mark. */
export function PlusMark({ size = 18, color = '#FFD60A', style }: { size?: number; color?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" style={style}>
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}

/** Yellow starburst badge. Default text is the hero "FULLSTACK DEV" lines;
    pass `line1` (and optional `line2`) for a custom badge, e.g. the Tools
    spotlight badge. */
export function StarburstBadge({ size = 96, style, line1 = 'FULLSTACK', line2 = 'DEV ★', fontSize = 15 }: { size?: number; style?: CSSProperties; line1?: string; line2?: string; fontSize?: number }) {
  // 16-point starburst, computed once per render (cheap, static shape).
  const cx = 60;
  const cy = 60;
  const points: string[] = [];
  for (let i = 0; i < 32; i++) {
    const r = i % 2 === 0 ? 58 : 46;
    const a = (Math.PI * i) / 16 - Math.PI / 2;
    points.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  const single = line2 === '';
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" style={style}>
      <polygon points={points.join(' ')} fill="#FFD60A" stroke="#160B02" strokeWidth="2.5" strokeLinejoin="round" />
      <text
        x="60"
        y={single ? 66 : 54}
        textAnchor="middle"
        style={{ fontFamily: 'var(--f-chunky)', fontWeight: 800, fontSize, fill: '#160B02', letterSpacing: '0.02em' }}
      >
        {line1}
      </text>
      {!single && (
        <text
          x="60"
          y="74"
          textAnchor="middle"
          style={{ fontFamily: 'var(--f-chunky)', fontWeight: 800, fontSize, fill: '#160B02', letterSpacing: '0.02em' }}
        >
          {line2}
        </text>
      )}
    </svg>
  );
}

/** Cartoon glove hand pointing down-left, for the "drag me" doodle on the
    Tools strip. Long index finger + yellow cuff so it reads as a glove even
    at small sizes; the internal strokes read as finger separations. */
export function GrabHand({ size = 64, style }: { size?: number; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="#FFF3D6" stroke="#160B02" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true" style={style}>
      {/* Index finger, long, pointing down-left */}
      <rect x="12" y="26" width="11" height="34" rx="5.5" transform="rotate(35 17 43)" />
      {/* Palm */}
      <rect x="28" y="12" width="26" height="24" rx="11" transform="rotate(8 41 24)" />
      {/* Thumb bump */}
      <circle cx="50" cy="30" r="5" />
      {/* Cuff, yellow so it reads as a glove */}
      <rect x="38" y="2" width="24" height="11" rx="4" fill="#FFD60A" transform="rotate(-8 50 7)" />
    </svg>
  );
}

/** Hand-drawn curved arrow (squiggle), pointing down-right by default. */
export function SquiggleArrow({ width = 64, height = 48, color = '#FFF3D6', flip = false, style }: { width?: number; height?: number; color?: string; flip?: boolean; style?: CSSProperties }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 64 48"
      fill="none"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}
    >
      <path d="M6 6 C 22 20, 40 22, 50 34" />
      <path d="M42 30 L 51 36 L 56 26" />
    </svg>
  );
}

/** Cream paper sticker with the handwriting line "Hello, I'm" + underline. */
export function HelloSticker({ size = 1, rotate = -4 }: { size?: number; rotate?: number }) {
  return (
    <span
      className="sticker"
      aria-hidden="true"
      style={{ fontSize: `${1.5 * size}rem`, rotate: `${rotate}deg` }}
    >
      Hello, I&rsquo;m
      <svg width={54 * size} height={8} viewBox="0 0 54 8" fill="none" stroke="#FF7A1A" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ display: 'block', marginTop: 2 }}>
        <path d="M2 5 C 12 2, 22 7, 32 4 S 48 3, 52 5" />
      </svg>
    </span>
  );
}

/** Social glyphs (LinkedIn / Instagram / Email). No GitHub anywhere. */
export function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MailIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3.5 6.5 L12 13 L20.5 6.5" />
    </svg>
  );
}
