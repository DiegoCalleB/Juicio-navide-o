'use client';

import { useChoose } from '@/components/LocaleProvider';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as player from '@/lib/voicePlayer';
import { IconMic, IconPause, IconPlay } from './icons';
import { RoyalAvatar } from './RoyalAvatar';
import type { Character } from './types';

const BARS = 34;

function waveform(seed: number): number[] {
  let s = seed || 1;
  return Array.from({ length: BARS }, (_, i) => {
    s = (s * 16807) % 2147483647;
    const r = s / 2147483647;
    const envelope = Math.sin((i / (BARS - 1)) * Math.PI) * 0.55 + 0.45;
    return Math.max(0.14, Math.min(1, (0.35 + r * 0.65) * envelope));
  });
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

interface VoiceNoteProps {
  /** Identificador estable del mensaje (para que suene una sola nota a la vez). */
  id?: string;
  /** Notas seguidas del mismo remitente que sonarán solas al terminar esta. */
  followUps?: player.Track[];
  duration: number;
  seed: number;
  mine: boolean;
  character: Character;
  /** URL real del audio. Sin ella, reproducción simulada (demo). */
  src?: string;
  /** Vista del peque: botón grande, retrato que respira al hablar y onda viva. El panel de los padres no lo usa. */
  kid?: boolean;
  /** La cadena de voz pide que esta nota simulada suene (borde de subida) o pare (borde de bajada). */
  autoStart?: boolean;
  /** Avisa de que esta nota ha empezado a sonar, real o simulada (para marcarla como escuchada). */
  onPlayStart?: (id: string) => void;
  /** Avisa de que la reproducción simulada ha llegado al final (la cadena decide cuál sigue). */
  onSimEnd?: (id: string) => void;
}

/** Nota de voz: onda determinista; con `src` reproduce audio real (progreso vía rAF). */
export function VoiceNote({ id, followUps, duration, seed, mine, character, src, kid = false, autoStart = false, onPlayStart, onSimEnd }: VoiceNoteProps) {
  const L = useChoose();
  const bars = useMemo(() => waveform(seed), [seed]);
  const real = Boolean(src && id);
  const [simPlaying, setSimPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [, force] = useState(0);
  const startRef = useRef(0);
  const rafRef = useRef(0);
  const playStartRef = useRef(onPlayStart);
  playStartRef.current = onPlayStart;
  const simEndRef = useRef(onSimEnd);
  simEndRef.current = onSimEnd;

  // Con audio real, el estado vive en el reproductor compartido.
  useEffect(() => (real ? player.subscribe(() => force((n) => n + 1)) : undefined), [real]);

  const shared = player.getState();
  const isCurrent = real && shared.id === id;
  const playing = real ? isCurrent && shared.playing : simPlaying;
  const failed = real && shared.failedId === id;

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  // Al empezar a sonar (real o simulada), quien escucha la marca como oída.
  useEffect(() => {
    if (playing && id) playStartRef.current?.(id);
  }, [playing, id]);

  // La cadena con notas simuladas: arranca en el borde de subida de
  // `autoStart` y para en el de bajada (el toque manual no pelea con la cadena).
  const prevAutoRef = useRef(false);
  useEffect(() => {
    if (real) return;
    const was = prevAutoRef.current;
    prevAutoRef.current = autoStart;
    if (autoStart && !was) setSimPlaying(true);
    else if (!autoStart && was) {
      setSimPlaying(false);
      setProgress(0);
    }
  }, [autoStart, real]);

  useEffect(() => {
    if (!playing) return;
    startRef.current = performance.now() - progress * duration * 1000;
    const tick = (now: number) => {
      const p = real ? player.getProgress(id!, duration) : Math.min(1, (now - startRef.current) / (duration * 1000));
      setProgress(p);
      if (!real && p >= 1) {
        setSimPlaying(false);
        if (id) simEndRef.current?.(id);
        setTimeout(() => setProgress(0), 400);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, duration]);

  // Al terminar (o ceder el turno a otra nota) la onda vuelve al principio.
  useEffect(() => {
    if (real && !playing && progress > 0 && !(isCurrent && shared.id === id)) {
      const t = setTimeout(() => setProgress(0), 300);
      return () => clearTimeout(t);
    }
  }, [real, playing, progress, isCurrent, shared.id, id]);

  const toggle = async () => {
    if (!real) return setSimPlaying((p) => !p);
    if (playing) return player.pause();
    await player.play({ id: id!, src: src! }, followUps ?? []);
  };

  const played = Math.round(progress * BARS);
  const shown = playing || progress > 0 ? progress * duration : duration;
  const inkColor = mine ? '#3a2208' : character.theme.ink;
  const inkSoftColor = `color-mix(in srgb, ${inkColor} 30%, transparent)`;

  return (
    <div className={`flex items-center gap-2.5 ${kid ? 'w-[16.5rem]' : 'w-[15.5rem]'}`}>
      {!mine && (
        <div className="relative shrink-0">
          {kid && playing && <span aria-hidden className="anim-seal-pulse absolute inset-0 rounded-full border-[2.5px] border-[#f2c94c]" />}
          <span className={`block ${kid && playing ? 'anim-breathe' : ''}`}>
            <RoyalAvatar character={character} size={kid ? 48 : 42} />
          </span>
          {kid ? (
            <span aria-hidden className="absolute -bottom-0.5 -right-0.5 grid size-[19px] place-items-center rounded-full bg-[#f2c94c] shadow ring-2 ring-[#fbf5e6]">
              <IconMic className="size-[11px] text-[#3a2208]" />
            </span>
          ) : (
            <span className="absolute -bottom-0.5 -right-0.5 grid size-[18px] place-items-center rounded-full bg-[#fbf5e6]">
              <span className="size-2.5 rounded-full" style={{ background: character.theme.ink }} />
            </span>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? L('Pausar nota de voz', 'Pause voice note') : L('Reproducir nota de voz', 'Play voice note')}
        className={kid ? 'relative grid size-12 shrink-0 place-items-center rounded-full transition-transform active:scale-90' : 'grid size-9 shrink-0 place-items-center rounded-full transition-transform active:scale-90'}
        style={kid ? { color: inkColor, background: `color-mix(in srgb, ${inkColor} 14%, transparent)` } : { color: inkColor }}
      >
        {kid && playing && <span aria-hidden className="anim-seal-pulse absolute inset-0 rounded-full" style={{ background: `color-mix(in srgb, ${inkColor} 22%, transparent)` }} />}
        {playing ? <IconPause className={kid ? 'relative size-8' : 'size-7'} /> : <IconPlay className={kid ? 'relative size-8' : 'size-7'} />}
      </button>
      <div className="min-w-0 flex-1">
        <div className={`relative flex items-center gap-[2px] ${kid ? 'h-8' : 'h-7'}`} aria-hidden>
          {bars.map((h, i) => (
            <span key={i} className={`w-[3px] rounded-full transition-colors duration-150 ${kid && playing && Math.abs(i - played) <= 2 ? 'anim-eqbar' : ''}`} style={{ height: `${h * 100}%`, background: i < played ? inkColor : inkSoftColor, animationDelay: kid && playing && Math.abs(i - played) <= 2 ? `${(i % 3) * 0.13}s` : undefined }} />
          ))}
          <span className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full shadow" style={{ background: inkColor, left: `calc(${progress * 100}% - 6px)` }} />
        </div>
        <p className={`mt-0.5 tabular-nums ${kid ? 'text-[12px] font-semibold' : 'text-[11px]'} ${mine ? 'text-[#3a2208]/70' : 'text-[#5b3a1e]/70'}`}>
          {failed ? L('Toca otra vez', 'Tap again') : fmt(shown)}
        </p>
      </div>
    </div>
  );
}
