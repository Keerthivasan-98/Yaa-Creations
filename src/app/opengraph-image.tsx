import { ImageResponse } from 'next/og';

export const alt = 'YAA Creations – Engineering Intelligent Digital Experiences';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, color: '#fff', background: 'linear-gradient(135deg,#080131 45%,#3b0a63 80%,#d6245f)' }}>
        <div style={{ fontSize: 34, color: '#ff8e01' }}>YAA Creations</div>
        <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.1, marginTop: 24, maxWidth: 900 }}>Engineering Intelligent Digital Experiences.</div>
        <div style={{ fontSize: 30, color: '#d9cfee', marginTop: 32 }}>AI · Custom Software · Web · Mobile · Automation</div>
      </div>
    ),
    size,
  );
}
