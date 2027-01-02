'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { trackClick } from '@/lib/clientEvents';
import { dictadoErrorAviso, dictadoExtForMime, DICTADO_ERROR_MENSAJES } from '@/lib/dictado';
import { VOICE_DEMO_CHARACTERS, VOICE_DEMO_MAX_CHARS, VOICE_DEMO_SAMPLES, VOICE_DEMO_TRIO_ID, VOICE_DEMO_TRIO_LABEL, voiceDemoLabel, type VoiceDemoCharacterId, type VoiceDemoSelectionId } from '@/lib/voice-demo';
import { VOICE_DEMO_SHARE_URL, voiceDemoShareCopyText, voiceDemoShareFileName, voiceDemoShareImageFileName, voiceDemoShareImagePath, voiceDemoShareMethod, voiceDemoShareText } from '@/lib/voice-demo-share';
import { BTN_PRIMARY } from '../ui';
import { useVoiceRecorder } from './useVoiceRecorder';

/** Tope del dictado: una frase cortita, como la que cabe escrita en la demo. */
const DICTADO_MAX_SEGUNDOS = 18;

/** Segundos a «m:ss» para el reproductor mínimo. */
const fmtTiempo = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * Prueba de voz de la portada: el visitante escribe un mensaje corto, elige personaje —con su
 * retrato, el mismo del chat (public/icons/characters, como en RoyalAvatar y Retrato)— y lo
 * escucha con su voz de verdad (POST /api/voice-demo). No crea ningún portal ni guarda nada:
 * es solo la demo del mecanismo —tú escribes el texto y le llega con la voz del personaje—.
 * El brillo es el de la casa, sin assets nuevos: cielo estrellado .royal-sky, destellos
 * .anim-twinkle y puntos .anim-dot de app/globals.css (todos se apagan solos con
 * prefers-reduced-motion, igual que .animate-pop de Tailwind).
 *
 * Con `embed` es la variante del widget para webs externas (/embed/voz): mismo comportamiento,
 * pero la escucha se cuenta como 'prueba_voz_embed' y el enlace final sale del iframe
 * (URL absoluta con target _top) en vez de navegar dentro de él. Y los avatares de la rejilla
 * van con loading="lazy" en esta variante: en SSR, React precarga las imágenes «eager» en la
 * cabecera Link, y ~554 KB de PNG precargados penalizan a la web que incrusta el widget.
 *
 * Con `initialCharacter` (las landings de personaje, CharacterLanding) la demo abre con ese
 * personaje ya elegido —en la de los Reyes Magos, Melchor— en vez de con Papá Noel, que sigue
 * siendo el valor por defecto de la portada y del embed.
 *
 * Con `reyesPrimero` (solo la portada en fase 'reyes') la rejilla abre con los tres Reyes
 * —Melchor, Gaspar y Baltasar— y sigue con el resto en su orden de siempre; sin la prop
 * (embed y landings) el orden es el de VOICE_DEMO_CHARACTERS, intacto.
 *
 * Con `soloReyes` (la portada y el embed en fase 'reyes'; decisión del dueño, 25-dic) la
 * rejilla muestra SOLO a los tres Reyes: el elfo queda aparcado hasta el año que viene y
 * los demás seres esperan a que pase la fase. Quien pasa `soloReyes` pasa también
 * `initialCharacter` con uno de los tres (Melchor), para que el elegido esté en la rejilla.
 *
 * Con `personajesLimitados` + `secundaria` (solo la portada en fase 'reyes', justo tras la
 * demo principal) la misma tarjeta es el hueco del Ratoncito Pérez y el Apalpador —los dos
 * que no salen en la foto de Reyes—: rejilla solo con esos dos (en el orden del catálogo
 * compartido, que no se toca), titular propio (`titulo`), una línea por personaje
 * (`lineasIntro`), sin enlace a /crear tras la escucha (`sinCta`) y presentación más
 * pequeña, para no competir con la demo principal. Como convive con ella en la misma
 * página, sus ids cuelgan de `idBase` para no duplicarlos.
 *
 * La frase también se puede dictar: el botón de micrófono graba con `useVoiceRecorder`, sube el
 * audio a POST /api/transcribe y la transcripción cae en el mismo campo de texto, editable,
 * antes de escucharla. Escribir sigue siendo el camino por defecto; el micrófono es un atajo.
 * Al grabar, la fila muestra los controles claros: «Parar» (detiene, transcribe y el texto cae
 * en el campo), el contador de segundos con el punto de grabación y «Cancelar» (descarta el
 * audio sin transcribir). La parada automática a los 18 s queda como red de seguridad.
 *
 * La tarjeta está compactada en móvil (rejilla de 5 columnas —los 9 personajes en 2 filas—,
 * avatares de 40 px, campo de 2 filas, espaciados cortos) para que se vea entera de una vez
 * en una pantalla típica sin hacer scroll dentro: 607,6 px a 360×740 con los 9 personajes.
 *
 * Con `sampleCharacter` (solo la portada, con el personaje de temporada de `heroFor`) la
 * tarjeta abre con la muestra: un saludo ya escrito de ese personaje que se escucha con
 * un solo toque, antes de la demo libre —«que se oiga antes de leerse»—.
 *
 * Con la opción «Los tres Reyes» (cuando la rejilla muestra a los tres Reyes y no es la
 * tarjeta limitada de `personajesLimitados`): bajo la rejilla aparece una tarjeta ancha
 * con el retrato del trío; al elegirla se enseña su muestra en plural y tanto la muestra
 * como el mensaje del visitante los dicen los tres Reyes POR TURNOS —cada frase, un
 * Rey—, porque el endpoint acepta el personaje 'reyes_magos' con ese reparto. Vale
 * igual en el embed: es el mismo componente.
 */
