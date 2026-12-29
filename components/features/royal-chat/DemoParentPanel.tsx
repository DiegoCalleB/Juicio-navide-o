'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CharacterProfile } from '@/lib/characters';
import { appendDictado } from '@/lib/dictado';
import type { RoomMessageDTO } from '@/lib/royal';
import { DictadoBoton } from './DictadoBoton';
import { RoyalAvatar } from './RoyalAvatar';
import { VoiceNote } from './VoiceNote';
import { fmtTime, seedFrom, voiceFollowUps, type ApiResult } from './mapping';
import { useRoomEvents } from './useRoomEvents';

const MAX_CHARS = 300;
const TYPING_SIGNAL_EVERY_MS = 2500;

interface DemoParentPanelProps {
  /** Base de la API de la demo para este lado (`/api/demo/<sesión>/padres`). */
  apiBase: string;
  /** Etiqueta inofensiva para el dictado (nunca un token de portal). */
  dictadoToken: string;
  character: CharacterProfile;
  childName: string;
}

/**
 * Vista de los padres de la demo pública de doble vista: el panel reducido a lo
 * esencial — leer lo que responde el peque (en directo, con su presencia) y
 * escribir como el personaje, con su voz. Sin pase, sin correo, sin ajustes:
 * es un escaparate del panel de verdad, conectado al mismo portal demo que ve
 * la vista del peque.
 */
