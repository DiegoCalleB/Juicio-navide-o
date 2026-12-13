import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Elfo travieso para niños pequeños · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Elfo travieso para niños pequeños', 'Línea Mágica', 'chispa');
}
