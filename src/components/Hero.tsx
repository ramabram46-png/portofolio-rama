'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { hero, site, t, ui } from '@/data/site';
import { prefersReducedMotion } from '@/engine/env';
import { useLang } from './LangContext';
import { HelloSticker, Sparkle, PlusMark, StarburstBadge, LinkedInIcon, InstagramIcon, MailIcon, SquiggleArrow } from './Doodles';

// ---------------------------------------------------------------------------
// Terminal ID card — Gaya 2 (pilihan Rama, 17 Des 2026).
// A restrained dark zsh window on the same orange lanyard: title bar with
// three dots, one whoami line, portrait + role, AGIT branding, nothing
// invented (no barcode, QR, fake ID number, fake JSON, fake status rows).
// Fusion A (17 Des 2026) restyles the hero around it: chunky orange name,
// cream stickers, starburst badge, chunky intro cards — the card itself and
// its physics are untouched.
// ---------------------------------------------------------------------------
const STRAP_REST = 40;
const STRAP_BASE = 120; // strap element height; visual height = scaleY * 120

type CardState = { x: number; y: number; rot: number; tiltY: number; flipY: number; strapH: number };

// Elastic resistance: the further you pull, the heavier it gets (asymptotic).
const resist = (v: number, cap: number) => (cap * v) / (cap + Math.abs(v));

// Terminal palette (restrained: one green, one yellow, muted greys).
const TERM = {
  bg: '#0B1220',
  bar: '#111A2E',
  line: '#1E2B45',
  fg: '#E6EDF3',
  muted: '#8B9BB4',
  green: '#4ADE80',
  yellow: '#FFD60A',
};
const MONO = "'var(--font-jetbrains)', ui-monospace, 'JetBrains Mono', Menlo, monospace";

