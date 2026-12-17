'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { hero, site, t, ui } from '@/data/site';
import { prefersReducedMotion } from '@/engine/env';
import { useLang } from './LangContext';

// Network-nodes graphic, drawn after the real AGIT lanyard: maroon + orange
// dots joined by thin grey lines. Procedural SVG, fixed coordinates so the
// net looks identical on every render (viewBox 320x280 = middle zone size).
const NODES: Array<{ x: number; y: number; r: number; c: string }> = [
  { x: 18, y: 30, r: 3, c: '#7A1E2B' },
  { x: 52, y: 14, r: 2.5, c: '#7A1E2B' },
  { x: 88, y: 44, r: 5.5, c: '#E8721C' },
  { x: 120, y: 22, r: 2.5, c: '#7A1E2B' },
  { x: 150, y: 48, r: 3, c: '#7A1E2B' },
  { x: 30, y: 78, r: 2.5, c: '#E8721C' },
  { x: 70, y: 92, r: 3, c: '#7A1E2B' },
  { x: 108, y: 74, r: 2.5, c: '#7A1E2B' },
  { x: 140, y: 100, r: 5, c: '#E8721C' },
  { x: 165, y: 70, r: 2.5, c: '#7A1E2B' },
  { x: 20, y: 130, r: 3, c: '#7A1E2B' },
  { x: 58, y: 150, r: 2.5, c: '#E8721C' },
  { x: 96, y: 128, r: 3, c: '#7A1E2B' },
  { x: 130, y: 160, r: 2.5, c: '#7A1E2B' },
  { x: 160, y: 140, r: 3, c: '#E8721C' },
  { x: 40, y: 200, r: 5, c: '#7A1E2B' },
  { x: 84, y: 210, r: 2.5, c: '#7A1E2B' },
  { x: 120, y: 195, r: 3, c: '#E8721C' },
  { x: 150, y: 230, r: 2.5, c: '#7A1E2B' },
  { x: 170, y: 200, r: 2.5, c: '#7A1E2B' },
];

const LINKS: Array<[number, number]> = [
  [0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4],
  [0, 5], [2, 6], [5, 6], [6, 7], [7, 8], [4, 8],
  [8, 9], [6, 10], [7, 11], [10, 11], [11, 12], [8, 12],
  [12, 13], [13, 14], [12, 15], [11, 15], [15, 16], [16, 17],
  [15, 17], [17, 18], [17, 19], [13, 18], [14, 19], [10, 15],
  [5, 10], [1, 3],
];

function AgitNodes() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 280"
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      {LINKS.map(([a, b], i) => (
        <line
          key={i}
          x1={NODES[a].x}
          y1={NODES[a].y}
          x2={NODES[b].x}
          y2={NODES[b].y}
          stroke="#555555"
          strokeWidth={0.9}
          opacity={0.5}
        />
      ))}
      {NODES.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={n.c} />
      ))}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Playable lanyard card physics (transform-only, GSAP).
// The card hangs from a pivot at the strap: drag it anywhere, the strap
// stretches, it swings like a pendulum on release, a fast horizontal flick
// spins it (and flips it to the contact back face), and it sways gently idle.
// ---------------------------------------------------------------------------
const STRAP_REST = 40;
const STRAP_BASE = 120; // strap element height; visual height = scaleY * 120

type CardState = { x: number; y: number; rot: number; tiltY: number; flipY: number; strapH: number };

