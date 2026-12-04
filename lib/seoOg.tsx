import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getSiteUrl } from '@/lib/site';

export const OG_SIZE = { width: 1200, height: 630 };

async function asset(rel: string, mime: string): Promise<string | null> {
  try {
    return `data:${mime};base64,${(await readFile(path.join(process.cwd(), 'public', rel))).toString('base64')}`;
  } catch {
    return null;
  }
}

/** Tarjeta para compartir (WhatsApp, redes) de una landing: titular + retrato. Sin emojis (el motor no los dibuja). */
export async function landingOg(title: string, kicker: string, face: 'noel' | 'reyes' | 'raton' | 'chispa' | 'olentzero' | 'tio_nadal' | 'apalpador' | 'befana' | 'san_nicolas' | 'none') {
  const img = face === 'none' ? null : face === 'olentzero' || face === 'tio_nadal' || face === 'apalpador' || face === 'befana' || face === 'san_nicolas' ? await asset(`icons/characters/${face}-512.png`, 'image/png') : await asset(`og/${face}.jpg`, 'image/jpeg');
  const host = new URL(getSiteUrl()).host;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '60px 70px', background: 'linear-gradient(135deg, #2a0f4a 0%, #160a2b 60%, #0e2418 100%)', color: '#fff6dc' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', paddingRight: img ? 40 : 0 }}>
          <div style={{ display: 'flex', fontSize: 26, letterSpacing: 6, color: '#f6d77a', textTransform: 'uppercase' }}>{kicker}</div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 64, lineHeight: 1.1, fontWeight: 700 }}>{title}</div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, color: '#fff6dc', opacity: 0.7 }}>{host}</div>
        </div>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} width={400} height={400} alt="" style={{ borderRadius: 200, border: '6px solid #f6d77a', objectFit: 'cover' }} />
        )}
      </div>
    ),
    { ...OG_SIZE },
  );
}
