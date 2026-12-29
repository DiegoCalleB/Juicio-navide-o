import { PLANAZO_LOGO_SRC } from '@/lib/planazo-logo';
import { PEQUEPLAN_ICON_SRC } from '@/lib/pequeplan-logo';
import { LADIVERSIVA_LOGO_SRC } from '@/lib/ladiversiva-logo';
import { PEQUEPLANES_LOGO_SRC } from '@/lib/pequeplanes-logo';
import { SORTIRAMBNENS_LOGO_SRC } from '@/lib/sortirambnens-logo';
import { AGENDA_NAVARRA_LOGO_SRC } from '@/lib/agendanavarra-logo';
import { BILBAO_PLANES_LOGO_SRC } from '@/lib/bilbaoplanes-logo';
import { PEQUESBADAJOZ_LOGO_SRC } from '@/lib/pequesbadajoz-logo';
import { PITURDA_LOGO_SRC } from '@/lib/piturda-logo';
import { MIMUNDOPLANPEQUES_LOGO_SRC } from '@/lib/mimundoplanpeques-logo';

/**
 * Sirve los logos oficiales de los medios desde los data URI de lib/<medio>-logo.ts
 * (la fuente de verdad: el conector de GitHub no puede subir binarios). Ruta
 * estática generada en build: cada logo sale con su tipo y caché inmutable de un
 * año, como los demás estáticos, y el HTML de portada y /prensa deja de incrustar
 * ~214 KB en base64. Las URLs públicas viven en lib/mediosLogos.ts.
 */
export const dynamic = 'force-static';

const LOGOS: Record<string, { src: string; type: string }> = {
  'planazo.png': { src: PLANAZO_LOGO_SRC, type: 'image/png' },
  'pequeplan.png': { src: PEQUEPLAN_ICON_SRC, type: 'image/png' },
  'ladiversiva.jpg': { src: LADIVERSIVA_LOGO_SRC, type: 'image/jpeg' },
  'pequeplanes.svg': { src: PEQUEPLANES_LOGO_SRC, type: 'image/svg+xml' },
  'sortirambnens.png': { src: SORTIRAMBNENS_LOGO_SRC, type: 'image/png' },
  'agendanavarra.png': { src: AGENDA_NAVARRA_LOGO_SRC, type: 'image/png' },
  'bilbaoplanes.png': { src: BILBAO_PLANES_LOGO_SRC, type: 'image/png' },
  'pequesbadajoz.jpg': { src: PEQUESBADAJOZ_LOGO_SRC, type: 'image/jpeg' },
  'piturda.png': { src: PITURDA_LOGO_SRC, type: 'image/png' },
  'mimundoplanpeques.jpg': { src: MIMUNDOPLANPEQUES_LOGO_SRC, type: 'image/jpeg' },
};

export function generateStaticParams() {
  return Object.keys(LOGOS).map((medio) => ({ medio }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ medio: string }> }) {
  const { medio } = await params;
  const logo = LOGOS[medio];
  if (!logo) return new Response('Not found', { status: 404 });
  const bytes = Buffer.from(logo.src.slice(logo.src.indexOf(',') + 1), 'base64');
  return new Response(bytes, {
    headers: { 'Content-Type': logo.type, 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
