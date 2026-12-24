'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { trackClick } from '@/lib/clientEvents';
import { VOICE_DEMO_CHARACTERS, VOICE_DEMO_MAX_CHARS, type VoiceDemoCharacterId } from '@/lib/voice-demo';
import { BTN_PRIMARY, CARD, SECTION_TITLE } from '../ui';

/**
 * Prueba de voz de la portada: el visitante escribe un mensaje corto, elige personaje y lo
 * escucha con su voz de verdad (POST /api/voice-demo). No crea ningún portal ni guarda nada:
 * es solo la demo del mecanismo —tú escribes el texto y le llega con la voz del personaje—.
 *
 * Con `embed` es la variante del widget para webs externas (/embed/voz): mismo comportamiento,
 * pero la escucha se cuenta como 'prueba_voz_embed' y el enlace final sale del iframe
 * (URL absoluta con target _top) en vez de navegar dentro de él.
 */
export function VoiceDemo({ embed = false }: { embed?: boolean }) {
  const [character, setCharacter] = useState<VoiceDemoCharacterId>('papa_noel');
  const [text, setText] = useState('');
  const [estado, setEstado] = useState<'idle' | 'cargando' | 'error'>('idle');
  const [error, setError] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);

  const escuchar = async () => {
    const limpio = text.trim();
    if (!limpio || estado === 'cargando') return;
    setEstado('cargando');
    setError('');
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
      const url = URL.createObjectURL(await res.blob());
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

  return (
    <section aria-labelledby="prueba-voz-title" className={embed ? 'w-full' : 'mx-auto mb-10 max-w-md lg:max-w-3xl'}>
      <div className={`p-5 ${CARD}`}>
        <h2 id="prueba-voz-title" className={SECTION_TITLE}>Pruébalo: escucha su voz</h2>
        <p className="mx-auto max-w-2xl text-center text-[15px] leading-relaxed text-[#fff6dc]/85">
          Escribe un mensaje cortito, elige quién lo dice y escúchalo con su voz de verdad.
          Así le llega a tu peque cuando tú escribes desde tu móvil. Sin crear ningún portal: es solo una prueba.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Elige quién lo dice">
          {VOICE_DEMO_CHARACTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCharacter(c.id)}
              aria-pressed={character === c.id}
              className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[13.5px] font-semibold transition active:scale-95 ${
                character === c.id
                  ? 'bg-[#f6d77a] text-[#2a0f4a]'
                  : 'border border-white/20 text-[#fff6dc] hover:bg-white/5'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-4 max-w-xl">
          <label htmlFor="prueba-voz-texto" className="sr-only">Tu mensaje</label>
          <textarea
            id="prueba-voz-texto"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={VOICE_DEMO_MAX_CHARS}
            rows={3}
            placeholder="¡Hola! Este año me he portado muy bien y he ayudado mucho en casa…"
            className="w-full resize-none rounded-2xl border border-white/15 bg-[#120822]/60 px-4 py-3 text-[15px] leading-snug text-[#fff6dc] placeholder:text-[#fff6dc]/40 focus:border-[#f6d77a]/70 focus:outline-none"
          />
          <p className="mt-1 text-right text-[12px] text-[#fff6dc]/50">{text.length}/{VOICE_DEMO_MAX_CHARS}</p>
        </div>

        <div className="mx-auto max-w-sm">
          <button type="button" onClick={escuchar} disabled={estado === 'cargando' || !text.trim()} className={`${BTN_PRIMARY} disabled:cursor-not-allowed disabled:opacity-60`}>
            {estado === 'cargando' ? 'Preparando su voz…' : '▶ Escuchar'}
          </button>
        </div>

        {estado === 'error' && (
          <p role="alert" className="mt-3 text-center text-[13.5px] font-semibold text-[#ff9d9d]">{error}</p>
        )}

        {audioUrl && (
          <div className="mx-auto mt-4 max-w-xl">
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <audio key={audioUrl} controls autoPlay src={audioUrl} className="w-full" aria-label="Tu mensaje con la voz del personaje" />
            <p className="mt-3 text-center text-[13.5px] text-[#fff6dc]/75">
              ¿Te imaginas su cara al oírlo?{' '}
              {embed ? (
                <a href="https://www.lineamagica.es/crear" target="_top" rel="noreferrer" className="font-semibold text-[#f6d77a] underline underline-offset-2">Abre el portal de tu peque</a>
              ) : (
                <Link href="/crear" className="font-semibold text-[#f6d77a] underline underline-offset-2">Abre el portal de tu peque</Link>
              )}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
