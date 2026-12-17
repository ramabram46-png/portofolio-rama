'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { projects, t, ui } from '@/data/site';
import { useLang } from './LangContext';
import { startScroll, stopScroll } from '@/engine';

export function AllProjects() {
  const { lang, allOpen, setAllOpen } = useLang();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!allOpen) return;
    stopScroll();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAllOpen(false);
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      startScroll();
    };
  }, [allOpen, setAllOpen]);

  if (!allOpen) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(ui.nav.allProjects, lang)}
      ref={dialogRef}
      style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'var(--c-bg)', overflowY: 'auto' }}
      data-lenis-prevent
    >
      <div className="wrap" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div className="flex items-center justify-between gap-4">
          <p className="mono-label">{t(ui.nav.allProjects, lang)} · {projects.length}</p>
          <button ref={closeRef} type="button" className="btn btn-outline" style={{ minHeight: 44 }} onClick={() => setAllOpen(false)}>
            {t(ui.finder.close, lang)} ✕
          </button>
        </div>
        <ol style={{ listStyle: 'none', padding: 0, marginTop: '2rem' }}>
          {projects.map((p, i) => (
            <li key={p.slug} style={{ borderTop: '1px solid var(--c-line)' }}>
              <Link
                href={`/work/${p.slug}`}
                onClick={() => setAllOpen(false)}
                style={{ display: 'grid', gridTemplateColumns: '3rem 1fr auto', gap: '1rem', alignItems: 'baseline', padding: '1.25rem 0' }}
              >
                <span className="font-mono" style={{ color: 'var(--c-accent)' }}>{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span style={{ display: 'block', fontWeight: 700, fontSize: '1.25rem' }}>{t(p.title, lang)}</span>
                  <span style={{ display: 'block', color: 'var(--c-muted)', marginTop: '0.25rem' }}>{t(p.summary, lang)}</span>
                </span>
                <span className="font-mono" style={{ color: 'var(--c-muted)' }}>{p.yearLabel}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
