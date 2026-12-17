'use client';
import { chapters, t, ui } from '@/data/site';
import { useLang } from './LangContext';
import { PlusMark, Sparkle } from './Doodles';

// Monogram initials of the employer names (not new facts).
const MONOGRAM: Record<string, string> = {
  '01': 'AG',
  '02': 'AO',
  '03': 'HE',
  '04': 'SWCU',
};

// Card colour per chapter, following the Fusion 1 mockup.
const VARIANT: Record<string, 'orange' | 'yellow' | 'navy' | 'cream'> = {
  '01': 'orange',
  '02': 'yellow',
  '03': 'navy',
  '04': 'cream',
};

// Which side of the card each chapter sits on (desktop), and which edge its
// numbered node hangs on. Matches the mockup: 2026 right, 2023 right,
// 2021 left, 2016 right; nodes alternate right/left/right/left.
const CARD_SIDE: Record<string, 'left' | 'right'> = {
  '01': 'right',
  '02': 'right',
  '03': 'left',
  '04': 'right',
};
const NODE_SIDE: Record<string, 'left' | 'right'> = {
  '01': 'right',
  '02': 'left',
  '03': 'right',
  '04': 'left',
};
// Node colour alternates yellow / orange, as in the mockup.
const NODE_TONE: Record<string, 'yellow' | 'orange'> = {
  '01': 'yellow',
  '02': 'orange',
  '03': 'yellow',
  '04': 'orange',
};

export function Chapters() {
  const { lang } = useLang();
  return (
    <section id="perjalanan" aria-labelledby="journey-heading" className="relative" style={{ paddingTop: '9vh', paddingBottom: '9vh' }}>
      <div className="wrap">
        <p className="journey__pill" data-reveal="up">{t(ui.sections.timelinePill, lang)}</p>
        <h2 id="journey-heading" data-reveal="up" className="chunky-name" style={{ fontSize: 'var(--t-xl)', marginTop: '1rem' }}>
          {t(ui.sections.journey, lang)}
        </h2>
        <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem', maxWidth: '60ch' }}>
          {t(ui.sections.journeyNote, lang)}
        </p>
        <div className="journey__timeline">
          {/* Winding dashed path (desktop only). The `d` passes through the
              measured node centres (17 Des): 01 (99.8, 10.2), 02 (41.8,
              34.3), 03 (58.2, 62.9), 04 (41.8, 87.1); it is decorative, the
              nodes carry the sequence. */}
          <svg className="journey__path" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 88 0 C 96 4, 100 7, 99.8 10.2 C 100 18, 64 24, 41.8 34.3 C 36 42, 48 56, 58.2 62.9 C 66 70, 48 80, 41.8 87.1 C 38 92, 44 95, 50 98" />
          </svg>
          <span className="journey__rail" aria-hidden="true" />
          <span className="journey__doodle journey__doodle--a" aria-hidden="true">
            <Sparkle size={26} color="#FFD60A" />
          </span>
          <span className="journey__doodle journey__doodle--b" aria-hidden="true">
            <PlusMark size={22} color="#FF7A1A" />
          </span>
          {chapters.map((ch) => (
            <article
              key={ch.no}
              id={`bab-${ch.no}`}
              data-reveal="up"
              className={`journey__card journey__card--${VARIANT[ch.no]}${CARD_SIDE[ch.no] === 'left' ? ' journey__card--left' : ''}`}
            >
              <span className={`journey__node journey__node--${NODE_SIDE[ch.no]} journey__node--${NODE_TONE[ch.no]}`} aria-hidden="true">
                {ch.no}
              </span>
              <div className="journey__head">
                <p aria-hidden="true" className="font-chunky journey__year">{ch.year}</p>
                <div className="journey__who">
                  <span className="journey__logo" aria-hidden="true">{MONOGRAM[ch.no]}</span>
                  <div style={{ minWidth: 0 }}>
                    <h3 className="font-chunky journey__employer">{t(ch.employer, lang)}</h3>
                    <p className="journey__role">{t(ch.title, lang)}</p>
                  </div>
                </div>
              </div>
              <p className="journey__statement">{t(ch.statement, lang)}</p>
              <div className="journey__foot">
                {ch.badge && <span className="journey__badge">{t(ch.badge, lang)}</span>}
                <ul className="journey__chips">
                  {ch.chips.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <p className="journey__range">{t(ch.range, lang)}</p>
            </article>
          ))}
          <p className="journey__continues" data-reveal="up">
            <span aria-hidden="true">✦ </span>
            {t(ui.sections.journeyContinues, lang)}
            <span aria-hidden="true"> →</span>
          </p>
        </div>
      </div>
    </section>
  );
}
