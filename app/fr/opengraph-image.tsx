import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Línea Mágica · Messages magiques de Noël';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Messages magiques de Noël', 'Línea Mágica · Saint Nicolas et Père Noël', 'noel');
}