export function DemoParentPanel({ apiBase, dictadoToken, character, childName }: DemoParentPanelProps) {
  const [messages, setMessages] = useState<RoomMessageDTO[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [sentNote, setSentNote] = useState<string | null>(null);
  const [gone, setGone] = useState(false);
  const [presence, setPresence] = useState<{ online: boolean; openedAt?: string }>({ online: false });
  const [childTyping, setChildTyping] = useState(false);
  const versionRef = useRef('');
  const endRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastSignalAt = useRef(0);

  const refresh = useCallback(async () => {
    const res = await fetch(`${apiBase}/messages?v=${encodeURIComponent(versionRef.current)}`, { cache: 'no-store' });
    if (res.status === 404) {
      setGone(true);
      return;
    }
    const body = (await res.json()) as ApiResult<{ version: string; unchanged?: boolean; messages?: RoomMessageDTO[] }>;
    if (!body.ok || !body.data) return;
    versionRef.current = body.data.version;
    if (body.data.unchanged || !body.data.messages) return;
    setMessages(body.data.messages);
  }, [apiBase]);

  const onTyping = useCallback(() => {
    setChildTyping(true);
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setChildTyping(false), 4500);
  }, []);

  const onPresence = useCallback((p: { online: boolean; openedAt?: string }) => {
    setPresence(p);
  }, []);

  useRoomEvents('demo', { apiBase, onRefresh: refresh, onTyping, onPresence });

  useEffect(() => () => clearTimeout(typingTimer.current), []);

  useEffect(() => {
    if (messages.length === 0) return;
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages.length, childTyping]);

  /** Aviso (limitado) al peque de que el personaje está escribiendo. */
  const signalTyping = () => {
    const now = Date.now();
    if (now - lastSignalAt.current < TYPING_SIGNAL_EVERY_MS) return;
    lastSignalAt.current = now;
    void fetch(`${apiBase}/typing`, { method: 'POST' }).catch(() => undefined);
  };

  const send = async () => {
    const value = text.trim();
    if (!value || sending) return;
    setSending(true);
    setNotice(null);
    setSentNote(null);
    try {
      const res = await fetch(`${apiBase}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: value, mode: 'voice' }),
      });
      const body = (await res.json()) as ApiResult<{ delivered: 'voice' | 'text'; fallback?: string }>;
      if (!body.ok) throw new Error(body.error?.message ?? 'No se ha podido enviar.');
      setText('');
      setSentNote(
        body.data?.delivered === 'voice'
          ? `¡Enviado! ${character.shortName} lo dirá con su voz en el portal de ${childName}.`
          : 'Enviado por escrito (la voz está descansando ahora mismo).',
      );
      await refresh();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'No se ha podido enviar. Inténtalo otra vez.');
    } finally {
      setSending(false);
    }
  };

  if (gone) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-[#0a1220] px-6 text-center text-[#e8f1ff]">
        <p className="font-serif text-xl">La demo no está disponible ahora mismo</p>
        <p className="mt-2 text-sm text-[#e8f1ff]/60">Vuelve a intentarlo dentro de un rato.</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-[#0a1220] text-[#e8f1ff]">
      <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <RoyalAvatar character={character} size={44} />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[.18em] text-[#5eead4]">Panel de los padres · Demo</p>
          <p className="truncate text-[15px] font-semibold leading-tight">Escribes como {character.name}</p>
          <p aria-live="polite" className="truncate text-[12px] text-[#e8f1ff]/60">
            {childTyping
              ? `${childName} está escribiendo…`
              : presence.online
                ? `${childName} está ahora en su portal`
                : presence.openedAt
                  ? `${childName} ya ha abierto su portal`
                  : `El portal de ${childName}, en directo`}
          </p>
        </div>
      </header>

      <div className="flex-1 space-y-2.5 overflow-y-auto px-3 py-3">
        {messages.map((m, i) => (
          <DemoPanelMessage
            key={m.id}
            m={m}
            character={character}
            childName={childName}
            followUps={voiceFollowUps(messages, i, (x) => ({ id: x.id, from: x.from, voiceSrc: x.kind === 'voice' ? x.audioUrl : undefined }))}
          />
        ))}
        {childTyping && <p className="pl-1 text-[12px] italic text-[#e8f1ff]/50">{childName} está escribiendo…</p>}
        <div ref={endRef} />
      </div>

      <div className="border-t border-white/10 px-3 pb-3 pt-2">
        {notice && (
          <p role="alert" className="mb-2 rounded-lg bg-[#8a1a1f]/25 px-3 py-2 text-[13px] text-[#ffb4b4]">
            {notice}
          </p>
        )}
        {sentNote && !notice && (
          <p aria-live="polite" className="mb-2 rounded-lg bg-[#5eead4]/10 px-3 py-2 text-[13px] text-[#5eead4]">
            {sentNote}
          </p>
        )}
        <label htmlFor="demo-panel-texto" className="sr-only">
          Escribe como {character.name} para {childName}
        </label>
        <textarea
          id="demo-panel-texto"
          value={text}
          maxLength={MAX_CHARS}
          rows={3}
          placeholder={`¡Jo, jo, jo! Hola, ${childName}…`}
          onChange={(e) => {
            setText(e.target.value);
            if (e.target.value.trim()) signalTyping();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) void send();
          }}
          className="w-full resize-none rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-[15px] leading-snug text-[#e8f1ff] placeholder:text-[#e8f1ff]/35 focus:border-[#5eead4]/60 focus:outline-none"
        />
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-[11px] tabular-nums text-[#e8f1ff]/40">
            {text.length}/{MAX_CHARS}
          </span>
          <button
            type="button"
            onClick={() => void send()}
            disabled={!text.trim() || sending}
            className="min-h-11 rounded-full bg-[#f2c94c] px-5 text-[14px] font-bold text-[#3a2208] transition active:scale-95 disabled:opacity-40 motion-reduce:transition-none"
          >
            {sending ? 'Enviando…' : `Enviar como ${character.shortName}`}
          </button>
        </div>
        <DictadoBoton token={dictadoToken} onText={(t) => setText((prev) => appendDictado(prev, t, MAX_CHARS))} />
        <p className="mt-1.5 text-[11.5px] leading-snug text-[#e8f1ff]/45">
          Portal ficticio de demostración: lo que escribas lo verá y lo oirá {childName} en la vista del peque, y su respuesta aparecerá aquí.
        </p>
      </div>
    </div>
  );
}

function DemoPanelMessage({
  m,
  character,
  childName,
  followUps,
}: {
  m: RoomMessageDTO;
  character: CharacterProfile;
  childName: string;
  followUps: { id: string; src: string }[];
}) {
  if (m.from === 'system') {
    return <p className="mx-auto w-fit max-w-[90%] rounded-xl bg-white/5 px-3 py-1.5 text-center text-[11.5px] text-[#e8f1ff]/50">Aviso automático: “{m.text}”</p>;
  }
  const child = m.from === 'child';
  return (
    <div className={`flex ${child ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[88%] rounded-2xl px-3 py-2 shadow ${child ? 'rounded-bl-md bg-[#fde68a] text-[#2b1b0e]' : 'rounded-br-md bg-[#eaf2ff] text-[#2b1b0e]'}`}>
        <p className="mb-1 text-[11px] font-bold uppercase tracking-wide opacity-60">{child ? childName : character.name}</p>
        {m.kind === 'voice' && <VoiceNote id={m.id} followUps={followUps} duration={m.duration ?? 5} seed={seedFrom(m.id)} mine={child} character={character} src={m.audioUrl} />}
        {m.kind === 'photo' && m.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={m.imageUrl} alt={m.text || 'Foto'} loading="lazy" decoding="async" className="max-h-60 w-56 rounded-xl object-cover" />
        )}
        {m.kind === 'video' && m.videoUrl && <video src={`${m.videoUrl}#t=0.1`} controls playsInline preload="metadata" className="block max-h-72 w-56 rounded-xl bg-black" />}
        {m.text && m.kind !== 'voice' && <p className="whitespace-pre-line text-[15px] leading-snug">{m.text}</p>}
        {m.kind === 'voice' && !child && m.text && <p className="mt-1.5 border-t border-black/10 pt-1.5 text-[13px] leading-snug text-[#5b3a1e]">“{m.text}”</p>}
        <p className="mt-1 text-right text-[10.5px] opacity-60">{fmtTime(m.at)}</p>
      </div>
    </div>
  );
}
