'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { vibrate } from '@/lib/haptics';
import { trackClick } from '@/lib/clientEvents';
import { appendDictado, dictadoExtForMime, DICTADO_PANEL_MAX_SEGUNDOS } from '@/lib/dictado';
import { enPlural, esPersonajePlural } from '@/lib/plural';
import { heroFor, seasonPhase } from '@/lib/brand';
import { estadoPresencia } from '@/lib/presencia';
import { frasesApertura } from '@/lib/frases-apertura';
import { tituloCarta } from '@/lib/carta';
import { claveModoPanel, modoInicialPanel } from '@/lib/modo-panel';
import { DictadoBoton } from './DictadoBoton';
import { fillChild, type CharacterProfile } from '@/lib/characters';
import { KING_VOICE_ENABLED } from '@/lib/features';
import { compressForChat } from '@/lib/image';
import { MAX_VIDEO_BYTES, REPLY_DELAYS, TRIAL_VOICE_MESSAGES, type ReplyDelay, type RoomMessageDTO } from '@/lib/royal';
import { IconCamera, IconClose, IconFilm, IconSeal } from './icons';
import { fmtTime, seedFrom, voiceFollowUps, type ApiResult } from './mapping';
import { ReactionCamera } from './ReactionCamera';
import { ReactionReview } from './ReactionReview';
import { IdeasList } from './IdeasList';
import { AssistantBox } from './AssistantBox';
import { PhotoPicker } from './PhotoPicker';
import { DeletePortal } from './DeletePortal';
import { RoomAdmin } from './RoomAdmin';
import { DonateCard } from './DonateCard';
import { ApoyoAviso } from './ApoyoAviso';
import { InviteFamilies } from './InviteFamilies';
import { SocialInvite } from './SocialInvite';
import { PassOffer, type BillingInfo } from './PassOffer';
import { InstallApp } from '@/components/features/InstallApp';
import { EmailLink } from './EmailLink';
import { FlujoInicio } from './FlujoInicio';
import { hasSavedEmail } from '@/lib/myEmail';
import { EmailNudge } from './EmailNudge';
import { NochebuenaShareCard } from './NochebuenaShareCard';
import { ReyesShareCard } from './ReyesShareCard';
import { RatoncitoPassCard } from './RatoncitoPassCard';
import { InstaFollowCard } from './InstaFollowCard';
import { FirstMessageNudge } from './FirstMessageNudge';
import { ShareMomentCard } from './ShareMomentCard';
import { RecordPrepCard } from './RecordPrepCard';
import { FeedbackButton } from '@/components/features/FeedbackButton';
import { PinSettings } from './PinSettings';
import { useAutoLock } from './useAutoLock';
import { loadFamily } from '@/lib/myFamily';
import { loadRooms, saveRoom } from '@/lib/myRooms';
import { RoyalAvatar } from './RoyalAvatar';
import { SchedulePlanner } from './SchedulePlanner';
import { useReactionRecorder } from './useReactionRecorder';
import { useVoiceRecorder } from './useVoiceRecorder';
import { useRoomEvents } from './useRoomEvents';
import { VoiceNote } from './VoiceNote';
import { PresenciaEnVivo } from './PresenciaEnVivo';
import { R, useChoose, useLocale, useRegional } from '@/components/LocaleProvider';

const MAX_CHARS = 300;
const COUNTDOWN_SECONDS = 5;
const TYPING_SIGNAL_EVERY_MS = 2500;
const DELAY_LABEL: Record<ReplyDelay, string> = { 0: 'Ahora', 2: '2 min', 10: '10 min', 30: '30 min' };

interface PajePanelProps {
  /** Ayudante para escribir (Gemini) disponible en el servidor. */
  assistant?: boolean;
  token: string;
  childLink: string;
  character: CharacterProfile;
  childName: string;
  /** Solo el elfo: nombre y género que eligió la familia. */
  characterAlias?: string | null;
  characterGender?: string | null;
  /** ¿Lee ya el niño? Ajusta consejos y mayúsculas. */
  readingLevel?: 'yes' | 'learning' | 'no';
  billing?: BillingInfo;
  /** El portal tiene PIN de padres (bloqueo). */
  hasPin?: boolean;
  /** Reserva de huecos (CLS): qué tarjetas saldrán tras el primer mensaje, leído en el servidor de la cookie del panel. */
  reservaTrasMensaje?: 'no' | 'tarjetas' | 'solo-correo';
  /** La tarjeta del Pase se descartó con su ✕ hace menos de 14 días (cookie leída en el servidor): no vuelve a salir (V3). */
  paseDescartado?: boolean;
  /** La tarjeta de Instagram se descartó con su ✕ o se pulsó su botón (cookie leída en el servidor): no vuelve a salir en este navegador. */
  instaDescartada?: boolean;
  /** La familia no ha guardado ningún correo (leído en el servidor de parent_contacts): sin correo, perder el enlace es perder el portal. */
  sinCorreo?: boolean;
}

interface Access {
  plan: 'free' | 'trial' | 'pass';
  trialEndsAt: string | null;
  locked: boolean;
}

/** "quedan 2 días" / "quedan 5 horas" */
/** Tiempo que queda de prueba, en el idioma del panel. */
function timeLeft(iso: string, en = false): string {
  const ms = Date.parse(iso) - Date.now();
  const h = Math.max(1, Math.ceil(ms / 3_600_000));
  if (en) {
    if (h < 24) return h === 1 ? 'less than 1 hour left' : `${h} hours left`;
    const d = Math.ceil(h / 24);
    return d === 1 ? '1 day left' : `${d} days left`;
  }
  if (h < 24) return h === 1 ? 'queda menos de 1 hora' : `quedan ${h} horas`;
  const d = Math.ceil(h / 24);
  return d === 1 ? 'queda 1 día' : `quedan ${d} días`;
}

