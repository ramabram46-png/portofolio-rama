'use client';
import { countProjects, skillGroups, t, ui } from '@/data/site';
import { useLang } from './LangContext';

// Real brand logos (Simple Icons, brand colors) served locally from
// public/icons/. Two items have no brand logo, so they use a minimal
// generic inline glyph instead of a fake logo:
//   CI/CD -> pipeline glyph, IIS -> server-stack glyph.
// Flutter's brand blue (#02569B) is too dark on the navy background, so it
// gets a subtle light chip behind the mark (shape and color untouched).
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

function GenericIcon({ kind }: { kind: 'cicd' | 'iis' }) {
  const stroke = 'var(--c-accent)';
  if (kind === 'cicd') {
    // Minimal pipeline: two lanes merging into one node.
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6h9a3 3 0 0 1 3 3v3" />
        <path d="M3 18h9a3 3 0 0 0 3-3" />
        <circle cx="19" cy="12" r="2.2" fill={stroke} stroke="none" />
        <path d="M3 6h2M3 18h2" />
      </svg>
    );
  }
  // Minimal server stack: three rack units with status dots.
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="5" rx="1.5" />
      <rect x="3" y="10" width="18" height="5" rx="1.5" />
      <rect x="3" y="16" width="18" height="5" rx="1.5" />
      <circle cx="7" cy="6.5" r="1" fill={stroke} stroke="none" />
      <circle cx="7" cy="12.5" r="1" fill={stroke} stroke="none" />
      <circle cx="7" cy="18.5" r="1" fill={stroke} stroke="none" />
    </svg>
  );
}

function TechIcon({ tech }: { tech: string }) {
  if (tech === 'CI/CD') return <GenericIcon kind="cicd" />;
  if (tech === 'IIS') return <GenericIcon kind="iis" />;
  const src = TECH_ICONS[tech];
  if (!src) return null;
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={20} height={20} style={{ display: 'block', flexShrink: 0 }} draggable={false} />
  );
  if (CHIPPED[tech]) {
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

export function Skills() {
  const { lang } = useLang();
  return (
    <section id="keahlian" aria-labelledby="skills-heading" className="wrap" style={{ paddingTop: '9vh', paddingBottom: '9vh' }}>
      <p className="mono-label">{t(ui.sections.skills, lang)}</p>
      <h2 id="skills-heading" data-reveal="up" className="section-title" style={{ fontSize: 'var(--t-xl)', marginTop: '1rem' }}>
        {t(ui.sections.skills, lang)}
      </h2>
      <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem', maxWidth: '60ch' }}>
        {t(ui.sections.skillsNote, lang)}
      </p>
      <div className="grid gap-10 md:grid-cols-3" style={{ marginTop: '3rem' }}>
        {skillGroups.map((g) => (
          <div key={g.id} data-reveal="up">
            <h3 className="font-chunky" style={{ fontSize: 'var(--t-m)', fontWeight: 700 }}>{t(g.title, lang)}</h3>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
              {g.techs
                .filter((tech) => countProjects(tech) > 0)
                .map((tech) => (
                  <li
                    key={tech}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '0.7rem 0', borderTop: '1px solid var(--c-line)' }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 600, minWidth: 0 }}>
                      <TechIcon tech={tech} />
                      {tech}
                    </span>
                    <span className="font-mono" style={{ color: 'var(--c-accent)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                      {countProjects(tech)} {lang === 'id' ? 'proyek' : 'projects'}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
