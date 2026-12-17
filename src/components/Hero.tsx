'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { hero, site, t, ui } from '@/data/site';
import { prefersReducedMotion } from '@/engine/env';
import { useLang } from './LangContext';

// ---------------------------------------------------------------------------
// Terminal ID card — Gaya 2 (pilihan Rama, 17 Des 2026).
// A restrained dark zsh window on the same orange lanyard: title bar with
// three dots, one whoami line, portrait + role, AGIT branding, nothing
// invented (no barcode, QR, fake ID number, fake JSON, fake status rows).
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
    if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true;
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

  return (
    <section id="beranda" className="blueprint-grid relative" aria-labelledby="hero-heading">
      <style>{`@keyframes term-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } } .term-cursor { display: inline-block; width: 9px; height: 1.05em; background: ${TERM.yellow}; vertical-align: text-bottom; animation: term-blink 1.1s steps(1) infinite; } @media (prefers-reduced-motion: reduce) { .term-cursor { animation: none; } }`}</style>
      <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:items-center md:py-24">
        <div className="md:col-span-7">
          <p data-reveal="fade" data-intro className="flex items-center gap-2" style={{ color: 'var(--c-muted)', fontSize: '0.95rem' }}>
            <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--c-accent)', display: 'inline-block' }} />
            {t(hero.status, lang)}
          </p>
          <h1
            id="hero-heading"
            data-reveal="up"
            data-intro
            style={{ fontSize: 'var(--t-mega)', lineHeight: 0.95, fontWeight: 800, letterSpacing: '-0.01em', marginTop: '1.5rem' }}
          >
            {hero.nameLines[0]}
            <br />
            {hero.nameLines[1]}
          </h1>
          <p data-reveal="up" data-intro data-delay="0.1" style={{ fontSize: 'var(--t-m)', fontWeight: 600, marginTop: '1.25rem' }}>
            {t(hero.role, lang)}
          </p>
          <p data-reveal="up" data-intro data-delay="0.2" style={{ maxWidth: '52ch', marginTop: '0.75rem', color: 'var(--c-muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            {t(hero.intro, lang)}
          </p>
          <div data-reveal="up" data-intro data-delay="0.3" className="flex flex-wrap gap-3" style={{ marginTop: '2rem' }}>
            <a href={site.cvPdf} download className="btn btn-primary" data-magnetic="0.2">
              {t(ui.nav.downloadCvPdf, lang)}
            </a>
            <a href="#perjalanan" className="btn btn-outline" data-no-transition>
              {t(ui.nav.readJourney, lang)}
            </a>
          </div>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3" style={{ marginTop: '3rem' }}>
            {hero.facts.map((f) => (
              <div key={f.label.id} style={{ borderTop: '1px solid var(--c-line)', paddingTop: '0.75rem' }}>
                <dt className="mono-label">{t(f.label, lang)}</dt>
                <dd style={{ fontWeight: 600, marginTop: '0.25rem' }}>{t(f.value, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-5" data-reveal="scale" data-intro data-delay="0.2">
          <div className="id-card mx-auto" data-id-card style={{ maxWidth: 330, position: 'relative' }}>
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
        </div>
      </div>
    </section>
  );
}
