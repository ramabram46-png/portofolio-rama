import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Dock } from '@/components/Dock';
import { AllProjects } from '@/components/AllProjects';
import { LangProvider } from '@/components/LangContext';
import { Motion } from '@/components/Motion';
import { site } from '@/data/site';
import { display, mono, chunky, hand } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} | ${site.role}`,
    description: site.description,
    url: site.url,
  },
  twitter: { card: 'summary_large_image', title: `${site.name} | ${site.role}`, description: site.description },
};

const flags = `document.documentElement.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="id" className={`${display.variable} ${mono.variable} ${chunky.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Lewati ke konten
        </a>
        <div id="gl" aria-hidden="true" />
        <div id="curtain" aria-hidden="true">
          <div className="curtain__panel--accent" />
          <div className="curtain__panel" />
        </div>
        <div id="cursor" aria-hidden="true">
          <span data-cursor-label />
        </div>
        <div id="loader" role="status" aria-label="Memuat">
          <div className="loader__inner">
            <span className="loader__name" data-loader-out>
              {site.name}
            </span>
            <span className="loader__count" data-loader-out data-loader-count>
              000
            </span>
          </div>
          <div className="loader__bar" data-loader-bar />
        </div>
        <LangProvider>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <Dock />
          <AllProjects />
        </LangProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <Motion />
      </body>
    </html>
  );
}
