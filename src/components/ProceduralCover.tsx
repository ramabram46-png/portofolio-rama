import type { Project } from '@/data/site';
import { t, type Lang } from '@/data/site';

// Procedural cover: a typographic blueprint composition derived from the project seed.
// Honest generative art, not a fake screenshot.
export function ProceduralCover({ project, lang, large = false }: { project: Project; lang: Lang; large?: boolean }) {
  const seed = project.coverSeed;
  const hue = (seed * 47) % 360;
  const tilt = ((seed % 7) - 3) * 2;
  const title = t(project.title, lang);
  const initials = title
    .split(/\s+/)
    .filter((w) => /[A-Za-z]/.test(w[0] ?? ''))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <div
      role="img"
      aria-label={`Cover ${title}`}
      className="blueprint-grid"
      style={{
        position: 'relative',
        overflow: 'clip',
        aspectRatio: large ? '16 / 9' : '16 / 10',
        background: `linear-gradient(${120 + (seed % 60)}deg, #0d2242, #0a1930)`,
        border: '1px solid var(--c-line)',
        borderRadius: 12,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(60% 80% at 70% 20%, hsl(${hue} 70% 45% / 0.35), transparent 70%)`,
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '8%',
          top: '18%',
          fontSize: large ? 'clamp(4rem, 12vw, 9rem)' : 'clamp(3rem, 8vw, 6rem)',
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: '-0.02em',
          color: 'var(--c-accent)',
          rotate: `${tilt}deg`,
        }}
      >
        {initials}
      </span>
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '6%',
          bottom: '12%',
          width: '34%',
          height: 3,
          background: 'var(--c-accent)',
        }}
      />
      <span
        className="mono-label"
        style={{
          position: 'absolute',
          left: '6%',
          bottom: '8%',
          color: 'var(--c-fg)',
        }}
      >
        {project.yearLabel} · Seed {String(seed).padStart(2, '0')}
      </span>
      <span
        className="mono-label"
        style={{ position: 'absolute', right: '6%', top: '8%', color: 'var(--c-muted)' }}
      >
        {t(project.employer, lang)}
      </span>
    </div>
  );
}
