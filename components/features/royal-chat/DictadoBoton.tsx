'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useChoose, useLocale } from '@/components/LocaleProvider';
import { trackClick } from '@/lib/clientEvents';
import { DICTADO_PANEL_MAX_SEGUNDOS, dictadoExtForMime } from '@/lib/dictado';
import { useVoiceRecorder } from './useVoiceRecorder';

interface DictadoBotonProps {
  /** Token del portal: la transcripción usa el cubo propio de cada superficie. */
  token: string;
  /** Recibe la transcripción tal cual vuelve; quien llama la añade a su campo con appendDictado. */
  onText: (texto: string) => void;
  /**
   * Superficie de /api/transcribe: «panel» (padres, por defecto) o «carta»
   * (el peque dictando su carta a los Reyes, con su token y sus topes).
   */
  surface?: 'panel' | 'carta';
}

/**
 * Dictado compacto para los compositores secundarios del panel (hoy, las filas del
 * planificador de mensajes): el mismo patrón que el compositor principal de PajePanel —
 * grabar → POST /api/transcribe con surface=panel → el texto vuelve al campo, editable,
 * y el padre lo revisa antes de que se programe o se envíe nada — en una fila pequeña
 * que cabe bajo cualquier textarea. El audio se procesa al vuelo en el servidor y se
 * descarta; la voz real del padre nunca llega al portal del peque.
 * Solo en portales en castellano (la transcripción es en castellano, como la voz del
 * personaje); en el resto ni se pinta, igual que en el compositor principal.
 */
export function DictadoBoton({ token, onText, surface = 'panel' }: DictadoBotonProps) {
  const L = useChoose();
  const locale = useLocale();
  const { recording, elapsed, error: errorGrabacion, start, stop } = useVoiceRecorder();
  const [soportaDictado, setSoportaDictado] = useState(false);
  const [transcribiendo, setTranscribiendo] = useState(false);
  const [errorDictado, setErrorDictado] = useState('');
  const subiendoDictadoRef = useRef(false);
  const dictadoCanceladoRef = useRef(false);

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
        const form = new FormData();
        form.set('audio', blob, `dictado.${dictadoExtForMime(blob.type)}`);
        form.set('surface', surface);
        form.set('room', token);
        const res = await fetch('/api/transcribe', { method: 'POST', body: form });
        const data = (await res.json().catch(() => null)) as { text?: string; error?: { message?: string } } | null;
        if (!res.ok || !data?.text) {
          setErrorDictado(data?.error?.message ?? L('El dictado no está disponible ahora mismo. Puedes escribir el mensaje como siempre.', 'Dictation is not available right now. You can type the message as usual.'));
          return;
        }
        onText(data.text);
        if (surface === 'panel') trackClick('panel_dictado');
      } catch {
        setErrorDictado(L('El dictado no está disponible ahora mismo. Puedes escribir el mensaje como siempre.', 'Dictation is not available right now. You can type the message as usual.'));
      }
    } finally {
      setTranscribiendo(false);
      subiendoDictadoRef.current = false;
    }
  }, [stop, token, onText, L, surface]);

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

  if (!soportaDictado || (locale !== 'es' && locale !== 'es-419')) return null;

  return (
    <div>
      <div className="flex min-h-11 flex-wrap items-center gap-2">
        {recording ? (
          <>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#ff9d9d]">
              <span aria-hidden className="anim-dot inline-block size-2 rounded-full bg-[#ff9d9d]" />
              {L('Grabando', 'Recording')}… {Math.floor(elapsed)} s
            </span>
            <button
              type="button"
              onClick={() => void pararYTranscribir()}
              className="inline-flex min-h-11 items-center rounded-full border border-[#ff9d9d]/70 bg-[#ff9d9d]/10 px-3.5 text-[12px] font-bold text-[#ff9d9d] transition active:scale-95 motion-reduce:transition-none"
            >
              ⏹ {L('Parar', 'Stop')}
            </button>
            <button
              type="button"
              onClick={cancelarDictado}
              className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-3.5 text-[12px] font-semibold text-[#e8f1ff]/70 transition active:scale-95 motion-reduce:transition-none"
            >
              {L('Cancelar', 'Cancel')}
            </button>
          </>
        ) : transcribiendo ? (
          <span className="text-[12px] font-semibold text-[#5eead4]">{L('Escribiéndolo…', 'Writing it down…')}</span>
        ) : (
          <button
            type="button"
            onClick={empezarDictado}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#5eead4]/40 px-3.5 text-[12px] font-semibold text-[#5eead4] transition active:scale-95 motion-reduce:transition-none hover:bg-[#5eead4]/10"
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
        <p role="alert" className="mt-1 text-[12px] font-semibold text-[#ff9d9d]">{errorDictado}</p>
      )}
    </div>
  );
}
