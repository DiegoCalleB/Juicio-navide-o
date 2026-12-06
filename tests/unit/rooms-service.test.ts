import { beforeEach, describe, expect, it, vi } from 'vitest';

// Cookies y cabeceras de la petición, simuladas: un frasco compartido que hace de navegador.
const jar = new Map<string, string>();
vi.mock('next/headers', () => ({
  cookies: async () => ({
    get: (n: string) => (jar.has(n) ? { value: jar.get(n) } : undefined),
    set: (n: string, v: string) => void (v ? jar.set(n, v) : jar.delete(n)),
  }),
  headers: async () => ({ get: () => null }),
}));
// Las alertas de seguridad mandarían correo: aquí solo se comprueba que se disparan.
const secAlert = vi.fn();
vi.mock('@/lib/securityAlert', () => ({ secAlert: (...a: unknown[]) => secAlert(...a) }));

import { TRIALS_PER_CREATOR } from '@/lib/billing';
import { deriveChildToken, hashToken } from '@/lib/tokens';
import * as rooms from '@/services/rooms';
import * as pin from '@/services/pin';
import { getRoomStore } from '@/services/room-store';

const base = { childName: 'Lucía', characterId: 'melchor' as const };
const make = async (extra: Partial<Parameters<typeof rooms.createRoom>[0]> = {}) => rooms.createRoom({ ...base, ...extra }, `creador-${Math.random()}`);

beforeEach(() => {
  jar.clear();
  secAlert.mockClear();
  vi.stubEnv('PAYMENTS_OFF', '1');
  vi.stubEnv('PASS_SECRET', 'secreto-de-pruebas-secreto-de-pruebas');
});

