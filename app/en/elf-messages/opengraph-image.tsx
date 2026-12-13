import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Elf messages · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Elf messages', 'Línea Mágica', 'chispa');
}
