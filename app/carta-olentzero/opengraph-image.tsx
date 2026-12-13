import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Olentzero: carta para copiar e imprimir · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Olentzero: carta para copiar e imprimir', 'Línea Mágica', 'olentzero');
}
