import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Línea Mágica · Magical Christmas messages';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Magical Christmas messages', 'Línea Mágica · Santa & the elf', 'noel');
}
