import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Mensaje de Papá Noel por edades · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Mensaje de Papá Noel por edades', 'Línea Mágica', 'noel');
}
