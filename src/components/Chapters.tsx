'use client';
import { chapters, t, ui } from '@/data/site';
import { useLang } from './LangContext';
import { PlusMark, Sparkle } from './Doodles';
import { JourneyArt } from './JourneyArt';

// Monogram initials of the employer names (not new facts).
// Keyed by chapter number, which now runs chronologically (01 = 2016).
const MONOGRAM: Record<string, string> = {
  '01': 'SWCU',
  '02': 'HE',
  '03': 'AO',
  '04': 'AG',
};

// Card colour per chapter, following the Fusion 1 mockup — the colour stays
// with the year, not the position: 2016 cream, 2021 navy, 2023 yellow,
// 2026 orange.
const VARIANT: Record<string, 'orange' | 'yellow' | 'navy' | 'cream'> = {
  '01': 'cream',
  '02': 'navy',
  '03': 'yellow',
  '04': 'orange',
};

// Which side of the card each chapter sits on (desktop), and which edge its
// numbered node hangs on. Matches the mockup layout by row: 2016 right,
// 2021 right, 2023 left, 2026 right; nodes alternate right/left/right/left.
// Cards are 5 of 12 columns (1/6 left, 8/13 right) so a free middle
// channel stays open for the winding path, and staggered rows never
// collide horizontally.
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
        <div className="journey__timeline">
          {/* Winding dashed path (desktop only). The `d` passes through the
              measured node centres (18 Des, after the 5-col + explicit-row
              fix): 01 (99.8, 12.2), 02 (58.5, 38.6), 03 (41.5, 60.3),
              04 (58.5, 83.4). It snakes down the free middle channel
              (x 41.7–58.3%) between the 5-column cards, so it stays visible
              instead of hiding behind them. */}
          <svg className="journey__path" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 96 0 C 99 4, 100 8, 99.8 12.2 C 100 20, 92 25, 84 28 C 72 32, 64 35, 58.5 38.6 C 50 44, 44 50, 41.5 60.3 C 50 66, 56 74, 58.5 83.4 C 54 89, 48 93, 50 99" />
          </svg>
          <span className="journey__rail" aria-hidden="true" />
          <span className="journey__doodle journey__doodle--a" aria-hidden="true">
            <Sparkle size={26} color="#FFD60A" />
          </span>
          <span className="journey__doodle journey__doodle--b" aria-hidden="true">
            <PlusMark size={22} color="#FF7A1A" />
          </span>
          <span className="journey__doodle journey__doodle--c" aria-hidden="true">
            <svg width="128" height="84" viewBox="0 0 128 84" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="122" height="78" rx="12" fill="#FFF3D6" stroke="#160B02" strokeWidth="2.5" />
              <rect x="3" y="3" width="122" height="20" rx="10" fill="#0B1220" />
              <circle cx="16" cy="13" r="3.5" fill="#FF5F57" />
              <circle cx="28" cy="13" r="3.5" fill="#FFD60A" />
              <circle cx="40" cy="13" r="3.5" fill="#3ECF6E" />
              <text x="14" y="44" fontFamily="monospace" fontSize="11" fill="#0B1220">&lt;code&gt;</text>
              <text x="14" y="62" fontFamily="monospace" fontSize="11" fill="#0B1220">grow(); ship();</text>
            </svg>
          </span>
          <span className="journey__doodle journey__doodle--d" aria-hidden="true">
            <svg width="46" height="40" viewBox="0 0 46 40" fill="none" stroke="#FF7A1A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 20 L43 3 L28 37 L20 24 Z" />
              <path d="M20 24 L43 3" />
            </svg>
          </span>
          <span className="journey__doodle journey__doodle--e" aria-hidden="true">
            <svg width="40" height="56" viewBox="0 0 40 56" fill="none" aria-hidden="true">
              <path d="M8 54 V4" stroke="#FFF3D6" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M8 6 L36 12 L8 22 Z" fill="#FF7A1A" stroke="#160B02" strokeWidth="2" strokeLinejoin="round" />
              <path d="M19 11 L20.5 14 L24 14 L21 16.2 L22 19.5 L19 17.5 L16 19.5 L17 16.2 L14 14 L17.5 14 Z" fill="#FFF3D6" />
            </svg>
          </span>
          <span className="journey__doodle journey__doodle--f" aria-hidden="true">
            <Sparkle size={20} color="#FF7A1A" />
          </span>
          <span className="journey__doodle journey__doodle--g" aria-hidden="true">
            <PlusMark size={20} color="#FFD60A" />
          </span>
          <span className="journey__code journey__code--a" aria-hidden="true">&lt;div&gt;</span>
          <span className="journey__code journey__code--b" aria-hidden="true">const ship = () =&gt; true;</span>
          <div className="journey__intro">
            <p className="journey__pill" data-reveal="up">{t(ui.sections.timelinePill, lang)}</p>
            <h2 id="journey-heading" data-reveal="up" className="chunky-name" style={{ fontSize: 'var(--t-xl)', marginTop: '1rem' }}>
              {t(ui.sections.journey, lang)}
            </h2>
            <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem', maxWidth: '34ch' }}>
              {t(ui.sections.journeyNote, lang)}
            </p>
          </div>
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
              <div className="journey__body">
                <p className="journey__statement">{t(ch.statement, lang)}</p>
                <span className="journey__art" aria-hidden="true">
                  <JourneyArt no={ch.no} />
                </span>
              </div>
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
