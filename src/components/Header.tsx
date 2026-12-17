'use client';
import Link from 'next/link';
import { site, t, ui } from '@/data/site';
import { useLang } from './LangContext';

export function Header() {
  const { lang, setLang, setAllOpen } = useLang();
  return (
    <header
      className="sticky top-0 z-50"
      style={{ background: 'rgb(10 25 48 / 0.9)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--c-line)' }}
    >
      <div className="wrap flex items-center justify-between gap-4" style={{ minHeight: 64 }}>
        <a href="#beranda" className="font-bold" style={{ fontSize: '1.1rem', letterSpacing: '-0.01em' }} data-no-transition>
          R. Risqullah
        </a>
        <nav aria-label={lang === 'id' ? 'Navigasi utama' : 'Main navigation'} className="hidden items-center gap-6 md:flex">
          <a className="nav-link" href="#perjalanan" data-no-transition>
            {t(ui.nav.journey, lang)}
          </a>
          <a className="nav-link" href="#proyek" data-no-transition>
            {t(ui.nav.projects, lang)}
          </a>
          <a className="nav-link" href="#keahlian" data-no-transition>
            {t(ui.nav.skills, lang)}
          </a>
          <a className="nav-link" href="#kontak" data-no-transition>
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
          <Link href={site.cvPdf} download className="btn btn-primary hidden sm:inline-flex" style={{ minHeight: 40, padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            {t(ui.nav.downloadCv, lang)}
          </Link>
        </div>
      </div>
      <div aria-hidden="true" style={{ height: 2, background: 'var(--c-line)' }}>
        <div data-scroll-progress style={{ height: '100%', background: 'var(--c-accent)' }} />
      </div>
    </header>
  );
}
