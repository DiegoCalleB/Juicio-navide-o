import 'server-only';
import { cookies, headers } from 'next/headers';
import { BOT } from '@/lib/metrics';
import { IGNORE_COOKIE, METRICS_COOKIE, cookieValid, ignoreValid } from '@/lib/metricsAuth';
import { visitInfo } from '@/lib/visitorInfo';
import { getRoomStore, isMemoryStore } from '@/services/room-store';

/**
 * Portales creados antes de guardar «con qué se abren»: con su primer uso de una persona se rellenan dispositivo, sistema,
 * navegador, idioma y, si el hosting los manda, país y ciudad. Solo si aún no estaban (nunca pisa lo guardado), nunca guarda la IP
 * y nunca rompe la petición: si falla, no pasa nada. No cuenta a robots ni al móvil del dueño.
 */
export async function noteRoomVisit(roomId: string): Promise<void> {
  try {
    const h = await headers();
    const ua = h.get('user-agent') ?? '';
    if (!ua || (!isMemoryStore() && BOT.test(ua))) return;
    const jar = await cookies();
    if (ignoreValid(jar.get(IGNORE_COOKIE)?.value) || cookieValid(jar.get(METRICS_COOKIE)?.value)) return;
    const v = visitInfo(h, ua);
    await getRoomStore().fillRoomVisit(roomId, { device: v.vis_disp, os: v.vis_so, browser: v.vis_nav, lang: v.vis_idioma, country: v.vis_pais, city: v.vis_ciudad });
  } catch {
    /* sin datos: no pasa nada */
  }
}