/**
 * La muestra del hero: un saludo ya escrito del personaje de temporada, presentado como
 * burbuja suya, que se escucha con UN toque —sin elegir personaje ni escribir nada—.
 * Reutiliza el mismo endpoint y las mismas guardas que la demo libre (POST
 * /api/voice-demo con la frase fija de lib/voice-demo.ts) y el mismo reproductor mínimo
 * de la casa; la escucha se cuenta aparte ('prueba_voz_muestra') para distinguirla de
 * la de texto propio. Si el audio ya está generado, el botón solo reproduce o pausa:
 * no se gasta otra síntesis.
 */
function MuestraDeVoz({ character }: { character: VoiceDemoSelectionId }) {
  const texto = VOICE_DEMO_SAMPLES[character];
  const etiqueta = voiceDemoLabel(character);
  const [estado, setEstado] = useState<'idle' | 'cargando' | 'error'>('idle');
  const [error, setError] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  // El blob en memoria, además de la URL: es el fichero que se comparte (CompartirAudio).
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [sonando, setSonando] = useState(false);
  const urlRef = useRef<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [tiempo, setTiempo] = useState(0);
  const [duracion, setDuracion] = useState(0);

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);

  if (!texto) return null;

  const escuchar = async () => {
    if (estado === 'cargando') return;
    if (audioUrl && audioRef.current) {
      const a = audioRef.current;
      if (a.paused) void a.play();
      else a.pause();
      return;
    }
    setEstado('cargando');
    setError('');
    try {
      const res = await fetch('/api/voice-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ character, text: texto }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
        setError(data?.error?.message ?? 'La voz no está disponible ahora mismo. Inténtalo de nuevo.');
        setEstado('error');
        return;
      }
      const blob = await res.blob();
      setAudioBlob(blob);
      const url = URL.createObjectURL(blob);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      urlRef.current = url;
      setAudioUrl(url);
      setEstado('idle');
      trackClick('prueba_voz_muestra', character);
    } catch {
      setError('La voz no está disponible ahora mismo. Inténtalo de nuevo.');
      setEstado('error');
    }
  };

  return (
    <div className="mx-auto mt-5 max-w-xl">
      <div className="flex items-start gap-3 text-left">
        <Image
          src={`/icons/characters/${character}-192.png`}
          width={56}
          height={56}
          alt={`Avatar de ${etiqueta}`}
          sizes="48px"
          className="size-12 shrink-0 rounded-full border-[3px] border-[#f2c94c] bg-[#1a0830] object-cover shadow-[0_2px_10px_rgba(0,0,0,.45)]"
        />
        <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm border border-white/10 bg-[#120822]/60 px-4 py-3">
          <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#f6d77a]/85">{etiqueta}</p>
          <p className="mt-0.5 text-[15px] leading-snug text-[#fff6dc]">«{texto}»</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={escuchar}
          disabled={estado === 'cargando'}
          aria-label="Escucha cómo le hablaría a tu peque"
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#2a0f4a] shadow-[0_10px_28px_rgba(246,215,122,.4)] transition active:scale-95 motion-reduce:transition-none disabled:cursor-wait disabled:opacity-70"
        >
          {estado === 'cargando' ? (
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="animate-spin">
              <path d="M12 3a9 9 0 1 0 9 9" />
            </svg>
          ) : sonando ? (
            <svg aria-hidden width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.2" /><rect x="14" y="4" width="5" height="16" rx="1.2" /></svg>
          ) : (
            <svg aria-hidden width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" /></svg>
          )}
        </button>
        <div className="min-w-0 flex-1 text-left">
          <p className="text-[15px] font-bold leading-tight text-[#fff6dc]">Escucha cómo le hablaría a tu peque</p>
          {audioUrl ? (
            <div className="mt-1.5 flex items-center gap-2.5">
              <div
                role="progressbar"
                aria-label="Progreso de la escucha"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={duracion ? Math.round((tiempo / duracion) * 100) : 0}
                className="h-1.5 flex-1 cursor-pointer rounded-full bg-white/15"
                onClick={(e) => { const a = audioRef.current; if (!a || !duracion) return; const r = e.currentTarget.getBoundingClientRect(); a.currentTime = ((e.clientX - r.left) / r.width) * duracion; }}
              >
                <div className="h-full rounded-full bg-[#f6d77a]" style={{ width: `${duracion ? Math.min(100, (tiempo / duracion) * 100) : 0}%` }} />
              </div>
              <span className="shrink-0 text-[12px] font-semibold tabular-nums text-[#fff6dc]/70">
                {fmtTiempo(tiempo)} / {fmtTiempo(duracion)}
              </span>
            </div>
          ) : (
            <p className="mt-0.5 text-[13px] leading-snug text-[#fff6dc]/65">Un toque y suena su voz de verdad, sin escribir nada.</p>
          )}
        </div>
      </div>

      {audioUrl && (
        <>
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <audio
            key={audioUrl}
            ref={audioRef}
            autoPlay
            src={audioUrl}
            className="hidden"
            aria-label="Saludo del personaje con su voz"
            onPlay={() => setSonando(true)}
            onPause={() => setSonando(false)}
            onEnded={() => setSonando(false)}
            onTimeUpdate={(e) => setTiempo(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuracion(e.currentTarget.duration || 0)}
          />
        </>
      )}
      {audioBlob && <CompartirAudio blob={audioBlob} character={character} />}
      {estado === 'error' && (
        <p role="alert" className="mt-2 text-left text-[13px] font-semibold text-[#ff9d9d]">{error}</p>
      )}
    </div>
  );
}

/**
 * «Compartir este audio»: tras una generación con éxito, el visitante puede llevarse LA
 * PUBLI COMPLETA que acaba de oír, no un archivo de voz suelto: el audio (con la marca
 * en el nombre), el retrato oficial del personaje como pieza visual, el texto
 * promocional entero y el enlace de lib/voice-demo-share.ts, que apunta siempre a la
 * portada con su UTM (también dentro del iframe del embed: quien comparte desde la web
 * de un medio reparte nuestra publi entera, no la suya).
 * El camino bueno es la Web Share API con los DOS ficheros —el blob del audio, ya en
 * memoria, y el retrato, que se pide al compartir— más el texto y el enlace. Si el
 * navegador no comparte ficheros, el mismo botón abre las alternativas en el sitio: el
 * panel enseña la pieza tal y como circulará (retrato + texto + enlace) y ofrece
 * descargar el audio (el retrato baja en el mismo gesto y la publi queda copiada al
 * portapapeles), guardar el retrato suelto y copiar la publi entera, con su «Texto y
 * enlace copiados» visible. Cada salida se cuenta como 'prueba_voz_compartir' con el
 * método como detalle (nativo/descarga/copiar).
 */
function CompartirAudio({ blob, character }: { blob: Blob; character: VoiceDemoSelectionId }) {
  const etiqueta = voiceDemoLabel(character);
  const [alternativas, setAlternativas] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [avisoDescarga, setAvisoDescarga] = useState<'copiado' | 'a-mano' | null>(null);
  const copiadoRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const avisoRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const imagenRef = useRef<Promise<Blob | null> | null>(null);

  useEffect(() => () => {
    if (copiadoRef.current) clearTimeout(copiadoRef.current);
    if (avisoRef.current) clearTimeout(avisoRef.current);
  }, []);

  /** El retrato del personaje como blob, pedido una sola vez por montaje. */
  const pedirImagen = (): Promise<Blob | null> => {
    if (!imagenRef.current) {
      imagenRef.current = fetch(voiceDemoShareImagePath(character))
        .then((r) => (r.ok ? r.blob() : null))
        .catch(() => null);
    }
    return imagenRef.current;
  };

  /** Copia un texto al portapapeles (API moderna o textarea de respaldo). */
  const copiarTexto = async (texto: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = texto;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch {
        return false;
      }
    }
  };

  /** Descarga un blob con el nombre dado. */
  const bajarBlob = (b: Blob, nombre: string) => {
    const url = URL.createObjectURL(b);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const compartir = async () => {
    const tipo = blob.type || 'audio/mpeg';
    const file = new File([blob], voiceDemoShareFileName(character, tipo), { type: tipo });
    const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
    const puede = (files: File[]): boolean => {
      try {
        return typeof nav.share === 'function' && typeof nav.canShare === 'function' && nav.canShare({ files });
      } catch {
        return false;
      }
    };
    // La publi entera de una vez: audio + retrato. Si el navegador no acepta los dos
    // ficheros juntos, se intenta solo con el audio antes de pasar a las alternativas.
    const imagen = await pedirImagen();
    const fileImagen = imagen ? new File([imagen], voiceDemoShareImageFileName(character), { type: imagen.type || 'image/png' }) : null;
    const files = fileImagen && puede([file, fileImagen]) ? [file, fileImagen] : [file];
    if (voiceDemoShareMethod(puede(files)) === 'alternativas') {
      setAlternativas(true);
      return;
    }
    try {
      await nav.share({ files, text: voiceDemoShareText(etiqueta), url: VOICE_DEMO_SHARE_URL });
      trackClick('prueba_voz_compartir', 'nativo');
    } catch (err) {
      // Si la persona cancela la hoja de compartir, no pasa nada; cualquier otro fallo
      // (p. ej. un iframe sin permiso de compartir) abre las alternativas.
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setAlternativas(true);
    }
  };

  const descargar = async () => {
    bajarBlob(blob, voiceDemoShareFileName(character, blob.type || 'audio/mpeg'));
    trackClick('prueba_voz_compartir', 'descarga');
    // La publi no se queda en casa: el retrato baja en el mismo gesto y el texto con el
    // enlace queda copiado, listo para pegarlo junto al audio al reenviarlo. Si el
    // navegador bloquea el copiado, el aviso remite al panel, donde la publi se ve entera.
    const imagen = await pedirImagen();
    if (imagen) bajarBlob(imagen, voiceDemoShareImageFileName(character));
    const ok = await copiarTexto(voiceDemoShareCopyText(etiqueta));
    setAvisoDescarga(ok ? 'copiado' : 'a-mano');
    if (avisoRef.current) clearTimeout(avisoRef.current);
    avisoRef.current = setTimeout(() => setAvisoDescarga(null), 5000);
  };

  const guardarImagen = async () => {
    const imagen = await pedirImagen();
    if (imagen) bajarBlob(imagen, voiceDemoShareImageFileName(character));
  };

  const copiar = async () => {
    const ok = await copiarTexto(voiceDemoShareCopyText(etiqueta));
    if (!ok) return;
    trackClick('prueba_voz_compartir', 'copiar');
    setCopiado(true);
    if (copiadoRef.current) clearTimeout(copiadoRef.current);
    copiadoRef.current = setTimeout(() => setCopiado(false), 2600);
  };

  const btnAlt = 'inline-flex items-center rounded-full border border-white/20 px-3.5 py-1.5 text-[13px] font-semibold text-[#fff6dc]/85 transition hover:bg-white/[.08] active:scale-95 motion-reduce:transition-none';

  return (
    <div className="mt-3 text-center">
      <button
        type="button"
        onClick={() => void compartir()}
        aria-expanded={alternativas}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#f6d77a]/40 px-4 py-2 text-[13.5px] font-semibold text-[#f6d77a] transition hover:bg-[#f6d77a]/10 active:scale-95 motion-reduce:transition-none"
      >
        <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
          <path d="M12 15V4" />
          <path d="m7.5 8.5 4.5-4.5 4.5 4.5" />
          <path d="M5 13v6a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6" />
        </svg>
        Compartir este audio
      </button>
      {alternativas && (
        <div className="mx-auto mt-3 max-w-[430px] rounded-2xl border border-white/10 bg-white/[.04] p-3 text-left">
          <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#f6d77a]/80">Esto es lo que se comparte</p>
          <div className="mt-2 flex items-start gap-2.5">
            {/* La pieza visual de la publi: el retrato oficial del personaje que ha hablado.
                La pieza que se comparte sigue saliendo del -512 (lib/voice-demo-share);
                aquí solo se optimiza la miniatura de la vista previa. */}
            <Image src={voiceDemoShareImagePath(character)} alt={`Retrato de ${etiqueta}`} width={56} height={56} loading="lazy" sizes="56px" className="size-14 shrink-0 rounded-xl object-cover" />
            <p className="min-w-0 text-[12.5px] leading-relaxed text-[#fff6dc]/85">
              {voiceDemoShareText(etiqueta)}{' '}
              <span className="break-all font-semibold text-[#f6d77a]">{VOICE_DEMO_SHARE_URL}</span>
            </p>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button type="button" onClick={() => void descargar()} className={btnAlt}>
              Descargar el audio
            </button>
            <button type="button" onClick={() => void guardarImagen()} className={btnAlt}>
              Guardar el retrato
            </button>
            <button type="button" onClick={() => void copiar()} className={btnAlt}>
              Copiar texto y enlace
            </button>
          </div>
        </div>
      )}
      {copiado && (
        <p aria-live="polite" className="mt-2 text-[12.5px] font-semibold text-[#7ee2a8]">Texto y enlace copiados ✓</p>
      )}
      {avisoDescarga && (
        <p aria-live="polite" className="mt-2 text-[12.5px] font-semibold text-[#7ee2a8]">
          {avisoDescarga === 'copiado'
            ? 'Descargado ✓ La publi va copiada: pégala junto al audio al reenviarlo'
            : 'Descargado ✓ La publi está en el panel, lista para copiar'}
        </p>
      )}
    </div>
  );
}

export function VoiceDemo({ embed = false, initialCharacter = 'papa_noel', sampleCharacter, reyesPrimero = false, soloReyes = false, personajesLimitados, secundaria = false, titulo, lineasIntro, sinCta = false, idBase = 'prueba-voz' }: { embed?: boolean; initialCharacter?: VoiceDemoCharacterId; sampleCharacter?: VoiceDemoCharacterId; reyesPrimero?: boolean; soloReyes?: boolean; personajesLimitados?: readonly VoiceDemoCharacterId[]; secundaria?: boolean; titulo?: string; lineasIntro?: readonly { nombre: string; texto: string }[]; sinCta?: boolean; idBase?: string }) {
  const [character, setCharacter] = useState<VoiceDemoSelectionId>(initialCharacter);
  const [text, setText] = useState('');
  const [estado, setEstado] = useState<'idle' | 'cargando' | 'error'>('idle');
  const [error, setError] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  // El blob en memoria y el personaje que lo generó (puede cambiar el elegido después):
  // son el fichero y el nombre que se comparten con «Compartir este audio».
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioDe, setAudioDe] = useState<VoiceDemoSelectionId>(initialCharacter);
  const [sonando, setSonando] = useState(false);
  const urlRef = useRef<string | null>(null);
  // Reproductor propio y mínimo (botón redondo + progreso fino), sin los controles nativos
  // del navegador: la barra gris rompía la tarjeta. El <audio> va oculto y se manda desde aquí.
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [tiempo, setTiempo] = useState(0);
  const [duracion, setDuracion] = useState(0);

  // Dictado por voz: grabar → transcribir → el texto cae en el campo, editable.
  const { recording, elapsed, error: errorGrabacion, errorName: errorGrabacionName, start, stop } = useVoiceRecorder();
  const [soportaDictado, setSoportaDictado] = useState(false);
  const [transcribiendo, setTranscribiendo] = useState(false);
  const [errorDictado, setErrorDictado] = useState('');
  const subiendoRef = useRef(false);

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);

  useEffect(() => {
    setSoportaDictado(!!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined');
  }, []);

  // Los textos del hook están pensados para el chat del peque; aquí se traduce a un aviso propio.
  // Caso especial (La Diversiva y Planazo): el embed incrustado en la web de un socio sin
  // allow="microphone" — el micrófono viene denegado y la culpa es de la página que incrusta,
  // no del visitante ni de la demo. El aviso lo dice y trae la cura, y el caso se cuenta
  // ('prueba_voz_micro_bloqueado') para saber a cuántos socios les sigue pasando.
  useEffect(() => {
    if (!errorGrabacion) return;
    const aviso = dictadoErrorAviso({ errorName: errorGrabacionName, esEmbed: embed, enIframe: window.self !== window.top });
    setErrorDictado(DICTADO_ERROR_MENSAJES[aviso]);
    if (aviso === 'micro_bloqueado') trackClick('prueba_voz_micro_bloqueado');
  }, [errorGrabacion, errorGrabacionName, embed]);

  const pararYTranscribir = useCallback(async () => {
    if (subiendoRef.current) return;
    subiendoRef.current = true;
    try {
      const { blob } = await stop();
      if (!blob || blob.size === 0) {
        setErrorDictado('No se ha oído nada. Inténtalo otra vez o escribe el mensaje.');
        return;
      }
      setTranscribiendo(true);
      setErrorDictado('');
      try {
        const ext = dictadoExtForMime(blob.type);
        const form = new FormData();
        form.set('audio', blob, `dictado.${ext}`);
        const res = await fetch('/api/transcribe', { method: 'POST', body: form });
        const data = (await res.json().catch(() => null)) as { text?: string; error?: { message?: string } } | null;
        if (!res.ok || !data?.text) {
          setErrorDictado(data?.error?.message ?? 'El dictado no está disponible ahora mismo. Puedes escribir el mensaje como siempre.');
          return;
        }
        setText(data.text.slice(0, VOICE_DEMO_MAX_CHARS));
        setError('');
        setEstado('idle');
        trackClick('prueba_voz_dictado');
      } catch {
        setErrorDictado('El dictado no está disponible ahora mismo. Puedes escribir el mensaje como siempre.');
      } finally {
        setTranscribiendo(false);
      }
    } finally {
      subiendoRef.current = false;
    }
  }, [stop]);

  // Cancelar el dictado: se detiene la grabación y el audio se descarta, sin transcribir.
  // Comparte la guarda con pararYTranscribir para que no se crucen si la parada automática
  // de los 18 s salta en el mismo instante.
  const cancelarDictado = useCallback(async () => {
    if (subiendoRef.current) return;
    subiendoRef.current = true;
    try {
      await stop();
      setErrorDictado('');
    } finally {
      subiendoRef.current = false;
    }
  }, [stop]);

  // Parada automática al llegar al tope del dictado.
  useEffect(() => {
    if (recording && elapsed >= DICTADO_MAX_SEGUNDOS) void pararYTranscribir();
  }, [recording, elapsed, pararYTranscribir]);

  const empezarDictado = () => {
    setErrorDictado('');
    void start();
  };

  const escuchar = async () => {
    const limpio = text.trim();
    if (!limpio || estado === 'cargando') return;
    setEstado('cargando');
    setError('');
    setSonando(false);
    setTiempo(0);
    setDuracion(0);
    try {
      const res = await fetch('/api/voice-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ character, text: limpio }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
        setError(data?.error?.message ?? 'La voz no está disponible ahora mismo. Inténtalo de nuevo.');
        setEstado('error');
        return;
      }
      const blob = await res.blob();
      setAudioBlob(blob);
      setAudioDe(character);
      const url = URL.createObjectURL(blob);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      urlRef.current = url;
      setAudioUrl(url);
      setEstado('idle');
      trackClick(embed ? 'prueba_voz_embed' : 'prueba_voz', character);
    } catch {
      setError('La voz no está disponible ahora mismo. Inténtalo de nuevo.');
      setEstado('error');
    }
  };

  // En fase de Reyes (solo la portada), los tres Reyes abren la rejilla; el resto sigue en su orden.
  // Con `soloReyes` (portada y embed en fase 'reyes') el escaparate es solo de Reyes: se filtra.
  // Con `personajesLimitados` (la tarjeta secundaria de la portada en fase 'reyes') la rejilla
  // muestra solo esos personajes, en el orden del catálogo compartido, que no se toca.
  const esRey = (id: VoiceDemoCharacterId) => id === 'melchor' || id === 'gaspar' || id === 'baltasar';
  const personajes = personajesLimitados
    ? VOICE_DEMO_CHARACTERS.filter((c) => personajesLimitados.includes(c.id))
    : soloReyes
      ? VOICE_DEMO_CHARACTERS.filter((c) => esRey(c.id))
      : reyesPrimero
        ? [...VOICE_DEMO_CHARACTERS.filter((c) => esRey(c.id)), ...VOICE_DEMO_CHARACTERS.filter((c) => !esRey(c.id))]
        : VOICE_DEMO_CHARACTERS;
  // La opción «Los tres Reyes» acompaña a los tres Reyes cuando están en la rejilla
  // (la portada y el embed en fase de Reyes, las guías de Reyes, la rejilla completa):
  // no se fuerza donde el selector no los muestra, ni en la tarjeta limitada.
  const trioDisponible = !personajesLimitados && (['melchor', 'gaspar', 'baltasar'] as const).every((rey) => personajes.some((c) => c.id === rey));

  return (
    <section aria-labelledby={`${idBase}-title`} className={embed ? 'w-full' : secundaria ? 'mx-auto w-full max-w-md' : 'mx-auto max-w-md lg:max-w-3xl'}>
      <div className={`royal-sky relative overflow-hidden rounded-3xl border border-[#f6d77a]/30 bg-white/[.05] shadow-[0_12px_44px_rgba(0,0,0,.45),0_0_34px_rgba(246,215,122,.12)] ${secundaria ? 'p-4 pb-5 sm:p-5 sm:pb-6' : 'p-4 pb-6 sm:p-6 sm:pb-10'}`}>
        {/* Halo cálido y destellos: solo decoración, sin imágenes nuevas */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(246,215,122,.16),transparent_62%)]" />
        <span aria-hidden className="anim-twinkle absolute left-4 top-4 text-[13px] text-[#f6d77a]">✦</span>
        <span aria-hidden className="anim-twinkle absolute right-5 top-7 text-[10px] text-[#f6d77a]/80" style={{ animationDelay: '.9s' }}>✦</span>
        <span aria-hidden className="anim-twinkle absolute bottom-6 left-6 text-[10px] text-[#f6d77a]/70" style={{ animationDelay: '1.7s' }}>✦</span>
        <span aria-hidden className="anim-twinkle absolute bottom-9 right-4 text-[13px] text-[#f6d77a]/90" style={{ animationDelay: '.4s' }}>✦</span>

        <div className="relative">
          {!secundaria && <p className="text-center text-[11.5px] font-bold uppercase tracking-[.18em] text-[#f6d77a]/85">✦ Su voz, de verdad ✦</p>}
          <h2 id={`${idBase}-title`} className={`mb-2 text-center font-serif leading-tight text-[#f6d77a] ${secundaria ? 'mt-0 text-[22px] sm:text-[24px]' : 'mt-1.5 text-[26px] sm:text-[28px]'}`}>{titulo ?? 'Pruébalo: escucha su voz'}</h2>
          {lineasIntro ? (
            <div className="mx-auto max-w-2xl space-y-1.5 text-center">
              {lineasIntro.map((l) => (
                <p key={l.nombre} className="text-[14.5px] leading-snug text-[#fff6dc]/85">
                  <strong className="font-bold text-[#f6d77a]">{l.nombre}.</strong> {l.texto}
                </p>
              ))}
            </div>
          ) : (
            <p className="mx-auto max-w-2xl text-center text-[15.5px] leading-relaxed text-[#fff6dc]/85">
              Escribe un mensaje cortito —o díctalo en voz alta—, elige quién lo dice y escúchalo con su voz de verdad.
              Así le llega a tu peque cuando tú escribes desde tu móvil. Sin crear ningún portal: es solo una prueba.
            </p>
          )}

          {sampleCharacter && <MuestraDeVoz character={sampleCharacter} />}
          {sampleCharacter && (
            <p className="mt-6 text-center text-[11.5px] font-bold uppercase tracking-[.18em] text-[#fff6dc]/50">O escribe tú el mensaje</p>
          )}

          <div className={`mt-3 grid gap-1 sm:mt-5 sm:gap-2.5 ${personajesLimitados ? 'mx-auto max-w-sm grid-cols-2' : soloReyes ? 'grid-cols-3' : 'grid-cols-5 sm:grid-cols-3'}`} role="group" aria-label="Elige quién lo dice">
            {personajes.map((c) => {
              const sel = character === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCharacter(c.id)}
                  aria-pressed={sel}
                  className={`flex flex-col items-center gap-0.5 rounded-2xl px-0.5 py-1.5 text-center transition duration-200 active:scale-95 motion-reduce:transition-none sm:gap-1.5 sm:px-1.5 sm:py-3 ${
                    sel
                      ? 'bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#2a0f4a] shadow-[0_8px_24px_rgba(246,215,122,.35)]'
                      : 'border border-white/15 bg-white/[.04] text-[#fff6dc] hover:border-[#f6d77a]/40 hover:bg-white/[.08]'
                  }`}
                >
                  <Image
                    src={`/icons/characters/${c.id}-192.png`}
                    width={56}
                    height={56}
                    alt={`Avatar de ${c.label}`}
                    loading={embed ? 'lazy' : 'eager'}
                    sizes="(min-width: 640px) 56px, 40px"
                    className={`size-10 rounded-full border-[3px] border-[#f2c94c] bg-[#1a0830] object-cover shadow-[0_2px_10px_rgba(0,0,0,.45)] sm:size-14 ${sel ? 'animate-pop' : ''}`}
                  />
                  <span className="text-[10px] font-bold leading-tight sm:text-[13px]">{c.label}</span>
                </button>
              );
            })}
          </div>

          {trioDisponible && (
            <button
              type="button"
              onClick={() => setCharacter(VOICE_DEMO_TRIO_ID)}
              aria-pressed={character === VOICE_DEMO_TRIO_ID}
              className={`mt-1.5 flex w-full items-center justify-center gap-2.5 rounded-2xl px-3 py-2 transition duration-200 active:scale-95 motion-reduce:transition-none sm:mt-2.5 sm:gap-3 sm:py-2.5 ${
                character === VOICE_DEMO_TRIO_ID
                  ? 'bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#2a0f4a] shadow-[0_8px_24px_rgba(246,215,122,.35)]'
                  : 'border border-white/15 bg-white/[.04] text-[#fff6dc] hover:border-[#f6d77a]/40 hover:bg-white/[.08]'
              }`}
            >
              <Image
                src={`/icons/characters/${VOICE_DEMO_TRIO_ID}-192.png`}
                width={56}
                height={56}
                alt={`Avatar de ${VOICE_DEMO_TRIO_LABEL}`}
                loading={embed ? 'lazy' : 'eager'}
                sizes="(min-width: 640px) 48px, 40px"
                className={`size-10 shrink-0 rounded-full border-[3px] border-[#f2c94c] bg-[#1a0830] object-cover shadow-[0_2px_10px_rgba(0,0,0,.45)] sm:size-12 ${character === VOICE_DEMO_TRIO_ID ? 'animate-pop' : ''}`}
              />
              <span className="text-left leading-tight">
                <span className="block text-[13px] font-bold sm:text-[15px]">{VOICE_DEMO_TRIO_LABEL}</span>
                <span className={`block text-[11px] font-medium sm:text-[12px] ${character === VOICE_DEMO_TRIO_ID ? 'text-[#2a0f4a]/75' : 'text-[#fff6dc]/60'}`}>Por turnos: cada frase, un Rey distinto</span>
              </span>
            </button>
          )}

          {character === VOICE_DEMO_TRIO_ID && <MuestraDeVoz character={VOICE_DEMO_TRIO_ID} />}

          <div className="mx-auto mt-3 max-w-xl">
            <label htmlFor={`${idBase}-texto`} className="sr-only">Tu mensaje</label>
            <textarea
              id={`${idBase}-texto`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={VOICE_DEMO_MAX_CHARS}
              rows={2}
              placeholder="¡Hola! Este año me he portado muy bien y he ayudado mucho en casa…"
              className="w-full resize-none rounded-2xl border border-white/15 bg-[#120822]/60 px-4 py-3 text-[15px] leading-snug text-[#fff6dc] placeholder:text-[#fff6dc]/40 focus:border-[#f6d77a]/70 focus:outline-none"
            />
            <div className="mt-1.5 flex min-h-8 items-center justify-between gap-3">
              {soportaDictado ? (
                recording ? (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => void pararYTranscribir()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#ff9d9d] bg-[#ff9d9d]/15 px-4 py-1.5 text-[13.5px] font-bold text-[#ffb3b3] transition active:scale-95 motion-reduce:transition-none"
                    >
                      <svg aria-hidden width="11" height="11" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                        <rect x="5" y="5" width="14" height="14" rx="2.5" />
                      </svg>
                      Parar
                    </button>
                    <span className="flex items-center gap-1.5 text-[13px] font-semibold tabular-nums text-[#ff9d9d]">
                      <span aria-hidden className="anim-dot inline-block size-2 rounded-full bg-[#ff6b6b]" />
                      {Math.floor(elapsed)} s
                    </span>
                    <button
                      type="button"
                      onClick={() => void cancelarDictado()}
                      className="px-1 py-1.5 text-[12.5px] font-medium text-[#fff6dc]/55 underline-offset-2 transition hover:text-[#fff6dc]/85 hover:underline active:scale-95 motion-reduce:transition-none"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={empezarDictado}
                    disabled={transcribiendo}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f6d77a]/40 px-3.5 py-1.5 text-[13px] font-semibold text-[#f6d77a] transition hover:bg-[#f6d77a]/10 active:scale-95 motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {transcribiendo ? (
                      'Escribiéndolo…'
                    ) : (
                      <>
                        <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                          <rect x="9" y="2" width="6" height="12" rx="3" />
                          <path d="M5 10a7 7 0 0 0 14 0" />
                          <path d="M12 19v3" />
                        </svg>
                        Díctalo en voz alta
                      </>
                    )}
                  </button>
                )
              ) : (
                <span />
              )}
              <p className="text-[12px] text-[#fff6dc]/50">{text.length}/{VOICE_DEMO_MAX_CHARS}</p>
            </div>
            {errorDictado && (
              <p role="alert" className="mt-1 text-[12.5px] font-semibold text-[#ff9d9d]">{errorDictado}</p>
            )}
          </div>

          <div className="mx-auto max-w-sm">
            <button type="button" onClick={escuchar} disabled={estado === 'cargando' || !text.trim()} className={`${BTN_PRIMARY} !min-h-12 disabled:cursor-not-allowed disabled:opacity-60`}>
              {estado === 'cargando' ? 'Preparando su voz…' : '▶ Escuchar su voz'}
            </button>
          </div>

          {estado === 'error' && (
            <p role="alert" className="mt-3 text-center text-[13.5px] font-semibold text-[#ff9d9d]">{error}</p>
          )}

          {audioUrl && (
            <div className="mx-auto mt-5 max-w-xl">
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <audio
                key={audioUrl}
                ref={audioRef}
                autoPlay
                src={audioUrl}
                className="hidden"
                aria-label="Tu mensaje con la voz del personaje"
                onPlay={() => setSonando(true)}
                onPause={() => setSonando(false)}
                onEnded={() => setSonando(false)}
                onTimeUpdate={(e) => setTiempo(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuracion(e.currentTarget.duration || 0)}
              />
              <div className="mx-auto flex max-w-sm items-center gap-3">
                <button
                  type="button"
                  onClick={() => { const a = audioRef.current; if (!a) return; if (a.paused) void a.play(); else a.pause(); }}
                  aria-label={sonando ? 'Pausar' : 'Escuchar de nuevo'}
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#2a0f4a] shadow-[0_8px_24px_rgba(246,215,122,.35)] transition active:scale-95 motion-reduce:transition-none"
                >
                  {sonando ? (
                    <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.2" /><rect x="14" y="4" width="5" height="16" rx="1.2" /></svg>
                  ) : (
                    <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" /></svg>
                  )}
                </button>
                <div
                  role="progressbar"
                  aria-label="Progreso de la escucha"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={duracion ? Math.round((tiempo / duracion) * 100) : 0}
                  className="h-1.5 flex-1 cursor-pointer rounded-full bg-white/15"
                  onClick={(e) => { const a = audioRef.current; if (!a || !duracion) return; const r = e.currentTarget.getBoundingClientRect(); a.currentTime = ((e.clientX - r.left) / r.width) * duracion; }}
                >
                  <div className="h-full rounded-full bg-[#f6d77a]" style={{ width: `${duracion ? Math.min(100, (tiempo / duracion) * 100) : 0}%` }} />
                </div>
                <span className="shrink-0 text-[12px] font-semibold tabular-nums text-[#fff6dc]/70">
                  {fmtTiempo(tiempo)} / {fmtTiempo(duracion)}
                </span>
              </div>
              <p aria-live="polite" className="mt-2 flex min-h-5 items-center justify-center gap-1.5 text-center text-[13px] font-semibold text-[#7ee2a8]">
                {sonando && (
                  <>
                    <span aria-hidden className="flex items-center gap-[3px]">
                      <span className="anim-dot inline-block size-1.5 rounded-full bg-[#7ee2a8]" />
                      <span className="anim-dot inline-block size-1.5 rounded-full bg-[#7ee2a8]" style={{ animationDelay: '.15s' }} />
                      <span className="anim-dot inline-block size-1.5 rounded-full bg-[#7ee2a8]" style={{ animationDelay: '.3s' }} />
                    </span>
                    Sonando: así le llega a tu peque
                  </>
                )}
              </p>
              <p className="mt-1 text-center text-[13.5px] text-[#fff6dc]/75">
                ¿Te imaginas su cara al oírlo?{' '}
                {!sinCta &&
                  (embed ? (
                    <a href="https://www.lineamagica.es/crear" target="_top" rel="noreferrer" className="font-semibold text-[#f6d77a] underline underline-offset-2">Abre el portal de tu peque</a>
                  ) : (
                    <Link href="/crear" className="font-semibold text-[#f6d77a] underline underline-offset-2">Abre el portal de tu peque</Link>
                  ))}
              </p>
              {audioBlob && <CompartirAudio blob={audioBlob} character={audioDe} />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
