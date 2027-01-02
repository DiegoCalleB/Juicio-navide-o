'use client';

import { useEffect, useRef, useState } from 'react';
import { seasonPhase } from '@/lib/brand';
import type { CharacterProfile } from '@/lib/characters';
import { trackClient, trackClick } from '@/lib/clientEvents';
import { appendDictado } from '@/lib/dictado';
import { correoValido, plantillaInicio, posicionPaso, siguientePaso, type PasoFlujo } from '@/lib/flujo-inicio';
import { markEmailSaved } from '@/lib/myEmail';
import type { RoomMessageDTO } from '@/lib/royal';
import { InstallApp } from '@/components/features/InstallApp';
import { DictadoBoton } from './DictadoBoton';
import { toChatMessage, type ApiResult } from './mapping';
import { Bubble } from './RoyalChat';
import { RoyalAvatar } from './RoyalAvatar';

const MAX_CHARS = 300;

type EstadoCorreo = 'ya' | 'idle' | 'enviando' | 'ok' | 'fallo' | 'saltado';

interface FlujoInicioProps {
  token: string;
  /** El enlace del peque tal como lo comparte el panel (con ?letras=mayus si aplica). */
  childLink: string;
  character: CharacterProfile;
  childName: string;
  /** La voz del personaje está disponible en este portal (mismo cálculo que el panel). */
  voiceAvailable: boolean;
  /** La familia ya tiene un correo guardado: el paso de enlaces solo lo confirma. */
  correoGuardado: boolean;
  onClose: () => void;
  /** Tras enviar el primer mensaje: el panel refresca su conversación por detrás. */
  onPrimerMensaje: () => void;
}

const TITULOS: Record<PasoFlujo, string> = {
  mensaje: 'Tu primer mensaje ya está escrito',
  previa: 'Así lo verá tu peque',
  enlaces: 'Guarda tus enlaces',
  entrega: 'Ahora, a enseñárselo',
};

/**
 * El inicio guiado: una capa SOBRE el panel (los portales existentes no cambian) que
 * lleva a la familia del «portal creado» al «primer mensaje enviado y enlaces a salvo»
 * con un solo siguiente paso claro por pantalla. Se entra tras crear el portal
 * (la pantalla de creado enlaza al panel con ?inicio=1) o desde la tarjeta de rescate
 * «Termina de abrir tu portal» de los portales que aún no tienen mensaje del personaje.
 */