// Playable lanyard card physics (transform-only, GSAP), tuned smooth:
// gentle idle sway, calm elastic settle, capped spin so a flick never
// whirls the card wildly. The card hangs from a pivot at the strap: drag
// it anywhere, the strap stretches, it swings like a pendulum on release,
// a fast horizontal flick spins it (and flips it to the contact back face).
export function Hero() {
  const { lang } = useLang();
  const strapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const moverRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const st = useRef<CardState>({ x: 0, y: 0, rot: 0, tiltY: 0, flipY: 0, strapH: STRAP_REST });
  const drag = useRef<null | {
    startX: number;
    startY: number;
    moved: boolean;
    samples: Array<{ x: number; y: number; t: number }>;
  }>(null);
  const reduced = useRef(false);

  // Onboarding tour hint (17 Des 2026, pilihan Rama #3): a small sticker
  // bubble under the Terminal card, shown once per browser to new visitors.
  // Dismissed by the × button, by the first real drag of the card, or by a
  // 12 s timer — after that it never comes back (localStorage). No scroll
  // dismissal: scrolling away and back should not silently kill the hint.
  // Default false until the mount effect reads storage, so SSR and the
  // first paint never flash the hint for a returning visitor.
  const HINT_KEY = 'portfolio-tour-hint';
  const [showHint, setShowHint] = useState(false);
  const dismissHint = useCallback(() => {
    setShowHint(false);
    try {
      localStorage.setItem(HINT_KEY, 'seen');
    } catch {
      /* storage unavailable — hint just hides for this visit */
    }
  }, []);
  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(HINT_KEY) === 'seen';
    } catch {
      /* storage unavailable — treat as a new visitor */
    }
    if (!seen) setShowHint(true);
  }, []);
  useEffect(() => {
    if (!showHint) return;
    const id = window.setTimeout(dismissHint, 12000);
    return () => window.clearTimeout(id);
  }, [showHint, dismissHint]);

  // Push the physics state into the DOM (transforms only — no layout thrash).
  const apply = () => {
    const s = st.current;
    if (moverRef.current) {
      gsap.set(moverRef.current, { x: s.x, y: s.y, rotation: s.rot, transformOrigin: '50% 0' });
    }
    if (innerRef.current) gsap.set(innerRef.current, { rotationY: s.flipY + s.tiltY });
    if (strapRef.current) gsap.set(strapRef.current, { scaleY: s.strapH / STRAP_BASE, transformOrigin: '50% 0' });
    if (ringRef.current) gsap.set(ringRef.current, { y: s.strapH - STRAP_REST });
  };

  const startIdle = () => {
    if (reduced.current) return;
    gsap.to(st.current, {
      rot: 1.0,
      duration: 3.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      onUpdate: apply,
    });
  };

  // Spring back to the hanging rest pose; always snap flipY to 0/180 so the
  // card never rests half-flipped (e.g. grabbed mid-flip).
  const settle = (elastic: boolean) => {
    const s = st.current;
    const flipTarget = Math.round(s.flipY / 180) * 180;
    if (elastic && !reduced.current) {
      gsap.to(s, {
        x: 0, y: 0, rot: 0, tiltY: 0, strapH: STRAP_REST, flipY: flipTarget,
        duration: 1.4, ease: 'elastic.out(1, 0.5)', onUpdate: apply, onComplete: startIdle,
      });
    } else {
      gsap.to(s, {
        x: 0, y: 0, rot: 0, tiltY: 0, strapH: STRAP_REST, flipY: flipTarget,
        duration: 0.4, ease: 'power2.out', onUpdate: apply, onComplete: startIdle,
      });
    }
  };

  useEffect(() => {
    reduced.current = prefersReducedMotion();
    apply();
    startIdle();
    return () => {
      gsap.killTweensOf(st.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gsap.killTweensOf(st.current);
    drag.current = {
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      samples: [{ x: e.clientX, y: e.clientY, t: performance.now() }],
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    const wasMoved = d.moved;
    if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true;
    // First real drag of the card dismisses the onboarding hint.
    if (d.moved && !wasMoved) dismissHint();
    d.samples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    if (d.samples.length > 8) d.samples.shift();
    const s = st.current;
    const rx = resist(dx, 200);
    const ry = resist(dy, dy >= 0 ? 150 : 60);
    s.x = rx;
    s.y = ry;
    s.rot = Math.max(-16, Math.min(16, rx * 0.09));
    s.tiltY = Math.max(-16, Math.min(16, rx * 0.08));
    s.strapH = Math.max(20, Math.min(130, STRAP_REST + ry));
    apply();
  };

  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const s = st.current;
    if (!d.moved || reduced.current) {
      settle(false);
      return;
    }
    // Release velocity from the last ~120ms of movement.
    const now = performance.now();
    const recent = d.samples.filter((p) => now - p.t <= 120);
    const first = recent[0] ?? d.samples[0];
    const last = recent[recent.length - 1] ?? d.samples[d.samples.length - 1];
    const dt = Math.max(1, last.t - first.t);
    const vx = (last.x - first.x) / dt; // px per ms
    const doFlip = Math.abs(vx) > 1.2;
    const spin = Math.abs(vx) > 0.55 ? Math.max(-360, Math.min(360, vx * 220)) : 0;
    if (doFlip) {
      gsap.to(s, { flipY: s.flipY + 180, duration: 0.9, ease: 'power2.inOut', onUpdate: apply });
    }
    if (spin !== 0) {
      gsap.to(s, {
        rot: s.rot + spin, tiltY: 0, duration: 0.9, ease: 'power3.out',
        onUpdate: apply, onComplete: () => settle(true),
      });
    } else {
      settle(true);
    }
  };

  // Yellow corner brackets around the portrait (pure CSS, no image).
  const bracket = (pos: React.CSSProperties) => (
    <span
      aria-hidden="true"
      style={{
        position: 'absolute', width: 14, height: 14,
        borderColor: TERM.yellow, borderStyle: 'solid', borderWidth: 0, ...pos,
      }}
    />
  );

  const titleBar = (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px',
        background: TERM.bar, borderBottom: `1px solid ${TERM.line}`,
      }}
    >
      <span aria-hidden="true" style={{ width: 11, height: 11, borderRadius: '50%', background: '#FF5F57' }} />
      <span aria-hidden="true" style={{ width: 11, height: 11, borderRadius: '50%', background: '#FEBC2E' }} />
      <span aria-hidden="true" style={{ width: 11, height: 11, borderRadius: '50%', background: '#28C840' }} />
      <span style={{ flex: 1 }} aria-hidden="true" />
      <span style={{ fontFamily: MONO, fontSize: '0.78rem', color: TERM.muted }}>
        zsh — employee_id
      </span>
    </div>
  );

  // Fusion A: the name is three chunky lines (Rama / Aufadha / Risqullah).
  const nameLines = [...hero.nameLines[0].split(' '), hero.nameLines[1]];
  // Real stack chips for the Tools intro card — from the real skill groups,
  // never the mockup's invented PostgreSQL.
  const toolChips = ['React', '.NET', 'Flutter', 'TypeScript'];

  return (
    <section id="beranda" className="blueprint-grid relative" aria-labelledby="hero-heading" style={{ overflow: 'clip' }}>
      <style>{`@keyframes term-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } } .term-cursor { display: inline-block; width: 9px; height: 1.05em; background: ${TERM.yellow}; vertical-align: text-bottom; animation: term-blink 1.1s steps(1) infinite; } @media (prefers-reduced-motion: reduce) { .term-cursor { animation: none; } }`}</style>
      <div className="wrap grid gap-10 pt-14 pb-10 md:grid-cols-12 md:items-center md:pt-20 md:pb-14">
        <div className="relative md:col-span-7">
          {/* Doodles around the name (desktop only, decorative). */}
          <div aria-hidden="true" className="pointer-events-none absolute hidden lg:block" style={{ top: -8, right: 24 }}>
            <Sparkle size={26} />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute hidden lg:block" style={{ top: 120, right: -6 }}>
            <PlusMark size={20} color="#FF7A1A" />
          </div>
          <div data-reveal="fade" data-intro>
            <HelloSticker size={1.15} />
          </div>
          <h1
            id="hero-heading"
            data-reveal="up"
            data-intro
            className="chunky-name"
            style={{ fontSize: 'clamp(3.1rem, 1rem + 8.5vw, 6.9rem)', marginTop: '1.1rem' }}
          >
            {nameLines.map((line) => (
              <span key={line} style={{ display: 'block' }}>
                {line}
              </span>
            ))}
          </h1>
          <p data-reveal="up" data-intro data-delay="0.1" style={{ marginTop: '1.5rem' }}>
            <span
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: 'var(--c-pill)', color: '#FFF3D6',
                border: '2px dashed rgb(255 243 214 / 0.65)', borderRadius: 999,
                padding: '0.55rem 1.1rem', fontFamily: 'var(--f-chunky)', fontWeight: 700,
                fontSize: '1.05rem', lineHeight: 1.2,
              }}
            >
              <span aria-hidden="true" style={{ color: 'var(--c-accent)' }}>✦</span>
              {t(hero.role, lang)} @ AGIT
            </span>
          </p>
          <p data-reveal="up" data-intro data-delay="0.2" style={{ maxWidth: '52ch', marginTop: '1.25rem', color: 'var(--c-muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            {t(hero.intro, lang)}
          </p>
          <div data-reveal="up" data-intro data-delay="0.3" className="flex flex-wrap gap-3" style={{ marginTop: '2rem' }}>
            <a href="#proyek" className="btn-chunky" data-magnetic="0.2" data-no-transition>
              {t(ui.nav.viewWork, lang)}
              <span aria-hidden="true">→</span>
            </a>
            <a href={site.cvPdf} download className="btn-chunky-ghost" data-no-transition>
              {t(ui.nav.downloadCv, lang)}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div data-reveal="up" data-intro data-delay="0.4" className="flex flex-wrap items-center gap-3" style={{ marginTop: '1.75rem' }}>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="https://instagram.com/rama.aufadha" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={`mailto:${site.email}`} className="social-btn" aria-label="Email">
              <MailIcon />
            </a>
            <span aria-hidden="true" style={{ width: 1, height: 24, background: 'var(--c-line)', marginInline: '0.25rem' }} />
            <span style={{ color: 'var(--c-muted)', fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--c-accent)', display: 'inline-block' }} />
              {lang === 'id' ? 'Berbasis di Indonesia' : 'Based in Indonesia'}
            </span>
          </div>
        </div>
        <div className="relative md:col-span-5" data-reveal="scale" data-intro data-delay="0.2">
          <div className="id-card mx-auto" data-id-card style={{ maxWidth: 330, position: 'relative' }}>
            {/* Sticker on the card (Fusion A): starburst badge only — the
                mini "Hello, I'm" sticker that sat above the top-left corner
                was removed 17 Dec 2026 at Rama's word (it overlapped the
                title bar). The big "Hello, I'm" sticker by the hero name
                stays. pointer-events none so stickers never block dragging
                the card. */}
            <div aria-hidden="true" className="pointer-events-none absolute" style={{ top: -22, right: -18, zIndex: 3, rotate: '10deg' }}>
              <StarburstBadge size={92} />
            </div>
            {/* Lanyard strap (stretches visually when the card is pulled down) */}
            <div
              ref={strapRef}
              aria-hidden="true"
              style={{
                position: 'absolute', top: 0, left: '50%', marginLeft: -8, width: 16, height: STRAP_BASE,
                background: 'linear-gradient(180deg, #F07D22, #DD650F)', borderRadius: '3px 3px 0 0',
                transform: 'scaleY(0.3333)', transformOrigin: '50% 0',
              }}
            />
            {/* Metal ring where the strap meets the card */}
            <div
              ref={ringRef}
              aria-hidden="true"
              style={{
                position: 'absolute', top: STRAP_REST - 22, left: '50%', marginLeft: -12, width: 24, height: 24,
                border: '3px solid #C7CCD4', borderRadius: '50%', background: '#E8EAED', zIndex: 2,
              }}
            />
            {/* The moving assembly: hangs from the ring, draggable */}
            <div
              ref={moverRef}
              data-mover
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              style={{
                marginTop: STRAP_REST - 11, touchAction: 'none', userSelect: 'none',
                WebkitUserSelect: 'none', cursor: 'grab',
              }}
            >
              <div style={{ perspective: 1200 }}>
                <div ref={innerRef} data-flip-inner style={{ transformStyle: 'preserve-3d', position: 'relative' }}>
                  {/* FRONT — dark terminal window, restrained: real CV data only */}
                  <div
                    data-card-front
                    style={{
                      background: TERM.bg, border: `1px solid ${TERM.line}`, borderRadius: 12,
                      overflow: 'clip', boxShadow: '0 18px 40px rgb(0 0 0 / 0.45)', color: TERM.fg,
                      backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
                      fontFamily: MONO,
                    }}
                  >
                    {titleBar}
                    <div style={{ padding: '16px 16px 14px' }}>
                      {/* whoami */}
                      <p style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>
                        <span style={{ color: TERM.green }}>→</span>
                        <span style={{ color: TERM.muted }}> ~ </span>
                        <span>whoami</span>
                      </p>
                      <p style={{ fontSize: '1.05rem', fontWeight: 600, color: TERM.green, lineHeight: 1.5, marginTop: 2 }}>
                        rama-aufadha-risqullah <span className="term-cursor" aria-hidden="true" />
                      </p>
                      <div aria-hidden="true" style={{ borderTop: `1px dashed ${TERM.line}`, margin: '14px 0' }} />
                      {/* Portrait + role */}
                      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                        <div style={{ position: 'relative', flexShrink: 0 }}>
                          <Image
                            src={site.photo}
                            alt={`Foto ${site.name}`}
                            width={150}
                            height={150}
                            priority
                            data-critical
                            draggable={false}
                            style={{ width: 104, height: 132, objectFit: 'cover', objectPosition: '50% 0%', display: 'block', borderRadius: 2, border: `1px solid ${TERM.line}` }}
                          />
                          {bracket({ top: -5, left: -5, borderTopWidth: 2, borderLeftWidth: 2 })}
                          {bracket({ top: -5, right: -5, borderTopWidth: 2, borderRightWidth: 2 })}
                          {bracket({ bottom: -5, left: -5, borderBottomWidth: 2, borderLeftWidth: 2 })}
                          {bracket({ bottom: -5, right: -5, borderBottomWidth: 2, borderRightWidth: 2 })}
                        </div>
                        <div style={{ minWidth: 0, paddingTop: 2 }}>
                          <p style={{ fontSize: '0.78rem', color: TERM.muted }}>// role</p>
                          <p style={{ fontSize: '1.22rem', fontWeight: 700, color: TERM.yellow, lineHeight: 1.3, marginTop: 4 }}>
                            Fullstack
                            <br />
                            Engineer
                          </p>
                          <p style={{ fontSize: '0.85rem', marginTop: 10 }}>
                            <span style={{ color: TERM.yellow }}>[ ]</span>{' '}
                            <span style={{ fontWeight: 700 }}>AGIT</span>{' '}
                            <span style={{ color: TERM.muted }}>· since 2026</span>
                          </p>
                        </div>
                      </div>
                      {/* Two quiet fact lines — real CV data only */}
                      <div style={{ marginTop: 16, fontSize: '0.82rem', lineHeight: 1.9 }}>
                        <p>
                          <span style={{ color: TERM.muted }}>location&nbsp;&nbsp;</span>
                          {site.location}
                        </p>
                        <p>
                          <span style={{ color: TERM.muted }}>stack&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                          {t(hero.facts[1].value, lang)}
                        </p>
                      </div>
                    </div>
                    {/* Footer: AGIT branding, nothing else */}
                    <div
                      style={{
                        borderTop: `1px solid ${TERM.line}`, padding: '10px 16px',
                        display: 'flex', alignItems: 'baseline', gap: 8,
                      }}
                    >
                      <span style={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '0.08em' }}>AGIT</span>
                      <span style={{ fontSize: '0.72rem', color: TERM.muted, letterSpacing: '0.14em' }}>EMPLOYEE ID</span>
                    </div>
                  </div>
                  {/* BACK — contact face, dark terminal, CV content only */}
                  <div
                    data-card-back
                    style={{
                      position: 'absolute', inset: 0, background: TERM.bg, border: `1px solid ${TERM.line}`,
                      borderRadius: 12, overflow: 'clip', boxShadow: '0 18px 40px rgb(0 0 0 / 0.45)',
                      color: TERM.fg, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)', display: 'flex', flexDirection: 'column', fontFamily: MONO,
                    }}
                  >
                    {titleBar}
                    <div style={{ padding: '18px 16px 0' }}>
                      <p style={{ fontWeight: 700, fontSize: '1.05rem' }}>{site.name}</p>
                      <p style={{ color: TERM.muted, fontSize: '0.88rem', marginTop: 2 }}>{t(hero.idCard.role, lang)}</p>
                      <div aria-hidden="true" style={{ borderTop: `1px dashed ${TERM.line}`, margin: '14px 0' }} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.85rem' }}>
                        <div>
                          <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: TERM.muted, fontWeight: 700 }}>EMAIL</p>
                          <a href={`mailto:${site.email}`} style={{ color: TERM.green, fontWeight: 600, wordBreak: 'break-all' }}>{site.email}</a>
                        </div>
                        <div>
                          <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: TERM.muted, fontWeight: 700 }}>TELEPON</p>
                          <a href={site.phoneHref} style={{ color: TERM.green, fontWeight: 600 }}>{site.phone}</a>
                        </div>
                        <div>
                          <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: TERM.muted, fontWeight: 700 }}>LINKEDIN</p>
                          <a href={site.linkedin} target="_blank" rel="noreferrer" style={{ color: TERM.green, fontWeight: 600, wordBreak: 'break-all' }}>{site.linkedinLabel}</a>
                        </div>
                      </div>
                    </div>
                    <p style={{ marginTop: 'auto', padding: '0 16px 12px', textAlign: 'center', color: TERM.muted, fontSize: '0.82rem' }}>
                      {t(hero.idCard.footer, lang)}
                    </p>
                    <div style={{ borderTop: `1px solid ${TERM.line}`, padding: '10px 16px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '0.08em' }}>AGIT</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Caption under the card: role + footer, follows the ID/EN toggle */}
              <p style={{ textAlign: 'center', color: 'var(--c-muted)', fontSize: '0.9rem', marginTop: '0.9rem' }}>
                {t(hero.idCard.role, lang)} · {t(hero.idCard.footer, lang)}
              </p>
              <p style={{ textAlign: 'center', color: 'var(--c-muted)', fontSize: '0.78rem', marginTop: '0.35rem', opacity: 0.8 }}>
                {t(hero.idCard.hint, lang)}
              </p>
            </div>
          </div>
          {/* Onboarding tour hint (17 Des 2026, pilihan Rama #3): one-time
              sticker bubble under the card, arrow pointing up at it.
              Absolutely positioned so it never shifts the hero layout — it
              lives in the grid's bottom padding on mobile and in the empty
              space under the vertically centered card column on desktop.
              The ×, the first card drag, or a 12 s timer dismisses it;
              localStorage keeps it gone on later visits. */}
          {showHint && (
            <div className="tour-hint" role="status">
              <span className="tour-hint__arrow" aria-hidden="true">
                <SquiggleArrow width={34} height={22} color="#FFD60A" style={{ transform: 'rotate(180deg)' }} />
              </span>
              <div className="tour-hint__bubble">
                <button
                  type="button"
                  className="tour-hint__close"
                  onClick={dismissHint}
                  aria-label={t(hero.tourHint.close, lang)}
                >
                  ×
                </button>
                <p className="font-hand tour-hint__title">{t(hero.tourHint.title, lang)}</p>
                <p className="tour-hint__sub">{t(hero.tourHint.sub, lang)}</p>
              </div>
            </div>
          )}
          {/* (The "that's me!" note was tried here and removed: at this width
              it always collides with the card or its caption. The hero keeps
              the big "Hello, I'm" sticker by the name, the starburst,
              sparkles and plus marks as its doodles.) */}
        </div>
      </div>

      {/* Chunky intro cards (Fusion A): links into the real sections — the
          Work card is only an intro link; the Finder below stays the Work
          section itself. */}
      <div className="wrap" style={{ paddingBottom: '3.5rem' }}>
        <div className="grid gap-4 md:grid-cols-3">
          <a href="#perjalanan" data-no-transition data-reveal="up" className="hero-card" style={{ background: 'var(--c-orange)', color: '#160B02' }}>
            <span className="hero-card__icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M15.5 8.5l-2 5-5 2 2-5z" />
              </svg>
            </span>
            <span className="font-chunky" style={{ fontWeight: 800, fontSize: '1.6rem', lineHeight: 1.05 }}>{t(ui.heroCards.journey.title, lang)}</span>
            <span style={{ fontSize: '0.98rem', lineHeight: 1.5, opacity: 0.85 }}>{t(ui.heroCards.journey.text, lang)}</span>
            <span className="hero-card__cta">{t(ui.heroCards.journey.cta, lang)} <span aria-hidden="true">→</span></span>
          </a>
          <a href="#proyek" data-no-transition data-reveal="up" data-delay="0.1" className="hero-card" style={{ background: 'var(--c-accent)', color: '#160B02' }}>
            <span className="hero-card__icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2.5" y="7.5" width="19" height="13" rx="2.5" />
                <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M2.5 12.5h19" />
              </svg>
            </span>
            <span className="font-chunky" style={{ fontWeight: 800, fontSize: '1.6rem', lineHeight: 1.05 }}>{t(ui.heroCards.work.title, lang)}</span>
            <span style={{ fontSize: '0.98rem', lineHeight: 1.5, opacity: 0.85 }}>{t(ui.heroCards.work.text, lang)}</span>
            <span className="hero-card__cta">{t(ui.heroCards.work.cta, lang)} <span aria-hidden="true">→</span></span>
          </a>
          <a href="#keahlian" data-no-transition data-reveal="up" data-delay="0.2" className="hero-card hero-card--navy" style={{ background: 'var(--c-bg2)', color: 'var(--c-fg)', borderColor: 'var(--c-accent)' }}>
            <span className="hero-card__icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </span>
            <span className="font-chunky" style={{ fontWeight: 800, fontSize: '1.6rem', lineHeight: 1.05 }}>{t(ui.heroCards.tools.title, lang)}</span>
            <span style={{ fontSize: '0.98rem', lineHeight: 1.5, color: 'var(--c-muted)' }}>{t(ui.heroCards.tools.text, lang)}</span>
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {toolChips.map((chip) => (
                <span key={chip} className="font-mono" style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem', borderRadius: 999, border: '1px solid var(--c-line)', background: 'rgb(10 25 48 / 0.7)' }}>{chip}</span>
              ))}
            </span>
            <span className="hero-card__cta">{t(ui.heroCards.tools.cta, lang)} <span aria-hidden="true">→</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
