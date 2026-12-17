'use client';
import Image from 'next/image';
import { hero, site, t, ui } from '@/data/site';
import { useLang } from './LangContext';

export function Hero() {
  const { lang } = useLang();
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
          <div className="id-card mx-auto" data-id-card style={{ maxWidth: 320 }}>
            <div aria-hidden="true" style={{ width: 14, height: 64, margin: '0 auto', background: 'var(--c-blue)', borderRadius: 999 }} />
            <div aria-hidden="true" style={{ width: 34, height: 14, margin: '-4px auto 0', border: '2px solid var(--c-line)', borderRadius: 999, background: 'var(--c-bg2)' }} />
            <div style={{ background: 'var(--c-bg2)', border: '1px solid var(--c-line)', borderRadius: 12, overflow: 'clip' }}>
              <div style={{ padding: '1.5rem 1.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <Image
                  src={site.photo}
                  alt={`Foto ${site.name}`}
                  width={150}
                  height={150}
                  priority
                  data-critical
                  style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 12, border: '1px solid var(--c-line)' }}
                />
                <p style={{ fontWeight: 700, fontSize: '1.15rem', textAlign: 'center' }}>{site.name}</p>
                <p style={{ color: 'var(--c-muted)', fontSize: '0.95rem' }}>{t(hero.idCard.role, lang)}</p>
              </div>
              <p className="mono-label" style={{ background: 'var(--c-accent)', color: 'var(--c-bg)', textAlign: 'center', padding: '0.6rem' }}>
                {t(hero.idCard.footer, lang)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
