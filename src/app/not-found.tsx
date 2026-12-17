import Link from 'next/link';
import { site, ui } from '@/data/site';

export default function NotFound() {
  return (
    <section className="wrap blueprint-grid" style={{ paddingTop: '18vh', paddingBottom: '18vh' }}>
      <p className="mono-label">404 · Sheet 404</p>
      <h1 style={{ fontSize: 'var(--t-xl)', lineHeight: 1, fontWeight: 800, marginTop: '1rem' }}>
        {ui.misc.notFoundTitle.id}
      </h1>
      <p style={{ fontSize: 'var(--t-m)', color: 'var(--c-muted)', marginTop: '1rem', maxWidth: '40ch' }}>
        {ui.misc.notFoundText.id}
      </p>
      <p className="mono-label" style={{ marginTop: '2rem' }}>
        Sheet not found
      </p>
      <div style={{ marginTop: '2rem' }}>
        <Link href="/" className="btn btn-primary">
          {ui.misc.backHome.id}
        </Link>
      </div>
      <div aria-hidden="true" style={{ marginTop: '4rem', height: 2, background: 'var(--c-accent)', width: '40%' }} />
    </section>
  );
}
