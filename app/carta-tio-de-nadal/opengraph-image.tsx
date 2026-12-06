import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Cartas del Tió de Nadal para copiar · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Cartas del Tió de Nadal para copiar', 'Línea Mágica', 'tio_nadal');
}
