/**
 * Perfiles de Línea Mágica en redes. Solo se enseñan en la zona de los padres (nunca en lo que ve el peque).
 * Un perfil sin enlace no se pinta. Se pueden cambiar sin tocar código con las variables NEXT_PUBLIC_SOCIAL_*.
 */
export type SocialId = 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'pinterest';

/** Perfil oficial de Pinterest: @lneamgica. Se puede cambiar con NEXT_PUBLIC_SOCIAL_PINTEREST. */
export const PINTEREST_URL = process.env.NEXT_PUBLIC_SOCIAL_PINTEREST ?? 'https://es.pinterest.com/lneamgica/';

export const SOCIAL: { id: SocialId; name: string; url: string }[] = [
  { id: 'instagram', name: 'Instagram', url: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ?? 'https://www.instagram.com/lineamagica.es/' },
  { id: 'facebook', name: 'Facebook', url: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ?? 'https://www.facebook.com/p/L%C3%ADnea-M%C3%A1gica-61596262727749/' },
  { id: 'tiktok', name: 'TikTok', url: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK ?? 'https://www.tiktok.com/@lnea.mgica' },
  { id: 'youtube', name: 'YouTube', url: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE ?? 'https://www.youtube.com/channel/UCpfx1ajaddx2fccESOYhEgg' },
  { id: 'pinterest', name: 'Pinterest', url: PINTEREST_URL },
];
