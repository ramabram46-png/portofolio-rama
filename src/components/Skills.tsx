'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { countProjects, skillGroups, t, ui } from '@/data/site';
import { useLang } from './LangContext';
import { GrabHand, Sparkle, StarburstBadge } from './Doodles';

// Real brand logos (Simple Icons, brand colors) served locally from
// public/icons/. Two items have no brand logo, so they use a minimal
// generic inline glyph instead of a fake logo:
//   CI/CD -> pipeline glyph, IIS -> server-stack glyph.
// Flutter's brand blue (#02569B) is too dark on the navy background, so it
// gets a subtle light chip behind the mark (shape and color untouched) —
// except on the cream strip cards, where the blue reads fine as-is.
const TECH_ICONS: Record<string, string> = {
  JavaScript: '/icons/javascript.svg',
  TypeScript: '/icons/typescript.svg',
  'React.js': '/icons/react.svg',
  'Node.js': '/icons/nodejs.svg',
  Java: '/icons/java.svg',
  'SQL Server': '/icons/sqlserver.svg',
  'C#': '/icons/csharp.svg',
  '.NET': '/icons/dotnet.svg',
  Oracle: '/icons/oracle.svg',
  Python: '/icons/python.svg',
  Playwright: '/icons/playwright.svg',
  Selenium: '/icons/selenium.svg',
  Appium: '/icons/appium.svg',
  Flutter: '/icons/flutter.svg',
  '.NET MAUI': '/icons/dotnetmaui.svg',
  Azure: '/icons/azure.svg',
  Docker: '/icons/docker.svg',
  Kubernetes: '/icons/kubernetes.svg',
  Kotlin: '/icons/kotlin.svg',
  Swift: '/icons/swift.svg',
  Dart: '/icons/dart.svg',
};

// Logos too dark for the navy background: render on a small light chip.
const CHIPPED: Record<string, boolean> = { Flutter: true };

function GenericIcon({ kind, size = 20, stroke = 'var(--c-accent)' }: { kind: 'cicd' | 'iis'; size?: number; stroke?: string }) {
  if (kind === 'cicd') {
    // Minimal pipeline: two lanes merging into one node.
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6h9a3 3 0 0 1 3 3v3" />
        <path d="M3 18h9a3 3 0 0 0 3-3" />
        <circle cx="19" cy="12" r="2.2" fill={stroke} stroke="none" />
        <path d="M3 6h2M3 18h2" />
      </svg>
    );
  }
  // Minimal server stack: three rack units with status dots.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="5" rx="1.5" />
      <rect x="3" y="10" width="18" height="5" rx="1.5" />
      <rect x="3" y="16" width="18" height="5" rx="1.5" />
      <circle cx="7" cy="6.5" r="1" fill={stroke} stroke="none" />
      <circle cx="7" cy="12.5" r="1" fill={stroke} stroke="none" />
      <circle cx="7" cy="18.5" r="1" fill={stroke} stroke="none" />
    </svg>
  );
}

