'use client';

import { useEffect, useState } from 'react';
import { trackClick } from '@/lib/clientEvents';

/**
 * Tarjeta «¿Has visto su cara?» del panel de los padres: aparece una sola vez por portal, justo después del primer
 * intercambio con un personaje nuevo (el peque ya ha respondido al primer mensaje), y como mucho una vez cada
 * 7 días por familia. «Ahora no» la esconde 7 días; «No mostrar más», para siempre. Nunca sale en el portal del
 * peque y nunca condiciona nada a compartir. El enlace que se comparte es siempre la web pública con
 * utm_source=app, jamás el enlace privado del portal.
 */

const SHARE_URL = 'https://www.lineamagica.es/?utm_source=app&utm_medium=compartir&utm_campaign=familias';
const WA_TEXT = `Te tengo que enseñar esto 😍 He creado un chat privado donde Papá Noel / los Reyes Magos le escriben a mi peque por su nombre, con cosas que solo sabe la familia… y lo mejor: los mensajes los escribo y los controlo yo desde mi móvil. La cara que ha puesto no tiene precio. Puedes crear el tuyo gratis aquí: ${SHARE_URL}`;

const KEY_NUNCA = 'lm_compartir_nunca';
const KEY_ULTIMA = 'lm_compartir_ultima';
const KEY_PORTALES = 'lm_compartir_portales';
const KEY_SESION = 'lm_compartir_sesion';
const SIETE_DIAS = 7 * 86_400_000;

/**
 * El detalle del clic viaja como origen (metrics_daily.src): solo admite [a-z0-9_] y 20 caracteres.
 * Con «canal:personaje» el apunte se rechazaba en silencio y no se grabó ni un clic desde que existe
 * la tarjeta; va con «_» («whatsapp_melchor»). Y «whatsapp_duende_chispa» se pasaría de los 20: el
 * elfo se apunta como «chispa». Debe coincidir con la lista de app/api/evento/route.ts.
 */
const detallePersonaje = (id: string): string => (id === 'duende_chispa' ? 'chispa' : id);

export function ShareMomentCard({ roomKey, characterId }: { roomKey: string; characterId: string }) {
  const [visible, setVisible] = useState(false);
  const [canNative, setCanNative] = useState(false);

  useEffect(() => {
    try {
      setCanNative(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
      if (localStorage.getItem(KEY_NUNCA)) return;
      const portales: string[] = JSON.parse(localStorage.getItem(KEY_PORTALES) ?? '[]') as string[];
      if (portales.includes(roomKey)) return; // este portal ya tuvo su momento
      const ultima = Number(localStorage.getItem(KEY_ULTIMA) ?? 0);
      const enEstaSesion = sessionStorage.getItem(KEY_SESION) === roomKey;
      if (!enEstaSesion && Date.now() - ultima < SIETE_DIAS) return; // una tarjeta cada 7 días por familia
      localStorage.setItem(KEY_ULTIMA, String(Date.now()));
      localStorage.setItem(KEY_PORTALES, JSON.stringify([...portales, roomKey].slice(-50)));
      sessionStorage.setItem(KEY_SESION, roomKey);
      setVisible(true);
      void fetch('/api/evento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ev: 'compartir_vista', d: characterId }),
      }).catch(() => undefined);
    } catch {
      /* sin almacenamiento: no se enseña */
    }
  }, [roomKey, characterId]);

  if (!visible) return null;

  const ahoraNo = () => {
    try {
      localStorage.setItem(KEY_ULTIMA, String(Date.now()));
    } catch { /* nada */ }
    setVisible(false);
  };
  const noMas = () => {
    try {
      localStorage.setItem(KEY_NUNCA, '1');
    } catch { /* nada */ }
    setVisible(false);
  };
  const compartirNativo = async () => {
    trackClick('compartir_click', `nativo_${detallePersonaje(characterId)}`);
    try {
      await navigator.share({ title: 'Línea Mágica', text: WA_TEXT.replace(`: ${SHARE_URL}`, ':'), url: SHARE_URL });
    } catch {
      /* la persona cerró el menú */
    }
  };

  return (
    <section aria-label="Contárselo a otra familia" className="space-y-3 rounded-2xl border border-[#f6d77a]/35 bg-[#f6d77a]/[.06] p-3.5 text-[13px] leading-relaxed">
      <div>
        <p className="text-[15px] font-bold text-[#f6d77a]">¿Has visto su cara? Eso mismo le puede pasar a otro peque ✨</p>
        <p className="mt-1 text-[#e8f1ff]/80">
          Línea Mágica crece porque una familia se lo cuenta a otra. Si te ha gustado, pásalo a quien tenga peques en casa: empezar es gratis y se crea en un minuto.
        </p>
        <div className="mt-2.5 flex gap-2">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(WA_TEXT)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick('compartir_click', `whatsapp_${detallePersonaje(characterId)}`)}
            className="grid min-h-11 flex-1 place-items-center rounded-xl bg-[#25d366] font-bold text-[#062b14] active:scale-[0.98]"
          >
            Compartir por WhatsApp
          </a>
          {canNative && (
            <button type="button" onClick={compartirNativo} className="min-h-11 rounded-xl bg-[#f6d77a] px-3.5 font-bold text-[#2a0f4a] active:scale-[0.98]">
              Compartir…
            </button>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 pt-3">
        <p className="font-semibold text-[#e8f1ff]">¿Has grabado su reacción?</p>
        <p className="mt-1 text-[#e8f1ff]/75">
          Si la subes a Instagram o TikTok y etiquetas a <strong className="font-semibold text-[#e8f1ff]">@lineamagica.es</strong> con{' '}
          <strong className="font-semibold text-[#e8f1ff]">#MiMomentoMágico</strong>, podré verla y —solo si me das permiso expreso— compartirla para que más familias lo descubran.
          ¿Prefieres no enseñar su cara? Vale igual de espaldas, solo su voz o sus manitas con el móvil.
        </p>
        <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[12.5px] text-[#e8f1ff]/60">
          <li>Sin apellidos, sin colegio, sin ubicación.</li>
          <li>Sube solo lo que subirías a tu propio perfil.</li>
          <li>Línea Mágica no republica nada de un menor sin permiso expreso de su familia.</li>
        </ul>
      </div>

      <div className="flex items-center gap-4 text-[12.5px]">
        <button type="button" onClick={ahoraNo} className="font-semibold text-[#e8f1ff]/70 underline-offset-2 active:scale-95">
          Ahora no
        </button>
        <button type="button" onClick={noMas} className="text-[#e8f1ff]/45 underline-offset-2 active:scale-95">
          No mostrar más
        </button>
      </div>
    </section>
  );
}
