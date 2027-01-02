'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CHILD_AUDIO_ENABLED } from '@/lib/features';
import { useChoose, useLocale } from '@/components/LocaleProvider';
import { ARRIVAL, COUNTDOWN_WINDOW, daysUntil } from '@/lib/daysUntil';
import { playChime } from '@/lib/chime';
import { vibrate } from '@/lib/haptics';
import { chainFrom, nextChainId } from '@/lib/listenAll';
import { MAX_VOICE_SECONDS } from '@/lib/royal';
import { tituloCarta } from '@/lib/carta';
import { CartaComposer } from './CartaComposer';
import { IconBack, IconCamera, IconClose, IconMic, IconSeal, IconSend, IconStar } from './icons';
import { Garland, MagicScene } from './MagicScene';
import { OrientPhoto } from './OrientPhoto';
import { PhotoPicker } from './PhotoPicker';
import { RoyalAvatar } from './RoyalAvatar';
import { useVoiceRecorder, type Recording } from './useVoiceRecorder';
import { VoiceNote } from './VoiceNote';
import type { Character, ChatMessage } from './types';

interface RoyalChatProps {
  character: Character;
  childName: string;
  messages: ChatMessage[];
  /** Qué está haciendo el Rey ahora mismo (para el indicador). */
  kingActivity: KingActivity;
  onVoice: (rec: Recording & { blob: Blob }) => void;
  onText: (text: string) => void;
  /** El niño elige una foto (ya sin comprimir: lo hace el contenedor). */
  onPhoto?: (file: File) => void;
  /** Se llama al escribir (para el aviso en vivo al otro lado). */
  onTyping?: () => void;
  /** Demo sin micrófono real. */
  simulateRecording?: boolean;
  /** Aviso no bloqueante (errores de red, permisos…). */
  notice?: string | null;
  sending?: boolean;
  /** Dentro de otra página (portada): marco de móvil en vez de pantalla completa. */
  embedded?: boolean;
  /** La conexión en directo se ha perdido un rato. */
  reconnecting?: boolean;
  /** Primeros lectores: todo el texto en MAYÚSCULAS. */
  caps?: boolean;
  /** Si se da, aparece el botón para cambiar a MAYÚSCULAS. */
  onToggleCaps?: () => void;
  /** Si se da, no se puede escribir: se muestra esta nota del personaje en lugar del teclado. */
  closedNote?: string | null;
  /** Enseña «faltan N días para…» (solo en el portal real del peque, en castellano o inglés). */
  countdown?: boolean;
  /** Clave local para recordar qué notas ya se han escuchado en este dispositivo (portal real). Sin ella, solo memoria (demo). */
  heardKey?: string;
  /** Si se da, aparece la pastilla «Escribe tu carta a los Reyes» y el compositor de la carta. Solo portales de Reyes reales: la demo nunca lo recibe. */
  onLetter?: (texto: string) => void;
  /** Token del peque para el dictado dentro del compositor de la carta. */
  cartaToken?: string;
}

export type KingActivity = 'recording' | 'typing' | null;

const MIN_RECORD_S = 0.8;
const MAX_TEXT = 300;

