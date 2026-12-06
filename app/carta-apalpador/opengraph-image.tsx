import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Cartas del Apalpador para copiar · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Cartas del Apalpador para copiar', 'Línea Mágica', 'apalpador');
}
