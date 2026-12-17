'use client';
import { countProjects, skillGroups, t, ui } from '@/data/site';
import { useLang } from './LangContext';

export function Skills() {
  const { lang } = useLang();
  return (
    <section id="keahlian" aria-labelledby="skills-heading" className="wrap" style={{ paddingTop: '9vh', paddingBottom: '9vh' }}>
      <p className="mono-label">{t(ui.sections.skills, lang)}</p>
      <h2 id="skills-heading" data-reveal="up" style={{ fontSize: 'var(--t-xl)', fontWeight: 800, lineHeight: 1, marginTop: '1rem' }}>
        {t(ui.sections.skills, lang)}
      </h2>
      <p data-reveal="up" style={{ color: 'var(--c-muted)', marginTop: '0.75rem', maxWidth: '60ch' }}>
        {t(ui.sections.skillsNote, lang)}
      </p>
      <div className="grid gap-10 md:grid-cols-3" style={{ marginTop: '3rem' }}>
        {skillGroups.map((g) => (
          <div key={g.id} data-reveal="up">
            <h3 style={{ fontSize: 'var(--t-m)', fontWeight: 700 }}>{t(g.title, lang)}</h3>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
              {g.techs
                .filter((tech) => countProjects(tech) > 0)
                .map((tech) => (
                  <li
                    key={tech}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', padding: '0.7rem 0', borderTop: '1px solid var(--c-line)' }}
                  >
                    <span style={{ fontWeight: 600 }}>{tech}</span>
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