export function RoyalChat({
  character,
  childName,
  messages,
  kingActivity,
  onVoice,
  onText,
  onPhoto,
  onTyping,
  simulateRecording = false,
  notice,
  sending = false,
  embedded = false,
  reconnecting = false,
  caps = false,
  onToggleCaps,
  closedNote = null,
  countdown = false,
  heardKey,
  onLetter,
  cartaToken,
}: RoyalChatProps) {
  const L = useChoose();
  const locale = useLocale();
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  const arrival = countdown && (locale === 'es' || locale === 'es-419' || locale === 'en') ? ARRIVAL[character.id] : undefined;
  useEffect(() => {
    if (arrival) setDaysLeft(daysUntil(arrival.month, arrival.day));
  }, [arrival]);
  const countdownText = arrival && daysLeft !== null && daysLeft <= COUNTDOWN_WINDOW
    ? daysLeft === 0 ? L(`¡Hoy es ${arrival.es}!`, `Today is ${arrival.en}!`) : daysLeft === 1 ? L(`Falta 1 día para ${arrival.es}`, `1 day until ${arrival.en}`) : L(`Faltan ${daysLeft} días para ${arrival.es}`, `${daysLeft} days until ${arrival.en}`)
    : null;
  const { recording, elapsed, error, start, stop } = useVoiceRecorder({ simulate: simulateRecording });
  const [hint, setHint] = useState(false);
  const [draft, setDraft] = useState('');
  const [cartaOpen, setCartaOpen] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [videoBox, setVideoBox] = useState<string | null>(null);
  const kingShort = character.shortName;
  const { theme } = character;
  const [tapped, setTapped] = useState(0);
  const busy = kingActivity !== null;
  const logRef = useRef<HTMLDivElement>(null);
  const firstScroll = useRef(true);

  useEffect(() => {
    const el = logRef.current;
    el?.scrollTo({ top: el.scrollHeight, behavior: firstScroll.current ? 'auto' : 'smooth' });
    firstScroll.current = false;
  }, [messages.length, busy]);

  // ── Cadena de voz estilo WhatsApp: al sonar una nota del personaje, al
  // terminar suena la siguiente suya de la conversación, y así hasta la última.
  // Con audio real la encadena el reproductor compartido (los `followUps` de
  // cada nota ya son toda la cadena); aquí solo se conduce la cadena simulada
  // de la demo y se marca cada nota como escuchada al empezar a sonar. ──
  const heardRef = useRef<Set<string>>(new Set());
  const [chainIds, setChainIds] = useState<string[] | null>(null);
  const [simCurrent, setSimCurrent] = useState<string | null>(null);
  const chainRef = useRef<string[] | null>(null);
  chainRef.current = chainIds;
  const simRef = useRef<string | null>(null);
  simRef.current = simCurrent;
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  // Lo ya escuchado se recuerda en este dispositivo (el mismo patrón que la
  // sorpresa o las mayúsculas): al volver, una nota ya oída no cuenta como nueva.
  useEffect(() => {
    if (!heardKey) return;
    try {
      const raw = window.localStorage.getItem(heardKey);
      if (raw) heardRef.current = new Set(JSON.parse(raw) as string[]);
    } catch {
      /* sin almacenamiento: todo cuenta como nuevo */
    }
  }, [heardKey]);

  const markHeard = useCallback(
    (id: string) => {
      if (heardRef.current.has(id)) return;
      heardRef.current.add(id);
      if (!heardKey) return;
      try {
        window.localStorage.setItem(heardKey, JSON.stringify([...heardRef.current].slice(-80)));
      } catch {
        /* sin almacenamiento */
      }
    },
    [heardKey],
  );

  // Una nota ha empezado a sonar: se marca como escuchada. Si es simulada y
  // no es la continuación automática de la cadena, es un toque del peque:
  // la cadena (re)nace desde esa nota. Con audio real no hay nada que
  // conducir: el reproductor ya lleva la cadena en su cola.
  const handlePlayStart = useCallback(
    (id: string) => {
      const m = messagesRef.current.find((x) => x.id === id);
      if (!m || m.kind !== 'voice' || m.from !== 'king') return;
      markHeard(id);
      if (m.src) return;
      if (simRef.current === id) return;
      setSimCurrent(null);
      setChainIds(chainFrom(messagesRef.current, id).map((n) => n.id));
    },
    [markHeard],
  );

  // Una nota simulada ha terminado: la cadena sigue con la siguiente del
  // personaje o se acaba (y no suena nada más hasta el próximo toque).
  const handleSimEnd = useCallback((id: string) => {
    const ids = chainRef.current;
    if (!ids || !ids.includes(id)) return;
    if (simRef.current !== null && simRef.current !== id) return;
    const next = nextChainId(ids, id);
    if (next) setSimCurrent(next);
    else {
      setSimCurrent(null);
      setChainIds(null);
    }
  }, []);

  const finish = async () => {
    const rec = await stop();
    if (rec.seconds < MIN_RECORD_S) {
      setHint(true);
      setTimeout(() => setHint(false), 2200);
      return;
    }
    const blob = rec.blob ?? new Blob([], { type: 'audio/webm' });
    onVoice({ blob, seconds: Math.min(rec.seconds, MAX_VOICE_SECONDS) });
  };

  useEffect(() => {
    if (recording && elapsed >= MAX_VOICE_SECONDS) void finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recording, elapsed]);

  const banner = error ?? notice;

  const submitText = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;
    onText(text.slice(0, MAX_TEXT));
    setDraft('');
  };

  return (
    <div className={embedded ? 'relative flex justify-center' : 'fixed inset-0 z-40 flex justify-center bg-black lg:items-center lg:bg-[radial-gradient(ellipse_at_top,#2a0f4a,#060210)]'}>
      <div
        className={`relative flex w-full max-w-md flex-col overflow-hidden text-[#2b1b0e] ${embedded ? 'h-[560px] rounded-[28px] border border-white/15 shadow-2xl' : 'h-dvh lg:h-[min(calc(100dvh-3rem),52rem)] lg:max-w-lg lg:rounded-[32px] lg:border lg:border-white/15 lg:shadow-[0_30px_90px_rgba(0,0,0,.6)]'}`}
        style={{ background: theme.bg }}
      >
        <MagicScene sky={theme.sky} />

        <header className="relative z-10 flex items-center gap-3 px-2 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] shadow-[0_6px_20px_rgba(0,0,0,.35)]" style={{ background: `linear-gradient(to bottom, ${theme.headerFrom}, ${theme.headerTo})` }}>
          <span aria-hidden className="grid size-9 place-items-center rounded-full text-[#f6d77a]">
            <IconBack className="size-6" />
          </span>
          <button
            type="button"
            aria-label={`Saludar a ${character.name}`}
            onClick={() => {
              setTapped((n) => n + 1);
              playChime();
              vibrate(40);
            }}
            className="relative shrink-0 rounded-full active:scale-95"
          >
            <span aria-hidden className="anim-halo absolute -inset-1.5 rounded-full bg-[radial-gradient(circle,rgba(246,215,122,.55),transparent_70%)] blur-[5px]" />
            <span className="anim-breathe relative block">
              <RoyalAvatar character={character} size={58} />
            </span>
            <span aria-hidden className="absolute -bottom-0.5 -right-0.5 size-4 rounded-full border-2 border-[#3a0d12] bg-[#4cd98a] shadow-[0_0_8px_#4cd98a]" style={{ borderColor: theme.headerTo }} />
            {tapped > 0 && (
              <span key={tapped} aria-hidden className="anim-tap-line pointer-events-none absolute left-full top-1 z-20 ml-2 whitespace-nowrap rounded-2xl rounded-bl-sm bg-[#fbf5e6] px-3 py-1.5 text-[14px] font-bold text-[#2b1b0e] shadow-lg">
                {character.avatarTap}
              </span>
            )}
          </button>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 font-serif text-[19px] font-semibold leading-tight text-[#fff6dc]">
              {character.name}
              <IconSeal className="size-4 text-[#f2c94c]" aria-label="Personaje verificado" />
            </p>
            <p className="text-[13px] text-[#f6d77a]/90" aria-live="polite">
              {kingActivity === 'recording' ? L('grabando un audio…', 'recording a voice note…') : kingActivity === 'typing' ? L('escribiendo…', 'typing…') : (character.fromLabel ?? L(`desde ${character.placeLabel}`, `from ${character.placeLabel}`))}
            </p>
          </div>
          {onToggleCaps && (
            <button
              type="button"
              onClick={onToggleCaps}
              aria-pressed={caps}
              aria-label={L('Letras en mayúsculas', 'Capital letters')}
              className={`mr-1 grid size-10 shrink-0 place-items-center rounded-full text-[15px] font-extrabold transition-colors ${caps ? 'bg-[#f6d77a] text-[#3a2208]' : 'bg-white/15 text-[#fff6dc]'}`}
            >
              {caps ? 'AA' : 'Aa'}
            </button>
          )}
          <Garland sky={theme.sky} />
        </header>

        <div ref={logRef} role="log" aria-label={L('Conversación', 'Conversation')} className={`kid-font relative z-10 flex-1 space-y-2 overflow-y-auto overscroll-contain px-3 pb-4 pt-7 ${caps ? 'uppercase tracking-wide' : ''}`}>
          <p className="mx-auto mb-3 flex w-fit max-w-[88%] items-center gap-1.5 rounded-xl bg-[#f6d77a]/10 px-3 py-1.5 text-center text-[11.5px] leading-snug text-[#f6d77a]">
            <IconStar className="size-3 shrink-0" /> {(character.lineNote ? character.lineNote.replaceAll('{child}', childName) : L(`Línea mágica con ${character.placeLabel}: solo ${childName} y ${character.audience} pueden leerla`, `A magic line with ${character.placeLabel}: only ${childName} and ${character.audience} can read it`))}
          </p>
          {countdownText && (
            <p data-kid-countdown className="mx-auto mb-3 -mt-1 w-fit max-w-[88%] rounded-xl bg-white/10 px-3 py-1 text-center text-[12px] font-semibold text-[#fff6dc]">{countdownText}</p>
          )}

          {messages.length === 0 && !busy && (
            <div className="mx-auto mt-6 max-w-[86%] text-center text-[15px] leading-relaxed text-[#fff6dc]/85">
              <div className="anim-float mx-auto w-fit"><RoyalAvatar character={character} size={96} /></div>
              <p className="mt-2 font-serif text-xl text-[#f6d77a]">{character.kidUi ? character.kidUi.hello.replaceAll('{child}', childName) : L(`¡Hola, ${childName}!`, `Hello, ${childName}!`)}</p>
              <p className="mt-2">{character.selfIntro}. {L('Me alegra mucho que me escribas.', "I'm so happy you're writing to me.")}</p>
              <p className="mt-2 text-[#fff6dc]/70">{CHILD_AUDIO_ENABLED ? L('Escríbeme, mándame un dibujo o mantén pulsado el botón dorado para hablarme.', 'Write to me, send me a drawing or hold the golden button to talk to me.') : L('Escríbeme o mándame una foto o un dibujo.', 'Write to me or send me a photo or a drawing.')}</p>
            </div>
          )}

          {messages.map((m, i) => (
            <Bubble
              key={m.id}
              message={m}
              character={character}
              onOpenPhoto={setLightbox}
              onOpenVideo={setVideoBox}
              followUps={m.kind === 'voice' ? chainFrom(messages, m.id).slice(1).filter((n): n is { id: string; src: string } => typeof n.src === 'string') : undefined}
              onPlayStart={handlePlayStart}
              simAutoStart={simCurrent === m.id}
              onSimEnd={handleSimEnd}
            />
          ))}

          {busy && (
            <div className="flex animate-pop items-end gap-2">
              <div className="flex w-fit max-w-[88%] items-center gap-2.5 rounded-2xl rounded-bl-md bg-[#fbf5e6] px-3.5 py-2.5 shadow-md">
                <span className="anim-breathe relative shrink-0">
                  <RoyalAvatar character={character} size={30} />
                  {kingActivity === 'recording' && (
                    <span aria-hidden className="absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full bg-[#f2c94c] shadow ring-2 ring-[#fbf5e6]">
                      <IconMic className="size-[9px] text-[#3a2208]" />
                    </span>
                  )}
                </span>
                <TypingText character={character} recording={kingActivity === 'recording'} />
                <span aria-hidden className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="anim-dot size-1.5 rounded-full" style={{ background: theme.robe, animationDelay: `${i * 0.18}s` }} />
                  ))}
                </span>
              </div>
            </div>
          )}
        </div>

        {reconnecting && (
          <p role="status" className="relative z-10 mx-3 mb-1 flex items-center justify-center gap-2 rounded-xl bg-[#f6d77a]/15 px-3 py-1.5 text-center text-[12.5px] text-[#f6d77a]">
            <span aria-hidden className="size-2 animate-pulse rounded-full bg-[#f6d77a]" /> {L('Se ha cortado la línea mágica… ¡enseguida vuelve!', 'The magic line flickered… it will be right back!')}
          </p>
        )}
        {banner && (
          <p role="alert" className="relative z-10 mx-3 mb-1 rounded-xl bg-[#e5383b]/90 px-3 py-2 text-center text-[13px] text-white">
            {banner}
          </p>
        )}

        {onLetter && !closedNote && (
          <div className="relative z-10 px-3 pb-1">
            <button
              type="button"
              onClick={() => setCartaOpen(true)}
              className="kid-font flex min-h-11 w-full items-center justify-center gap-2 rounded-full border-2 border-[#f6d77a]/80 bg-[#f6d77a]/10 px-4 text-[14.5px] font-bold text-[#f6d77a] shadow-md transition-transform active:scale-95"
            >
              <span aria-hidden>✉️</span> Escribe tu {tituloCarta(character.id).charAt(0).toLowerCase() + tituloCarta(character.id).slice(1)}
            </button>
          </div>
        )}

        {closedNote ? (
          <p role="status" className={`kid-font relative z-10 mx-3 mb-[max(0.8rem,env(safe-area-inset-bottom))] mt-2 rounded-3xl bg-[#fbf5e6] px-4 py-3.5 text-center text-[15px] leading-snug text-[#3a2208] shadow-md ${caps ? 'uppercase tracking-wide' : ''}`}>
            {closedNote}
          </p>
        ) : (
        <form onSubmit={submitText} className="relative z-10 flex items-end gap-2 px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2">
          <div className="relative flex min-h-12 flex-1 items-center rounded-3xl bg-[#fbf5e6] pl-4 pr-1 shadow-md">
            {recording ? (
              <p className="flex items-center gap-2 text-[15px] text-[#5b3a1e]">
                <span className="size-2.5 animate-pulse rounded-full bg-[#e5383b]" />
                <span className="tabular-nums">{`0:${String(Math.floor(elapsed)).padStart(2, '0')}`}</span>
                <span className="text-[#5b3a1e]/60">{L('Suelta para enviar', 'Let go to send')}</span>
              </p>
            ) : (
              <>
                <label htmlFor="royal-draft" className="sr-only">{character.kidUi?.messageFor ?? L(`Mensaje para ${character.name}`, `Message for ${character.name}`)}</label>
                <input
                  id="royal-draft"
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    onTyping?.();
                  }}
                  maxLength={MAX_TEXT}
                  enterKeyHint="send"
                  autoComplete="off"
                  placeholder={sending ? L('Enviando tu mensaje…', 'Sending your message…') : (character.kidUi?.writeTo ?? L(`Escribe a ${kingShort}…`, `Write to ${kingShort}…`))}
                  className={`kid-font min-w-0 flex-1 bg-transparent py-3 text-[16px] text-[#2b1b0e] placeholder:text-[#5b3a1e]/45 focus:outline-none ${caps ? 'uppercase tracking-wide' : ''}`}
                />
                {onPhoto && (
                  <PhotoPicker
                    onPick={onPhoto}
                    disabled={sending}
                    label={L('Enviar una foto', 'Send a photo')}
                    className="grid size-10 shrink-0 place-items-center rounded-full text-[#5b3a1e]/70 active:bg-black/5 disabled:opacity-50"
                  />
                )}
              </>
            )}
            {hint && (
              <span role="status" className="absolute -top-10 right-0 animate-pop rounded-xl px-3 py-1.5 text-xs text-[#f6d77a] shadow-lg" style={{ background: theme.headerTo }}>
                {L('Mantén pulsado el botón dorado', 'Hold the golden button')}
              </span>
            )}
          </div>
          {CHILD_AUDIO_ENABLED && !draft.trim() && !recording ? (
            <button
              type="button"
              aria-label={L('Mantén pulsado para grabar una nota de voz', 'Hold to record a voice note')}
              disabled={sending}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setHint(false);
                void start();
              }}
              onPointerUp={() => void finish()}
              onPointerCancel={() => void finish()}
              onContextMenu={(e) => e.preventDefault()}
              className="grid size-12 shrink-0 touch-none select-none place-items-center rounded-full bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#3a2208] shadow-lg shadow-black/30 transition-transform duration-150 active:scale-95 disabled:opacity-60"
            >
              <IconMic className="size-6" />
            </button>
          ) : recording ? (
            <button
              type="button"
              aria-label="Soltar para enviar"
              onPointerUp={() => void finish()}
              onPointerCancel={() => void finish()}
              className="grid size-12 shrink-0 touch-none select-none scale-125 place-items-center rounded-full bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#3a2208] shadow-lg shadow-black/30"
            >
              <IconMic className="size-6" />
            </button>
          ) : (
            <button
              type="submit"
              aria-label={`Enviar mensaje a ${character.name}`}
              disabled={sending || !draft.trim()}
              className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#3a2208] shadow-lg shadow-black/30 transition-transform active:scale-95 disabled:opacity-50"
            >
              <IconSend className="ml-0.5 size-5" />
            </button>
          )}
        </form>
        )}

        {videoBox && (
          <div role="dialog" aria-modal="true" aria-label={L('Vídeo', 'Video')} className="fixed inset-0 z-50 grid place-items-center bg-black">
            <video src={videoBox} autoPlay controls playsInline className="max-h-full max-w-full" />
            <button type="button" aria-label={L('Cerrar', 'Close')} onClick={() => setVideoBox(null)} className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] grid size-11 place-items-center rounded-full bg-white/15 text-white">
              <IconClose className="size-6" />
            </button>
          </div>
        )}

        {cartaOpen && onLetter && (
          <CartaComposer
            character={character}
            childName={childName}
            token={cartaToken ?? ''}
            sending={sending}
            onClose={() => setCartaOpen(false)}
            onSend={(texto) => {
              onLetter(texto);
              setCartaOpen(false);
            }}
          />
        )}

        {lightbox && (
          <div role="dialog" aria-modal="true" aria-label="Foto" className="absolute inset-0 z-30 grid place-items-center bg-black/90 p-3" onClick={() => setLightbox(null)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightbox} alt="Foto en grande" className="max-h-full max-w-full rounded-xl object-contain" />
            <button type="button" aria-label={L('Cerrar', 'Close')} className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] grid size-11 place-items-center rounded-full bg-white/15 text-white">
              <IconClose className="size-6" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** La burbuja del chat del peque, tal cual la ve él. La exporta también el paso «Así lo verá» del inicio guiado (FlujoInicio), para que el padre vea el mensaje con el MISMO render, no una imitación. */
export function Bubble({ message, character, onOpenPhoto, onOpenVideo, followUps, onPlayStart, simAutoStart, onSimEnd }: { message: ChatMessage; character: Character; onOpenPhoto: (src: string) => void; onOpenVideo?: (src: string) => void; followUps?: { id: string; src: string }[]; onPlayStart?: (id: string) => void; simAutoStart?: boolean; onSimEnd?: (id: string) => void }) {
  const L = useChoose();
  if (message.from === 'system' && message.kind === 'text') {
    return (
      <div className="flex animate-pop justify-start">
        <div className="relative mr-auto max-w-[82%] rounded-2xl rounded-bl-md bg-[#fbf5e6] px-3 py-2 text-[#2b1b0e] shadow-md ring-1 ring-[#f6d77a]/60">
          <p className="whitespace-pre-line text-[16.5px] leading-snug">{message.text}</p>
          <span className="mt-0.5 flex justify-end text-[10.5px] text-[#5b3a1e]/55">{message.time}</span>
        </div>
      </div>
    );
  }
  const mine = message.from === 'child';
  const esCarta = message.kind === 'text' && message.effect === 'letter';
  const shell = mine
    ? 'ml-auto rounded-2xl rounded-br-md bg-gradient-to-b from-[#f8e08e] to-[#ecc25a] text-[#2b1b0e]'
    : 'mr-auto rounded-2xl rounded-bl-md bg-[#fbf5e6] text-[#2b1b0e] anim-arrive ring-1 ring-[#f6d77a]/60';

  return (
    <div className={`flex ${mine ? 'animate-pop justify-end' : 'justify-start'}`}>
      <div className={`relative shadow-md ${esCarta ? 'w-[86%] max-w-[19rem] rounded-lg border-2 border-[#d9a23a]/80 bg-[#fffaf0] px-3.5 py-3' : `max-w-[82%] ${shell} ${message.kind === 'photo' || message.kind === 'video' ? 'overflow-hidden p-1' : 'px-3 py-2'}`}`}>
        {!mine && (message.kind === 'text' || message.kind === 'voice') && <Sparkles />}
        {esCarta && (
          <p className="mb-1.5 flex items-center gap-1.5 font-serif text-[12.5px] font-bold uppercase tracking-wide text-[#8a6d1f]">
            <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-[#d9a23a] text-[13px] normal-case text-white">✉</span>
            {tituloCarta(character.id)}
          </p>
        )}
        {message.kind === 'text' && (esCarta ? (
          <p className="whitespace-pre-line font-serif text-[15.5px] leading-relaxed text-[#3a2a12]">{message.text}</p>
        ) : (
          <p className={`whitespace-pre-line leading-snug ${mine ? 'text-[15px]' : 'text-[17.5px]'}`}>{message.text}</p>
        ))}
        {message.kind === 'voice' && <VoiceNote kid id={message.id} followUps={followUps} duration={message.duration} seed={message.seed} mine={mine} character={character} src={message.src} autoStart={simAutoStart} onPlayStart={onPlayStart} onSimEnd={onSimEnd} />}
        {message.kind === 'photo' && (
          <figure className="w-64">
            {message.src ? (
              <button type="button" onClick={() => onOpenPhoto(message.src!)} className="block w-full overflow-hidden rounded-xl" aria-label="Ver la foto en grande">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={message.src} alt={message.caption || 'Foto'} loading="lazy" decoding="async" className="max-h-72 w-full bg-black/10 object-cover" />
              </button>
            ) : (
              <div className="overflow-hidden rounded-xl"><OrientPhoto /></div>
            )}
            {message.caption && <figcaption className="px-2 pb-1 pt-1.5 text-[14px] leading-snug">{message.caption}</figcaption>}
          </figure>
        )}
        {message.kind === 'video' && (
          <figure className="w-64">
            <button type="button" onClick={() => onOpenVideo?.(message.src)} className="relative block w-full overflow-hidden rounded-xl bg-black" aria-label={L('Ver el vídeo', 'Watch the video')}>
              <video src={`${message.src}#t=0.1`} muted playsInline preload="metadata" className="max-h-80 w-full object-cover" />
              <span aria-hidden className="absolute inset-0 grid place-items-center">
                <span className="grid size-16 place-items-center rounded-full bg-black/45 ring-2 ring-white/80 backdrop-blur-sm">
                  <span className="ml-1 block size-0 border-y-[12px] border-l-[20px] border-y-transparent border-l-white" />
                </span>
              </span>
            </button>
            {message.caption && <figcaption className="px-2 pb-1 pt-1.5 text-[14px] leading-snug">{message.caption}</figcaption>}
          </figure>
        )}
        <span className={`mt-0.5 flex items-center justify-end gap-1 text-[10.5px] ${mine ? 'text-[#3a2208]/60' : 'text-[#5b3a1e]/55'}`}>
          {message.time}
          {mine && (
            <span className="flex" style={{ color: character.theme.robe }} aria-label="Enviado">
              <IconStar className="size-3" />
              <IconStar className="-ml-1 size-3" />
            </span>
          )}
        </span>
      </div>
    </div>
  );
}

/** Mini destellos que suben cuando llega un mensaje del personaje. */
function Sparkles() {
  return (
    <span aria-hidden className="pointer-events-none absolute -top-2.5 left-2 right-2 h-0">
      {[6, 30, 52, 76, 94].map((left, i) => (
        <span key={left} className="anim-spark absolute text-[15px] text-[#f2c94c]" style={{ left: `${left}%`, animationDelay: `${0.12 + i * 0.13}s` }}>✦</span>
      ))}
    </span>
  );
}

/** "Papá Noel está escribiendo…" y, pasados unos segundos, una gracia del taller. */
function TypingText({ character, recording }: { character: Character; recording: boolean }) {
  const L = useChoose();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (recording) return;
    const t = setInterval(() => setStep((n) => n + 1), 4200);
    return () => clearInterval(t);
  }, [recording]);
  const quips = character.typingQuips;
  const quip = !recording && step > 0 && quips.length > 0 ? quips[(step - 1) % quips.length] : null;
  return (
    <span className="text-[13px] text-[#5b3a1e]">
      {quip ? `${character.shortName} ${quip}` : (character.kidUi ? (recording ? character.kidUi.recording : character.kidUi.typing) : L(`${character.name} está ${recording ? 'grabando un audio' : 'escribiendo'}…`, `${character.name} is ${recording ? 'recording a voice note' : 'typing'}…`))}
    </span>
  );
}
