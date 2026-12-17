'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { onScroll } from '@/engine';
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
  const pathname = usePathname();
  const home = pathname === '/';
  const href = (id: string) => (home ? `#${id}` : `/#${id}`);
  const [active, setActive] = useState('beranda');
  const [hovered, setHovered] = useState<string | null>(null);
  // The fixed dock sits at the bottom of the viewport — at scroll-top on a
  // short viewport (~800px tall) it covered the hint line under the hero ID
  // card (the hint ends at ~751px, the dock starts at ~714px). Hide the dock
  // until the page has scrolled a little: at scroll-top the header already
  // carries the same navigation, and once the user scrolls the caption has
  // moved well clear of the dock band, so the dock can fade in.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 120);
    update();
    const off = onScroll(update);
    return () => {
      off();
    };
  }, []);

  useEffect(() => {
    // On case pages there are no home sections to observe: without this the
    // dock keeps highlighting whichever section was active before the
    // navigation (the audit caught it stuck on Perjalanan). Clear the dot.
    if (!home) {
      setActive('');
      return;
    }
    // The observer band is only 5% of the viewport tall, so at a boundary two
    // sections can intersect at once. Picking the last entry processed (the old
    // code) made the dot jump to the wrong section; pick the intersecting
    // section whose centre is closest to the viewport middle instead. If no
    // section straddles the middle (a short section, or a gap between two),
    // fall back to the last section that starts above it — otherwise the dot
    // goes dead on sections like Perjalanan.
    const pickActive = () => {
      const mid = innerHeight / 2;
      let best: string | null = null;
      let bestDist = Infinity;
      let fallback: string | null = null;
      let fallbackTop = -Infinity;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          const d = Math.abs(r.top + r.height / 2 - mid);
          if (d < bestDist) {
            bestDist = d;
            best = s.id;
          }
        } else if (r.top <= mid && r.top > fallbackTop) {
          fallbackTop = r.top;
          fallback = s.id;
        }
      }
      const next = best ?? fallback;
      if (next) setActive(next);
    };
    const obs = new IntersectionObserver(
      () => pickActive(),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    pickActive();
    // The observer only fires on intersection CHANGES, so after a smooth
    // scroll it can leave the dot on the section the page passed through
    // rather than the one it settled on. Re-pick on every scroll tick too —
    // setActive with the same value is a no-op, so this is cheap.
    const offScroll = onScroll(() => pickActive());
    return () => {
      obs.disconnect();
      offScroll();
    };
  }, [pathname]);

  return (
    <nav
      aria-label={lang === 'id' ? 'Navigasi cepat' : 'Quick navigation'}
      className="hidden lg:block"
      style={{
        position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 50,
        opacity: scrolled ? 1 : 0, visibility: scrolled ? 'visible' : 'hidden',
        transition: 'opacity 0.35s ease, visibility 0.35s',
        pointerEvents: scrolled ? 'auto' : 'none',
      }}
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
            href={href(s.id)}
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
