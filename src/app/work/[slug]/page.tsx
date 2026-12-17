import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects, t } from '@/data/site';
import { CaseStudy } from '@/components/CaseStudy';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: t(p.title, 'id'),
    description: `${t(p.summary, 'id')} (${p.yearLabel}).`,
    alternates: { canonical: `/work/${p.slug}` },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return <CaseStudy project={p} next={next} />;
}