export function FlujoInicio({ token, childLink, character, childName, voiceAvailable, correoGuardado, onClose, onPrimerMensaje }: FlujoInicioProps) {
  const [paso, setPaso] = useState<PasoFlujo>('mensaje');
  const plantilla = useRef(plantillaInicio(character.id, childName, seasonPhase())).current;
  const [texto, setTexto] = useState(plantilla);
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);
  const [enviado, setEnviado] = useState<RoomMessageDTO | null>(null);
  const [avisoVoz, setAvisoVoz] = useState(false);
  // El correo (paso de enlaces): se pide como quien RECIBE su llave, no como un registro.
  const [email, setEmail] = useState('');
  const [marketing, setMarketing] = useState(false);
  const [estadoCorreo, setEstadoCorreo] = useState<EstadoCorreo>(correoGuardado ? 'ya' : 'idle');
  const [tocado, setTocado] = useState(false);
  const [saltoAbierto, setSaltoAbierto] = useState(false);
  const [copiado, setCopiado] = useState<'panel' | 'peque' | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  // La vista de cada paso se cuenta una vez por pestaña (trackClient), con el personaje.
  useEffect(() => {
    trackClient(`flujo_paso_${paso}`, character.id);
  }, [paso, character.id]);

  const avanzar = () => {
    const s = siguientePaso(paso);
    if (s) setPaso(s);
  };

  const copiar = async (que: 'panel' | 'peque', url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(que);
      setTimeout(() => setCopiado((c) => (c === que ? null : c)), 2000);
    } catch {
      /* portapapeles no disponible: el enlace se ve en pantalla y se puede copiar a mano */
    }
  };

  // ── Paso 1: enviar el primer mensaje (la plantilla, tal cual o editada) ──────
  const enviar = async () => {
    const limpio = texto.trim();
    if (!limpio || enviando) return;
    setEnviando(true);
    setErrorEnvio(null);
    try {
      const res = await fetch(`/api/rooms/${token}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: limpio, delayMinutes: 0, mode: voiceAvailable ? 'voice' : 'text' }),
      });
      const json = (await res.json().catch(() => null)) as ApiResult<{ delivered: 'voice' | 'text'; fallback?: string }> | null;
      if (!json?.ok) throw new Error(json?.error?.message ?? 'No se ha podido enviar. Inténtalo de nuevo.');
      setAvisoVoz(!!json.data?.fallback);
      // El mensaje REAL, tal como ha quedado guardado, para enseñarlo en el paso 2
      // con el render del peque (su nota de voz con su play, o su burbuja de texto).
      try {
        const r2 = await fetch(`/api/rooms/${token}/messages`, { cache: 'no-store' });
        const b2 = (await r2.json()) as ApiResult<{ messages?: RoomMessageDTO[] }>;
        const ultimo = [...(b2.data?.messages ?? [])].reverse().find((m) => m.from === 'king');
        if (ultimo) setEnviado(ultimo);
      } catch {
        /* sin la lectura, el paso 2 enseña el texto enviado */
      }
      trackClick('flujo_mensaje', character.id);
      onPrimerMensaje();
      avanzar();
    } catch (e) {
      setErrorEnvio(e instanceof Error ? e.message : 'No se ha podido enviar. Inténtalo de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  // ── Paso 3: el correo sale en paralelo y el flujo sigue en el acto ───────────
  const enviarCorreoYSeguir = () => {
    const limpio = email.trim();
    if (!correoValido(limpio)) {
      setTocado(true);
      emailRef.current?.focus();
      return;
    }
    setEstadoCorreo('enviando');
    void (async () => {
      try {
        const res = await fetch('/api/contacto', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, email: limpio, marketing }),
        });
        const j = (await res.json().catch(() => null)) as { ok?: boolean } | null;
        if (!res.ok || !j?.ok) throw new Error('fallo');
        markEmailSaved();
        trackClick('flujo_correo', character.id);
        setEstadoCorreo('ok');
      } catch {
        // El paso de entrega lo enseña con su «volver a intentarlo»: nada de fallos en silencio.
        setEstadoCorreo('fallo');
      }
    })();
    avanzar();
  };

  const seguirSinCorreo = () => {
    trackClick('flujo_sin_correo', character.id);
    setEstadoCorreo('saltado');
    avanzar();
  };

  const { numero, total } = posicionPaso(paso);
  const sinTocar = texto.trim() === plantilla.trim();
  const correoMal = tocado && email.trim().length > 0 && !correoValido(email);
  const previaChat = enviado ? toChatMessage(enviado) : null;

  return (
    <div role="dialog" aria-modal="true" aria-label="Inicio guiado" className="absolute inset-0 z-50 flex flex-col bg-[#0a1220] text-[#e8f1ff]">
      <header className="border-b border-white/10 bg-[#121d33] px-4 pb-3 pt-[max(0.8rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2" aria-label={`Paso ${numero} de ${total}`}>
          {(['mensaje', 'previa', 'enlaces', 'entrega'] as PasoFlujo[]).map((p) => (
            <span key={p} aria-hidden className={`h-1.5 flex-1 rounded-full ${p === paso ? 'bg-[#f6d77a]' : 'bg-white/15'}`} />
          ))}
        </div>
        <p className="mt-2.5 text-[11px] font-bold uppercase tracking-widest text-[#5eead4]">Paso {numero} de {total} · Abrir el portal de {childName}</p>
        <h2 className="mt-0.5 font-serif text-[23px] leading-tight text-[#f6d77a]">{paso === 'previa' ? `Así lo verá ${childName}` : TITULOS[paso]}</h2>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {paso === 'mensaje' && (
          <div className="space-y-3.5">
            <p className="text-[14.5px] leading-snug text-[#e8f1ff]/85">
              {character.shortName} aún no ha dicho nada en el portal de {childName}: su primer saludo lo escribes tú, y ya viene redactado. Léelo, cámbialo si quieres (o díctalo en voz alta) y envíalo tal cual.
            </p>
            <div className="rounded-2xl rounded-tl-md border border-[#f6d77a]/30 bg-[#f6d77a]/[.06] p-3.5">
              <div className="mb-2 flex items-center gap-2.5">
                <RoyalAvatar character={character} size={36} />
                <p className="text-[13px] font-semibold text-[#fff6dc]/85">Como {character.name}</p>
              </div>
              <label htmlFor="flujo-texto" className="sr-only">Tu primer mensaje como {character.name}</label>
              <textarea
                id="flujo-texto"
                value={texto}
                onChange={(e) => setTexto(e.target.value.slice(0, MAX_CHARS))}
                rows={5}
                maxLength={MAX_CHARS}
                className="w-full resize-none rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-[16px] leading-snug text-[#fff6dc] focus:outline-none"
              />
              <DictadoBoton token={token} onText={(t) => setTexto((prev) => appendDictado(prev, t, MAX_CHARS))} />
            </div>
            {errorEnvio && <p role="alert" className="text-[13.5px] text-[#ff8a8c]">{errorEnvio}</p>}
            <button type="button" onClick={enviar} disabled={enviando || !texto.trim()} className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[15.5px] font-bold text-[#2a0f4a] active:scale-[0.99] disabled:opacity-40">
              {enviando ? 'Enviando…' : sinTocar ? 'Enviar tal cual' : 'Enviar mi mensaje'}
            </button>
            <p className="text-center text-[12.5px] text-[#e8f1ff]/55">Al enviarlo sonará con la voz de {character.shortName} en el portal de {childName}.</p>
            <button type="button" onClick={onClose} className="mx-auto block min-h-11 px-3 text-[13.5px] font-semibold text-[#e8f1ff]/60 underline underline-offset-2 active:scale-[0.99]">
              Ya sé cómo va, ir al panel
            </button>
          </div>
        )}

        {paso === 'previa' && (
          <div className="space-y-3.5">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0e1a30] shadow-lg">
              <div className="flex items-center gap-2.5 border-b border-white/10 px-3.5 py-2.5">
                <RoyalAvatar character={character} size={34} />
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-bold text-[#fff6dc]">{character.name}</p>
                  <p className="text-[11.5px] text-[#fff6dc]/55">El portal de {childName}, en su pantalla</p>
                </div>
              </div>
              <div className="kid-font px-3 py-3.5">
                {previaChat ? (
                  <Bubble message={previaChat} character={character} onOpenPhoto={() => undefined} />
                ) : (
                  <div className="mr-auto max-w-[82%] rounded-2xl rounded-bl-md bg-[#fbf5e6] px-3 py-2 text-[17.5px] leading-snug text-[#2b1b0e] shadow-md ring-1 ring-[#f6d77a]/60">{texto.trim()}</div>
                )}
              </div>
            </div>
            {avisoVoz && <p className="text-[13px] text-[#f6d77a]">La voz no estaba disponible en este momento y se ha enviado por escrito.</p>}
            <p className="text-[14.5px] leading-snug text-[#e8f1ff]/85">
              Esto es lo que {childName} encontrará al abrir su portal{previaChat?.kind === 'voice' ? ': pulsa el play y escúchalo tú primero' : ''}. Tú sigues escribiendo como {character.shortName} desde tu panel, cuando quieras.
            </p>
            <button type="button" onClick={avanzar} className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[15.5px] font-bold text-[#2a0f4a] active:scale-[0.99]">
              Seguir
            </button>
            <button type="button" onClick={onClose} className="mx-auto block min-h-11 px-3 text-[13.5px] font-semibold text-[#e8f1ff]/60 underline underline-offset-2 active:scale-[0.99]">
              Ya sé cómo va, ir al panel
            </button>
          </div>
        )}

        {paso === 'enlaces' && (
          <div className="space-y-3.5">
            <p className="text-[14.5px] leading-snug text-[#e8f1ff]/85">
              Aquí te llegan <strong className="font-semibold text-[#fff6dc]">tus dos enlaces</strong> — tu panel de padres y la pantalla de {childName} — y desde este correo recuperas tu portal si un día pierdes el enlace. Sin cuentas ni contraseñas: <strong className="font-semibold text-[#fff6dc]">tu correo es la llave de la casa</strong>.
            </p>
            {estadoCorreo === 'ya' ? (
              <>
                <p role="status" className="rounded-2xl border border-[#7ee2a8]/40 bg-[#7ee2a8]/10 p-3.5 text-[14px] leading-snug text-[#7ee2a8]">
                  ✅ Ya tenemos tu correo: tus enlaces están a salvo en tu bandeja de entrada.
                </p>
                <button type="button" onClick={avanzar} className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[15.5px] font-bold text-[#2a0f4a] active:scale-[0.99]">
                  Seguir
                </button>
                <button type="button" onClick={onClose} className="mx-auto block min-h-11 px-3 text-[13.5px] font-semibold text-[#e8f1ff]/60 underline underline-offset-2 active:scale-[0.99]">
                  Ya sé cómo va, ir al panel
                </button>
              </>
            ) : (
              <>
                <div>
                  <label htmlFor="flujo-email" className="block text-[13px] font-semibold text-[#e8f1ff]/80">Tu correo</label>
                  <input
                    ref={emailRef}
                    id="flujo-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    maxLength={120}
                    placeholder="nombre@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTocado(true)}
                    onKeyDown={(e) => { if (e.key === 'Enter') enviarCorreoYSeguir(); }}
                    aria-invalid={correoMal}
                    className="mt-1.5 min-h-12 w-full rounded-xl border border-white/20 bg-black/30 px-3 text-base text-[#fff6dc] placeholder:text-white/30 focus:outline-none"
                  />
                  {correoMal ? (
                    <p role="alert" className="mt-1.5 text-[12.5px] text-[#f6d77a]">Revisa el correo: parece que le falta algo (tiene que ser como nombre@correo.com).</p>
                  ) : (
                    <p className="mt-1.5 text-[12.5px] text-[#e8f1ff]/55">Te los enviamos ahora mismo; el portal sigue sin esperar.</p>
                  )}
                </div>
                <label className="flex items-start gap-2 text-[12.5px] text-[#e8f1ff]/80">
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Quiero recibir también novedades, ofertas y avisos de Línea Mágica. Puedo darme de baja cuando quiera.</span>
                </label>
                <button type="button" onClick={enviarCorreoYSeguir} className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[15.5px] font-bold text-[#2a0f4a] active:scale-[0.99]">
                  Enviarme mis enlaces
                </button>
                {saltoAbierto ? (
                  <div role="alertdialog" aria-label="Seguir sin correo" className="space-y-2.5 rounded-2xl border border-[#ff8a8c]/35 bg-[#ff8a8c]/[.07] p-3.5">
                    <p className="text-[13.5px] leading-snug text-[#e8f1ff]/90">
                      <strong className="font-semibold text-[#ff8a8c]">Sin correo no hay recuperación:</strong> si pierdes el enlace, no podremos devolvértelo y el portal de {childName} se perderá. Es la única copia que queda fuera de tu móvil.
                    </p>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => { setSaltoAbierto(false); emailRef.current?.focus(); }} className="min-h-11 flex-1 rounded-xl bg-[#5eead4] px-3 font-bold text-[#04302b] active:scale-[0.98]">
                        Mejor dejo mi correo
                      </button>
                      <button type="button" onClick={seguirSinCorreo} className="min-h-11 rounded-xl border border-white/25 px-3 font-semibold text-[#e8f1ff]/85 active:scale-[0.98]">
                        Seguir sin correo
                      </button>
                    </div>
                  </div>
                ) : (
                  <button type="button" onClick={() => setSaltoAbierto(true)} className="mx-auto block min-h-11 px-3 text-[13.5px] font-semibold text-[#e8f1ff]/60 underline underline-offset-2 active:scale-[0.99]">
                    Prefiero no dejar correo
                  </button>
                )}
              </>
            )}
            <div className="space-y-3 border-t border-white/10 pt-3.5">
              <button type="button" onClick={() => void copiar('panel', `${window.location.origin}/paje/${token}`)} className="flex min-h-11 w-full items-center justify-center rounded-xl border border-white/20 px-3 font-semibold text-[#e8f1ff]/90 active:scale-[0.99]">
                {copiado === 'panel' ? '¡Copiado!' : '📋 Copiar también el enlace de mi panel'}
              </button>
              <InstallApp what="este panel" tone="panel" />
            </div>
          </div>
        )}

        {paso === 'entrega' && (
          <div className="space-y-3.5">
            <p className="text-[14.5px] leading-snug text-[#e8f1ff]/85">
              Solo falta que {childName} lo abra. Pásale su enlace a su móvil o tablet — o ábrelo tú allí — y que lo toque cuando quieras que empiece la magia.
            </p>
            <div className="rounded-2xl border border-[#5eead4]/30 bg-[#5eead4]/[.06] p-3.5">
              <p className="text-[13px] font-semibold text-[#5eead4]">El enlace de {childName}</p>
              <p className="mt-1 break-all text-[12.5px] leading-snug text-[#e8f1ff]/70">{childLink}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => void copiar('peque', childLink)} className="min-h-11 flex-1 rounded-xl bg-[#5eead4] px-3 font-bold text-[#04302b] active:scale-[0.98]">
                  {copiado === 'peque' ? '¡Copiado!' : 'Copiar su enlace'}
                </button>
                <a href={`https://wa.me/?text=${encodeURIComponent(childLink)}`} target="_blank" rel="noopener noreferrer" className="grid min-h-11 flex-1 place-items-center rounded-xl border border-[#5eead4]/40 px-3 font-bold text-[#5eead4] active:scale-[0.98]">
                  Enviármelo
                </a>
              </div>
              <p className="mt-2.5 text-[12px] leading-snug text-[#e8f1ff]/55">💡 En su móvil, «Añadir a pantalla de inicio» lo deja como una app, con el icono de {character.shortName}.</p>
            </div>
            {estadoCorreo === 'enviando' && <p role="status" className="text-[13.5px] text-[#e8f1ff]/75">Tus enlaces van de camino a {email.trim()}…</p>}
            {estadoCorreo === 'ok' && <p role="status" className="text-[13.5px] text-[#7ee2a8]">📩 Tus enlaces ya van de camino a {email.trim()}.</p>}
            {estadoCorreo === 'ya' && <p role="status" className="text-[13.5px] text-[#e8f1ff]/75">Tus enlaces están a salvo en tu correo.</p>}
            {estadoCorreo === 'fallo' && (
              <div role="alert" className="space-y-2 rounded-2xl border border-[#ff8a8c]/35 bg-[#ff8a8c]/[.07] p-3.5">
                <p className="text-[13.5px] leading-snug text-[#e8f1ff]/90">El correo con tus enlaces no ha salido. Sin él, si pierdes el enlace no podremos devolvértelo.</p>
                <button type="button" onClick={() => { setEstadoCorreo('idle'); setPaso('enlaces'); }} className="min-h-11 rounded-xl bg-[#5eead4] px-4 font-bold text-[#04302b] active:scale-[0.98]">
                  Volver a intentarlo
                </button>
              </div>
            )}
            {estadoCorreo === 'saltado' && <p className="text-[13.5px] text-[#e8f1ff]/70">Recuerda: sin correo guardado, el enlace de arriba es la única llave de este portal.</p>}
            <p className="text-[14px] leading-snug text-[#e8f1ff]/85">
              Y ya está: cuando {childName} lo abra y te conteste, este panel te lo señalará con un aviso. A partir de ahí, escribes como {character.shortName} cuando quieras.
            </p>
            <button
              type="button"
              onClick={() => { trackClick('flujo_fin', character.id); onClose(); }}
              className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[15.5px] font-bold text-[#2a0f4a] active:scale-[0.99]"
            >
              Ir a mi panel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
