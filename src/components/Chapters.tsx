'use client';
import { chapters, t, ui } from '@/data/site';
import { useLang } from './LangContext';

export function Chapters() {
  const { lang } = useLang();
  return (
    <section id="perjalanan" aria-labelledby="journey-heading" className="relative" style={{ paddingTop: '9vh', paddingBottom: '9vh' }}>
      <div className="dim-line" aria-hidden="true">
        <div className="dim-line__fill" data-dim-fill />
      </div>
      <div className="wrap">
        <p className="mono-label">{t(ui.sections.journey, lang)} · 04</p>
        <h2 id="journey-heading" data-reveal="up" className="section-title" style={{ fontSize: 'var(--t-xl)', marginTop: '1rem' }}>
          {t(ui.sections.journey, lang)}
        </h2>
        <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem', maxWidth: '60ch' }}>
          {t(ui.sections.journeyNote, lang)}
        </p>
        <div style={{ marginTop: '4rem', display: 'grid', gap: '4rem' }}>
          {chapters.map((ch) => (
            <article
              key={ch.no}
              id={`bab-${ch.no}`}
              data-reveal="up"
              style={{
                background: ch.no === '01' ? 'var(--c-bg2)' : 'transparent',
                border: '2px solid var(--c-line)',
                borderRadius: 22,
                padding: 'clamp(1.25rem, 1rem + 2vw, 2.5rem)',
              }}
            >
              <div className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  <p className="mono-label">
                    Bab {ch.no} · {t(ui.misc.sheet, lang)}
                  </p>
                  <p aria-hidden="true" className="font-chunky" style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', fontWeight: 800, lineHeight: 1, color: 'var(--c-orange)', marginTop: '0.5rem' }}>
                    {ch.year}
                  </p>
                  <p style={{ color: 'var(--c-muted)', marginTop: '0.5rem' }}>{t(ch.range, lang)}</p>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-chunky" style={{ fontSize: 'var(--t-m)', fontWeight: 700 }}>{t(ch.employer, lang)}</h3>
                  <p style={{ fontSize: 'var(--t-l)', fontWeight: 700, lineHeight: 1.15, marginTop: '0.75rem', maxWidth: '28ch' }}>
                    {t(ch.statement, lang)}
                  </p>
                  <p style={{ color: 'var(--c-muted)', marginTop: '1rem' }}>
                    {t(ch.title, lang)} · {t(ch.role, lang)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
