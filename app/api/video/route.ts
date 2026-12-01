import { json } from '@/lib/http';
import { track } from '@/lib/metrics';

export const dynamic = 'force-dynamic';

/** Cuenta que alguien pulsa «Ver el vídeo» en la portada. Sin cuerpo ni datos: solo un contador propio. */
export async function POST() {
  await track('video_ver');
  return json({ ok: true });
}