function TechIcon({ tech, light = false, size = 20 }: { tech: string; light?: boolean; size?: number }) {
  if (tech === 'CI/CD') return <GenericIcon kind="cicd" size={size} stroke={light ? '#160b02' : 'var(--c-accent)'} />;
  if (tech === 'IIS') return <GenericIcon kind="iis" size={size} stroke={light ? '#160b02' : 'var(--c-accent)'} />;
  const src = TECH_ICONS[tech];
  if (!src) return null;
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={size} height={size} style={{ display: 'block', flexShrink: 0 }} draggable={false} />
  );
  if (CHIPPED[tech] && !light) {
    return (
      <span
        style={{
          width: 28, height: 28, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(255, 255, 255, 0.09)', borderRadius: 6,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={18} height={18} style={{ display: 'block' }} draggable={false} />
      </span>
    );
  }
  return img;
}

const SWEEP_MS = 2400;
const RESUME_DELAY_MS = 3000;

export function Skills() {
  const { lang } = useLang();
  const tools = useMemo(
    () => skillGroups.flatMap((g) => g.techs).filter((tech) => countProjects(tech) > 0),
    [],
  );
  const stripRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const spotRef = useRef(0);
  const holdRef = useRef(false);
  const holdTimerRef = useRef<number | null>(null);
  const inertiaRef = useRef<number | null>(null);
  const dragMovedRef = useRef(0);
  const dragStateRef = useRef<{ x: number; scroll: number; lastX: number; lastT: number; vel: number } | null>(null);
  const [spot, setSpot] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The spotlight is whichever card sits closest to the strip's center.
  const updateSpotFromScroll = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestD = Infinity;
    cardRefs.current.forEach((c, i) => {
      if (!c) return;
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best !== spotRef.current) {
      spotRef.current = best;
      setSpot(best);
    }
  }, []);

  const goTo = useCallback((i: number, behavior?: ScrollBehavior) => {
    const el = stripRef.current;
    const card = cardRefs.current[i];
    if (!el || !card) return;
    // A user-initiated jump (arrow / card click / sweep) must win over a
    // running momentum fling, otherwise the fling keeps overwriting the
    // scroll position frame by frame and the jump never lands.
    if (inertiaRef.current) { cancelAnimationFrame(inertiaRef.current); inertiaRef.current = null; }
    el.scrollTo({
      left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2,
      behavior: behavior ?? (reduced ? 'auto' : 'smooth'),
    });
  }, [reduced]);

  const holdSweep = useCallback((ms: number) => {
    holdRef.current = true;
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => { holdRef.current = false; }, ms);
  }, []);

  // Center the first card on mount so it starts under the beam.
  useEffect(() => {
    goTo(0, 'auto');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-sweep: advance the spotlight while playing, in view, and not held.
  useEffect(() => {
    if (manualPaused || reduced || !inView) return;
    const id = window.setInterval(() => {
      if (holdRef.current) return;
      goTo((spotRef.current + 1) % tools.length);
    }, SWEEP_MS);
    return () => window.clearInterval(id);
  }, [manualPaused, reduced, inView, goTo, tools.length]);

  // Keep the spotlight in sync while scrolling / dragging / flinging.
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateSpotFromScroll);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    updateSpotFromScroll();
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [updateSpotFromScroll]);

  // Mouse / pen drag with momentum. Touch uses native scrolling
  // (touch-action: pan-x), so pointer drag only engages for mouse/pen.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (e.button !== 0) return;
    const el = stripRef.current;
    if (!el) return;
    if (inertiaRef.current) { cancelAnimationFrame(inertiaRef.current); inertiaRef.current = null; }
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdRef.current = true;
    dragStateRef.current = { x: e.clientX, scroll: el.scrollLeft, lastX: e.clientX, lastT: performance.now(), vel: 0 };
    dragMovedRef.current = 0;
    el.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    const el = stripRef.current;
    if (!d || !el) return;
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    const dx = e.clientX - d.x;
    dragMovedRef.current = Math.max(dragMovedRef.current, Math.abs(dx));
    // Velocity in px/ms, smoothed; positive = finger moved right.
    d.vel = 0.7 * d.vel + 0.3 * ((e.clientX - d.lastX) / dt);
    d.lastX = e.clientX;
    d.lastT = now;
    el.scrollLeft = d.scroll - dx;
  };

  const endDrag = () => {
    const d = dragStateRef.current;
    const el = stripRef.current;
    if (!d || !el) return;
    dragStateRef.current = null;
    setDragging(false);
    // Momentum fling: px/frame from the release velocity, decaying.
    let v = d.vel * 16.7;
    if (Math.abs(v) < 2) { holdSweep(RESUME_DELAY_MS); return; }
    const step = () => {
      v *= 0.94;
      if (Math.abs(v) < 0.6) { inertiaRef.current = null; holdSweep(RESUME_DELAY_MS); return; }
      el.scrollLeft += v;
      inertiaRef.current = requestAnimationFrame(step);
    };
    inertiaRef.current = requestAnimationFrame(step);
  };

  const onTouchStart = () => {
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdRef.current = true;
  };
  const onTouchEnd = () => holdSweep(RESUME_DELAY_MS);

  const stepSpot = (dir: 1 | -1) => {
    const n = tools.length;
    goTo((spotRef.current + dir + n) % n);
    holdSweep(RESUME_DELAY_MS);
  };

  const onCardActivate = (i: number) => {
    if (dragMovedRef.current > 6) return;
    goTo(i);
    holdSweep(RESUME_DELAY_MS);
  };

  const active = tools[spot];
  const countWord = (n: number) => (lang === 'id' ? 'proyek' : n === 1 ? 'project' : 'projects');
  const pct = ((spot + 1) / tools.length) * 100;
  // Keep the floating progress label inside the track on both ends.
  const labelPct = Math.min(92, Math.max(8, pct));

  return (
    <section id="keahlian" ref={sectionRef} aria-labelledby="skills-heading" className="wrap" style={{ paddingTop: '9vh', paddingBottom: '9vh' }}>
      <p className="mono-label">{t(ui.sections.skills, lang)}</p>
      <p className="journey__pill" data-reveal="up" style={{ marginTop: '1rem' }}>{t(ui.skillsStrip.stackPill, lang)}</p>
      <h2 id="skills-heading" data-reveal="up" className="chunky-name" style={{ fontSize: 'var(--t-xl)', marginTop: '1rem' }}>
        {t(ui.sections.skills, lang)}
      </h2>
      <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem', maxWidth: '60ch' }}>
        {t(ui.sections.skillsNote, lang)}
      </p>
      <div data-reveal="up" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.25rem 1.5rem', marginTop: '0.5rem', maxWidth: '60ch' }}>
        <p style={{ color: 'var(--c-muted)', fontSize: '0.9rem', margin: 0 }}>{t(ui.skillsStrip.beamNote, lang)}</p>
        <p className="font-mono" style={{ color: 'var(--c-accent)', fontSize: '0.85rem', margin: 0 }}>{tools.length} {t(ui.skillsStrip.toolsCounting, lang)}</p>
      </div>
      <p data-reveal="up" className="font-hand" style={{ color: 'var(--c-accent)', fontSize: '1.5rem', marginTop: '0.5rem', transform: 'rotate(-1.5deg)', display: 'inline-block' }}>
        {t(ui.skillsStrip.dragHint, lang)}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
        {skillGroups.map((g) => (
          <span
            key={g.id}
            className="font-mono"
            style={{ border: '1px solid var(--c-line)', borderRadius: 999, padding: '0.3rem 0.75rem', fontSize: '0.8rem', color: 'var(--c-muted)' }}
          >
            {t(g.title, lang)} · {g.techs.length} {t(ui.skillsStrip.toolCount, lang)}
          </span>
        ))}
      </div>

      <div className="tools-strip-wrap" style={{ position: 'relative', marginTop: '2rem' }}>
        {/* Diagonal spotlight cone from above the section, like the mockup:
            narrow at the top, wide at the bottom, pooled on the active card. */}
        <div className="tools-beam" aria-hidden="true" />
        <span className="tools-beam__sparkle" aria-hidden="true" style={{ top: '-5.5rem', left: 'calc(50% + 6rem)' }}><Sparkle size={20} /></span>
        <span className="tools-beam__sparkle" aria-hidden="true" style={{ top: '-3.5rem', left: 'calc(50% - 9rem)', animationDelay: '0.8s' }}><Sparkle size={14} color="#FF7A1A" /></span>
        {/* Cartoon glove hand + "drag me" doodle, hovering over the active
            card (which is always centered in the strip). */}
        <div className="tools-hand" aria-hidden="true" style={{ left: 'calc(50% - clamp(8rem, 15vw, 10rem))', top: '-1.5rem' }}>
          <GrabHand size={80} />
          <span className="font-hand" style={{ color: 'var(--c-cream)', fontSize: '1.25rem', transform: 'rotate(-6deg)', display: 'inline-block', marginLeft: '-0.5rem', marginTop: '0.4rem', whiteSpace: 'nowrap' }}>
            {t(ui.skillsStrip.dragMe, lang)}
          </span>
        </div>
        <div
          ref={stripRef}
          className={`tools-strip${dragging ? ' tools-strip--dragging' : ''}`}
          role="region"
          aria-label={t(ui.sections.skills, lang)}
          /* Phase 11c: do NOT put data-lenis-prevent here. It looks like
             the right call (Finder/AllProjects use it), but the global
             rule `.lenis [data-lenis-prevent] { overscroll-behavior:
             contain; }` then applies to the strip — and since the strip
             cannot scroll vertically (overflow-y hidden), a vertical
             swipe starting on it has nowhere to chain to: the page
             never scrolls. Verified by probe: with the attribute the
             swipe fires zero scroll events; without it the page scrolls
             7487 -> 7864. Lenis already leaves the strip alone on its
             own (native path), so no attribute is needed. */
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onDragStart={(e) => e.preventDefault()}
        >
          <ul className="tools-strip__list">
            {tools.map((tech, i) => {
              const n = countProjects(tech);
              const isActive = i === spot;
              return (
                <li
                  key={tech}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className={`tools-card${isActive ? ' tools-card--active' : ''}`}
                  tabIndex={0}
                  aria-current={isActive || undefined}
                  onClick={() => onCardActivate(i)}
                  onFocus={() => onCardActivate(i)}
                >
                  {isActive && (
                    <span className="tools-card__badge" aria-hidden="true">
                      <StarburstBadge size={92} line1={t(ui.skillsStrip.spotlightBadge, lang)} line2="" fontSize={13} />
                    </span>
                  )}
                  <TechIcon tech={tech} light size={56} />
                  <span className="font-chunky tools-card__name">{tech}</span>
                  <span className="tools-card__count">{isActive ? `— ${n} ${countWord(n)} —` : `${n} ${countWord(n)}`}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <button
          type="button"
          className="tools-strip__arrow tools-strip__arrow--prev"
          aria-label={t(ui.skillsStrip.prevTool, lang)}
          onClick={() => stepSpot(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="tools-strip__arrow tools-strip__arrow--next"
          aria-label={t(ui.skillsStrip.nextTool, lang)}
          onClick={() => stepSpot(1)}
        >
          ›
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', marginTop: '1.25rem' }}>
        <button
          type="button"
          className="btn-chunky-ghost"
          data-testid="sweep-toggle"
          aria-pressed={manualPaused}
          onClick={() => setManualPaused((p) => !p)}
        >
          {manualPaused ? `▶ ${t(ui.skillsStrip.resumeSweep, lang)}` : `⏸ ${t(ui.skillsStrip.sweeping, lang)}`}
        </button>
        <p style={{ margin: 0, lineHeight: 1.35 }}>
          <span className="font-mono" style={{ display: 'block', color: 'var(--c-muted)', fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {t(ui.skillsStrip.sweepLabel, lang)}
          </span>
          <span className="font-mono" data-testid="spotlight-label" style={{ color: 'var(--c-accent)', fontSize: '0.9rem' }}>
            ★ {active} {t(ui.skillsStrip.spotlight, lang)}
          </span>
        </p>
        <div className="tools-progress-wrap">
          <span className="tools-progress__label" style={{ left: `${labelPct}%` }}>{active}</span>
          <div className="tools-progress" role="progressbar" aria-valuenow={spot + 1} aria-valuemin={1} aria-valuemax={tools.length} aria-label={t(ui.sections.skills, lang)}>
            <div className="tools-progress__fill" style={{ width: `${pct}%` }} />
            <span className="tools-progress__knob" style={{ left: `${pct}%` }} aria-hidden="true" />
          </div>
          <div className="tools-progress__ends" aria-hidden="true"><span>START</span><span>END</span></div>
        </div>
        <span className="font-mono" data-testid="spotlight-position" style={{ color: 'var(--c-muted)', fontSize: '0.85rem', fontVariantNumeric: 'tabular-nums' }}>
          {spot + 1} / {tools.length}
        </span>
      </div>
    </section>
  );
}
