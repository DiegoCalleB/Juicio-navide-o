import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Línea Mágica · Messaggi magici di Natale';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Messaggi magici di Natale', 'Línea Mágica · Befana e Babbo Natale', 'noel');
}
