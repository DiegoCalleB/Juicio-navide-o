import { NextResponse } from 'next/server';
import { pequesActivosHoy } from '@/lib/metrics';
import { conectadosAhora, idValido, latido } from '@/lib/presence';

export const dynamic = 'force-dynamic';

const NO_CACHE = { 'Cache-Control': 'no-store' };

/**
 * Estado que enseña la portada: cuántos navegadores hay ahora (`n`) y cuántos peques
 * distintos han usado Línea Mágica hoy (`hoy`: su portal se ha creado hoy o ha tenido
 * mensajes hoy — el acumulado real del día; por decisión del dueño del 24-dic se
 * cuentan peques, no familias).
 */
async function estado(): Promise<{ n: number; hoy: number }> {
  const [n, hoy] = await Promise.all([conectadosAhora().catch(() => 0), pequesActivosHoy().catch(() => 0)]);
  return { n, hoy };
}

/** Latido de un navegador abierto en la portada o en el panel de los padres. Devuelve cuántos hay ahora (redondeado) y el acumulado de hoy. */
export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as { id?: unknown } | null;
    const pais = (req.headers.get('cf-ipcountry') ?? req.headers.get('x-vercel-ip-country') ?? '').trim().toLowerCase();
    if (idValido(body?.id)) await latido(body.id, /^[a-z]{2}$/.test(pais) ? pais : '');
  } catch {
    /* un fallo aquí nunca rompe la página */
  }
  return NextResponse.json(await estado(), { headers: NO_CACHE });
}

export async function GET() {
  return NextResponse.json(await estado(), { headers: NO_CACHE });
}
