/**
 * Reserva de derechos de minería de textos y datos (TDMRep, W3C).
 * Art. 67 del TRLPI y art. 4 de la Directiva (UE) 2019/790: los titulares reservan expresamente el uso
 * de sus obras para entrenar sistemas de IA o extraer datos con fines comerciales.
 */
export const dynamic = 'force-static';

export function GET() {
  return Response.json([{ location: '/*', 'tdm-reservation': 1, 'tdm-policy': '/LICENSE' }], {
    headers: { 'Cache-Control': 'public, max-age=86400' },
  });
}
