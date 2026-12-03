import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Chat con el Ratoncito Pérez · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Chat con el Ratoncito Pérez', 'Línea Mágica', 'raton');
}
