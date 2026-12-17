import { ImageResponse } from 'next/og';
import { site } from '@/data/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 80px',
          background: '#0A1930',
          color: '#EAF0F7',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: '#93A5BB' }}>PORTFOLIO</div>
        <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1, marginTop: 24, display: 'flex', flexDirection: 'column' }}>
          <span>Rama Aufadha</span>
          <span>Risqullah</span>
        </div>
        <div style={{ fontSize: 34, marginTop: 24, color: '#FFD60A' }}>Fullstack Engineer</div>
        <div style={{ width: 320, height: 6, background: '#FFD60A', marginTop: 40 }} />
        <div style={{ fontSize: 24, marginTop: 24, color: '#93A5BB' }}>{site.url.replace('https://', '')}</div>
      </div>
    ),
    { ...size },
  );
}
