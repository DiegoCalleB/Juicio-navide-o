import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Ideas del elfo travieso por edades · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Ideas del elfo travieso por edades', 'Línea Mágica', 'chispa');
}
