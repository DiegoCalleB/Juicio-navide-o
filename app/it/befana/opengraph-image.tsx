import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Chat con la Befana online per bambini · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Chat con la Befana online per bambini', 'Línea Mágica · La Befana', 'befana');
}
