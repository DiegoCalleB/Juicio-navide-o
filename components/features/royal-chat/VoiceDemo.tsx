'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { trackClick } from '@/lib/clientEvents';
import { VOICE_DEMO_CHARACTERS, VOICE_DEMO_MAX_CHARS, type VoiceDemoCharacterId } from '@/lib/voice-demo';
import { BTN_PRIMARY } from '../ui';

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
 * (URL absoluta con target _top) en vez de navegar dentro de él.
 */
export function VoiceDemo({ embed = false }: { embed?: boolean }) {
  const [character, setCharacter] = useState<VoiceDemoCharacterId>('papa_noel');
  const [text, setText] = useState('');
  const [estado, setEstado] = useState<'idle' | 'cargando' | 'error'>('idle');
  const [error, setError] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [sonando, setSonando] = useState(false);
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);

  const escuchar = async () => {
    const limpio = text.trim();
    if (!limpio || estado === 'cargando') return;
    setEstado('cargando');
    setError('');
    setSonando(false);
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
    <section aria-labelledby="prueba-voz-title" className={embed ? 'w-full' : 'mx-auto max-w-md lg:max-w-3xl'}>
      <div className="royal-sky relative overflow-hidden rounded-3xl border border-[#f6d77a]/30 bg-white/[.05] p-5 shadow-[0_12px_44px_rgba(0,0,0,.45),0_0_34px_rgba(246,215,122,.12)] sm:p-7">
        {/* Halo cálido y destellos: solo decoración, sin imágenes nuevas */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(246,215,122,.16),transparent_62%)]" />
        <span aria-hidden className="anim-twinkle absolute left-4 top-4 text-[13px] text-[#f6d77a]">✦</span>
        <span aria-hidden className="anim-twinkle absolute right-5 top-7 text-[10px] text-[#f6d77a]/80" style={{ animationDelay: '.9s' }}>✦</span>
        <span aria-hidden className="anim-twinkle absolute bottom-6 left-6 text-[10px] text-[#f6d77a]/70" style={{ animationDelay: '1.7s' }}>✦</span>
        <span aria-hidden className="anim-twinkle absolute bottom-9 right-4 text-[13px] text-[#f6d77a]/90" style={{ animationDelay: '.4s' }}>✦</span>

        <div className="relative">
          <p className="text-center text-[11.5px] font-bold uppercase tracking-[.18em] text-[#f6d77a]/85">✦ Su voz, de verdad ✦</p>
          <h2 id="prueba-voz-title" className="mb-3 mt-2 text-center font-serif text-[26px] leading-tight text-[#f6d77a] sm:text-[28px]">Pruébalo: escucha su voz</h2>
          <p className="mx-auto max-w-2xl text-center text-[15.5px] leading-relaxed text-[#fff6dc]/85">
            Escribe un mensaje cortito, elige quién lo dice y escúchalo con su voz de verdad.
            Así le llega a tu peque cuando tú escribes desde tu móvil. Sin crear ningún portal: es solo una prueba.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-2.5" role="group" aria-label="Elige quién lo dice">
            {VOICE_DEMO_CHARACTERS.map((c) => {
              const sel = character === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCharacter(c.id)}
                  aria-pressed={sel}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl px-1.5 py-3 text-center transition duration-200 active:scale-95 motion-reduce:transition-none ${
                    sel
                      ? 'bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#2a0f4a] shadow-[0_8px_24px_rgba(246,215,122,.35)]'
                      : 'border border-white/15 bg-white/[.04] text-[#fff6dc] hover:border-[#f6d77a]/40 hover:bg-white/[.08]'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/icons/characters/${c.id}-192.png`}
                    width={56}
                    height={56}
                    alt={`Avatar de ${c.label}`}
                    decoding="async"
                    className={`size-14 rounded-full border-[3px] border-[#f2c94c] bg-[#1a0830] object-cover shadow-[0_2px_10px_rgba(0,0,0,.45)] ${sel ? 'animate-pop' : ''}`}
                  />
                  <span className="text-[13px] font-bold leading-tight">{c.label}</span>
                </button>
              );
            })}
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
              {estado === 'cargando' ? 'Preparando su voz…' : '▶ Escuchar su voz'}
            </button>
          </div>

          {estado === 'error' && (
            <p role="alert" className="mt-3 text-center text-[13.5px] font-semibold text-[#ff9d9d]">{error}</p>
          )}

          {audioUrl && (
            <div className="mx-auto mt-4 max-w-xl">
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <audio
                key={audioUrl}
                controls
                autoPlay
                src={audioUrl}
                className="w-full"
                aria-label="Tu mensaje con la voz del personaje"
                onPlay={() => setSonando(true)}
                onPause={() => setSonando(false)}
                onEnded={() => setSonando(false)}
              />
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
                {embed ? (
                  <a href="https://www.lineamagica.es/crear" target="_top" rel="noreferrer" className="font-semibold text-[#f6d77a] underline underline-offset-2">Abre el portal de tu peque</a>
                ) : (
                  <Link href="/crear" className="font-semibold text-[#f6d77a] underline underline-offset-2">Abre el portal de tu peque</Link>
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
