'use client';
import { usePathname } from 'next/navigation';
import { site, t, ui } from '@/data/site';
import { useLang } from './LangContext';

const SECTIONS = [
  { id: 'perjalanan', label: ui.nav.journey },
  { id: 'proyek', label: ui.nav.projects },
  { id: 'keahlian', label: ui.nav.skills },
  { id: 'kontak', label: ui.nav.contact },
] as const;

export function Header() {
  const { lang, setLang, setAllOpen } = useLang();
  const pathname = usePathname();
  // Anchor links only work on the home page. On case-study pages (/work/[slug])
  // the targets do not exist, so the links must go home first ("/#...") instead
  // of pointing at a dead "#..." hash.
  const home = pathname === '/';
  const href = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <header
      className="sticky top-0 z-50"
      style={{ background: 'rgb(10 25 48 / 0.9)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--c-line)' }}
    >
      <div className="wrap flex items-center justify-between gap-4" style={{ minHeight: 64 }}>
        <a href={home ? '#beranda' : '/'} data-no-transition style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
          <span
            aria-hidden="true"
            style={{
              display: 'inline-grid', placeItems: 'center', width: 34, height: 34, borderRadius: 10,
              background: 'var(--c-orange)', color: '#160B02', border: '2px solid #160B02',
              fontFamily: 'var(--f-chunky)', fontWeight: 800, fontSize: '1rem', lineHeight: 1,
            }}
          >
            {'</>'}
          </span>
          <span className="font-chunky" style={{ fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.01em' }}>
            rama<span style={{ color: 'var(--c-orange)' }}>.dev</span>
          </span>
        </a>
        <nav aria-label={lang === 'id' ? 'Navigasi utama' : 'Main navigation'} className="hidden items-center gap-6 md:flex">
          <a className="nav-link" href={href('perjalanan')} data-no-transition>
            {t(ui.nav.journey, lang)}
          </a>
          <a className="nav-link" href={href('proyek')} data-no-transition>
            {t(ui.nav.projects, lang)}
          </a>
          <a className="nav-link" href={href('keahlian')} data-no-transition>
            {t(ui.nav.skills, lang)}
          </a>
          <a className="nav-link" href={href('kontak')} data-no-transition>
            {t(ui.nav.contact, lang)}
          </a>
          <button type="button" className="nav-link" onClick={() => setAllOpen(true)}>
            {t(ui.nav.allProjects, lang)}
          </button>
        </nav>
        <div className="flex items-center gap-2">
          <div role="group" aria-label="Bahasa / Language" className="flex rounded-full" style={{ border: '1px solid var(--c-line)' }}>
            {(['id', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className="px-3 font-mono uppercase"
                style={{
                  minHeight: 36,
                  minWidth: 44,
                  fontSize: '0.8rem',
                  borderRadius: 999,
                  background: lang === l ? 'var(--c-accent)' : 'transparent',
                  color: lang === l ? 'var(--c-bg)' : 'var(--c-fg)',
                  fontWeight: 600,
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <span className="hidden sm:inline-flex">
            <a
              href={`mailto:${site.email}`}
              className="btn-chunky"
              style={{ minHeight: 42, padding: '0.5rem 1.1rem', fontSize: '0.95rem', whiteSpace: 'nowrap' }}
            >
              {t(ui.nav.letsTalk, lang)}
              <span aria-hidden="true">→</span>
            </a>
          </span>
        </div>
      </div>
      {/* Mobile nav: the desktop nav is hidden below md, so without this row
          phones have no way to jump between sections at all. */}
      <nav
        aria-label={lang === 'id' ? 'Navigasi utama' : 'Main navigation'}
        className="wrap flex gap-5 overflow-x-auto md:hidden"
        style={{ paddingBottom: '0.6rem', scrollbarWidth: 'none' }}
      >
        {SECTIONS.map((s) => (
          <a key={s.id} className="nav-link" href={href(s.id)} data-no-transition style={{ whiteSpace: 'nowrap' }}>
            {t(s.label, lang)}
          </a>
        ))}
        <button type="button" className="nav-link" onClick={() => setAllOpen(true)} style={{ whiteSpace: 'nowrap' }}>
          {t(ui.nav.allProjects, lang)}
        </button>
      </nav>
      <div aria-hidden="true" style={{ height: 2, background: 'var(--c-line)' }}>
        <div data-scroll-progress style={{ height: '100%', background: 'var(--c-accent)' }} />
      </div>
    </header>
  );
}
