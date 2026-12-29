import 'server-only';

/**
 * Bus de eventos en memoria por sala (alimenta el canal SSE).
 * Cubre una instancia del servidor. Con varias réplicas, sustituir por
 * Supabase Realtime Broadcast o Redis manteniendo esta misma interfaz;
 * mientras tanto el cliente refresca por sondeo de respaldo.
 */
export type Audience = 'child' | 'parent';

export type RoomEvent =
  | { type: 'refresh' }
  | { type: 'typing'; from: Audience }
  /** El niño entra o sale del portal (solo se avisa a los padres). `openedAt` = cuándo abrió el mensaje de entrada; `visitedAt` = cuándo entró en su portal por primera vez (aunque aún no haya abierto el mensaje). */
  | { type: 'presence'; online: boolean; openedAt?: string; visitedAt?: string };

type Listener = (event: RoomEvent) => void;

interface Subscriber {
  audience: Audience;
  listener: Listener;
}

const g = globalThis as unknown as { __roomBus?: Map<string, Set<Subscriber>> };
const bus = () => (g.__roomBus ??= new Map());

/** Cuándo abrió el niño el mensaje de entrada (en memoria; se pierde al reiniciar). */
const gOpened = globalThis as unknown as { __roomOpened?: Map<string, string> };
const opened = () => (gOpened.__roomOpened ??= new Map());

/** Cuándo entró el niño en su portal por primera vez (en memoria; se pierde al reiniciar). Simétrico a `opened`: permite distinguir «no ha llegado» de «llegó y aún no ha abierto». */
const gVisited = globalThis as unknown as { __roomVisited?: Map<string, string> };
const visited = () => (gVisited.__roomVisited ??= new Map());

export const MAX_SUBSCRIBERS_PER_ROOM = 8;

export function subscribe(roomId: string, audience: Audience, listener: Listener): (() => void) | null {
  const room = bus();
  const set = room.get(roomId) ?? new Set<Subscriber>();
  if (set.size >= MAX_SUBSCRIBERS_PER_ROOM) return null;
  const sub: Subscriber = { audience, listener };
  const wasOnline = audience === 'child' && childOnline(roomId);
  if (audience === 'child') markVisited(roomId);
  set.add(sub);
  room.set(roomId, set);
  if (audience === 'child' && !wasOnline) publish(roomId, presenceEvent(roomId, true), 'parent');
  return () => {
    set.delete(sub);
    if (set.size === 0) room.delete(roomId);
    if (audience === 'child' && !childOnline(roomId)) publish(roomId, presenceEvent(roomId, false), 'parent');
  };
}

export function childOnline(roomId: string): boolean {
  for (const sub of bus().get(roomId) ?? []) if (sub.audience === 'child') return true;
  return false;
}

export function presenceEvent(roomId: string, online = childOnline(roomId)): RoomEvent {
  const openedAt = opened().get(roomId);
  const visitedAt = visited().get(roomId);
  return { type: 'presence', online, ...(openedAt ? { openedAt } : {}), ...(visitedAt ? { visitedAt } : {}) };
}

/** El niño ha entrado en su portal: se anota la primera vez (las siguientes no mueven la hora). */
export function markVisited(roomId: string): void {
  if (visited().has(roomId)) return;
  if (visited().size > 5000) visited().clear();
  visited().set(roomId, new Date().toISOString());
}

/** El niño ha abierto el mensaje de entrada: se avisa a los padres. */
export function markOpened(roomId: string): void {
  const at = new Date().toISOString();
  if (opened().size > 5000) opened().clear();
  opened().set(roomId, at);
  publish(roomId, presenceEvent(roomId, true), 'parent');
}

/** `to` limita el destinatario; sin él, llega a todos los conectados del portal. */
export function publish(roomId: string, event: RoomEvent, to?: Audience): void {
  for (const sub of bus().get(roomId) ?? []) {
    if (to && sub.audience !== to) continue;
    try {
      sub.listener(event);
    } catch {
      /* un oyente roto no debe afectar al resto */
    }
  }
}

/** Avisa a ambos lados de que hay cambios; admite entrega diferida. */
export function publishRefresh(roomId: string, deliverAt?: string): void {
  publish(roomId, { type: 'refresh' });
  const delay = deliverAt ? Date.parse(deliverAt) - Date.now() : 0;
  if (delay > 500 && delay < 2 * 60 * 60_000) {
    const t = setTimeout(() => publish(roomId, { type: 'refresh' }), delay + 200);
    t.unref?.();
  }
}