describe('portales (almacén en memoria)', () => {
  it('createRoom devuelve la cadena de enlaces y solo guarda huellas', async () => {
    const r = await make();
    expect(r.plan).toBe('free');
    expect(r.childToken).toBe(deriveChildToken(r.parentToken));
    const rec = await getRoomStore().findRoomByTokenHash(hashToken(r.parentToken));
    expect(rec?.childName).toBe('Lucía');
    expect(JSON.stringify(rec)).not.toContain(r.parentToken);
    expect(JSON.stringify(rec)).not.toContain(r.childToken);
  });

  it('findRoomByToken distingue padres y niño, y rechaza tokens inválidos o desconocidos', async () => {
    const r = await make();
    expect((await rooms.findRoomByToken(r.parentToken))?.role).toBe('parent');
    expect((await rooms.findRoomByToken(r.childToken))?.role).toBe('child');
    expect(await rooms.findRoomByToken('corto')).toBeNull();
    expect(await rooms.findRoomByToken('A'.repeat(43))).toBeNull();
  });

  it('el elfo guarda alias y género; los demás personajes no', async () => {
    const elf = await make({ characterId: 'duende_chispa', characterAlias: 'Chispita', characterGender: 'f' });
    const found = await rooms.findRoomByToken(elf.parentToken);
    expect(found?.room.characterAlias).toBe('Chispita');
    expect(found?.room.characterGender).toBe('f');
    const king = await make({ characterAlias: 'Intruso', characterGender: 'm' });
    expect((await rooms.findRoomByToken(king.parentToken))?.room.characterAlias).toBeNull();
  });

  it('un portal nuevo de una familia existente reutiliza su enlace de familia; uno inventado no', async () => {
    const a = await make();
    const b = await make({ childName: 'Mateo', familyToken: a.familyToken });
    expect(b.familyToken).toBe(a.familyToken);
    const fam = await rooms.getFamily(a.familyToken);
    expect(fam?.rooms.map((x) => x.childName).sort()).toEqual(['Lucía', 'Mateo']);
    const inventado = 'B'.repeat(43);
    const c = await make({ familyToken: inventado });
    expect(c.familyToken).not.toBe(inventado);
  });

  it('getFamily reconstruye los enlaces exactos de cada portal', async () => {
    const a = await make();
    const fam = await rooms.getFamily(a.familyToken);
    expect(fam?.rooms[0]?.parentToken).toBe(a.parentToken);
    expect(fam?.rooms[0]?.childToken).toBe(a.childToken);
    expect(await rooms.getFamily('no-es-un-token')).toBeNull();
  });

  it('renameFamily cambia el apodo solo si la familia existe', async () => {
    const a = await make();
    expect(await rooms.renameFamily(a.familyToken, 'Los Calle')).toBe(true);
    expect((await rooms.getFamily(a.familyToken))?.name).toBe('Los Calle');
    expect(await rooms.renameFamily('C'.repeat(43), 'X')).toBe(false);
  });

  it('el niño solo ve lo entregado y nunca el texto de las notas de voz; los padres ven los pendientes', async () => {
    const r = await make();
    const parent = (await rooms.findRoomByToken(r.parentToken))!;
    const child = (await rooms.findRoomByToken(r.childToken))!;
    const store = getRoomStore();
    const future = new Date(Date.now() + 3_600_000).toISOString();
    await store.insertMessage({ roomId: parent.room.id, sender: 'king', kind: 'text', body: 'Hola ahora' });
    await store.insertMessage({ roomId: parent.room.id, sender: 'king', kind: 'text', body: 'Sorpresa de mañana', deliverAt: future });
    await store.insertMessage({ roomId: parent.room.id, sender: 'king', kind: 'voice', body: 'texto secreto de la voz' });
    const paraPadres = await rooms.listMessages(parent.room, 'parent');
    const paraNino = await rooms.listMessages(child.room, 'child');
    expect(paraPadres.find((m) => m.text === 'Sorpresa de mañana')?.pending).toBe(true);
    expect(paraNino.some((m) => m.text === 'Sorpresa de mañana')).toBe(false);
    expect(paraNino.some((m) => m.text === 'Hola ahora')).toBe(true);
    expect(paraNino.some((m) => m.text === 'texto secreto de la voz')).toBe(false);
    expect(paraPadres.some((m) => m.text === 'texto secreto de la voz')).toBe(true);
  });

  it('addChildText guarda el mensaje del niño; cancelPending solo cancela lo pendiente', async () => {
    const r = await make();
    const { room } = (await rooms.findRoomByToken(r.parentToken))!;
    await rooms.addChildText(room, 'hola Melchor');
    const msgs = await rooms.listMessages(room, 'parent');
    expect(msgs.find((m) => m.text === 'hola Melchor')?.from).toBe('child');
    expect(await rooms.cancelPending(room, msgs[0]!.id)).toBe(false); // ya entregado
  });

  it('editMessage: solo mensajes del personaje; texto vacío es inválido; inexistente no se encuentra', async () => {
    const r = await make();
    const { room } = (await rooms.findRoomByToken(r.parentToken))!;
    const store = getRoomStore();
    const k = await store.insertMessage({ roomId: room.id, sender: 'king', kind: 'text', body: 'viejo' });
    const c = await store.insertMessage({ roomId: room.id, sender: 'child', kind: 'text', body: 'del niño' });
    expect(await rooms.editMessage(room, k.id, 'nuevo')).toBe('ok');
    expect(await rooms.editMessage(room, k.id, '')).toBe('invalid');
    expect(await rooms.editMessage(room, c.id, 'x')).toBe('not_found');
    expect(await rooms.editMessage(room, 'no-existe', 'x')).toBe('not_found');
    expect((await rooms.listMessages(room, 'parent')).find((m) => m.id === k.id)?.text).toBe('nuevo');
  });

  it('eraseMessage borra y avisa; un segundo borrado devuelve false', async () => {
    const r = await make();
    const { room } = (await rooms.findRoomByToken(r.parentToken))!;
    const k = await getRoomStore().insertMessage({ roomId: room.id, sender: 'king', kind: 'text', body: 'x' });
    expect(await rooms.eraseMessage(room, k.id)).toBe(true);
    expect(await rooms.eraseMessage(room, k.id)).toBe(false);
  });

  it('editRoom cambia nombre y nivel de lectura', async () => {
    const r = await make();
    const { room } = (await rooms.findRoomByToken(r.parentToken))!;
    expect(await rooms.editRoom(room, { childName: 'Lucía Marina', readingLevel: 'learning' })).toBe(true);
    const again = (await rooms.findRoomByToken(r.parentToken))!.room;
    expect(again.childName).toBe('Lucía Marina');
    expect(again.readingLevel).toBe('learning');
  });

  it('rotateChildLink invalida el enlace anterior y el nuevo funciona', async () => {
    const r = await make();
    const { room } = (await rooms.findRoomByToken(r.parentToken))!;
    const nuevo = await rooms.rotateChildLink(room, r.parentToken);
    expect(nuevo).not.toBe(r.childToken);
    expect(await rooms.findRoomByToken(r.childToken)).toBeNull();
    expect((await rooms.findRoomByToken(nuevo))?.role).toBe('child');
  });

  it('eraseRoom borra el portal: ya no se encuentra por ningún enlace', async () => {
    const r = await make();
    const { room } = (await rooms.findRoomByToken(r.parentToken))!;
    await rooms.eraseRoom(room);
    expect(await rooms.findRoomByToken(r.parentToken)).toBeNull();
    expect(await rooms.findRoomByToken(r.childToken)).toBeNull();
  });

  it('con cobros activos: prueba gratis con tope por creador (TRIALS_PER_CREATOR); con cobros apagados, sin límites', async () => {
    vi.stubEnv('PAYMENTS_OFF', '0');
    vi.stubEnv('STRIPE_FAKE', '1');
    const creador = `tope-${Math.random()}`;
    const a = await rooms.createRoom(base, creador);
    expect(a.plan).toBe('trial');
    for (let i = 1; i < TRIALS_PER_CREATOR; i++) await rooms.createRoom(base, creador);
    const found = (await rooms.findRoomByToken(a.parentToken))!;
    expect(rooms.roomAccess(found.room).plan).toBe('trial');
    expect(rooms.roomAccess(found.room, Date.parse(found.room.trialEndsAt!) + 1).locked).toBe(true);
    await expect(rooms.createRoom(base, creador)).rejects.toMatchObject({ code: 'TRIAL_USED' });
    await expect(rooms.addChildText({ ...found.room, trialEndsAt: new Date(Date.now() - 1000).toISOString() }, 'hola')).rejects.toMatchObject({ code: 'TRIAL_ENDED' });
  });

  it('normalizeXType acepta solo tipos conocidos (con o sin parámetros)', () => {
    expect(rooms.normalizeAudioType('audio/webm;codecs=opus')).toBe('audio/webm');
    expect(rooms.normalizeImageType('image/jpeg')).toBe('image/jpeg');
    expect(rooms.normalizeVideoType('video/quicktime')).toBe('video/quicktime');
    expect(rooms.normalizeImageType('image/svg+xml')).toBeNull();
    expect(rooms.normalizeAudioType('text/html')).toBeNull();
  });
});

