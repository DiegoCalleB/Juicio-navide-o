import { NextResponse } from 'next/server';
import { statsPublicas } from '@/lib/publicStats';

export const dynamic = 'force-dynamic';

/**
 * Cifras públicas y agregadas (las de la portada + seguidores de redes) para las webs
 * propias que las enlazan, como el portfolio de Diego. Son datos públicos: CORS abierto
 * en lectura y caché corta (60 s); los contadores se calculan al momento desde las
 * mismas funciones que alimentan la portada.
 */
const HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'public, max-age=60',
};

export async function GET() {
  return NextResponse.json(await statsPublicas(), { headers: HEADERS });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: HEADERS });
}
