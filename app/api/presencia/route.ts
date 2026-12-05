import { NextResponse } from 'next/server';
import { conectadosAhora, idValido, latido } from '@/lib/presence';

export const dynamic = 'force-dynamic';

const NO_CACHE = { 'Cache-Control': 'no-store' };

/** Latido de un navegador abierto en la portada o en el panel de los padres. Devuelve cuántos hay ahora (redondeado). */
export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as { id?: unknown } | null;
    if (idValido(body?.id)) await latido(body.id);
  } catch {
    /* un fallo aquí nunca rompe la página */
  }
  return NextResponse.json({ n: await conectadosAhora().catch(() => 0) }, { headers: NO_CACHE });
}

export async function GET() {
  return NextResponse.json({ n: await conectadosAhora().catch(() => 0) }, { headers: NO_CACHE });
}