// Elastic resistance: the further you pull, the heavier it gets (asymptotic).
const resist = (v: number, cap: number) => (cap * v) / (cap + Math.abs(v));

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
      rot: 1.4,
      duration: 2.6,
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
        duration: 1.6, ease: 'elastic.out(1, 0.35)', onUpdate: apply, onComplete: startIdle,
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
    const doFlip = Math.abs(vx) > 1.1;
    const spin = Math.abs(vx) > 0.55 ? Math.max(-720, Math.min(720, vx * 320)) : 0;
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

  return (
    <section id="beranda" className="blueprint-grid relative" aria-labelledby="hero-heading">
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
                  {/* FRONT — white card modelled on Rama's real AGIT lanyard card */}
                  <div
                    data-card-front
                    style={{
                      background: '#ffffff', borderRadius: 10, overflow: 'clip',
                      boxShadow: '0 18px 40px rgb(0 0 0 / 0.45)', color: '#141414',
                      backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
                    }}
                  >
                    {/* Wordmark: "ag" maroon + "it" orange, serif — style homage, not the official logo */}
                    <div style={{ padding: '22px 16px 0', textAlign: 'center' }}>
                      <p
                        aria-label="AGIT"
                        style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 700, fontSize: '2.9rem', lineHeight: 1, letterSpacing: '-0.02em' }}
                      >
                        <span style={{ color: '#7A1E2B' }}>ag</span>
                        <span style={{ color: '#E8721C' }}>it</span>
                      </p>
                      <p style={{ color: '#1D4E9E', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.06em', marginTop: 2 }}>
                        member of <span style={{ letterSpacing: '0.16em' }}>ASTRA</span>
                      </p>
                    </div>
                    {/* Middle zone: network nodes behind, portrait on the right, orange name block bottom-left */}
                    <div style={{ position: 'relative', height: 280, marginTop: 12 }}>
                      <AgitNodes />
                      <Image
                        src={site.photo}
                        alt={`Foto ${site.name}`}
                        width={150}
                        height={150}
                        priority
                        data-critical
                        draggable={false}
                        style={{ position: 'absolute', right: 0, top: 0, width: 140, height: 280, objectFit: 'cover', objectPosition: '50% 0%' }}
                      />
                      <div
                        style={{
                          position: 'absolute', left: 0, bottom: 0, width: '56%',
                          background: '#E8721C', padding: '10px 12px 8px',
                        }}
                      >
                        <p style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.3, letterSpacing: '0.04em' }}>
                          RAMA
                          <br />
                          AUFADHA
                          <br />
                          RISQULLAH
                        </p>
                        <div aria-hidden="true" style={{ height: 4, background: '#7A1E2B', marginTop: 8, marginLeft: -12, marginRight: -12, marginBottom: -8 }} />
                      </div>
                    </div>
                    {/* Bottom strip: maroon / orange, as on the real card */}
                    <div aria-hidden="true" style={{ display: 'flex', height: 6 }}>
                      <div style={{ flex: 2, background: '#7A1E2B' }} />
                      <div style={{ flex: 1, background: '#E8721C' }} />
                    </div>
                  </div>
                  {/* BACK — contact face, shown when the card is flipped (CV content only) */}
                  <div
                    data-card-back
                    style={{
                      position: 'absolute', inset: 0, background: '#ffffff', borderRadius: 10,
                      overflow: 'clip', boxShadow: '0 18px 40px rgb(0 0 0 / 0.45)', color: '#141414',
                      backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)', display: 'flex', flexDirection: 'column',
                    }}
                  >
                    <div style={{ padding: '30px 20px 0', textAlign: 'center' }}>
                      <p
                        aria-label="AGIT"
                        style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 700, fontSize: '1.7rem', lineHeight: 1, letterSpacing: '-0.02em', margin: 0 }}
                      >
                        <span style={{ color: '#7A1E2B' }}>ag</span>
                        <span style={{ color: '#E8721C' }}>it</span>
                      </p>
                      <p style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: 12 }}>{site.name}</p>
                      <p style={{ color: '#555555', fontSize: '0.9rem', marginTop: 2 }}>{t(hero.idCard.role, lang)}</p>
                    </div>
                    <div style={{ padding: '16px 20px 0', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                      <div>
                        <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: '#888888', fontWeight: 700 }}>EMAIL</p>
                        <a href={`mailto:${site.email}`} style={{ color: '#1D4E9E', fontWeight: 600, wordBreak: 'break-all' }}>{site.email}</a>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: '#888888', fontWeight: 700 }}>TELEPON</p>
                        <a href={site.phoneHref} style={{ color: '#1D4E9E', fontWeight: 600 }}>{site.phone}</a>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: '#888888', fontWeight: 700 }}>LINKEDIN</p>
                        <a href={site.linkedin} target="_blank" rel="noreferrer" style={{ color: '#1D4E9E', fontWeight: 600, wordBreak: 'break-all' }}>{site.linkedinLabel}</a>
                      </div>
                    </div>
                    <p style={{ marginTop: 'auto', padding: '0 20px 14px', textAlign: 'center', color: '#555555', fontSize: '0.85rem' }}>
                      {t(hero.idCard.footer, lang)}
                    </p>
                    <div aria-hidden="true" style={{ display: 'flex', height: 6 }}>
                      <div style={{ flex: 2, background: '#7A1E2B' }} />
                      <div style={{ flex: 1, background: '#E8721C' }} />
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
