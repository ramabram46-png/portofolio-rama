'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { projects, t, ui, type Project } from '@/data/site';
import { useLang } from './LangContext';
import { ProceduralCover } from './ProceduralCover';
import { cleanup, leave } from '@/engine';

type Filter = 'recents' | 'all' | 'live';

const TAG_COLORS = ['#FFD60A', '#4C8DFF', '#7ED957', '#FF8A5C', '#C792EA', '#5CE1E6'];
const tagColor = (tag: string) => {
  let h = 0;
  for (const c of tag) h = (h * 31 + c.charCodeAt(0)) % 997;
  return TAG_COLORS[h % TAG_COLORS.length];
};

export function Finder() {
  const { lang } = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [tag, setTag] = useState<string | null>(null);
  const [selected, setSelected] = useState<Project>(projects[0]);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ w: 1020, h: 600 });
  const dragRef = useRef<{ startX: number; startY: number; ox: number; oy: number } | null>(null);
  const resizeRef = useRef<{ startX: number; startY: number; w: number; h: number } | null>(null);
  const winRef = useRef<HTMLDivElement>(null);

  const allTags = useMemo(() => [...new Set(projects.flatMap((p) => p.stack))].sort(), []);
  const filtered = useMemo(() => {
    let list = projects;
    if (filter === 'recents') list = [...list].sort((a, b) => b.year - a.year).slice(0, 4);
    if (filter === 'live') list = list.filter((p) => p.year >= 2026);
    if (tag) list = list.filter((p) => p.stack.includes(tag));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => t(p.title, lang).toLowerCase().includes(q) || p.stack.some((s) => s.toLowerCase().includes(q)));
    }
    return list;
  }, [filter, tag, query, lang]);

  const openCase = useCallback(
    async (slug: string) => {
      await leave();
      cleanup();
      router.push(`/work/${slug}`);
    },
    [router],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open ]);

  const onDragStart = (e: React.PointerEvent) => {
    if (window.innerWidth < 768) return;
    if ((e.target as HTMLElement).closest('input, button, select, textarea, a')) return;
    dragRef.current = { startX: e.clientX, startY: e.clientY, ox: pos.x, oy: pos.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onDragMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const maxX = Math.max(0, window.innerWidth - 320);
    const maxY = Math.max(0, window.innerHeight - 120);
    setPos({
      x: Math.min(Math.max(d.ox + e.clientX - d.startX, -maxX + 200), maxX),
      y: Math.min(Math.max(d.oy + e.clientY - d.startY, -40), maxY),
    });
  };
  const onResizeMove = (e: React.PointerEvent) => {
    const r = resizeRef.current;
    if (!r) return;
    setSize({
      w: Math.min(Math.max(r.w + e.clientX - r.startX, 640), window.innerWidth - 24),
      h: Math.min(Math.max(r.h + e.clientY - r.startY, 420), window.innerHeight - 24),
    });
  };

  return (
    <section id="proyek" aria-labelledby="work-heading" className="wrap" style={{ paddingTop: '4vh', paddingBottom: '9vh' }}>
      <p className="mono-label">{t(ui.sections.projects, lang)} · {projects.length}</p>
      <h2 id="work-heading" data-reveal="up" style={{ fontSize: 'var(--t-xl)', fontWeight: 800, lineHeight: 1, marginTop: '1rem' }}>
        {t(ui.sections.projects, lang)}
      </h2>
      <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem' }}>
        {t(ui.sections.projectsNote, lang)}
      </p>
      <div data-reveal="up" style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" onClick={() => setOpen(true)} aria-haspopup="dialog">
          {t(ui.finder.title, lang)}
        </button>
        <a href="#proyek" data-no-transition className="btn btn-outline" onClick={(e) => { e.preventDefault(); setOpen(true); }}>
          {t(ui.misc.viewAll, lang)}
        </a>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(ui.finder.title, lang)}
          className="finder-overlay"
          style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'grid', placeItems: 'center', background: 'rgb(10 25 48 / 0.6)' }}
          onClick={() => setOpen(false)}
        >
          <div
            ref={winRef}
            role="document"
            className="finder-window"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(1020px, calc(100vw - 24px))',
              height: 'min(600px, calc(100dvh - 24px))',
              maxWidth: size.w,
              maxHeight: size.h,
              background: 'rgb(13 34 66 / 0.92)',
              backdropFilter: 'blur(12px)',
              border: '1px solid var(--c-line)',
              borderRadius: 14,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              translate: `${pos.x}px ${pos.y}px`,
              animation: 'finder-in 0.35s cubic-bezier(.22,1,.36,1)',
              boxShadow: '0 24px 64px rgb(0 0 0 / 0.5)',
            }}
          >
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 1rem', borderBottom: '1px solid var(--c-line)', cursor: 'grab', touchAction: 'none' }}
              onPointerDown={onDragStart}
              onPointerMove={onDragMove}
              onPointerUp={() => { dragRef.current = null; }}
            >
              <div style={{ display: 'flex', gap: 8 }} aria-hidden="true">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t(ui.finder.close, lang)}
                  style={{ width: 14, height: 14, borderRadius: '50%', background: '#FF5F57', minHeight: 14 }}
                />
                <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#FEBC2E' }} />
                <span style={{ width: 14, height: 14, borderRadius: '50%', background: '#28C840' }} />
              </div>
              <span className="font-mono" style={{ fontSize: '0.85rem', fontWeight: 500 }}>{t(ui.finder.title, lang)}</span>
              <label className="sr-only" htmlFor="finder-search">{t(ui.finder.search, lang)}</label>
              <input
                id="finder-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(ui.finder.search, lang)}
                style={{ flex: 1, minWidth: 120, background: 'var(--c-bg)', border: '1px solid var(--c-line)', borderRadius: 8, padding: '0.4rem 0.75rem', color: 'var(--c-fg)', fontSize: '0.9rem' }}
              />
              <button type="button" onClick={() => setView(view === 'grid' ? 'list' : 'grid')} aria-label={view === 'grid' ? 'List view' : 'Grid view'} style={{ minWidth: 44, minHeight: 36, border: '1px solid var(--c-line)', borderRadius: 8, padding: '0.25rem 0.75rem', fontSize: '0.85rem' }}>
                {view === 'grid' ? '☰' : '▦'}
              </button>
            </div>
            <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
              <aside style={{ width: 190, flexShrink: 0, borderRight: '1px solid var(--c-line)', padding: '1rem', overflowY: 'auto' }} className="hidden sm:block">
                <p className="mono-label">{t(ui.finder.favorites, lang)}</p>
                <div style={{ display: 'grid', gap: '0.25rem', marginTop: '0.5rem' }}>
                  {(['recents', 'all', 'live'] as Filter[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      aria-pressed={filter === f}
                      style={{ textAlign: 'left', padding: '0.5rem 0.6rem', borderRadius: 8, minHeight: 36, background: filter === f ? 'rgb(255 214 10 / 0.15)' : 'transparent', color: filter === f ? 'var(--c-accent)' : 'var(--c-fg)', fontSize: '0.9rem' }}
                    >
                      {f === 'recents' ? t(ui.finder.recents, lang) : f === 'all' ? t(ui.finder.all, lang) : t(ui.finder.live, lang)}
                    </button>
                  ))}
                </div>
                <p className="mono-label" style={{ marginTop: '1.25rem' }}>{t(ui.finder.tags, lang)}</p>
                <div style={{ display: 'grid', gap: '0.25rem', marginTop: '0.5rem' }}>
                  {allTags.map((tagName) => (
                    <button
                      key={tagName}
                      type="button"
                      onClick={() => setTag(tag === tagName ? null : tagName)}
                      aria-pressed={tag === tagName}
                      style={{ textAlign: 'left', padding: '0.4rem 0.6rem', borderRadius: 8, minHeight: 32, fontSize: '0.85rem', color: tag === tagName ? 'var(--c-accent)' : 'var(--c-fg)' }}
                    >
                      <span aria-hidden="true" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: tagColor(tagName), marginRight: 8 }} />
                      {tagName}
                    </button>
                  ))}
                </div>
              </aside>
              <div style={{ flex: 1, minWidth: 0, overflowY: 'auto', padding: '1rem' }} data-lenis-prevent>
                {view === 'grid' ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.5rem' }}>
                    {filtered.map((p) => (
                      <button
                        key={p.slug}
                        type="button"
                        className="folder-btn"
                        aria-selected={selected.slug === p.slug}
                        onClick={() => setSelected(p)}
                        onDoubleClick={() => openCase(p.slug)}
                      >
                        <span aria-hidden="true" style={{ fontSize: '2rem', color: 'var(--c-blue)' }}>📁</span>
                        <span style={{ display: 'block', fontWeight: 600, fontSize: '0.9rem', marginTop: '0.25rem', lineHeight: 1.3 }}>{t(p.title, lang)}</span>
                        <span style={{ display: 'block', color: 'var(--c-muted)', fontSize: '0.8rem', marginTop: '0.25rem' }}>
                          {p.yearLabel} · {t(ui.finder.caseStudy, lang)}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.25rem' }}>
                    {filtered.map((p) => (
                      <li key={p.slug}>
                        <button type="button" className="folder-btn" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', gap: '1rem' }} aria-selected={selected.slug === p.slug} onClick={() => setSelected(p)} onDoubleClick={() => openCase(p.slug)}>
                          <span>{t(p.title, lang)}</span>
                          <span style={{ color: 'var(--c-muted)' }}>{p.yearLabel}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {filtered.length === 0 && <p style={{ color: 'var(--c-muted)', padding: '1rem' }}>{lang === 'id' ? 'Tidak ada proyek yang cocok.' : 'No matching projects.'}</p>}
                <p style={{ color: 'var(--c-muted)', fontSize: '0.85rem', marginTop: '1rem' }}>
                  {filtered.length} {t(ui.finder.items, lang)} · {t(ui.finder.hint, lang)}
                </p>
              </div>
              <aside style={{ width: 260, flexShrink: 0, borderLeft: '1px solid var(--c-line)', padding: '1rem', overflowY: 'auto' }} className="hidden md:block">
                <ProceduralCover project={selected} lang={lang} />
                <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginTop: '1rem', lineHeight: 1.3 }}>{t(selected.title, lang)}</h3>
                <p style={{ color: 'var(--c-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                  {t(selected.role, lang)} · {selected.yearLabel}
                </p>
                <p style={{ marginTop: '0.75rem', fontSize: '0.95rem', lineHeight: 1.55 }}>{t(selected.summary, lang)}</p>
                <p className="mono-label" style={{ marginTop: '1rem' }}>{t(ui.finder.stack, lang)}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
                  {selected.stack.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
                <button type="button" className="btn btn-primary" style={{ width: '100%', marginTop: '1.25rem' }} onClick={() => openCase(selected.slug)}>
                  {t(ui.finder.openCase, lang)}
                </button>
              </aside>
            </div>
            <div
              aria-hidden="true"
              style={{ position: 'absolute', right: 0, bottom: 0, width: 20, height: 20, cursor: 'nwse-resize', touchAction: 'none' }}
              onPointerDown={(e) => { resizeRef.current = { startX: e.clientX, startY: e.clientY, w: size.w, h: size.h }; (e.target as HTMLElement).setPointerCapture(e.pointerId); }}
              onPointerMove={onResizeMove}
              onPointerUp={() => { resizeRef.current = null; }}
            />
          </div>
        </div>
      )}
      <style>{`@keyframes finder-in { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
      @media (max-width: 767px) { .finder-window { width: 100vw !important; height: 100dvh !important; max-width: none !important; max-height: none !important; border-radius: 0 !important; transform: none !important; } }`}</style>
    </section>
  );
}
