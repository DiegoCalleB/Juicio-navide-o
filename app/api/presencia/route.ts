import { NextResponse } from 'next/server';
import { getClientFingerprint, rateLimit } from '@/lib/security';
import { conectadosAhora, idValido, latido } from '@/lib/presence';

export const dynamic = 'force-dynamic';

const NO_CACHE = { 'Cache-Control': 'no-store' };

/** Latido de un navegador abierto en la portada o en el panel de los padres. Devuelve cuántos hay ahora (redondeado). */
export async function POST(req: Request) {
  try {
    // Un navegador late cada pocos segundos como mucho: pasado el tope no se escribe nada (evita inflar el contador o llenar la tabla).
    const quiet = !rateLimit(`presencia:${await getClientFingerprint()}`, 60, 60_000);
    const body = (await req.json().catch(() => null)) as { id?: unknown } | null;
    const pais = (req.headers.get('cf-ipcountry') ?? req.headers.get('x-vercel-ip-country') ?? '').trim().toLowerCase();
    if (!quiet && idValido(body?.id)) await latido(body.id, /^[a-z]{2}$/.test(pais) ? pais : '');
  } catch {
    /* un fallo aquí nunca rompe la página */
  }
  return NextResponse.json({ n: await conectadosAhora().catch(() => 0) }, { headers: NO_CACHE });
}

export async function GET() {
  return NextResponse.json({ n: await conectadosAhora().catch(() => 0) }, { headers: NO_CACHE });
}
