'use client';
import { site, t, ui } from '@/data/site';
import { useLang } from './LangContext';

export function Contact() {
  const { lang } = useLang();
  return (
    <section id="kontak" aria-labelledby="contact-heading" className="blueprint-dots-soft" style={{ background: 'var(--c-bg2)', borderTop: '1px solid var(--c-line)' }}>
      <div className="wrap" style={{ paddingTop: '9vh', paddingBottom: '9vh' }}>
        <p className="mono-label">{t(ui.sections.contact, lang)}</p>
        <h2 id="contact-heading" data-reveal="up" className="section-title" style={{ fontSize: 'var(--t-xl)', marginTop: '1rem' }}>
          {t(ui.sections.contact, lang)}
        </h2>
        <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem' }}>
          {t(ui.sections.contactNote, lang)}
        </p>
        <ul data-reveal="up" style={{ listStyle: 'none', padding: 0, marginTop: '2.5rem', display: 'grid', gap: '1rem', maxWidth: 640 }}>
          <li style={{ borderTop: '1px solid var(--c-line)', paddingTop: '1rem' }}>
            <span className="mono-label">Email</span>
            <a href={`mailto:${site.email}`} style={{ display: 'block', fontSize: '1.25rem', fontWeight: 600, marginTop: '0.25rem', textDecoration: 'underline', textUnderlineOffset: '0.2em' }}>
              {site.email}
            </a>
          </li>
          <li style={{ borderTop: '1px solid var(--c-line)', paddingTop: '1rem' }}>
            <span className="mono-label">{lang === 'id' ? 'Telepon' : 'Phone'}</span>
            <a href={site.phoneHref} style={{ display: 'block', fontSize: '1.25rem', fontWeight: 600, marginTop: '0.25rem', textDecoration: 'underline', textUnderlineOffset: '0.2em' }}>
              {site.phone}
            </a>
          </li>
          <li style={{ borderTop: '1px solid var(--c-line)', paddingTop: '1rem' }}>
            <span className="mono-label">LinkedIn</span>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'block', fontSize: '1.25rem', fontWeight: 600, marginTop: '0.25rem', textDecoration: 'underline', textUnderlineOffset: '0.2em', overflowWrap: 'anywhere' }}>
              {site.linkedinLabel}
            </a>
          </li>
        </ul>
        <div style={{ marginTop: '2.5rem' }}>
          <a href={site.cvPdf} download className="btn btn-primary">
            {t(ui.nav.downloadCvPdf, lang)}
          </a>
        </div>
      </div>
    </section>
  );
}