/** Panel secreto de los padres: ven lo que escribe el niño y contestan como el personaje. */
export function PajePanel({ token, childLink, character, childName, characterAlias = null, characterGender = null, readingLevel = 'yes', billing, hasPin = false, assistant = false, reservaTrasMensaje = 'no', paseDescartado = false, instaDescartada = false, sinCorreo = false }: PajePanelProps) {
  const locale = useLocale();
  useAutoLock(hasPin, token);
  const r = useRegional();
  const L = useChoose();
  const [access, setAccess] = useState<Access>({ plan: 'free', trialEndsAt: null, locked: false });
  const [roomCreatedAt, setRoomCreatedAt] = useState<string | null>(null);
  const [offerOpen, setOfferOpen] = useState(false);
  /** Línea fina del Pase en los ajustes (V3): la oferta completa se despliega solo al tocarla. */
  const [paseAjustes, setPaseAjustes] = useState(false);
  const [familyHref, setFamilyHref] = useState<string | null>(null);
  useEffect(() => {
    const f = loadFamily();
    setFamilyHref(f ? `/familia/${f}` : null);
  }, []);
  // Si la prueba termina con el panel abierto, se muestra la oferta en ese momento.
  useEffect(() => {
    if (access.plan !== 'trial' || access.locked || !access.trialEndsAt) return;
    const ms = Date.parse(access.trialEndsAt) - Date.now();
    if (ms > 2_147_000_000) return;
    const t = setTimeout(() => setAccess((a) => ({ ...a, locked: true })), Math.max(0, ms) + 1000);
    return () => clearTimeout(t);
  }, [access]);
  const [messages, setMessages] = useState<RoomMessageDTO[]>([]);
  const [apoyoAviso, setApoyoAviso] = useState(false);
  const [text, setText] = useState('');
  // Dictado por voz del compositor: grabar → transcribir (POST /api/transcribe, superficie
  // «panel») → el texto cae en el campo, editable, y el padre lo envía con el botón de siempre.
  // La voz real del padre nunca llega al portal del peque: el audio se descarta en el servidor.
  // Solo en portales en castellano (la transcripción es en castellano, como la voz del personaje).
  const { recording, elapsed, error: errorGrabacion, start, stop } = useVoiceRecorder();
  const [soportaDictado, setSoportaDictado] = useState(false);
  const [transcribiendo, setTranscribiendo] = useState(false);
  const [errorDictado, setErrorDictado] = useState('');
  const subiendoDictadoRef = useRef(false);
  const dictadoCanceladoRef = useRef(false);
  const dictadoDisponible = soportaDictado && (locale === 'es' || locale === 'es-419');
  // Frases de apertura en un toque (P2: la página en blanco del primer mensaje): solo antes
  // del primer mensaje del personaje y solo en portales en castellano, como el dictado.
  // Tocar una la inserta en el compositor con el mismo pegado del dictado y queda editable.
  const hayMensajeDelPersonaje = messages.some((m) => m.from === 'king');
  const frasesDisponibles = (locale === 'es' || locale === 'es-419') && !hayMensajeDelPersonaje;
  const frases = frasesDisponibles ? frasesApertura(character.id, childName, seasonPhase()) : [];
  // El inicio guiado (capa añadida, 1-ene-2027): se abre tras crear el portal — la pantalla
  // de creado enlaza al panel con ?inicio=1 — o desde la tarjeta de rescate, solo mientras
  // el portal no tenga ningún mensaje del personaje y solo en castellano, como las frases.
  const [flujoAbierto, setFlujoAbierto] = useState(false);
  const flujoAutoRef = useRef(false);
  const flujoDisponible = (locale === 'es' || locale === 'es-419') && !hayMensajeDelPersonaje;
  const abrirFlujoRescate = () => {
    trackClick('flujo_rescate', character.id);
    setFlujoAbierto(true);
  };
  // El aviso «sin correo» (la llave): se apaga en cuanto la familia guarda un correo —
  // en este navegador lo dice myEmail al momento; el servidor lo confirma en la próxima visita.
  const [correoOk, setCorreoOk] = useState(false);
  useEffect(() => {
    setCorreoOk(hasSavedEmail());
  }, []);

  useEffect(() => {
    setSoportaDictado(!!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined');
  }, []);

  // Los textos del hook están pensados para el chat del peque; aquí se traducen a un aviso propio.
  useEffect(() => {
    if (errorGrabacion) setErrorDictado(L('No he podido usar el micrófono. Puedes escribir el mensaje como siempre.', 'I could not use the microphone. You can type the message as usual.'));
  }, [errorGrabacion, L]);

  const pararYTranscribir = useCallback(async () => {
    if (subiendoDictadoRef.current) return;
    subiendoDictadoRef.current = true;
    setTranscribiendo(true);
    try {
      const { blob } = await stop();
      if (dictadoCanceladoRef.current) {
        dictadoCanceladoRef.current = false;
        return;
      }
      if (!blob || blob.size === 0) {
        setErrorDictado(L('No se ha oído nada. Inténtalo otra vez o escribe el mensaje.', 'Nothing was heard. Try again or type the message.'));
        return;
      }
      setErrorDictado('');
      try {
        const ext = dictadoExtForMime(blob.type);
        const form = new FormData();
        form.set('audio', blob, `dictado.${ext}`);
        form.set('surface', 'panel');
        form.set('room', token);
        const res = await fetch('/api/transcribe', { method: 'POST', body: form });
        const data = (await res.json().catch(() => null)) as { text?: string; error?: { message?: string } } | null;
        if (!res.ok || !data?.text) {
          setErrorDictado(data?.error?.message ?? L('El dictado no está disponible ahora mismo. Puedes escribir el mensaje como siempre.', 'Dictation is not available right now. You can type the message as usual.'));
          return;
        }
        const limpio = data.text;
        setText((prev) => appendDictado(prev, limpio, MAX_CHARS));
        signalTyping();
        trackClick('panel_dictado');
      } catch {
        setErrorDictado(L('El dictado no está disponible ahora mismo. Puedes escribir el mensaje como siempre.', 'Dictation is not available right now. You can type the message as usual.'));
      }
    } finally {
      setTranscribiendo(false);
      subiendoDictadoRef.current = false;
    }
  }, [stop, token, L]);

  // Parada automática al llegar al tope del dictado.
  useEffect(() => {
    if (recording && elapsed >= DICTADO_PANEL_MAX_SEGUNDOS) void pararYTranscribir();
  }, [recording, elapsed, pararYTranscribir]);

  const empezarDictado = () => {
    setErrorDictado('');
    dictadoCanceladoRef.current = false;
    void start();
  };

  const cancelarDictado = () => {
    dictadoCanceladoRef.current = true;
    void stop();
  };
  const [delay, setDelay] = useState<ReplyDelay>(0);
  const [mode, setMode] = useState<'voice' | 'text'>('voice'); // sin elección guardada nace «Con voz» (decisión del dueño, 2-ene); la guardada se aplica al montar
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null);
  const [video, setVideo] = useState<{ file: File; url: string } | null>(null);
  const [sending, setSending] = useState(false);
  type Tone = 'ok' | 'warn' | 'error';
  const [notice, setNotice] = useState<{ tone: Tone; msg: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [childTyping, setChildTyping] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [surpriseSent, setSurpriseSent] = useState(false);
  const [shared, setShared] = useState(false);
  const [recordHere, setRecordHere] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [presence, setPresence] = useState<{ online: boolean; openedAt?: string; visitedAt?: string } | null>(null);
  // Señal de respuesta (V1, P3 piso 1): mensajes del peque sin leer por los padres en ESTA
  // visita. La marca de «visto» vive en localStorage por portal (`lm-visto-<token>` guarda la
  // hora del último mensaje del peque ya visto); al cargar se calcula lo nuevo, se enseña la
  // franja y las marcas, y la marca avanza para que la próxima visita parta de ahí.
  const [sinLeer, setSinLeer] = useState<ReadonlySet<string>>(new Set());
  const visitaRef = useRef(false);
  const openedSeen = useRef<string | undefined>(undefined);
  const [planner, setPlanner] = useState(false);
  const [ideasOpen, setIdeasOpen] = useState<boolean | 'quick'>(false);
  /** Idea de travesura elegida a mano (si no, la de hoy). */
  const [pickedDay, setPickedDay] = useState<number | null>(null);
  /** Programar para otro momento (fecha y hora a elegir). */
  const [whenCustom, setWhenCustom] = useState(false);
  const delayText = whenCustom ? L('Otro día', 'Another day') : delay === 0 ? L('Ahora', 'Now') : DELAY_LABEL[delay];
  const [optsOpen, setOptsOpen] = useState(false);
  const [whenValue, setWhenValue] = useState('');
  /** Primeros lectores: el enlace del niño abre con todo en MAYÚSCULAS. */
  const [capsLink, setCapsLink] = useState(readingLevel !== 'yes');
  const [askRotate, setAskRotate] = useState(false);
  const [rotating, setRotating] = useState(false);
  const shareLink = capsLink ? `${childLink}?letras=mayus` : childLink;
  /** Ajustes: enlace, seguridad, acceso, compartir y editar el portal. El chat se queda limpio. */
  const [settingsOpen, setSettingsOpen] = useState(false);
  // Padres que más usan el portal (5 o más mensajes suyos): un aviso para apoyar, como mucho cada 30 días y una vez por sesión.
  const misMensajes = messages.filter((m) => m.from === 'king').length;
  useEffect(() => {
    if (!billing?.donations || misMensajes < 5 || settingsOpen) return;
    const ultimo = Number(localStorage.getItem('lm_apoyo_aviso') ?? 0);
    if (Date.now() - ultimo < 30 * 86_400_000 || sessionStorage.getItem('lm_apoyo_sesion')) return;
    sessionStorage.setItem('lm_apoyo_sesion', '1');
    setApoyoAviso(true);
    void fetch('/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev: 'apoyo_aviso_vista' }) }).catch(() => undefined);
  }, [billing?.donations, misMensajes, settingsOpen]);
  const cerrarApoyoAviso = () => {
    localStorage.setItem('lm_apoyo_aviso', String(Date.now()));
    setApoyoAviso(false);
    void fetch('/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev: 'apoyo_aviso_cerrar' }) }).catch(() => undefined);
  };
  const [helpOpen, setHelpOpen] = useState(false);
  /** Modo sorpresa: grabar la reacción de {childName} cuando abre el mensaje. Hoja aparte, a un toque del chat. */
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  /** Ideas para escribir: momentos, mensajes de ejemplo, ayudante, programar y travesuras. */
  const [ideasSheet, setIdeasSheet] = useState(false);
  const rec = useReactionRecorder();
  const [momentId, setMomentId] = useState(character.moments[0]?.id ?? 'charla');

  const childCount = useRef(-1);
  const versionRef = useRef('');
  const endRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastSignalAt = useRef(0);
  const short = character.shortName;
  const esPlural = esPersonajePlural(character.id);
  /** La primera carga de mensajes ya volvió: antes de eso el historial enseña «Cargando…», no la guía de empezar (CLS). */
  const [cargado, setCargado] = useState(false);
  // El modo del compositor: la elección guardada de la familia (localStorage,
  // por portal) manda sobre el defecto «Con voz»; se lee al montar y se guarda
  // cada vez que la familia lo cambia en el selector.
  useEffect(() => {
    try {
      setMode(modoInicialPanel(localStorage.getItem(claveModoPanel(token))));
    } catch { /* sin localStorage: se queda el defecto, «Con voz» */ }
  }, [token]);
  const elegirModo = (m: 'voice' | 'text') => {
    setMode(m);
    try {
      localStorage.setItem(claveModoPanel(token), m);
    } catch { /* sin localStorage: la elección vale solo para esta visita */ }
  };
  // Entrada A del inicio guiado: la pantalla de portal creado enlaza al panel con
  // ?inicio=1; en cuanto los mensajes cargan (y el portal sigue sin mensaje del
  // personaje), el flujo se abre una sola vez y el parámetro se limpia de la URL.
  useEffect(() => {
    if (!cargado || !flujoDisponible || flujoAutoRef.current) return;
    if (new URLSearchParams(window.location.search).get('inicio') !== '1') return;
    flujoAutoRef.current = true;
    setFlujoAbierto(true);
    const url = new URL(window.location.href);
    url.searchParams.delete('inicio');
    window.history.replaceState(null, '', url);
  }, [cargado, flujoDisponible]);
  // Reserva de hueco (CLS): si este navegador ya vio un mensaje del personaje en el portal,
  // el aviso de correo (y la tarjeta del Pase, si no hay Pase) van a aparecer en cuanto carguen
  // los mensajes. La página lo lee de la cookie `lm-reserva-<token>` y lo pasa por prop: el
  // servidor ya pinta los huecos con su altura real y al entrar las tarjetas nada se mueve
  // (la auditoría midió CLS 0,495 en este panel). La cookie se escribe aquí abajo en cuanto
  // se sabe que el portal ya tuvo un mensaje del personaje.
  useEffect(() => {
    if (!cargado || !hayMensajeDelPersonaje) return;
    const v = access.plan === 'pass' ? 'pase' : '1';
    document.cookie = `lm-reserva-${token}=${v}; path=/; max-age=31536000; samesite=lax; secure`;
  }, [cargado, hayMensajeDelPersonaje, access.plan, token]);

  const refresh = useCallback(async () => {
    const res = await fetch(`/api/rooms/${token}/messages?v=${encodeURIComponent(versionRef.current)}`, { cache: 'no-store' });
    // Con PIN, si caduca el desbloqueo (30 min) el servidor deja de contestar: se recarga y vuelve a pedir el PIN.
    if (res.status === 404 && hasPin) {
      window.location.reload();
      return;
    }
    const body = (await res.json()) as ApiResult<{ version: string; unchanged?: boolean; messages?: RoomMessageDTO[]; access?: Access; roomCreatedAt?: string | null }>;
    if (!body.ok || !body.data) return;
    setCargado(true);
    if (body.data.roomCreatedAt !== undefined) setRoomCreatedAt(body.data.roomCreatedAt);
    if (body.data.access) {
      const a = body.data.access;
      setAccess((prev) => (prev.plan === a.plan && prev.locked === a.locked && prev.trialEndsAt === a.trialEndsAt ? prev : a));
    }
    versionRef.current = body.data.version;
    if (body.data.unchanged || !body.data.messages) return;
    const list = body.data.messages;
    const fromChild = list.filter((m) => m.from === 'child').length;
    if (childCount.current >= 0 && fromChild > childCount.current) {
      vibrate([120, 80, 120]);
      document.title = `🔔 Nuevo mensaje de ${childName}`;
      setChildTyping(false);
      // Lo que llega con el panel abierto también es «nuevo» para esta visita (V1).
      const recien = list.filter((m) => m.from === 'child').slice(childCount.current);
      if (recien.length > 0) setSinLeer((prev) => new Set([...prev, ...recien.map((m) => m.id)]));
    }
    childCount.current = fromChild;
    setMessages(list);
  }, [token, childName, hasPin]);

  const onChildTyping = useCallback(() => {
    setChildTyping(true);
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setChildTyping(false), 4500);
  }, []);

  const onPresence = useCallback(
    (p: { online: boolean; openedAt?: string; visitedAt?: string }) => {
      setPresence(p);
      if (p.openedAt && p.openedAt !== openedSeen.current) {
        const first = openedSeen.current === undefined;
        openedSeen.current = p.openedAt;
        // Si los padres entran después de que el niño abriera, no hace falta alarma.
        if (!first || Date.now() - Date.parse(p.openedAt) < 20_000) {
          vibrate([200, 100, 200]);
          document.title = `🎁 ¡${childName} ha abierto el mensaje!`;
        }
      }
    },
    [childName],
  );

  const { connected } = useRoomEvents(token, { onRefresh: refresh, onTyping: onChildTyping, onPresence });

  useEffect(() => () => clearTimeout(typingTimer.current), []);

  // Mantiene la pantalla encendida mientras el panel está abierto (para no perder mensajes del niño).
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    const request = async () => {
      try {
        if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
        const l = await navigator.wakeLock.request('screen');
        if (cancelled) await l.release();
        else lock = l;
      } catch {
        /* no soportado o denegado: el panel sigue funcionando */
      }
    };
    void request();
    const onVisible = () => {
      if (document.visibilityState === 'visible') void request();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      void lock?.release().catch(() => undefined);
    };
  }, []);
  useEffect(() => {
    const reset = () => {
      if (document.visibilityState === 'visible') document.title = 'Panel de los padres';
    };
    document.addEventListener('visibilitychange', reset);
    return () => document.removeEventListener('visibilitychange', reset);
  }, []);
  useEffect(() => {
    if (messages.length === 0) return; // sin mensajes se queda arriba, con la guía «Para empezar» a la vista
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages.length, childTyping]);
  // Primera carga de la visita (V1+V2): calcular lo que el peque ha contestado desde la
  // última visita y dejar la conversación ahí — en su primer mensaje sin leer; sin nada
  // nuevo, al final del hilo, como en cualquier chat. El posicionado espera a que el
  // layout se asiente (las tarjetas de arriba terminan de pintarse) para no pelear con él.
  useEffect(() => {
    if (!cargado || visitaRef.current) return;
    visitaRef.current = true;
    const delPeque = messages.filter((m) => m.from === 'child');
    let marca = 0;
    try {
      marca = Date.parse(localStorage.getItem(`lm-visto-${token}`) ?? '') || 0;
    } catch { /* sin localStorage: se parte de las últimas 24 h */ }
    if (marca === 0) marca = Date.now() - 24 * 3600_000;
    const nuevos = delPeque.filter((m) => Date.parse(m.at) > marca);
    if (nuevos.length > 0) setSinLeer(new Set(nuevos.map((m) => m.id)));
    try {
      const ultimo = delPeque[delPeque.length - 1];
      localStorage.setItem(`lm-visto-${token}`, ultimo ? ultimo.at : new Date().toISOString());
    } catch { /* nada */ }
    const destino = nuevos[0];
    setTimeout(() => {
      if (destino) document.getElementById(`msg-${destino.id}`)?.scrollIntoView({ block: 'start' });
      else endRef.current?.scrollIntoView({ block: 'end' });
    }, 80);
  }, [cargado, messages, token]);
  useEffect(() => {
    return () => {
      if (photo) URL.revokeObjectURL(photo.url);
    };
  }, [photo]);

  const signalTyping = () => {
    const now = Date.now();
    if (now - lastSignalAt.current < TYPING_SIGNAL_EVERY_MS) return;
    lastSignalAt.current = now;
    void fetch(`/api/rooms/${token}/typing`, { method: 'POST' }).catch(() => undefined);
  };

  const pickVideoFile = (file: File) => {
    setNotice(null);
    if (file.size > MAX_VIDEO_BYTES) {
      setNotice({ tone: 'error', msg: 'El vídeo es demasiado grande (máximo 25 MB). Prueba con uno más corto, de menos de un minuto.' });
      return;
    }
    setPhoto(null);
    setVideo({ file, url: URL.createObjectURL(file) });
  };

  const pickPhotoFile = async (file: File) => {
    setNotice(null);
    setVideo(null);
    try {
      const blob = await compressForChat(file);
      setPhoto({ blob, url: URL.createObjectURL(blob) });
    } catch (err) {
      setNotice({ tone: 'error', msg: err instanceof Error ? err.message : 'No se pudo preparar la foto.' });
    }
  };

  // «✨ Mejorar con magia»: reescribe el texto de los padres con la voz del personaje y sin faltas.
  const [polishing, setPolishing] = useState(false);
  const [beforePolish, setBeforePolish] = useState<string | null>(null);
  const polish = async () => {
    const original = text.trim();
    if (original.length < 5 || polishing) return;
    setPolishing(true);
    setNotice(null);
    // El nombre del niño no sale del navegador: se cambia por [nombre] y se vuelve a poner al recibirlo.
    const esc = childName.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const masked = esc ? original.replace(new RegExp(`(^|[^\\p{L}])${esc}(?![\\p{L}])`, 'giu'), '$1[nombre]') : original;
    try {
      const res = await fetch(`/api/rooms/${token}/suggest`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idea: masked, mode: 'rewrite' }) });
      const j = (await res.json().catch(() => null)) as ApiResult<{ suggestions: string[] }> | null;
      const out = j?.ok ? j.data?.suggestions[0] : undefined;
      if (!out) throw new Error(j?.error?.message ?? 'No he podido mejorarlo ahora.');
      setBeforePolish(text);
      setText(out.split('[nombre]').join(childName).slice(0, MAX_CHARS));
    } catch (err) {
      setNotice({ tone: 'warn', msg: err instanceof Error ? err.message : 'No he podido mejorarlo ahora.' });
    } finally {
      setPolishing(false);
    }
  };
  const [previewing, setPreviewing] = useState(false);
  const previewAudio = useRef<HTMLAudioElement | null>(null);
  /** Escuchar antes de enviar: lo que suena aquí es exactamente lo que recibirá el niño. */
  const preview = async () => {
    if (!text.trim() || previewing) return;
    setPreviewing(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/rooms/${token}/voice-preview`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text.trim() }) });
      if (!res.ok) {
        const j = (await res.json().catch(() => null)) as ApiResult<null> | null;
        throw new Error(j?.error?.message ?? 'No se pudo preparar la voz.');
      }
      const url = URL.createObjectURL(await res.blob());
      previewAudio.current?.pause();
      const a = new Audio(url);
      previewAudio.current = a;
      a.onended = () => URL.revokeObjectURL(url);
      await a.play().catch(() => undefined);
    } catch (err) {
      setNotice({ tone: 'warn', msg: err instanceof Error ? err.message : 'No se pudo preparar la voz.' });
    } finally {
      setPreviewing(false);
    }
  };

  const canSend = (text.trim().length > 0 || photo !== null || video !== null) && !sending;

  const send = async () => {
    if (!canSend) return;
    let scheduledAt: string | undefined;
    if (whenCustom) {
      const t = whenValue ? new Date(whenValue) : null;
      if (!t || Number.isNaN(t.getTime()) || t.getTime() < Date.now() + 90_000) {
        setNotice({ tone: 'error', msg: 'Elige una fecha y hora futuras (al menos dentro de 2 minutos).' });
        return;
      }
      scheduledAt = t.toISOString();
    }
    setSending(true);
    setNotice(null);
    try {
      let res: Response;
      if (video) {
        const form = new FormData();
        form.append('video', video.file, video.file.name || 'video');
        form.append('caption', text.trim());
        form.append('delayMinutes', scheduledAt ? '0' : String(delay));
        if (scheduledAt) form.append('scheduledAt', scheduledAt);
        res = await fetch(`/api/rooms/${token}/video`, { method: 'POST', body: form });
      } else if (photo) {
        const form = new FormData();
        form.append('image', photo.blob, 'foto');
        form.append('caption', text.trim());
        form.append('delayMinutes', scheduledAt ? '0' : String(delay));
        if (scheduledAt) form.append('scheduledAt', scheduledAt);
        res = await fetch(`/api/rooms/${token}/photo`, { method: 'POST', body: form });
      } else {
        res = await fetch(`/api/rooms/${token}/reply`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: text.trim(), delayMinutes: scheduledAt ? 0 : delay, mode: voiceAvailable ? mode : 'text', ...(scheduledAt ? { scheduledAt } : {}) }),
        });
      }
      const json = (await res.json().catch(() => null)) as ApiResult<{ delivered: 'voice' | 'text'; fallback?: 'limit' | 'unavailable' | 'trial' }> | null;
      if (!json) throw new Error(res.status === 413 ? (video ? 'El vídeo es demasiado grande (máximo 25 MB).' : 'La foto es demasiado grande.') : `No se pudo enviar (error ${res.status}). Inténtalo de nuevo.`);
      if (!json.ok) throw new Error(json.error?.message ?? 'No se pudo enviar.');
      setText('');
      setBeforePolish(null);
      setPhoto(null);
      setVideo(null);
      // Tras programar, el siguiente mensaje vuelve a enviarse al momento (así no se programa otro sin querer).
      setWhenCustom(false);
      setWhenValue('');
      const when = scheduledAt
        ? `${short} lo ${enPlural(character.id, 'enviará', 'enviarán')} ${fmtWhen(scheduledAt)}.`
        : delay === 0
          ? `${short} ya ${enPlural(character.id, 'ha', 'han')} contestado.`
          : `${short} ${enPlural(character.id, 'contestará', 'contestarán')} en ${delay} min.`;
      const fb = json.data?.fallback;
      if (fb) {
        setNotice({
          tone: 'warn',
          msg: `${fb === 'trial' ? `Ya has usado los ${TRIAL_VOICE_MESSAGES} mensajes con voz de la prueba` : fb === 'limit' ? 'Se ha alcanzado el límite diario de voz' : 'La voz no está disponible ahora'}: se ha enviado por escrito. ${when}`,
        });
      } else {
        setNotice({ tone: 'ok', msg: when });
      }
      await refresh();
    } catch (err) {
      setNotice({ tone: 'error', msg: err instanceof Error ? err.message : 'No se pudo enviar.' });
    } finally {
      setSending(false);
    }
  };

  /** Envía el mensaje con efecto de sorpresa (lo usa la cuenta atrás). */
  const sendSurprise = useCallback(async (message: string) => {
    try {
      const res = await fetch(`/api/rooms/${token}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: message, delayMinutes: 0, mode: 'text', surprise: true }),
      });
      const json = (await res.json()) as ApiResult<null>;
      if (!json.ok) throw new Error(json.error?.message ?? 'No se pudo enviar.');
      setText('');
      setSurpriseSent(true);
      await refresh();
    } catch (err) {
      setNotice({ tone: 'error', msg: err instanceof Error ? err.message : 'No se pudo enviar la sorpresa.' });
    } finally {
      setCountdown(null);
    }
  }, [token, refresh]);

  const surpriseText = useRef('');
  const recRef = useRef(rec);
  const firedRef = useRef(false);
  useEffect(() => {
    recRef.current = rec;
  });

  // Cuenta atrás: al llegar a cero se dispara UNA sola vez (grabación local + envío de la sorpresa).
  useEffect(() => {
    if (countdown === null) {
      firedRef.current = false;
      return;
    }
    if (countdown <= 0) {
      if (firedRef.current) return;
      firedRef.current = true;
      if (recordHere && recRef.current.phase === 'ready') {
        setMinimized(false);
        recRef.current.start();
      }
      void sendSurprise(surpriseText.current);
      return;
    }
    const t = setTimeout(() => setCountdown((c) => (c === null ? null : c - 1)), 1000);
    return () => clearTimeout(t);
  }, [countdown, sendSurprise, recordHere]);

  const startSurprise = async () => {
    if (!text.trim() || photo) return;
    surpriseText.current = text.trim();
    setSurpriseSent(false);
    setNotice(null);
    if (recordHere) {
      const ok = await rec.prepare();
      if (!ok) return; // el error se muestra en la tarjeta
    }
    setCountdown(COUNTDOWN_SECONDS);
  };

  const cancelCountdown = () => {
    setCountdown(null);
    if (rec.phase === 'ready') rec.cancelPrepared();
  };

  // Aviso del navegador si se intenta salir con un vídeo grabándose o sin guardar.
  useEffect(() => {
    if (rec.phase !== 'recording' && rec.phase !== 'review') return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [rec.phase]);

  const shareApp = async () => {
    const url = window.location.origin;
    const msg = `Mira lo que hemos hecho: ${character.name} le escribe a ${childName} en directo y su cara no tiene precio. Pruébalo gratis en Línea Mágica:`;
    try {
      if (navigator.share) await navigator.share({ title: 'Línea Mágica', text: msg, url });
      else await navigator.clipboard.writeText(`${msg} ${url}`);
      setShared(true);
      setTimeout(() => setShared(false), 2500);
    } catch {
      /* cancelado */
    }
  };

  const rotateLink = async () => {
    if (rotating) return;
    setRotating(true);
    try {
      const res = await fetch(`/api/rooms/${token}/child-link`, { method: 'POST' });
      const json = (await res.json()) as ApiResult<{ childPath: string }>;
      if (!json.ok || !json.data) throw new Error(json.error?.message ?? 'No se pudo cambiar el enlace.');
      // Mantiene "Tus portales" al día y recarga para mostrar el enlace nuevo.
      const mine = loadRooms().find((r) => r.parentPath === `/paje/${token}`);
      if (mine) saveRoom({ ...mine, childPath: json.data.childPath });
      window.location.reload();
    } catch (err) {
      setNotice({ tone: 'error', msg: err instanceof Error ? err.message : 'No se pudo cambiar el enlace.' });
      setRotating(false);
      setAskRotate(false);
    }
  };

  const savePanel = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNotice({ tone: 'ok', msg: 'Enlace del panel copiado. Guárdalo en tus notas o mándatelo.' });
    } catch {
      /* sin permisos del portapapeles */
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin permisos */
    }
  };

  // Idea de travesura: la elegida a mano o la de hoy (solo mientras dura la campaña).
  const todayMischief = (() => {
    const cal = character.mischief;
    if (!cal) return null;
    const [m, d] = cal.startDate.split('-').map(Number) as [number, number];
    const now = new Date();
    const start = new Date(now.getFullYear(), m - 1, d);
    const n = Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - start.getTime()) / 86_400_000) + 1;
    return cal.days.find((x) => x.day === (pickedDay ?? n)) ?? null;
  })();

  const lastChild = [...messages].reverse().findIndex((m) => m.from === 'child');
  const lastKing = [...messages].reverse().findIndex((m) => m.from === 'king');
  const lastChildMsg = lastChild >= 0 ? [...messages].reverse()[lastChild] : undefined;
  const photoWaiting = lastChildMsg?.kind === 'photo' && (lastKing < 0 || lastKing > lastChild);

  const editMessage = async (id: string, text: string) => {
    try {
      const res = await fetch(`/api/rooms/${token}/message/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const json = (await res.json()) as ApiResult<null>;
      if (!json.ok) throw new Error(json.error?.message ?? 'No se pudo editar.');
      setNotice({ tone: 'ok', msg: 'Mensaje corregido. Así lo verá el peque.' });
      await refresh();
      return true;
    } catch (err) {
      setNotice({ tone: 'error', msg: err instanceof Error ? err.message : 'No se pudo editar.' });
      return false;
    }
  };

  const eraseMessage = async (id: string) => {
    try {
      const res = await fetch(`/api/rooms/${token}/erase/${id}`, { method: 'DELETE' });
      const json = (await res.json()) as ApiResult<null>;
      if (!json.ok) throw new Error(json.error?.message ?? 'No se pudo borrar.');
      setNotice({ tone: 'ok', msg: r('Mensaje borrado. Ya no aparece en ninguno de los dos móviles.') });
      await refresh();
    } catch (err) {
      setNotice({ tone: 'error', msg: err instanceof Error ? err.message : 'No se pudo borrar.' });
    }
  };

  const cancelPending = async (id: string) => {
    try {
      const res = await fetch(`/api/rooms/${token}/pending/${id}`, { method: 'DELETE' });
      const json = (await res.json()) as ApiResult<null>;
      if (!json.ok) throw new Error(json.error?.message ?? 'No se pudo cancelar.');
      setNotice({ tone: 'ok', msg: 'Mensaje programado cancelado.' });
      await refresh();
    } catch (err) {
      setNotice({ tone: 'error', msg: err instanceof Error ? err.message : 'No se pudo cancelar.' });
    }
  };

  const activeMoment = character.moments.find((m) => m.id === momentId) ?? character.moments[0];
  // Un solo sistema de frases para el primer saludo (V5): la pestaña «Primer saludo» de la
  // hoja de Ideas muestra LAS MISMAS frases que los chips del compositor, de la única fuente
  // (lib/frases-apertura, con su orden de temporada). Antes la hoja enseñaba otras dos
  // respuestas distintas del momento 'primero' y había dos listas que mantener.
  const sheetReplies = activeMoment?.id === 'primero' && (locale === 'es' || locale === 'es-419')
    ? frasesApertura(character.id, childName, seasonPhase())
    : (activeMoment?.replies ?? []).map((tpl) => fillChild(tpl, childName));
  // La espera también se vive en el panel (V8): la cuenta atrás de la temporada que ya ve
  // el peque en su portal, en la misma línea de presencia y sin añadir ni un bloque.
  const cuentaAtras = heroFor().countdown;
  const estadoPres = presence ? estadoPresencia(presence) : null;
  const primerSinLeer = messages.find((m) => sinLeer.has(m.id));
  // Prueba gratis: unos pocos mensajes con voz (el servidor también lo comprueba).
  const voiceUsed = messages.filter((m) => m.from === 'king' && m.kind === 'voice').length;
  const trialVoiceLeft = access.plan === 'trial' ? Math.max(0, TRIAL_VOICE_MESSAGES - voiceUsed) : null;
  const voiceAvailable = KING_VOICE_ENABLED && (locale === 'es' || locale === 'es-419') && !access.locked && trialVoiceLeft !== 0;
  const voiceNow = voiceAvailable && mode === 'voice' && !photo;

  return (
    <div className="fixed inset-0 z-40 flex justify-center bg-black lg:items-center lg:bg-[radial-gradient(ellipse_at_top,#12203a,#04070d)]">
      <PresenciaEnVivo silencioso />
      <div className="relative flex h-dvh w-full max-w-md flex-col bg-[#0a1220] text-[#e8f1ff] lg:h-[min(calc(100dvh-3rem),58rem)] lg:max-w-4xl lg:overflow-hidden lg:rounded-3xl lg:border lg:border-white/10 lg:shadow-[0_30px_90px_rgba(0,0,0,.6)]">
        <header className="flex items-center gap-3 border-b border-[#5eead4]/20 bg-[#121d33] px-4 pb-2.5 pt-[max(0.7rem,env(safe-area-inset-top))]">
          <RoyalAvatar character={character} size={40} />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-[#5eead4]">
              <IconSeal className="size-3.5 shrink-0" />
              <span className="min-w-0 truncate" title={`${L('Zona de padres', "Parents' zone")} · ${childName} ${L('no lo ve', 'cannot see this')}`}>{L('Zona de padres', "Parents' zone")} · {childName} {L('no lo ve', 'cannot see this')}</span>
            </p>
            <p className="text-[15px] font-semibold leading-snug">{L('Contestas como', 'You reply as')} {character.name} {L('a', 'to')} {childName}</p>
          </div>
          <button
            type="button"
            aria-label={L('Compartir y ayudarnos', 'Share and support us')}
            title={L('Compartir y ayudarnos', 'Share and support us')}
            onClick={() => {
              setSettingsOpen(true);
              setHelpOpen(true);
              setTimeout(() => document.getElementById('panel-ayuda')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60);
            }}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f6d77a]/20 text-[16px] active:scale-90"
          >
            💛
          </button>
          <button
            type="button"
            aria-label={L('Ajustes', 'Settings')}
            aria-expanded={settingsOpen}
            aria-controls="panel-setup"
            title={L('Ajustes', 'Settings')}
            onClick={() => setSettingsOpen((v) => !v)}
            className={`relative grid size-11 shrink-0 place-items-center rounded-full text-[16px] active:scale-90 ${settingsOpen ? 'bg-[#5eead4] text-[#04302b]' : 'bg-white/10'}`}
          >
            ⚙️
            {!hasPin && !settingsOpen && <span aria-hidden className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-[#ff8a8c] ring-2 ring-[#121d33]" />}
          </button>
          {hasPin && (
            <button
              type="button"
              aria-label={L('Bloquear la pantalla de los padres', "Lock the parents' screen")}
              title={L('Bloquear ahora', 'Lock now')}
              onClick={async () => {
                await fetch(`/api/rooms/${token}/pin`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'lock' }) });
                window.location.reload();
              }}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-[#5eead4]/15 text-[16px] active:scale-90"
            >
              🔒
            </button>
          )}
          <span
            title={connected ? L('Conectado en tiempo real', 'Connected in real time') : L('Reconectando…', 'Reconnecting…')}
            className={`size-2.5 shrink-0 rounded-full ${connected ? 'bg-[#7ee2a8]' : 'animate-pulse bg-[#5eead4]'}`}
            role="status"
            aria-label={connected ? L('Conectado en tiempo real', 'Connected in real time') : L('Reconectando', 'Reconnecting')}
          />
        </header>

        {/* Primera visita (aún sin mensaje del personaje): nada de venta ni de correo sobre el compositor.
            El aviso de correo y la tarjeta del Pase llegan tras el primer mensaje, cuando ya se ha visto la magia. */}
        {hayMensajeDelPersonaje && <EmailNudge token={token} />}
        {!hayMensajeDelPersonaje && reservaTrasMensaje !== 'no' && (
          <div aria-hidden className="min-h-[73px] border-b border-white/10 bg-[#5eead4]/[.07]" />
        )}
        <NochebuenaShareCard />
        <ReyesShareCard />
        {billing && access.plan !== 'pass' && hayMensajeDelPersonaje && <RatoncitoPassCard billing={billing} roomToken={token} descartadaInicial={paseDescartado} />}
        {billing && access.plan !== 'pass' && !hayMensajeDelPersonaje && reservaTrasMensaje === 'tarjetas' && (
          <section aria-hidden className="min-h-[188px] border-b border-[#f6d77a]/25 bg-[#f6d77a]/[.06] px-4 py-3" />
        )}
        {hayMensajeDelPersonaje && <InstaFollowCard roomToken={token} descartadaInicial={instaDescartada} />}
        {!hayMensajeDelPersonaje && reservaTrasMensaje !== 'no' && !instaDescartada && (
          <section aria-hidden className="min-h-[123px] border-b border-[#f6d77a]/25 bg-[#f6d77a]/[.06] px-4 py-3" />
        )}
        {apoyoAviso && <ApoyoAviso token={token} onClose={cerrarApoyoAviso} />}
        {roomCreatedAt && !messages.some((m) => m.from === 'king') && Date.now() - Date.parse(roomCreatedAt) > 24 * 3600_000 && (
          <FirstMessageNudge short={short} onWrite={() => { if (flujoDisponible) abrirFlujoRescate(); else setMomentId('primero'); }} />
        )}

        {access.plan === 'trial' && !access.locked && access.trialEndsAt && billing?.enabled && (
          <div className="flex items-center gap-2 border-b border-white/10 bg-[#f6d77a]/[.07] px-4 py-1.5 text-[12.5px]">
            <p className="min-w-0 flex-1 text-[#e8f1ff]/80">
              {L('Prueba gratis', 'Free trial')} · {timeLeft(access.trialEndsAt, locale === 'en')}
            </p>
            <button type="button" onClick={() => setOfferOpen((v) => !v)} className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-[#f6d77a]/60 px-3.5 text-[12px] font-bold text-[#f6d77a]">
              {offerOpen ? L('Cerrar', 'Close') : `${L('Pase', 'Pass')} ${billing.price}`}
            </button>
          </div>
        )}
        {offerOpen && !access.locked && billing?.enabled && access.plan === 'trial' && (
          <div className="border-b border-white/10 bg-[#0d1628] p-3">
            <PassOffer billing={billing} roomToken={token} childName={childName} title={billing.annual ? 'Pase anual' : 'Pase de Navidad'} onUnlocked={() => { setOfferOpen(false); versionRef.current = ''; void refresh(); }} />
          </div>
        )}

        {!presence && (
          <div aria-hidden className="flex min-h-[30px] items-center gap-2.5 border-b border-white/10 bg-white/[.03] px-4 py-1.5 text-[12.5px]">
            {!connected && <span className="font-semibold text-[#5eead4]">{L('Reconectando…', 'Reconnecting…')}</span>}
          </div>
        )}
        {presence && (
          <div role="status" aria-live="polite" className={`flex items-center gap-2.5 border-b border-white/10 px-4 py-1.5 text-[12.5px] ${presence.openedAt ? 'bg-[#7ee2a8]/10' : 'bg-white/[.03]'}`}>
            <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${presence.online ? 'bg-[#7ee2a8] shadow-[0_0_8px_#7ee2a8]' : 'bg-white/25'}`} />
            <p className="min-w-0 flex-1 leading-snug text-[#e8f1ff]/85">
              {cuentaAtras && <span className="font-semibold text-[#f6d77a]">{cuentaAtras} · </span>}
              {estadoPres === 'abierto'
                ? <><span className="font-semibold text-[#7ee2a8]">🎁 {childName} abrió el mensaje</span> a las {fmtTime(presence.openedAt!)}{presence.online ? '' : ' · ahora no está en el portal'}</>
                : estadoPres === 'dentro-sin-abrir'
                  ? <>{childName} está en su portal ahora · aún no ha abierto su mensaje</>
                  : estadoPres === 'entro-sin-abrir'
                    ? <><span className="font-semibold text-[#7ee2a8]">{childName} ya entró en su portal</span> a las {fmtTime(presence.visitedAt!)} · aún no ha abierto su mensaje</>
                    : <>{childName} aún no ha llegado a su portal</>}
            </p>
            {presence.openedAt && messages.length === 0 && (
              <button type="button" onClick={() => setMomentId('primero')} className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-[#5eead4] px-3.5 text-[12px] font-bold text-[#04302b] active:scale-95">
                Primer saludo
              </button>
            )}
          </div>
        )}

        {!settingsOpen && primerSinLeer && (
          <button
            type="button"
            onClick={() => {
              document.getElementById(`msg-${primerSinLeer.id}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
              setSinLeer(new Set());
            }}
            className="flex min-h-11 items-center gap-2.5 border-b border-[#7ee2a8]/30 bg-[#7ee2a8]/10 px-4 py-2 text-left text-[13px] text-[#e8f1ff] active:bg-[#7ee2a8]/15"
          >
            <span aria-hidden className="text-[15px]">🎁</span>
            <span className="min-w-0 flex-1 leading-snug">
              <span className="font-bold text-[#7ee2a8]">¡{childName} te ha contestado!</span>
              {' '}a las {fmtTime(primerSinLeer.at)}{sinLeer.size > 1 ? ` · ${sinLeer.size} mensajes nuevos` : ''}. Toca para leerlo.
            </span>
            <span aria-hidden className="shrink-0 font-bold text-[#7ee2a8]">↓</span>
          </button>
        )}

        {settingsOpen ? (
          <div id="panel-setup" className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 lg:px-8 lg:py-6">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setSettingsOpen(false)} aria-label="Volver al chat" className="min-h-10 rounded-full border border-white/20 px-3.5 text-[13px] font-bold text-[#e8f1ff]/85 active:scale-95">← Chat</button>
              <h2 className="font-serif text-[22px] leading-tight">Ajustes</h2>
            </div>
            <details open className="group rounded-2xl border border-white/10 bg-white/[.03]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3.5 text-[14px] font-bold text-[#e8f1ff] [&::-webkit-details-marker]:hidden">
                <span className="flex-1">🔗 Enlace de {childName} y su reacción<span className="block text-[11.5px] font-normal text-[#e8f1ff]/55">Pásale el enlace y graba lo que hace al abrir su mensaje</span></span>
                <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="space-y-3 px-3 pb-3">
          <section className="rounded-2xl border border-[#5eead4]/25 bg-[#5eead4]/[.07] p-3.5 text-[13px] leading-relaxed">
            <p className="font-semibold text-[#5eead4]"><R>Enlace para el móvil de {childName}</R></p>
            <p className="mt-1 text-[#e8f1ff]/70"><R>Ábrelo en el móvil o la tablet que usará. No compartas esta página: es tu panel secreto.</R></p>
            <p className="mt-1.5 text-[12.5px] text-[#e8f1ff]/60"><R>{`💡 En el móvil de ${childName}, usa «Añadir a pantalla de inicio»: aparecerá con el icono de ${short}, como una app.`}</R></p>
            <label htmlFor="caps-link" className="mt-2.5 flex cursor-pointer items-start gap-2.5 rounded-xl bg-black/20 p-2.5 text-[#e8f1ff]/85">
              <input id="caps-link" type="checkbox" checked={capsLink} onChange={(e) => setCapsLink(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[#5eead4]" />
              <span>
                <strong className="font-semibold">{L('Primeros lectores: letra MAYÚSCULA.', 'First readers: CAPITAL letters.')}</strong> {L('El enlace abre con todo el texto en mayúsculas (el niño también puede cambiarlo con el botón «Aa» de la cabecera).', 'The link opens with all the text in capitals (your child can also change it with the «Aa» button in the header).')}
              </span>
            </label>
            <div className="mt-2.5 flex gap-2">
              <button type="button" onClick={copyLink} className="min-h-10 flex-1 rounded-xl bg-[#5eead4] px-3 font-bold text-[#04302b] active:scale-[0.98]">
                {copied ? L('¡Copiado!', 'Copied!') : L('Copiar enlace', 'Copy link')}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareLink)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="grid min-h-10 flex-1 place-items-center rounded-xl border border-[#5eead4]/40 px-3 font-bold text-[#5eead4] active:scale-[0.98]"
              >
                {L('Enviármelo', 'Send it to me')}
              </a>
            </div>
            {askRotate ? (
              <div role="alertdialog" aria-label="Confirmar cambio de enlace" className="mt-3 space-y-2 rounded-xl bg-[#ff8a8c]/10 p-2.5">
                <p className="font-semibold text-[#ff8a8c]">{L('El enlace actual dejará de funcionar. Tendrás que abrir el nuevo en el móvil de', 'The current link will stop working. You will need to open the new one on the phone of')} {childName}.</p>
                <div className="flex gap-2">
                  <button type="button" onClick={rotateLink} disabled={rotating} className="flex-1 rounded-lg bg-[#ff8a8c] py-1.5 font-bold text-[#2a0a0c] disabled:opacity-50">
                    {rotating ? L('Cambiando…', 'Changing…') : L('Sí, cambiar', 'Yes, change it')}
                  </button>
                  <button type="button" onClick={() => setAskRotate(false)} disabled={rotating} className="rounded-lg border border-white/20 px-3 py-1.5 font-semibold">
                    No
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => setAskRotate(true)} className="mt-2.5 text-[12px] text-[#e8f1ff]/55 underline underline-offset-2">
                {L('¿Se ha compartido por error? Cambiar el enlace', 'Shared by mistake? Change the link')}
              </button>
            )}
          </section>


              </div>
            </details>
            <details className="group rounded-2xl border border-white/10 bg-white/[.03]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3.5 text-[14px] font-bold text-[#e8f1ff] [&::-webkit-details-marker]:hidden">
                <span className="flex-1">🔒 Seguridad<span className="block text-[11.5px] font-normal text-[#e8f1ff]/55">PIN para que tu peque no entre al panel</span></span>
                <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="space-y-3 px-3 pb-3">
          <PinSettings token={token} hasPin={hasPin} />
              </div>
            </details>
            <FeedbackButton token={token} className="flex min-h-12 w-full items-center gap-2 rounded-2xl border border-white/10 bg-white/[.03] px-3.5 text-left text-[14px] font-bold text-[#e8f1ff] active:scale-[0.99]">
              <span className="flex-1">💬 Cuéntanos qué mejorar<span className="block text-[11.5px] font-normal text-[#e8f1ff]/55">Problemas, ideas o dudas. Lo leemos todo</span></span>
            </FeedbackButton>
            <details className="group rounded-2xl border border-white/10 bg-white/[.03]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3.5 text-[14px] font-bold text-[#e8f1ff] [&::-webkit-details-marker]:hidden">
                <span className="flex-1">💾 Guardar mi acceso<span className="block text-[11.5px] font-normal text-[#e8f1ff]/55">Correo, instalar la app y guardar el panel</span></span>
                <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="space-y-3 px-3 pb-3">
          <EmailLink token={token} />
          <InstallApp what="este panel" tone="panel" />
          <section className="rounded-2xl border border-white/15 bg-white/[.04] p-3.5 text-[13px] leading-relaxed">
            <p className="font-semibold text-[#e8f1ff]">Guarda este panel</p>
            <p className="mt-1 text-[#e8f1ff]/70">{familyHref ? 'Es la llave de este portal. Para todos los portales de la familia, guarda el enlace de familia.' : 'Es tu única llave: si pierdes este enlace no se puede recuperar. Mándatelo para tenerlo a mano.'}</p>
            {familyHref && (
              <a href={familyHref} className="mt-2 grid min-h-10 place-items-center rounded-xl border border-[#f6d77a]/50 font-semibold text-[#f6d77a] active:scale-[0.98]">
                ⭐ Ver el enlace de mi familia
              </a>
            )}
            <div className="mt-2.5 flex gap-2">
              <button type="button" onClick={savePanel} className="min-h-10 flex-1 rounded-xl bg-white/10 font-semibold text-[#e8f1ff] active:scale-[0.98]">
                Copiar el del panel
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.href = `mailto:?subject=${encodeURIComponent(`Mi panel de ${childName}`)}&body=${encodeURIComponent(window.location.href)}`;
                }}
                className="min-h-10 flex-1 rounded-xl border border-[#5eead4]/40 font-semibold text-[#5eead4] active:scale-[0.98]"
              >
                Enviármelo por correo
              </button>
            </div>
          </section>
          {billing && access.plan !== 'pass' && (
            <section className="rounded-2xl border border-[#f6d77a]/25 bg-[#f6d77a]/[.05] p-3.5 text-[13px] leading-relaxed">
              <div className="flex items-center gap-2">
                <p className="min-w-0 flex-1">
                  <span className="font-semibold text-[#f6d77a]">🎟️ Pase anual · {billing.price}</span>{' '}
                  <span className="text-[#e8f1ff]/70">Todos los seres mágicos, todo el año, con un solo pago.</span>
                </p>
                {!paseAjustes && (
                  <button type="button" onClick={() => setPaseAjustes(true)} className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-[#f6d77a]/60 px-3.5 text-[12px] font-bold text-[#f6d77a] active:scale-95">
                    Ver el Pase
                  </button>
                )}
              </div>
              {paseAjustes && (
                <div className="mt-3">
                  <PassOffer billing={billing} roomToken={token} childName={childName} title="Pase anual" onUnlocked={() => { versionRef.current = ''; void refresh(); }} />
                </div>
              )}
            </section>
          )}
              </div>
            </details>
            <details className="group rounded-2xl border border-white/10 bg-white/[.03]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3.5 text-[14px] font-bold text-[#e8f1ff] [&::-webkit-details-marker]:hidden">
                <span className="flex-1">🧝 {character.shortName} y el portal<span className="block text-[11.5px] font-normal text-[#e8f1ff]/55">Nombre, foto de perfil y lectura</span></span>
                <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="space-y-3 px-3 pb-3">
          <RoomAdmin token={token} childName={childName} characterId={character.id} characterAlias={characterAlias} characterGender={characterGender} readingLevel={readingLevel} photoUrl={character.photoUrl} />
              </div>
            </details>
            <details className="group rounded-2xl border border-white/10 bg-white/[.03]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3.5 text-[14px] font-bold text-[#e8f1ff] [&::-webkit-details-marker]:hidden">
                <span className="flex-1">🗑️ Borrar el portal<span className="block text-[11.5px] font-normal text-[#e8f1ff]/55">Cuando quieras, y se borra todo</span></span>
                <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="space-y-3 px-3 pb-3">
                <p className="text-[13px] leading-relaxed text-[#e8f1ff]/75"><R>Se borran los mensajes, los audios y las fotos, para los dos móviles. No se puede deshacer.</R></p>
                <DeletePortal token={token} childName={childName} />
              </div>
            </details>
            <details id="panel-ayuda" open={helpOpen} onToggle={(e) => setHelpOpen(e.currentTarget.open)} className="group scroll-mt-3 rounded-2xl border border-white/10 bg-white/[.03]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3.5 text-[14px] font-bold text-[#e8f1ff] [&::-webkit-details-marker]:hidden">
                <span className="flex-1">💬 Compartir y ayudarnos<span className="block text-[11.5px] font-normal text-[#e8f1ff]/55">Cuéntaselo a otra familia y síguenos en redes</span></span>
                <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="space-y-3 px-3 pb-3">
          {billing?.donations && <DonateCard roomToken={token} />}
          <InviteFamilies />
          <SocialInvite />
              </div>
            </details>
          </div>
        ) : (
        <div role="log" aria-label="Conversación" className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 lg:px-8 lg:py-6">
          {!cargado && messages.length === 0 && (
            <p className="py-8 text-center text-[14px] text-[#e8f1ff]/50">{L('Cargando…', 'Loading…')}</p>
          )}
          {/* Entrada B del inicio guiado: el rescate de los portales sin mensaje del personaje
              (la herida de Reyes: 69 portales vacíos). Una tarjeta, un botón, el flujo. */}
          {cargado && flujoDisponible && (
            <section aria-label="Termina de abrir tu portal" className="space-y-2 rounded-2xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.08] p-3.5 text-[13px] leading-relaxed">
              <p className="text-[15px] font-bold text-[#f6d77a]">👑 Termina de abrir tu portal</p>
              <p className="text-[#e8f1ff]/85">
                Aún no has escrito como {short}: su primer mensaje ya está redactado y se envía en un minuto. Es lo que hace que, cuando {childName} abra su portal, {short} ya le esté hablando.
              </p>
              <button type="button" onClick={abrirFlujoRescate} className="flex min-h-11 w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] font-bold text-[#2a0f4a] active:scale-[0.99]">
                Escribir su primer mensaje
              </button>
            </section>
          )}
          {/* La llave de la casa, para la base que ya escribe pero nunca guardó correo:
              aviso en el panel, no bloqueante, con el mismo argumento del flujo. */}
          {cargado && sinCorreo && !correoOk && hayMensajeDelPersonaje && (
            <section aria-label="Guarda tu correo" className="space-y-2 rounded-2xl border border-[#f6d77a]/40 bg-[#f6d77a]/[.05] p-3.5 text-[13px] leading-relaxed">
              <p className="text-[14.5px] font-bold text-[#f6d77a]">🔑 Tu correo es la llave de este portal</p>
              <p className="text-[#e8f1ff]/85">
                No hay cuenta ni contraseña: si pierdes este enlace y no tienes correo guardado, no podemos devolvértelo. Déjalo y tus enlaces quedan a salvo en tu bandeja.
              </p>
              <EmailLink token={token} embedded onSaved={() => setCorreoOk(true)} />
            </section>
          )}
          {cargado && messages.length === 0 && (
            <section aria-label="Para empezar" className="space-y-2.5 rounded-2xl border border-[#5eead4]/30 bg-[#5eead4]/[.07] p-3.5 text-[13px] leading-relaxed">
              <p className="text-[15px] font-bold text-[#5eead4]">👋 {L('Para empezar', 'To start')}</p>
              <ol className="list-decimal space-y-0.5 pl-5 text-[#e8f1ff]/80">
                <li>{L('Dale a', 'Give')} {childName} {L('su enlace, en su móvil o tablet.', 'their link, on their phone or tablet.')}</li>
                <li>{L('Cuando lo abra, escribe aquí abajo el primer saludo como', 'When they open it, write the first greeting below as')} {short}.</li>
              </ol>
              <div className="flex gap-2">
                <button type="button" onClick={copyLink} className="min-h-10 flex-1 rounded-xl bg-[#5eead4] px-3 font-bold text-[#04302b] active:scale-[0.98]">{copied ? L('¡Copiado!', 'Copied!') : L('Copiar su enlace', 'Copy their link')}</button>
                <button type="button" onClick={() => setSettingsOpen(true)} className="min-h-10 rounded-xl border border-white/25 px-3 font-semibold active:scale-[0.98]">⚙️ {L('Ajustes', 'Settings')}</button>
              </div>
            </section>
          )}
          {todayMischief && (
            <section aria-label="Idea de travesura" className="rounded-2xl border border-[#5eead4]/35 bg-[#5eead4]/[.07] p-3.5 text-[13px] leading-relaxed">
              <p className="font-semibold text-[#5eead4]">🧝 {L('Idea de travesura', 'Mischief idea')} · {L('día', 'day')} {todayMischief.day}</p>
              <p className="mt-1 text-[#e8f1ff]/80"><strong className="font-semibold">{L('Monta esta noche:', 'Set up tonight:')}</strong> {todayMischief.idea}</p>
              <p className="mt-1 text-[12px] text-[#e8f1ff]/55">{L('Después haz una foto, escribe lo que quieras y prográmalo para la mañana.', 'Then take a photo, write whatever you like and schedule it for the morning.')}</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setText(fillChild(todayMischief.suggestion, childName).slice(0, MAX_CHARS))}
                  className="min-h-10 rounded-xl border border-[#5eead4]/50 font-bold text-[#5eead4] active:scale-[0.98]"
                >
                  {L('Ver una sugerencia de mensaje', 'See a message suggestion')}
                </button>
                <button type="button" onClick={() => setIdeasOpen(true)} className="min-h-10 rounded-xl border border-white/20 font-semibold text-[#e8f1ff]/85 active:scale-[0.98]">
                  {L('Más ideas', 'More ideas')}
                </button>
              </div>
            </section>
          )}

          {cargado && messages.length === 0 && (
            <p className="py-8 text-center text-[14px] text-[#e8f1ff]/60">
              {L('Aún no hay mensajes. Cuando', 'No messages yet. When')} {childName} {L('escriba, lo verás aquí al instante.', 'writes, you will see it here straight away.')}
            </p>
          )}

          {/* El consejo de grabar la reacción vive en su momento (V6): cuando la presencia dice
              que el peque abrió el mensaje, arriba de la conversación. Antes salía también antes
              del primer mensaje y dentro del planificador, en dos momentos que no eran ese. */}
          {presence?.openedAt && <RecordPrepCard roomKey={token} />}

          {messages.map((m, i) => (
            <PanelMessage key={m.id} m={m} token={token} character={character} childName={childName} esNuevo={sinLeer.has(m.id)} onOpenPhoto={setLightbox} onCancel={cancelPending} onErase={eraseMessage} onEdit={editMessage} followUps={m.kind === 'voice' ? voiceFollowUps(messages, i, (x) => ({ id: x.id, from: x.from, voiceSrc: x.kind === 'voice' ? x.audioUrl : undefined })) : undefined} />
          ))}

          {childTyping && (
            <p role="status" className="animate-pop text-[13px] italic text-[#5eead4]">
              {childName} {L('está escribiendo…', 'is typing…')}
            </p>
          )}
          {/* Tras el primer intercambio con este personaje: la tarjeta de compartir (ella sola decide si sale: una vez por portal y cada 7 días). */}
          {messages.some((m) => m.from === 'king') && messages.some((m) => m.from === 'child') && (
            <ShareMomentCard roomKey={token} characterId={character.id} />
          )}
          <div ref={endRef} />
        </div>
        )}

        {ideasSheet && !settingsOpen && (
          <div role="dialog" aria-label="Ideas para escribir" className="absolute inset-x-0 bottom-0 z-30 max-h-[80%] space-y-2.5 overflow-y-auto rounded-t-3xl border-t border-white/15 bg-[#121d33] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <p className="min-w-0 flex-1 font-serif text-[20px] leading-tight">💡 {L('Ideas para escribir', 'Ideas for writing')}</p>
              <button type="button" aria-label={L('Cerrar', 'Close')} onClick={() => setIdeasSheet(false)} className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10">✕</button>
            </div>
          {readingLevel === 'learning' && (
            <p className="truncate text-[11.5px] leading-snug text-[#f6d77a]/85">✏️ {L('Aprende a leer: frases cortas. Lo verá en MAYÚSCULAS.', 'Learning to read: short sentences. Shown in CAPITALS.')}</p>
          )}
          {readingLevel === 'no' && (
            <p className="truncate text-[11.5px] leading-snug text-[#f6d77a]/85">📖 {L('Aún no lee: que se lo lean en voz alta.', 'Not reading yet: read it aloud to them.')}</p>
          )}
          <div role="tablist" aria-label={L('Momento', 'Moment')} className="-mx-3 flex gap-1.5 overflow-x-auto px-3 [scrollbar-width:none]">
            {character.moments.map((mo) => (
              <button
                key={mo.id}
                type="button"
                role="tab"
                aria-selected={momentId === mo.id}
                onClick={() => setMomentId(mo.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-bold transition-colors ${momentId === mo.id ? 'bg-[#5eead4] text-[#04302b]' : 'bg-white/8 text-[#e8f1ff]/70'}`}
              >
                {mo.label}
              </button>
            ))}
          </div>
          {activeMoment?.tip && <p className="text-[12px] leading-snug text-[#5eead4]/85">💡 {activeMoment.tip}</p>}
          <ul className="space-y-1.5" aria-label={L('Mensajes para elegir', 'Messages to choose from')}>
            {sheetReplies.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() => {
                    setText(q.slice(0, MAX_CHARS));
                    setIdeasSheet(false);
                  }}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-left text-[13px] leading-snug text-[#e8f1ff]/90 active:bg-white/10"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
          {assistant && !access.locked && (
            <AssistantBox token={token} childName={childName} characterShort={short} onPick={(t) => { setText(t.slice(0, MAX_CHARS)); setIdeasSheet(false); }} />
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {character.plans.length > 0 && (
              <button type="button" onClick={() => { setIdeasSheet(false); setPlanner(true); }} className="min-h-10 flex-1 rounded-xl border border-[#5eead4]/50 px-3 text-[12.5px] font-bold text-[#5eead4]">
                📅 Programar
              </button>
            )}
            <button type="button" aria-expanded={surpriseOpen} onClick={() => { setIdeasSheet(false); setSurpriseOpen(true); }} className="min-h-10 flex-1 rounded-xl border border-[#f6d77a]/50 px-3 text-[12.5px] font-bold text-[#f6d77a]">
              🎁 Modo sorpresa
            </button>
            {character.mischief && (
              <button type="button" onClick={() => { setIdeasSheet(false); setIdeasOpen(true); }} className="min-h-10 flex-1 rounded-xl border border-[#5eead4]/50 px-3 text-[12.5px] font-bold text-[#5eead4]">
                🧝 Ideas de travesuras
              </button>
            )}
          </div>
          </div>
        )}

        {surpriseOpen && !settingsOpen && (
          <div role="dialog" aria-label="Modo sorpresa" className="max-h-[50%] shrink-0 space-y-3 overflow-y-auto border-t border-white/15 bg-[#0d1628] px-4 py-3">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-serif text-[20px] leading-tight">🎁 {L('Modo sorpresa', 'Surprise mode')}</p>
                <p className="mt-0.5 text-[12.5px] text-[#e8f1ff]/65">{L('Escribe el mensaje abajo y pulsa «Empezar la sorpresa»: le llega a pantalla completa y puedes grabar su cara al abrirlo.', 'Write the message below and tap «Start the surprise»: it arrives full screen and you can record their face as they open it.')}</p>
              </div>
              <button type="button" aria-label={L('Cerrar', 'Close')} onClick={() => setSurpriseOpen(false)} className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10">✕</button>
            </div>
          <section className="rounded-2xl border border-white/15 bg-white/[.04] p-3.5 text-[13px] leading-relaxed">
            <p className="flex items-center gap-2 font-semibold text-[#5eead4]">
              <IconFilm className="size-5" /> {L('Graba su reacción', 'Record their reaction')}
            </p>
            <div role="radiogroup" aria-label={L('Cómo grabar', 'How to record')} className="mt-2 flex gap-1 rounded-xl bg-white/5 p-1">
              {[
                { v: false, label: L('Con otro móvil', 'With another phone') },
                { v: true, label: L('Con este móvil', 'With this phone') },
              ].map((o) => (
                <button
                  key={o.label}
                  type="button"
                  role="radio"
                  aria-checked={recordHere === o.v}
                  onClick={() => setRecordHere(o.v)}
                  disabled={o.v && !rec.supported}
                  className={`flex-1 rounded-lg py-1.5 text-[12.5px] font-semibold transition-colors disabled:opacity-40 ${recordHere === o.v ? 'bg-[#5eead4] text-[#04302b]' : 'text-[#e8f1ff]/70'}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[#e8f1ff]/75">
              {recordHere ? (
                <>{L('Se graba con la', 'It is recorded with the')} <strong>{L('cámara trasera de este móvil', 'rear camera of this phone')}</strong>. {L('Apúntalo al niño y verás la imagen mientras contestas. El vídeo se queda en tu móvil: no se sube a ningún sitio.', 'Point it at the child and you will see the picture while you reply. The video stays on your phone: it is not uploaded anywhere.')}</>
              ) : (
                <>{L('Lo mejor para la calidad: que otra persona grabe con', 'Best quality: have someone else record with')} <strong>{L('otro móvil', 'another phone')}</strong>. {L('Así tú no tocas nada y sale buena imagen.', 'That way you do not touch anything and the picture comes out well.')}</>
              )}
            </p>
            {rec.error && <p role="alert" className="mt-2 text-[12.5px] text-[#ff8a8c]">{rec.error}</p>}
            <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-[#e8f1ff]/70">
              <li>{L('Escribe abajo el mensaje de la sorpresa.', 'Write the surprise message below.')}</li>
              <li>{L('Pulsa «Empezar la sorpresa».', 'Tap «Start the surprise».')}</li>
              <li>{recordHere ? L(`Tienes ${COUNTDOWN_SECONDS} segundos para apuntar la cámara al niño.`, `You have ${COUNTDOWN_SECONDS} seconds to point the camera at the child.`) : L(`Quien graba tiene ${COUNTDOWN_SECONDS} segundos para enfocar al niño.`, `Whoever records has ${COUNTDOWN_SECONDS} seconds to focus on the child.`)}</li>
            </ol>
            <button
              type="button"
              onClick={startSurprise}
              disabled={!text.trim() || photo !== null || countdown !== null || rec.phase === 'preparing' || rec.phase === 'recording'}
              className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#5eead4]/50 font-bold text-[#5eead4] disabled:opacity-40 active:scale-[0.98]"
            >
              <IconFilm className="size-5" /> {rec.phase === 'preparing' ? L('Abriendo la cámara…', 'Opening the camera…') : L('Empezar la sorpresa', 'Start the surprise')}
            </button>
            {!text.trim() && <p className="mt-1.5 text-center text-[11.5px] text-[#e8f1ff]/45">{L('Primero escribe el mensaje de abajo.', 'First write the message below.')}</p>}
            {surpriseSent && (
              <div role="status" className="mt-3 animate-pop rounded-xl bg-[#7ee2a8]/10 p-3 text-center">
                <p className="font-semibold text-[#7ee2a8]">{L('¡Sorpresa enviada! Sigue grabando.', 'Surprise sent! Keep recording.')}</p>
                <p className="mt-1 text-[12.5px] text-[#e8f1ff]/70">{L('Si te ha salido bien, súbelo y enseña la app a otros padres:', 'If it turned out well, upload it and show the app to other parents:')}</p>
                <button type="button" onClick={shareApp} className="mt-2 min-h-10 rounded-xl bg-[#5eead4] px-4 font-bold text-[#04302b] active:scale-[0.98]">
                  {shared ? L('¡Listo!', 'Done!') : L('Compartir la app', 'Share the app')}
                </button>
              </div>
            )}
          </section>
          </div>
        )}

        {!settingsOpen && (access.locked && billing ? (
        <footer className="space-y-2 border-t border-white/10 bg-[#121d33] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
          <PassOffer
            billing={billing}
            roomToken={token}
            childName={childName}
            title={L('La prueba gratis ha terminado', 'The free trial has ended')}
            onUnlocked={() => {
              versionRef.current = '';
              void refresh();
            }}
          />
          <p className="text-center text-[11.5px] text-[#e8f1ff]/55">{childName} {L('puede seguir leyendo todo lo que ya le habéis escrito. Ve que', 'can keep reading everything you have already written. They see that')} {short} {L(esPlural ? '«han ido a preparar la magia».' : '«ha ido a preparar la magia».', esPlural ? '«have gone to prepare the magic».' : '«has gone to prepare the magic».')}</p>
        </footer>
        ) : (
        <footer className="space-y-2.5 border-t border-white/10 bg-[#121d33] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
          {photoWaiting && (
            <div className="rounded-2xl border border-[#5eead4]/35 bg-[#5eead4]/[.08] p-2.5">
              <p className="px-1 text-[12px] font-bold text-[#5eead4]">📸 {childName} ha enviado una foto o dibujo. Responde con ilusión:</p>
              <div className="-mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none]">
                {character.photoReplies.map((tpl) => fillChild(tpl, childName)).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setText(q.slice(0, MAX_CHARS))}
                    className="max-w-[14rem] shrink-0 truncate rounded-full border border-[#5eead4]/40 bg-white/5 px-3 py-1.5 text-[12.5px] text-[#e8f1ff] active:bg-white/10"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
          {video && (
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-2">
              <video src={video.url} muted playsInline preload="metadata" className="size-14 rounded-xl bg-black object-cover" />
              <p className="flex-1 text-[13px] text-[#e8f1ff]/80">Vídeo listo. El texto de abajo irá como pie del vídeo.</p>
              <button type="button" aria-label="Quitar el vídeo" onClick={() => setVideo(null)} className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10">
                <IconClose className="size-5" />
              </button>
            </div>
          )}

          {photo && (
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt="Foto adjunta" className="size-14 rounded-xl object-cover" />
              <p className="flex-1 text-[13px] text-[#e8f1ff]/80">Foto lista. El texto de abajo irá como pie de foto.</p>
              <button type="button" aria-label="Quitar la foto" onClick={() => setPhoto(null)} className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10">
                <IconClose className="size-5" />
              </button>
            </div>
          )}


          {frases.length > 0 && !photo && !video && !access.locked && (
            <div>
              <p className="px-1 text-[12px] font-semibold text-[#e8f1ff]/60">Toca una frase y adáptala: el texto es tuyo</p>
              <div className="-mx-1 mt-1.5 flex gap-2 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none]">
                {frases.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setText((prev) => appendDictado(prev, f, MAX_CHARS));
                      signalTyping();
                      trackClick('panel_frase', character.id);
                    }}
                    className="max-w-[16rem] shrink-0 truncate rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[12.5px] text-[#e8f1ff] active:bg-white/10"
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="relative">
            <label htmlFor="reply" className="sr-only">Mensaje de {character.name}</label>
            <textarea
              id="reply"
              rows={2}
              maxLength={MAX_CHARS}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                signalTyping();
              }}
              placeholder={video ? L('Pie del vídeo (opcional)…', 'Video caption (optional)…') : photo ? L('Pie de foto (opcional)…', 'Photo caption (optional)…') : L(`Escribe el mensaje de ${short}…`, `Write ${short}'s message…`)}
              className="w-full resize-none rounded-2xl border border-white/15 bg-[#0a1220] px-3.5 py-3 pr-14 text-[15px] text-[#e8f1ff] placeholder:text-[#e8f1ff]/35 focus:border-[#5eead4] focus:outline-none"
            />
            <div className="absolute right-1.5 top-1.5">
              <PhotoPicker
                onPick={pickPhotoFile}
                onPickVideo={pickVideoFile}
                label={L('Adjuntar una foto o un vídeo', 'Attach a photo or video')}
                className="grid size-11 place-items-center rounded-full text-[#5eead4] active:bg-white/10"
              />
            </div>
            <span className="pointer-events-none absolute bottom-2.5 right-3 text-[11px] tabular-nums text-[#e8f1ff]/40">{text.length}/{MAX_CHARS}</span>
          </div>

          {dictadoDisponible && (
            <div>
              <div className="flex min-h-11 flex-wrap items-center gap-2">
                {recording ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#ff9d9d]">
                      <span aria-hidden className="anim-dot inline-block size-2 rounded-full bg-[#ff9d9d]" />
                      {L('Grabando', 'Recording')}… {Math.floor(elapsed)} s
                    </span>
                    <button
                      type="button"
                      onClick={() => void pararYTranscribir()}
                      className="inline-flex min-h-11 items-center rounded-full border border-[#ff9d9d]/70 bg-[#ff9d9d]/10 px-3.5 text-[12.5px] font-bold text-[#ff9d9d] transition active:scale-95 motion-reduce:transition-none"
                    >
                      ⏹ {L('Parar', 'Stop')}
                    </button>
                    <button
                      type="button"
                      onClick={cancelarDictado}
                      className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-3.5 text-[12.5px] font-semibold text-[#e8f1ff]/70 transition active:scale-95 motion-reduce:transition-none"
                    >
                      {L('Cancelar', 'Cancel')}
                    </button>
                  </>
                ) : transcribiendo ? (
                  <span className="text-[12.5px] font-semibold text-[#5eead4]">{L('Escribiéndolo…', 'Writing it down…')}</span>
                ) : (
                  <button
                    type="button"
                    onClick={empezarDictado}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#5eead4]/40 px-3.5 text-[12.5px] font-semibold text-[#5eead4] transition active:scale-95 motion-reduce:transition-none hover:bg-[#5eead4]/10"
                  >
                    <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                      <rect x="9" y="2" width="6" height="12" rx="3" />
                      <path d="M5 10a7 7 0 0 0 14 0" />
                      <path d="M12 19v3" />
                    </svg>
                    {L('Díctalo en voz alta', 'Dictate it out loud')}
                  </button>
                )}
              </div>
              {errorDictado && (
                <p role="alert" className="mt-1 text-[12.5px] font-semibold text-[#ff9d9d]">{errorDictado}</p>
              )}
            </div>
          )}

          {assistant && !access.locked && (text.trim().length >= 5 || beforePolish !== null) && (
            <div className="flex flex-wrap items-center gap-2">
              {text.trim().length >= 5 && (
                <button type="button" onClick={polish} disabled={polishing} className="inline-flex min-h-11 items-center rounded-full border border-[#f6d77a]/60 px-3.5 text-[12.5px] font-bold text-[#f6d77a] disabled:opacity-50 active:bg-white/5">
                  {polishing ? L('Poniendo magia…', 'Adding magic…') : L('Mejorar con magia', 'Improve with magic')}
                </button>
              )}
              {beforePolish !== null && (
                <button type="button" onClick={() => { setText(beforePolish); setBeforePolish(null); }} className="inline-flex min-h-11 items-center px-1 text-[12px] text-[#e8f1ff]/60 underline underline-offset-2">
                  {L('Deshacer', 'Undo')}
                </button>
              )}
              <span className="text-[11px] text-[#e8f1ff]/40">{L('Corrige faltas y lo dice como', 'Fixes mistakes and says it as')} {short}</span>
            </div>
          )}

          {KING_VOICE_ENABLED && !photo && !access.locked && trialVoiceLeft !== null && (
              <p className="text-[11.5px] leading-snug text-[#f6d77a]/85">
                {trialVoiceLeft > 0
                  ? `🎙️ ${L('Prueba gratis:', 'Free trial:')} ${trialVoiceLeft === 1 ? L('te queda 1 mensaje', 'you have 1 message left') : L(`te quedan ${trialVoiceLeft} mensajes`, `you have ${trialVoiceLeft} messages left`)} ${L('con la voz de', 'with the voice of')} ${short}.`
                  : `🎙️ ${L(`Ya has usado los ${TRIAL_VOICE_MESSAGES} mensajes con voz de la prueba.`, `You have used the ${TRIAL_VOICE_MESSAGES} voice messages of the trial.`)}`}{' '}
                {billing?.enabled && (
                  <button type="button" onClick={() => setOfferOpen(true)} className="font-bold underline underline-offset-2">
                    {L('Con el Pase, todos con voz', 'With the Pass, every message has voice')}
                  </button>
                )}
              </p>
          )}
          {KING_VOICE_ENABLED && !photo && !access.locked && (
            <div className="space-y-1.5">
              {trialVoiceLeft !== 0 ? (
                <div className="flex items-center gap-2">
                  <span className="w-14 text-[12px] text-[#e8f1ff]/60">{L('Como', 'As')}</span>
                  <div role="radiogroup" aria-label={L('Formato de la respuesta', 'Reply format')} className="flex flex-1 gap-1 rounded-xl bg-white/5 p-1">
                    {(['voice', 'text'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        role="radio"
                        aria-checked={mode === m}
                        onClick={() => elegirModo(m)}
                        className={`flex min-h-11 flex-1 items-center justify-center rounded-lg text-[12.5px] font-semibold transition-colors ${mode === m ? 'bg-[#5eead4] text-[#04302b]' : 'text-[#e8f1ff]/70'}`}
                      >
                        {m === 'voice' ? L('🎙️ Con voz', '🎙️ With voice') : L('✏️ Solo texto', '✏️ Text only')}
                      </button>
                    ))}
                  </div>
                  {voiceNow && (
                    <button
                      type="button"
                      onClick={preview}
                      disabled={!text.trim() || previewing}
                      className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-[#5eead4]/50 px-3 text-[12px] font-bold text-[#5eead4] disabled:opacity-40"
                    >
                      {previewing ? L('Preparando…', 'Preparing…') : L('▶ Escuchar', '▶ Listen')}
                    </button>
                  )}
                </div>
              ) : null}
            </div>
          )}

          <div className="flex gap-2">
          <button
            type="button"
            aria-label={`${L('Opciones de envío: cuándo llega', 'Sending options: when it arrives')} (${delayText})`}
            aria-expanded={optsOpen}
            aria-controls="send-opts"
            onClick={() => setOptsOpen((v) => !v)}
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl bg-white/5 px-3 text-left text-[12.5px] font-semibold text-[#e8f1ff]/80"
          >
            <span className="flex-1 truncate">
              🕐 {L('Cuándo llega', 'Arrives')} · {delayText}
            </span>
            <span aria-hidden className={`transition-transform ${optsOpen ? 'rotate-180' : ''}`}>▾</span>
          </button>
          {character.plans.length > 0 && (
            <button
              type="button"
              onClick={() => setPlanner(true)}
              className="min-h-11 shrink-0 rounded-xl border border-[#5eead4]/50 bg-[#5eead4]/10 px-3.5 text-[12.5px] font-bold text-[#5eead4] active:scale-95"
            >
              📅 Programar
            </button>
          )}
          <button
            type="button"
            aria-expanded={ideasSheet}
            onClick={() => setIdeasSheet(true)}
            className="min-h-11 shrink-0 rounded-xl border border-[#f6d77a]/50 bg-[#f6d77a]/10 px-3.5 text-[12.5px] font-bold text-[#f6d77a] active:scale-95"
          >
            💡 Ideas
          </button>
          </div>
          <div id="send-opts" hidden={!optsOpen} className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="w-14 text-[12px] text-[#e8f1ff]/60">{L('Llega en', 'Arrives in')}</span>
            <div role="radiogroup" aria-label="Cuándo llega la respuesta" className="flex flex-1 gap-1 rounded-xl bg-white/5 p-1">
              {REPLY_DELAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={delay === d}
                  onClick={() => {
                    setDelay(d);
                    setWhenCustom(false);
                  }}
                  className={`flex min-h-11 flex-1 items-center justify-center rounded-lg text-[12.5px] font-semibold transition-colors ${!whenCustom && delay === d ? 'bg-[#5eead4] text-[#04302b]' : 'text-[#e8f1ff]/70'}`}
                >
                  {DELAY_LABEL[d]}
                </button>
              ))}
              <button
                type="button"
                role="radio"
                aria-checked={whenCustom}
                onClick={() => setWhenCustom(true)}
                className={`flex min-h-11 flex-1 items-center justify-center rounded-lg text-[12.5px] font-semibold transition-colors ${whenCustom ? 'bg-[#5eead4] text-[#04302b]' : 'text-[#e8f1ff]/70'}`}
              >
                Otro día
              </button>
            </div>
          </div>
          {whenCustom && (
            <div className="space-y-1.5 rounded-xl bg-white/5 p-2.5">
              <label htmlFor="when-custom" className="block text-[12px] text-[#e8f1ff]/70">{L('Cuándo le llega (fecha y hora)', 'When it arrives (date and time)')}</label>
              <input
                id="when-custom"
                type="datetime-local"
                value={whenValue}
                onChange={(e) => setWhenValue(e.target.value)}
                className="min-h-11 w-full rounded-xl border border-white/15 bg-[#0a1220] px-3 text-[15px] text-[#e8f1ff] [color-scheme:dark]"
              />
              <button
                type="button"
                onClick={() => {
                  const t = new Date();
                  t.setDate(t.getDate() + 1);
                  t.setHours(8, 0, 0, 0);
                  const pad = (n: number) => String(n).padStart(2, '0');
                  setWhenValue(`${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}T08:00`);
                }}
                className="inline-flex min-h-11 items-center rounded-full border border-[#5eead4]/50 px-3.5 text-[12px] font-bold text-[#5eead4]"
              >
                Mañana a las 8:00
              </button>
            </div>
          )}
          </div>

          {notice && <p role="status" className={`text-center text-[13px] ${notice.tone === 'ok' ? 'text-[#7ee2a8]' : notice.tone === 'warn' ? 'text-[#5eead4]' : 'text-[#ff8a8c]'}`}>{notice.msg}</p>}

          <button
            type="button"
            onClick={send}
            disabled={!canSend}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#5eead4] to-[#14b8a6] font-bold text-[#04302b] shadow-lg disabled:opacity-50 active:scale-[0.99]"
          >
            {sending
              ? voiceNow ? `${L('Grabando la voz de', 'Recording the voice of')} ${short}…` : L('Enviando…', 'Sending…')
              : video ? `${L('Enviar vídeo como', 'Send video as')} ${short}` : photo ? `${L('Enviar foto como', 'Send photo as')} ${short}` : voiceNow ? `${L('Enviar con la voz de', 'Send with the voice of')} ${short}` : `${L('Enviar como', 'Send as')} ${short}`}
          </button>
        </footer>
        ))}

        {ideasOpen && <IdeasList character={character} selectedDay={todayMischief?.day ?? null} onPick={setPickedDay} onUseText={(t) => setText(fillChild(t, childName).slice(0, MAX_CHARS))} initialTab={ideasOpen === 'quick' ? 'quick' : 'nights'} onClose={() => setIdeasOpen(false)} />}

        {planner && (
          <SchedulePlanner
            token={token}
            character={character}
            childName={childName}
            mode={KING_VOICE_ENABLED ? mode : 'text'}
            onClose={() => setPlanner(false)}
            onDone={(n) => {
              setPlanner(false);
              setNotice({ tone: 'ok', msg: `${n} mensaje${n === 1 ? '' : 's'} programado${n === 1 ? '' : 's'}. ${short} los ${enPlural(character.id, 'enviará', 'enviarán')} a su hora.` });
              void refresh();
            }}
          />
        )}

        {recordHere && (rec.phase === 'ready' || rec.phase === 'recording') && (
          <ReactionCamera
            stream={rec.stream}
            phase={rec.phase}
            facing={rec.facing}
            countdown={countdown}
            elapsed={rec.elapsed}
            minimized={minimized && rec.phase === 'recording'}
            onToggleMinimize={() => setMinimized((m) => !m)}
            onFlip={() => void rec.flip()}
            onStop={() => {
              rec.stop();
              setMinimized(false);
            }}
            onCancel={cancelCountdown}
          />
        )}

        {rec.phase === 'review' && rec.result && <ReactionReview result={rec.result} childName={childName} onDiscard={rec.discard} />}

        {countdown !== null && !(recordHere && rec.phase !== 'idle') && (
          <div role="alertdialog" aria-modal="true" aria-label="Cuenta atrás" className="absolute inset-0 z-40 grid place-items-center bg-black/95 p-6 text-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.2em] text-[#5eead4]">Empieza a grabar</p>
              <p aria-live="assertive" className="my-6 font-serif text-[120px] leading-none text-[#e8f1ff]">{countdown > 0 ? countdown : '¡Ya!'}</p>
              <p className="text-[15px] text-[#e8f1ff]/70"><R>Enfoca al niño con el otro móvil. La sorpresa llega en cuanto llegue a cero.</R></p>
              <button type="button" onClick={cancelCountdown} className="mt-6 min-h-11 rounded-xl border border-white/25 px-5 font-semibold text-[#e8f1ff]/80">
                Cancelar
              </button>
            </div>
          </div>
        )}

        {lightbox && (
          <div role="dialog" aria-modal="true" aria-label="Foto" className="absolute inset-0 z-30 grid place-items-center bg-black/90 p-3" onClick={() => setLightbox(null)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightbox} alt="Foto en grande" className="max-h-full max-w-full rounded-xl object-contain" />
            <button type="button" aria-label="Cerrar" className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white/15 text-white">
              <IconClose className="size-6" />
            </button>
          </div>
        )}

        {/* Ojo: el montaje NO depende de flujoDisponible — en cuanto el primer mensaje
            aterriza, hayMensajeDelPersonaje pasa a true y el flujo se desmontaría a
            mitad de camino. La disponibilidad solo gobierna las ENTRADAS (auto-apertura,
            tarjeta de rescate y el aviso de las 24 h); una vez abierto, el flujo manda. */}
        {flujoAbierto && (
          <FlujoInicio
            token={token}
            childLink={shareLink}
            character={character}
            childName={childName}
            voiceAvailable={voiceAvailable}
            correoGuardado={!sinCorreo || correoOk}
            onClose={() => {
              setFlujoAbierto(false);
              // Al cerrar, se relee la marca de correo: si la familia lo guardó dentro
              // del flujo (markEmailSaved), el aviso de la llave se apaga en el acto,
              // sin esperar a la próxima visita.
              setCorreoOk(hasSavedEmail());
            }}
            onPrimerMensaje={() => { void refresh(); }}
          />
        )}
      </div>
    </div>
  );
}

function PanelMessage({
  m,
  token,
  character,
  childName,
  esNuevo = false,
  onOpenPhoto,
  onCancel,
  onErase,
  onEdit,
  followUps,
}: {
  m: RoomMessageDTO;
  token: string;
  character: CharacterProfile;
  childName: string;
  /** Respuesta del peque aún sin leer en esta visita (V1): lleva la marca «nuevo». */
  esNuevo?: boolean;
  onOpenPhoto: (src: string) => void;
  onCancel: (id: string) => void;
  onErase: (id: string) => void;
  onEdit: (id: string, text: string) => Promise<boolean>;
  followUps?: { id: string; src: string }[];
}) {
  const [asking, setAsking] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(m.text ?? '');
  const editable = m.from !== 'child' && !m.pending && (m.kind === 'text' || m.kind === 'photo' || m.kind === 'video');
  if (m.from === 'system') {
    return <p className="mx-auto w-fit max-w-[90%] rounded-xl bg-white/5 px-3 py-1.5 text-center text-[11.5px] text-[#e8f1ff]/50">Aviso automático enviado: “{m.text}”</p>;
  }
  const child = m.from === 'child';
  return (
    <div id={`msg-${m.id}`} className={`flex scroll-mt-2 ${child ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[88%] rounded-2xl px-3 py-2 shadow lg:max-w-[68%] ${child ? 'rounded-bl-md bg-[#fde68a] text-[#2b1b0e]' : 'rounded-br-md bg-[#eaf2ff] text-[#2b1b0e]'}`}>
        <p className="mb-1 text-[11px] font-bold uppercase tracking-wide opacity-60">{child ? childName : character.name}{esNuevo && <span className="ml-1.5 rounded-full bg-[#7ee2a8] px-1.5 py-px align-middle text-[9.5px] font-bold normal-case tracking-normal text-[#0a2a18] opacity-100">nuevo</span>}</p>
        {m.kind === 'voice' && <VoiceNote id={m.id} followUps={followUps} duration={m.duration ?? 5} seed={seedFrom(m.id)} mine={child} character={character} src={m.audioUrl} />}
        {m.kind === 'photo' && m.imageUrl && (
          <button type="button" onClick={() => onOpenPhoto(m.imageUrl!)} className="block w-56 overflow-hidden rounded-xl" aria-label="Ver la foto en grande">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.imageUrl} alt={m.text || 'Foto'} loading="lazy" decoding="async" className="max-h-60 w-full object-cover" />
          </button>
        )}
        {m.kind === 'video' && m.videoUrl && (
          <video src={`${m.videoUrl}#t=0.1`} controls playsInline preload="metadata" className="block max-h-72 w-56 rounded-xl bg-black" />
        )}
        {m.text && m.kind === 'text' && m.effect === 'letter' ? (
          <div className="mt-1 rounded-xl border-2 border-[#d9a23a]/70 bg-[#fffaf0] px-3.5 py-3">
            <p className="mb-1.5 flex items-center gap-1.5 font-serif text-[12.5px] font-bold uppercase tracking-wide text-[#8a6d1f]">
              <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-[#d9a23a] text-[13px] normal-case text-white">✉</span>
              {tituloCarta(character.id)}
            </p>
            <p className="whitespace-pre-line font-serif text-[15.5px] leading-relaxed text-[#3a2a12]">{m.text}</p>
          </div>
        ) : (
          m.text && (m.kind === 'text' || m.kind === 'photo' || m.kind === 'video') && <p className="mt-1 whitespace-pre-line text-[15px] leading-snug">{m.text}</p>
        )}
        {m.kind === 'voice' && !child && m.text && <p className="mt-1.5 border-t border-black/10 pt-1.5 text-[13px] leading-snug text-[#5b3a1e]">“{m.text}”</p>}
        <p className="mt-1 text-right text-[10.5px] opacity-60">{m.pending ? `Se entregará ${fmtWhen(m.at)}` : fmtTime(m.at)}</p>
        {m.pending && !child && (
          <button type="button" onClick={() => onCancel(m.id)} className="mt-1.5 flex min-h-11 w-full items-center justify-center rounded-lg border border-black/15 text-[12px] font-semibold text-[#8a1a1f] active:bg-black/5">
            Cancelar este mensaje
          </button>
        )}
        {editable && !editing && (
          <button type="button" onClick={() => { setDraft(m.text ?? ''); setEditing(true); }} className="mt-1.5 flex min-h-11 w-full items-center justify-center rounded-lg text-[11.5px] font-semibold text-[#5b3a1e]/80 underline-offset-2 hover:underline">
            Corregir texto
          </button>
        )}
        {editable && editing && (
          <div className="mt-1.5 space-y-1.5">
            <label className="sr-only" htmlFor={`edit-${m.id}`}>Texto corregido</label>
            <textarea
              id={`edit-${m.id}`}
              value={draft}
              maxLength={300}
              rows={3}
              onChange={(e) => setDraft(e.target.value)}
              className="w-full resize-none rounded-lg border border-black/20 bg-white px-2 py-1.5 text-[14px] text-[#2b1b0e]"
            />
            <div className="rounded-lg bg-[#121d33] px-2 py-0.5">
              <DictadoBoton token={token} onText={(t) => setDraft((prev) => appendDictado(prev, t, 300))} />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={m.kind === 'text' && draft.trim().length === 0}
                onClick={async () => { if (await onEdit(m.id, draft.trim())) setEditing(false); }}
                className="min-h-11 flex-1 rounded-md bg-[#8a1a1f] text-[12px] font-bold text-white disabled:opacity-40"
              >
                Guardar corrección
              </button>
              <button type="button" onClick={() => setEditing(false)} className="min-h-11 rounded-md border border-black/15 px-3 text-[12px] font-semibold">Cancelar</button>
            </div>
          </div>
        )}
        {!m.pending && (
          asking ? (
            <div role="alertdialog" aria-label="Confirmar borrado" className="mt-1.5 flex items-center gap-2 rounded-lg bg-black/5 px-2 py-1.5 text-[12px] text-[#8a1a1f]">
              <span className="flex-1 font-semibold">¿Borrar este mensaje para los dos?</span>
              <button type="button" onClick={() => { setAsking(false); onErase(m.id); }} className="inline-flex min-h-11 items-center rounded-md bg-[#8a1a1f] px-3 font-bold text-white">Sí, borrar</button>
              <button type="button" onClick={() => setAsking(false)} className="inline-flex min-h-11 items-center rounded-md border border-black/15 px-3 font-semibold">No</button>
            </div>
          ) : (
            <button type="button" onClick={() => setAsking(true)} className="mt-1.5 flex min-h-11 w-full items-center justify-center rounded-lg text-[11.5px] font-semibold text-[#5b3a1e]/70 underline-offset-2 hover:underline">
              Borrar mensaje
            </button>
          )
        )}
      </div>
    </div>
  );
}

/** "a las 21:30" si es hoy; "el 24 dic a las 21:30" si no. */
function fmtWhen(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const time = fmtTime(iso);
  if (d.toDateString() === now.toDateString()) return `a las ${time}`;
  const day = d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', '');
  return `el ${day} a las ${time}`;
}
