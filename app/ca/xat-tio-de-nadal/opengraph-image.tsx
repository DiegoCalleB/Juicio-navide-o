import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Xat amb el Tió de Nadal en català · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Xat amb el Tió de Nadal en català', 'Línea Mágica · Tió de Nadal', 'tio_nadal');
}
