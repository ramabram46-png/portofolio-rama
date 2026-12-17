'use client';
import { site, t, ui } from '@/data/site';
import { useLang } from './LangContext';

export function Footer() {
  const { lang } = useLang();
  return (
    <footer style={{ borderTop: '1px solid var(--c-line)' }}>
      <div className="wrap flex flex-wrap items-center justify-between gap-4" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <p className="font-chunky" style={{ fontWeight: 800, fontSize: '1.3rem' }}>{site.name} · 2026</p>
        <p className="mono-label">{t(ui.misc.colophon, lang)}</p>
        <p style={{ display: 'flex', gap: '1.25rem' }}>
          <a href={`mailto:${site.email}`} style={{ textDecoration: 'underline', textUnderlineOffset: '0.2em' }}>
            Email
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: '0.2em' }}>
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}
