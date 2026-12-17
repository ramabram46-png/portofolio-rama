'use client';
import { useEffect, useState } from 'react';
import { site, t, ui } from '@/data/site';
import { useLang } from './LangContext';

const SECTIONS = [
  { id: 'beranda', label: { id: 'Beranda', en: 'Home' }, icon: '⌂' },
  { id: 'perjalanan', label: { id: 'Perjalanan', en: 'Journey' }, icon: '◷' },
  { id: 'proyek', label: { id: 'Proyek', en: 'Work' }, icon: '▤' },
  { id: 'keahlian', label: { id: 'Keahlian', en: 'Skills' }, icon: '✦' },
  { id: 'kontak', label: { id: 'Kontak', en: 'Contact' }, icon: '✉' },
] as const;

export function Dock() {
  const { lang } = useLang();
  const [active, setActive] = useState('beranda');
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      aria-label={lang === 'id' ? 'Navigasi cepat' : 'Quick navigation'}
      className="hidden lg:block"
      style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 50 }}
    >
      <div style={{ height: 2, background: 'var(--c-line)', borderRadius: 999, marginBottom: 6, overflow: 'hidden' }}>
        <div data-scroll-progress style={{ height: '100%', background: 'var(--c-accent)' }} />
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 4,
          padding: '6px 10px',
          borderRadius: 16,
          background: 'rgb(13 34 66 / 0.85)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--c-line)',
          boxShadow: '0 12px 32px rgb(0 0 0 / 0.4)',
        }}
      >
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-no-transition
            aria-label={t(s.label, lang)}
            aria-current={active === s.id ? 'true' : undefined}
            className="dock-btn"
            onMouseEnter={() => setHovered(s.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(s.id)}
            onBlur={() => setHovered(null)}
            style={{ position: 'relative' }}
          >
            <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>{s.icon}</span>
            {hovered === s.id && (
              <span
                role="tooltip"
                style={{ position: 'absolute', bottom: 'calc(100% + 10px)', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', background: 'var(--c-fg)', color: 'var(--c-bg)', fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.6rem', borderRadius: 999 }}
              >
                {t(s.label, lang)}
              </span>
            )}
            <span
              aria-hidden="true"
              style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', width: 5, height: 5, borderRadius: '50%', background: 'var(--c-accent)', opacity: active === s.id ? 1 : 0 }}
            />
          </a>
        ))}
        <a
          href={site.cvPdf}
          download
          aria-label={t(ui.nav.downloadCv, lang)}
          className="dock-btn"
          onMouseEnter={() => setHovered('cv')}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered('cv')}
          onBlur={() => setHovered(null)}
          style={{ position: 'relative', borderLeft: '1px solid var(--c-line)', borderRadius: 0, paddingLeft: 8 }}
        >
          <span aria-hidden="true" style={{ fontSize: '1.15rem' }}>↓</span>
          {hovered === 'cv' && (
            <span
              role="tooltip"
              style={{ position: 'absolute', bottom: 'calc(100% + 10px)', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', background: 'var(--c-fg)', color: 'var(--c-bg)', fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.6rem', borderRadius: 999 }}
            >
              {t(ui.nav.downloadCv, lang)}
            </span>
          )}
        </a>
      </div>
    </nav>
  );
}
