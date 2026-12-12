import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Las reglas del elfo travieso · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Las reglas del elfo travieso', 'Línea Mágica', 'chispa');
}
