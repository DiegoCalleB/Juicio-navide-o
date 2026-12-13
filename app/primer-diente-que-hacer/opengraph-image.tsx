import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'El primer diente: qué hacer · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('El primer diente: qué hacer', 'Línea Mágica', 'raton');
}
