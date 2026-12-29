'use server';

import { appError, ratonGateError } from '@/lib/errors';
import { createRoomSchema } from '@/lib/schemas';
import { getClientFingerprint, rateLimit } from '@/lib/security';
import { headers } from 'next/headers';
import { entrySource, track } from '@/lib/metrics';
import { visitInfo } from '@/lib/visitorInfo';
import { isTestName } from '@/lib/testNames';
import { familyHasPin, familyLockState } from '@/services/pin';
import { createRoom, RoomError } from '@/services/rooms';
import type { ActionResult } from '@/types';

export async function createRoomAction(raw: unknown): Promise<ActionResult<{ childToken: string; parentToken: string; familyToken: string; plan: 'free' | 'trial' | 'pass'; familyPin?: 'none' | 'open' | 'locked' }>> {
  // Portales de pruebas (nombre del peque o del personaje con «test», «prueba»…): se crean pero no entran en las métricas.
  let esPrueba = false;
  // Ser que se intentaba crear: vive fuera del try para poder apuntarlo en el catch del bloqueo del Pase.
  let intentoSer: string | null = null;
  try {
    const parsed = createRoomSchema.safeParse(raw);
    if (!parsed.success) return { ok: false, error: appError('VALIDATION', parsed.error.flatten().fieldErrors) };
    esPrueba = isTestName(parsed.data.childName) || isTestName(parsed.data.characterAlias);
    intentoSer = parsed.data.characterId;
    if (parsed.data.website) return { ok: false, error: appError('SPAM') };

    const fp = await getClientFingerprint();
    if (!rateLimit(`room:${fp}`, 8, 60_000)) return { ok: false, error: appError('RATE_LIMITED') };

    // Con qué se abre el portal (dispositivo, idioma, país…): etiquetas cortas, nunca la IP. Si algo falla, el portal se crea igual.
    let visit: { device?: string; os?: string; browser?: string; lang?: string; country?: string; city?: string; src?: string } | null = null;
    try {
      const h = await headers();
      const v = visitInfo(h, h.get('user-agent') ?? '');
      visit = { device: v.vis_disp, os: v.vis_so, browser: v.vis_nav, lang: v.vis_idioma, country: v.vis_pais, city: v.vis_ciudad, src: parsed.data.src ?? (await entrySource()) };
    } catch { /* sin datos */ }
    const tokens = await createRoom(
      { childName: parsed.data.childName, characterId: parsed.data.characterId, characterAlias: parsed.data.characterAlias, characterGender: parsed.data.characterGender, readingLevel: parsed.data.readingLevel, passToken: parsed.data.passToken, locale: parsed.data.locale, familyToken: parsed.data.familyToken, familyName: parsed.data.familyName, visit },
      fp,
    );
    if (!esPrueba) await track('portal_creado', { src: parsed.data.src ?? 'sin_origen' });
    // Sin enlace de familia guardado = familia nueva (el primer portal de un grupo de hermanos).
    if (!esPrueba && !parsed.data.familyToken) await track('familia_nueva', { src: parsed.data.src ?? 'sin_origen' });
    // ¿La familia ya tenía PIN (de su primer portal)? Así la pantalla no pide «elegir» uno que ya existe.
    let familyPin: 'none' | 'open' | 'locked' = 'none';
    try {
      const st = await familyLockState(tokens.familyToken);
      familyPin = st === 'locked' ? 'locked' : (await familyHasPin(tokens.familyToken)) ? 'open' : 'none';
    } catch { /* sin dato */ }
    return { ok: true, data: { ...tokens, familyPin } };
  } catch (err) {
    if (err instanceof RoomError && err.code === 'RATE_LIMITED') return { ok: false, error: appError('RATE_LIMITED') };
    if (err instanceof RoomError && err.code === 'TRIAL_USED') {
      return { ok: false, error: appError('TRIAL_USED') };
    }
    if (err instanceof RoomError && err.code === 'PASS_REQUIRED') {
      if (!esPrueba) await track('extra_pase_bloqueo', { src: intentoSer ?? 'web' }).catch(() => {});
      return { ok: false, error: appError('PASS_REQUIRED') };
    }
    if (err instanceof RoomError && err.code === 'RATON_PASS_REQUIRED') {
      if (!esPrueba) await track('extra_pase_bloqueo', { src: intentoSer ?? 'web' }).catch(() => {});
      return { ok: false, error: ratonGateError(err.freeLeft) };
    }
    console.error('[createRoomAction]', err);
    return { ok: false, error: appError('UNKNOWN') };
  }
}