describe('PIN de los padres (servicio)', () => {
  it('sin PIN, el panel está abierto; con PIN, el enlace de padres exige desbloqueo', async () => {
    const r = await make();
    expect((await rooms.findRoomByToken(r.parentToken))?.locked).toBe(false);
    const out = await pin.setPin(r.parentToken, '4821');
    expect(out.ok && out.recovery).toBeTruthy();
    // setPin concede el desbloqueo a este navegador
    expect(await rooms.findRoomByToken(r.parentToken)).not.toBeNull();
    jar.clear(); // otro navegador
    expect(await rooms.findRoomByToken(r.parentToken)).toBeNull();
    expect((await rooms.findRoomByToken(r.parentToken, { allowLocked: true }))?.locked).toBe(true);
    // el niño nunca se bloquea
    expect((await rooms.findRoomByToken(r.childToken))?.locked).toBe(false);
  });

  it('PIN inválido se rechaza; el correcto desbloquea y el incorrecto cuenta fallos', async () => {
    const r = await make();
    expect(await pin.setPin(r.parentToken, '12')).toMatchObject({ ok: false, code: 'INVALID' });
    await pin.setPin(r.parentToken, '4821');
    jar.clear();
    expect(await pin.tryUnlock(r.parentToken, '0000')).toMatchObject({ ok: false, code: 'WRONG', left: 4 });
    expect(await pin.tryUnlock(r.parentToken, '4821')).toEqual({ ok: true });
    expect(await rooms.findRoomByToken(r.parentToken)).not.toBeNull();
  });

  it('5 fallos bloquean el intento, avisan por seguridad y el PIN correcto tampoco entra mientras dura', async () => {
    const r = await make();
    await pin.setPin(r.parentToken, '4821');
    jar.clear();
    let last: Awaited<ReturnType<typeof pin.tryUnlock>> = { ok: true };
    for (let i = 0; i < 5; i++) last = await pin.tryUnlock(r.parentToken, '0000');
    expect(last).toMatchObject({ ok: false, code: 'LOCKED' });
    expect(secAlert).toHaveBeenCalledWith('pin_bloqueo', expect.objectContaining({ bloqueos: 1 }));
    expect(await pin.tryUnlock(r.parentToken, '4821')).toMatchObject({ ok: false, code: 'LOCKED' });
  });

  it('el enlace del niño nunca resuelve un PIN', async () => {
    const r = await make();
    expect(await pin.tryUnlock(r.childToken, '4821')).toMatchObject({ ok: false, code: 'NOT_FOUND' });
    expect(await pin.setPin(r.childToken, '4821')).toMatchObject({ ok: false, code: 'NOT_FOUND' });
  });

  it('removePin exige el PIN actual; recoverPin con el código de rescate lo quita', async () => {
    const r = await make();
    const set = await pin.setPin(r.parentToken, '4821');
    const recovery = set.ok ? set.recovery! : '';
    expect(await pin.removePin(r.parentToken, '1111')).toMatchObject({ ok: false, code: 'WRONG' });
    expect(await pin.recoverPin(r.parentToken, 'CODIGO-MALO')).toMatchObject({ ok: false, code: 'WRONG' });
    expect(await pin.recoverPin(r.parentToken, recovery)).toEqual({ ok: true });
    expect((await rooms.findRoomByToken(r.parentToken))?.room.hasPin).toBe(false);
  });

  it('el PIN es de la familia: un portal nuevo de la misma familia nace protegido', async () => {
    const a = await make();
    await pin.setPin(a.parentToken, '4821');
    const b = await make({ childName: 'Mateo', familyToken: a.familyToken });
    jar.clear();
    expect(await rooms.findRoomByToken(b.parentToken)).toBeNull();
    expect(await pin.familyHasPin(a.familyToken)).toBe(true);
    expect(await pin.familyLockState(a.familyToken)).toBe('locked');
    expect(await pin.tryUnlock(a.familyToken, '4821')).toEqual({ ok: true });
    expect(await pin.familyLockState(a.familyToken)).toBe('open');
    await pin.lockNow(a.familyToken);
    expect(await pin.familyLockState(a.familyToken)).toBe('locked');
  });
});
