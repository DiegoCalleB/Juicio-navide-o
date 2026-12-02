'use client';

import { useState } from 'react';
import { FEEDBACK_KINDS, FEEDBACK_LABELS, FEEDBACK_MAX, FEEDBACK_MIN, type FeedbackKindId } from '@/lib/feedback';

/**
 * Formulario de comentarios: problemas, ideas y dudas. Solo para los padres (nunca dentro del chat del peque).
 * El correo es opcional y solo sirve para contestar. No se pide ni se guarda el nombre del niño.
 */
export function FeedbackForm({
  token,
  path,
  tone = 'panel',
  onDone,
  initialKind = 'idea',
}: {
  token?: string;
  path?: string;
  tone?: 'panel' | 'landing';
  onDone?: () => void;
  initialKind?: FeedbackKindId;
}) {
  const [kind, setKind] = useState<FeedbackKindId>(initialKind);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [trap, setTrap] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  const accent = tone === 'landing' ? 'text-[#f6d77a]' : 'text-[#5eead4]';
  const btn = tone === 'landing' ? 'bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#2a0f4a]' : 'bg-[#5eead4] text-[#04302b]';
  const chipOn = tone === 'landing' ? 'border-[#f6d77a] bg-[#f6d77a]/15 text-[#fff6dc]' : 'border-[#5eead4] bg-[#5eead4]/15 text-[#e8f1ff]';
  const left = FEEDBACK_MAX - message.length;
  const ready = message.trim().length >= FEEDBACK_MIN && state !== 'busy';

  const send = async () => {
    if (!ready) return;
    setState('busy');
    setError(null);
    try {
      const res = await fetch('/api/comentarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, message, email, token, path: path ?? window.location.pathname, website: trap }),
      });
      const j = (await res.json()) as { ok: boolean; error?: { message: string } };
      if (!j.ok) throw new Error(j.error?.message ?? 'No se ha podido enviar.');
      setState('done');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se ha podido enviar.');
      setState('idle');
    }
  };

  if (state === 'done') {
    return (
      <div role="status" className="space-y-3 text-center text-[#e8f1ff]">
        <p aria-hidden className="text-4xl">💌</p>
        <p className={`font-serif text-[22px] ${accent}`}>¡Gracias por escribirnos!</p>
        <p className="text-[14px] leading-snug opacity-80">Lo leemos todo y nos ayuda a mejorar. {email ? 'Te contestaremos al correo que nos has dejado.' : 'Como no has dejado correo, no podremos contestarte, pero lo tendremos en cuenta.'}</p>
        {onDone && (
          <button type="button" onClick={onDone} className={`min-h-11 w-full rounded-xl font-bold ${btn}`}>Cerrar</button>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); void send(); }}
      noValidate
      className="relative space-y-3.5 text-[14px] text-[#e8f1ff]"
    >
      <fieldset>
        <legend className="mb-1.5 text-[13px] font-semibold opacity-85">¿Qué quieres contarnos?</legend>
        <div role="radiogroup" aria-label="Tipo de comentario" className="grid grid-cols-2 gap-2">
          {FEEDBACK_KINDS.map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={kind === k}
              onClick={() => setKind(k)}
              className={`min-h-11 rounded-xl border px-2 text-[13px] font-bold leading-tight ${kind === k ? chipOn : 'border-white/10 bg-white/[.03] opacity-75'}`}
            >
              {FEEDBACK_LABELS[k].label}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="fb-msg" className="mb-1 block text-[13px] font-semibold opacity-85">Tu mensaje</label>
        <textarea
          id="fb-msg"
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, FEEDBACK_MAX))}
          rows={5}
          placeholder={FEEDBACK_LABELS[kind].hint}
          className="w-full resize-y rounded-xl border border-white/20 bg-black/30 px-3 py-2.5 text-base leading-snug placeholder:text-white/30 focus:outline-none"
        />
        <p className={`mt-1 text-right text-[11.5px] ${left < 100 ? 'text-[#f6d77a]' : 'opacity-50'}`}>{left} caracteres</p>
      </div>

      <div>
        <label htmlFor="fb-email" className="mb-1 block text-[13px] font-semibold opacity-85">Tu correo <span className="font-normal opacity-60">(opcional, si quieres que te respondamos)</span></label>
        <input
          id="fb-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={120}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nombre@correo.com"
          className="min-h-12 w-full rounded-xl border border-white/20 bg-black/30 px-3 text-base placeholder:text-white/30 focus:outline-none"
        />
      </div>

      {/* Campo trampa para bots: invisible para personas. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {error && <p role="alert" className="text-[#ff8a8c]">{error}</p>}
      <button type="submit" disabled={!ready} className={`min-h-12 w-full rounded-xl font-bold disabled:opacity-40 ${btn}`}>
        {state === 'busy' ? 'Enviando…' : 'Enviar'}
      </button>
      <p className="text-center text-[11.5px] opacity-60">No escribas el nombre ni datos de tu peque. Solo usamos tu correo para contestarte. <a href="/privacidad" className="underline underline-offset-2">Privacidad</a></p>
    </form>
  );
}
