'use client';
import { useRef, useState, type ReactNode } from 'react';
import { site, t, ui } from '@/data/site';
import { useLang } from './LangContext';
import { StarburstBadge } from './Doodles';

const TERM = { bg: '#0B1220', bar: '#111A2E', line: '#1E2B45', fg: '#E6EDF3', muted: '#8B9BB4' };

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function PlaneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

export function Contact() {
  const { lang } = useLang();
  const cc = ui.sections.contactCompose;
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mailto =
    `mailto:${site.email}?subject=${encodeURIComponent(subject.trim() || t(cc.subjectPlaceholder, lang))}` +
    (body.trim() ? `&body=${encodeURIComponent(body.trim())}` : '');

  async function handleCopy(key: string, value: string) {
    if (await copyText(value)) {
      setCopied(key);
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(null), 2000);
    }
  }

  const rows: { key: string; label: string; value: string; href: string; external?: boolean; tile: string; icon: ReactNode }[] = [
    { key: 'email', label: t(cc.emailMeAt, lang), value: site.email, href: `mailto:${site.email}`, tile: '#FF7A1A', icon: <MailIcon /> },
    { key: 'phone', label: t(cc.callWhatsapp, lang), value: site.phone, href: site.phoneHref, tile: '#22A355', icon: <PhoneIcon /> },
    {
      key: 'linkedin', label: t(cc.connectOn, lang), value: site.linkedinLabel, href: site.linkedin, external: true, tile: '#0A66C2',
      icon: <span style={{ color: '#fff', fontFamily: 'var(--f-chunky)', fontWeight: 800, fontSize: '1.15rem', lineHeight: 1 }}>in</span>,
    },
  ];

  return (
    <section id="kontak" aria-labelledby="contact-heading" className="blueprint-dots-soft" style={{ background: 'var(--c-bg2)', borderTop: '1px solid var(--c-line)' }}>
      <div className="wrap" style={{ paddingTop: '9vh', paddingBottom: '9vh' }}>
        <p className="mono-label">{t(ui.sections.contact, lang)}</p>
        <h2 id="contact-heading" data-reveal="up" className="chunky-name" style={{ fontSize: 'var(--t-xl)', marginTop: '1rem' }}>
          {t(ui.sections.contact, lang)}
        </h2>
        <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem' }}>
          {t(ui.sections.contactNote, lang)}
        </p>

        <div className="contact-grid" style={{ marginTop: '3rem' }}>
          {/* Compose window — Gaya 2: dark terminal window like the hero card */}
          <div data-reveal="up" style={{ position: 'relative', minWidth: 0 }}>
            <span className="contact-note font-hand" aria-hidden="true">{t(cc.note, lang)}</span>
            <div className="contact-window">
              <div className="contact-window__bar">
                <span className="contact-window__dot" aria-hidden="true" style={{ background: '#FF5F57' }} />
                <span className="contact-window__dot" aria-hidden="true" style={{ background: '#FEBC2E' }} />
                <span className="contact-window__dot" aria-hidden="true" style={{ background: '#28C840' }} />
                <span style={{ flex: 1, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: TERM.muted }}>
                  {t(cc.windowTitle, lang)}
                </span>
              </div>
              <div style={{ padding: '6px 16px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderBottom: `1px dashed ${TERM.line}` }}>
                  <label htmlFor="contact-to" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: TERM.muted, flexShrink: 0 }}>
                    {t(cc.to, lang)}
                  </label>
                  <span id="contact-to" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: TERM.fg, background: TERM.bar, border: `1px solid ${TERM.line}`, borderRadius: 999, padding: '3px 12px', overflowWrap: 'anywhere' }}>
                    {site.email}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderBottom: `1px dashed ${TERM.line}` }}>
                  <label htmlFor="contact-subject" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: TERM.muted, flexShrink: 0 }}>
                    {t(cc.subject, lang)}
                  </label>
                  <input
                    id="contact-subject"
                    className="contact-field"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t(cc.subjectPlaceholder, lang)}
                    autoComplete="off"
                  />
                </div>
                <label htmlFor="contact-body" className="sr-only">{t(cc.bodyPlaceholder, lang)}</label>
                <textarea
                  id="contact-body"
                  className="contact-field"
                  rows={6}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={t(cc.bodyPlaceholder, lang)}
                  style={{ padding: '14px 0', lineHeight: 1.7, resize: 'vertical', minHeight: 150 }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', borderTop: `1px solid ${TERM.line}`, padding: '12px 16px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: TERM.muted }}>
                  {t(cc.opensInEmailApp, lang)}
                </span>
                <a href={mailto} className="btn-chunky" style={{ minHeight: 48, padding: '0.6rem 1.25rem', fontSize: '1rem' }}>
                  {t(cc.sendEmail, lang)} <PlaneIcon />
                </a>
              </div>
              <div className="contact-starburst" aria-hidden="true">
                <StarburstBadge size={108} line1="LET'S" line2="TALK!" fontSize={15} />
              </div>
            </div>
          </div>

          {/* Contact rows + CV */}
          <div data-reveal="up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minWidth: 0 }}>
            {rows.map((row) => (
              <div key={row.key} className="contact-row">
                <span aria-hidden="true" style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 12, background: row.tile, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {row.icon}
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span className="mono-label" style={{ display: 'block' }}>{row.label}</span>
                  <a
                    href={row.href}
                    {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    style={{ display: 'block', fontWeight: 600, fontSize: '1.05rem', marginTop: '0.15rem', overflowWrap: 'anywhere', color: 'var(--c-fg)' }}
                  >
                    {row.value}
                  </a>
                </span>
                <button
                  type="button"
                  className="contact-copy"
                  onClick={() => handleCopy(row.key, row.value)}
                  aria-label={`${t(cc.copy, lang)} ${row.value}`}
                >
                  {copied === row.key ? t(cc.copied, lang) : t(cc.copy, lang)}
                </button>
              </div>
            ))}
            <a href={site.cvPdf} download className="btn-chunky" style={{ background: 'var(--c-accent)', width: '100%', marginTop: '0.25rem' }}>
              ↓ {t(ui.nav.downloadCvPdf, lang)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
