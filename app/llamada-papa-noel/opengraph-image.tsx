import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Llamada de Papá Noel · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Llamada de Papá Noel', 'Línea Mágica', 'noel');
}
