import { NextResponse } from 'next/server';
import { conectadosAhora, latido } from '@/lib/presence';

export const dynamic = 'force-dynamic';

/** Latido de un navegador abierto en la portada. GET devuelve cuántos hay ahora (redondeado a la baja). */
export async function POST(req: Request) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    /* sin cuerpo válido */
  }
  latido((body as { id?: unknown } | null)?.id);
  return NextResponse.json({ n: conectadosAhora() }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function GET() {
  return NextResponse.json({ n: conectadosAhora() }, { headers: { 'Cache-Control': 'no-store' } });
}
