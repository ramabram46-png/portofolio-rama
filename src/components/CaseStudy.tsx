'use client';
import Link from 'next/link';
import { projects, t, ui, type Project } from '@/data/site';
import { useLang } from './LangContext';
import { ProceduralCover } from './ProceduralCover';

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const { lang } = useLang();
  return (
    <article className="wrap" style={{ paddingTop: '10vh', paddingBottom: '10vh' }}>
      <p className="mono-label" data-reveal="fade" data-intro>
        {t(ui.finder.caseStudy, lang)} · {t(project.employer, lang)} · {project.yearLabel}
      </p>
      <h1 data-reveal="up" data-intro style={{ fontSize: 'var(--t-xl)', fontWeight: 800, lineHeight: 1, marginTop: '1rem', maxWidth: '18ch' }}>
        {t(project.title, lang)}
      </h1>
      <p data-reveal="up" data-intro data-delay="0.1" style={{ fontSize: 'var(--t-m)', color: 'var(--c-muted)', marginTop: '1rem', maxWidth: '52ch', lineHeight: 1.5 }}>
        {t(project.summary, lang)}
      </p>
      <dl style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem' }} data-reveal="fade" data-intro data-delay="0.15">
        <div>
          <dt className="mono-label">{lang === 'id' ? 'Peran' : 'Role'}</dt>
          <dd style={{ fontWeight: 600, marginTop: '0.25rem' }}>{t(project.role, lang)}</dd>
        </div>
        <div>
          <dt className="mono-label">{lang === 'id' ? 'Tahun' : 'Year'}</dt>
          <dd style={{ fontWeight: 600, marginTop: '0.25rem' }}>{project.yearLabel}</dd>
        </div>
      </dl>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1.5rem' }} data-reveal="fade" data-intro data-delay="0.2">
        {project.stack.map((s) => (
          <span key={s} className="chip">{s}</span>
        ))}
      </div>
      <div data-reveal="clip" style={{ marginTop: '2.5rem' }}>
        <ProceduralCover project={project} lang={lang} large />
      </div>
      <div style={{ marginTop: '3rem', display: 'grid', gap: '2.5rem', maxWidth: 720 }}>
        {project.body.map((sec) => (
          <section key={sec.heading.id} data-reveal="up">
            <h2 style={{ fontSize: 'var(--t-m)', fontWeight: 700 }}>{t(sec.heading, lang)}</h2>
            <p style={{ marginTop: '0.5rem', lineHeight: 1.65, color: 'var(--c-fg)' }}>{t(sec.text, lang)}</p>
          </section>
        ))}
      </div>
      <nav aria-label={lang === 'id' ? 'Navigasi proyek' : 'Project navigation'} style={{ marginTop: '4rem', borderTop: '1px solid var(--c-line)', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/#proyek" className="btn btn-outline" data-no-transition>
          ← {t(ui.misc.backToWork, lang)}
        </Link>
        <Link href={`/work/${next.slug}`} style={{ textAlign: 'right' }}>
          <span className="mono-label" style={{ display: 'block' }}>{t(ui.misc.nextProject, lang)}</span>
          <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>{t(next.title, lang)} →</span>
        </Link>
      </nav>
    </article>
  );
}
