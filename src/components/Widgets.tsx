'use client';
import { useEffect, useState } from 'react';
import { hero, site, t, ui } from '@/data/site';
import { useLang } from './LangContext';

type CardKey = 'clock' | 'memo' | 'now';

function useHiddenCards() {
  const [hidden, setHidden] = useState<CardKey[]>([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('portfolio-widgets') || '[]') as CardKey[];
      setHidden(Array.isArray(saved) ? saved : []);
    } catch {
      /* ignore */
    }
  }, []);
  const hide = (k: CardKey) => {
    setHidden((prev) => {
      const next = [...prev, k];
      try {
        localStorage.setItem('portfolio-widgets', JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };
  return { hidden, hide };
}

function ClockCard() {
  const { lang } = useLang();
  const [now, setNow] = useState<Date | null>(null);
  const [digital, setDigital] = useState(false);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  if (!now) {
    return (
      <div
        aria-label={t(ui.widgets.clock, lang)}
        style={{ background: 'var(--c-bg2)', border: '2px solid var(--c-line)', borderRadius: 20, padding: '1.25rem', width: '100%', minHeight: 44 }}
      >
        <span className="mono-label">{t(ui.widgets.clock, lang)} · WIB</span>
        <span className="font-mono" style={{ display: 'block', fontSize: '2rem', marginTop: '0.75rem' }}>--:--:--</span>
      </div>
    );
  }
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const h = get('hour') % 12;
  const m = get('minute');
  const s = get('second');
  const hourAngle = (h + m / 60) * 30;
  const minAngle = (m + s / 60) * 6;
  const secAngle = s * 6;
  return (
    <button
      type="button"
      onClick={() => setDigital((v) => !v)}
      aria-label={`${t(ui.widgets.clock, lang)} ${fmt.format(now)}`}
      className="text-left"
      style={{ background: 'var(--c-bg2)', border: '2px solid var(--c-line)', borderRadius: 20, padding: '1.25rem', width: '100%', minHeight: 44 }}
    >
      <span className="mono-label">{t(ui.widgets.clock, lang)} · WIB</span>
      {digital ? (
        <span className="font-mono" style={{ display: 'block', fontSize: '2rem', marginTop: '0.75rem', fontVariantNumeric: 'tabular-nums' }}>
          {fmt.format(now)}
        </span>
      ) : (
        <svg viewBox="0 0 100 100" role="img" aria-label={fmt.format(now)} style={{ width: 96, height: 96, marginTop: '0.75rem' }}>
          <circle cx="50" cy="50" r="46" fill="none" stroke="var(--c-line)" strokeWidth="2" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={50 + Math.sin(a) * 40}
                y1={50 - Math.cos(a) * 40}
                x2={50 + Math.sin(a) * 44}
                y2={50 - Math.cos(a) * 44}
                stroke="var(--c-muted)"
                strokeWidth="2"
              />
            );
          })}
          <line x1="50" y1="50" x2="50" y2="26" stroke="var(--c-fg)" strokeWidth="3" strokeLinecap="round" transform={`rotate(${hourAngle} 50 50)`} />
          <line x1="50" y1="50" x2="50" y2="16" stroke="var(--c-fg)" strokeWidth="2" strokeLinecap="round" transform={`rotate(${minAngle} 50 50)`} />
          <line x1="50" y1="50" x2="50" y2="14" stroke="var(--c-accent)" strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${secAngle} 50 50)`} />
          <circle cx="50" cy="50" r="3" fill="var(--c-accent)" />
        </svg>
      )}
      <span style={{ display: 'block', color: 'var(--c-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
        {digital ? 'Analog' : 'Digital'}
      </span>
    </button>
  );
}

export function Widgets() {
  const { lang } = useLang();
  const { hidden, hide } = useHiddenCards();
  const memo = t(hero.memo, lang);
  const cards: { key: CardKey; body: React.ReactNode }[] = [
    { key: 'clock', body: <ClockCard /> },
    {
      key: 'memo',
      body: (
        <div style={{ background: 'var(--c-accent)', color: 'var(--c-bg)', borderRadius: 20, padding: '1.25rem', height: '100%' }}>
          <span className="mono-label" style={{ color: 'var(--c-bg)' }}>
            {t(ui.widgets.memo, lang)}
          </span>
          <p style={{ fontWeight: 600, marginTop: '0.75rem', lineHeight: 1.5 }}>{memo}</p>
          <p className="font-mono" style={{ fontSize: '0.75rem', marginTop: '0.75rem' }}>
            {t(ui.widgets.memoSync, lang)} · {memo.length} {lang === 'id' ? 'karakter' : 'chars'}
          </p>
        </div>
      ),
    },
    {
      key: 'now',
      body: (
        <div style={{ background: 'var(--c-bg2)', border: '2px solid var(--c-line)', borderRadius: 20, padding: '1.25rem', height: '100%' }}>
          <span className="mono-label">{t(ui.widgets.now, lang)}</span>
          <p className="font-chunky" style={{ fontWeight: 800, fontSize: '1.5rem', marginTop: '0.75rem' }}>AGIT</p>
          <p style={{ color: 'var(--c-muted)', marginTop: '0.25rem' }}>
            {site.role} · {lang === 'id' ? 'sejak Apr 2026' : 'since Apr 2026'}
          </p>
          <p style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--c-muted)' }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--c-accent)', display: 'inline-block' }} />
            {site.location}
          </p>
        </div>
      ),
    },
  ];
  const visible = cards.filter((c) => !hidden.includes(c.key));
  if (visible.length === 0) return null;
  return (
    <section aria-label={lang === 'id' ? 'Widget' : 'Widgets'} className="wrap" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="grid gap-4 md:grid-cols-3">
        {visible.map((c) => (
          <div key={c.key} style={{ position: 'relative' }}>
            {c.body}
            <button
              type="button"
              onClick={() => hide(c.key)}
              aria-label={lang === 'id' ? 'Sembunyikan kartu' : 'Hide card'}
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'rgb(10 25 48 / 0.7)',
                color: 'var(--c-fg)',
                fontSize: '1rem',
                lineHeight: 1,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
