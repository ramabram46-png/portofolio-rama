'use client';
import Link from 'next/link';
import { projects, t, ui } from '@/data/site';
import { useLang } from './LangContext';
import { ProceduralCover } from './ProceduralCover';

// Live badge — ONLY for projects whose own case-study outcome in site.ts
// says so. Single Approval: "Aplikasi tayang di Play Store dan App Store".
// Shop and Drive: "Aplikasi melayani 30.000 pengguna". The third card
// (web-maintenance) gets NO badge: whether it counts as "live" is the
// still-open "Tayang 4 vs Live 3" question with Rama — do not invent it.
const LIVE_SLUGS = new Set(['single-approval', 'shop-and-drive']);

// The three cards are the first three projects in the Finder list — the
// most recent, production AGIT work. No invented projects, no mockup names.
export function ProjectCards() {
  const { lang } = useLang();
  const featured = projects.slice(0, 3);
  return (
    <div style={{ marginTop: '3rem' }}>
      <p className="mono-label" data-reveal="up">
        {t(ui.misc.selectedProjects, lang)} · {featured.length}
      </p>
      <div className="project-cards">
        {featured.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-reveal="up"
            data-delay={String(i * 0.08)}
            className="project-card"
            aria-label={`${t(p.title, lang)} — ${t(ui.finder.openCase, lang)}`}
          >
            <div style={{ position: 'relative' }}>
              <ProceduralCover project={p} lang={lang} large />
              {LIVE_SLUGS.has(p.slug) && (
                <span className="live-badge">
                  <span aria-hidden="true" style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: '#0a1930', marginRight: 5 }} />
                  {t(ui.finder.live, lang)}
                </span>
              )}
            </div>
            <div style={{ padding: '1.25rem 1.25rem 1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <p className="mono-label">
                {t(p.employer, lang)} · {p.yearLabel}
              </p>
              <h3
                style={{
                  fontFamily: 'var(--f-chunky)',
                  fontWeight: 800,
                  fontSize: '1.35rem',
                  lineHeight: 1.15,
                  marginTop: '0.5rem',
                }}
              >
                {t(p.title, lang)}
              </h3>
              <p
                style={{
                  color: 'var(--c-muted)',
                  fontSize: '0.95rem',
                  lineHeight: 1.55,
                  marginTop: '0.5rem',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {t(p.summary, lang)}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.9rem' }}>
                {p.stack.slice(0, 4).map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
              <p
                style={{
                  marginTop: 'auto',
                  paddingTop: '1.1rem',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: 'var(--c-accent)',
                }}
              >
                {t(ui.finder.openCase, lang)} →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
