import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Santa video call alternative · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Santa video call alternative', 'Línea Mágica', 'noel');
}
