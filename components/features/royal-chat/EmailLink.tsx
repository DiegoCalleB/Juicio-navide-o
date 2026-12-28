'use client';

import { useEffect, useState } from 'react';
import { trackClient } from '@/lib/clientEvents';
import { hasSavedEmail, markEmailSaved } from '@/lib/myEmail';

/**
 * «Guarda tu enlace en el correo»: no hay cuentas ni contraseñas, así que el enlace es la única llave del portal.
 * El correo es opcional y solo sirve, por defecto, para no perder el acceso. Las novedades son un consentimiento
 * aparte, con la casilla SIN marcar. El correo nunca se une al nombre del niño.
 */
export function EmailLink({ token, onSaved, tone = 'panel', embedded = false }: { token: string; onSaved?: () => void; tone?: 'panel' | 'landing'; embedded?: boolean }) {
  const [enabled, setEnabled] = useState(false);
  const [email, setEmail] = useState('');
  const [marketing, setMarketing] = useState(false);
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [already, setAlready] = useState(false);

  useEffect(() => {
    let alive = true;
    setAlready(hasSavedEmail());
    fetch('/api/contacto')
      .then((r) => r.json())
      .then((j: { data?: { enabled?: boolean } }) => {
        if (!alive) return;
        const on = !!j.data?.enabled;
        setEnabled(on);
        if (on) trackClient('correo_ver');
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!enabled) return null;

  const send = async () => {
    setState('busy');
    setError(null);
    try {
      const res = await fetch('/api/contacto', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, email, marketing }) });
      const j = (await res.json()) as { ok: boolean; error?: { message: string } };
      if (!j.ok) throw new Error(j.error?.message ?? 'No se ha podido enviar.');
      markEmailSaved();
      setState('done');
      onSaved?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se ha podido enviar.');
      setState('idle');
    }
  };

  const id = `mail-${token.slice(0, 6)}`;
  const accent = tone === 'landing' ? 'text-[#f6d77a]' : 'text-[#5eead4]';
  const btn = tone === 'landing' ? 'bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[#2a0f4a]' : 'bg-[#5eead4] text-[#04302b]';
  const validEmail = /^\S+@\S+\.\S+$/.test(email);

  const body = (
    <>
      <p className={`font-bold ${accent}`}>{embedded ? '✉️ ¿Prefieres recibirlo por correo?' : '✉️ Guarda tu enlace en el correo'}</p>
      {state === 'done' ? (
        <div role="status" className="mt-1.5 space-y-1 opacity-90">
          <p>¡Enviado! Mira tu bandeja de entrada (y la carpeta de spam). Con ese correo podrás entrar desde otro móvil o compartirlo con tu pareja.</p>
          {marketing && <p className="opacity-80">Y te hemos apuntado para recibir novedades. Puedes darte de baja cuando quieras.</p>}
        </div>
      ) : (
        <>
          {!embedded && (
            <p className="mt-1 opacity-80">
              No hay cuenta ni contraseña: <strong className="font-semibold">el enlace es la única llave de vuestros portales</strong>. Si cambias de móvil o lo pierdes, lo pierdes todo. Recíbelo en tu correo y estará siempre a mano.
              {already && <span className="opacity-70"> (Ya lo guardaste en este móvil; puedes mandarlo a otro correo.)</span>}
            </p>
          )}
          {embedded && already && (
            <p className="mt-1 opacity-80">Ya lo guardaste en este móvil; puedes mandarlo a otro correo.</p>
          )}
          <label htmlFor={id} className="mt-2.5 block text-[12.5px] opacity-80">Tu correo</label>
          <input
            id={id}
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={120}
            placeholder="nombre@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && validEmail && state !== 'busy') void send(); }}
            className="mt-1 min-h-12 w-full rounded-xl border border-white/20 bg-black/30 px-3 text-base placeholder:text-white/30 focus:outline-none"
          />
          <label className="mt-2.5 flex items-start gap-2 text-[12.5px] opacity-85">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Quiero recibir también novedades, ofertas y avisos de Línea Mágica (por ejemplo, cuando deje de ser gratis). Puedo darme de baja cuando quiera.</span>
          </label>
          <button type="button" onClick={send} disabled={state === 'busy' || !validEmail} className={`mt-3 min-h-11 w-full rounded-xl font-bold disabled:opacity-40 ${btn}`}>
            {state === 'busy' ? 'Enviando…' : 'Enviármelo'}
          </button>
          <p className="mt-2 text-[11.5px] opacity-60">Opcional. Solo te mandamos el enlace; tu correo no se une al nombre de tu peque. Más en la <a href="/privacidad" className="underline underline-offset-2">política de privacidad</a>.</p>
          {error && <p role="alert" className="mt-2 text-[#ff8a8c]">{error}</p>}
        </>
      )}
    </>
  );

  if (embedded) return <div className="text-[13.5px] leading-snug text-[#e8f1ff]">{body}</div>;
  return (
    <section aria-label="Enlace por correo" className="rounded-2xl border border-white/15 bg-white/[.04] p-3.5 text-[13.5px] leading-snug text-[#e8f1ff]">
      {body}
    </section>
  );
}
