'use client';

import { useMemo, useState } from 'react';
import { appendDictado } from '@/lib/dictado';
import { CARTA_LIMITES, cartaTieneContenido, componerCarta, saludoCarta, tituloCarta } from '@/lib/carta';
import type { CharacterProfile } from '@/lib/characters';
import { DictadoBoton } from './DictadoBoton';
import { RoyalAvatar } from './RoyalAvatar';
import { IconClose } from './icons';

interface CartaComposerProps {
  character: CharacterProfile;
  childName: string;
  /** Token del peque: autentica el dictado de la superficie «carta» de /api/transcribe. */
  token: string;
  /** Envía la carta ya compuesta por la vía del chat (marca «letter»). */
  onSend: (texto: string) => void;
  onClose: () => void;
  sending?: boolean;
}

/**
 * La carta a los Reyes, guiada, a pantalla completa sobre el chat: la
 * plantilla de cinco partes de la guía (saludo, cómo me he portado, qué
 * pido, agradecimiento y promesa, despedida y firma) con el saludo y la
 * firma ya puestos. Cada campo se puede teclear o dictar (superficie
 * «carta» del dictado, con el token del peque): para un peque de 5-6 años
 * que aún no escribe, dictar es lo que hace la carta posible. Abajo, la
 * carta se va viendo tal y como quedará al enviarla a Oriente.
 */
export function CartaComposer({ character, childName, token, onSend, onClose, sending = false }: CartaComposerProps) {
  const [portado, setPortado] = useState('');
  const [deseos, setDeseos] = useState<string[]>(['', '', '']);
  const [promesa, setPromesa] = useState('');

  const campos = useMemo(() => ({ portado, deseos, promesa }), [portado, deseos, promesa]);
  const previa = useMemo(() => componerCarta(character.id, childName, campos), [character.id, childName, campos]);
  const lista = cartaTieneContenido(campos);

  const setDeseo = (i: number, v: string) => setDeseos((d) => d.map((x, j) => (j === i ? v : x)));

  const campoCls = 'kid-font w-full resize-none rounded-xl border border-[#d9a23a]/50 bg-white/80 px-3 py-2.5 text-[16px] leading-snug text-[#2b1b0e] placeholder:text-[#5b3a1e]/40 focus:border-[#d9a23a] focus:outline-none';
  const labelCls = 'mb-1 block font-serif text-[15px] font-bold text-[#5b3a1e]';

  return (
    <div role="dialog" aria-modal="true" aria-label={tituloCarta(character.id)} className="absolute inset-0 z-30 flex flex-col bg-[#171233]">
      <div className="flex items-center gap-2.5 px-3 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <span className="anim-breathe relative block shrink-0">
          <RoyalAvatar character={character} size={40} />
        </span>
        <p className="min-w-0 flex-1 font-serif text-[17px] font-semibold leading-tight text-[#fff6dc]">{tituloCarta(character.id)}</p>
        <button type="button" onClick={onClose} aria-label="Cerrar la carta" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 text-white active:scale-95">
          <IconClose className="size-5" />
        </button>
      </div>

      <div className="mx-3 mb-3 flex-1 overflow-y-auto overscroll-contain rounded-2xl bg-gradient-to-b from-[#fffaf0] to-[#fdf3d8] px-4 py-4 shadow-xl">
        <p className="font-serif text-[16.5px] font-semibold text-[#3a2a12]">{saludoCarta(character.id)}</p>
        <p className="mb-4 mt-0.5 font-serif text-[15px] text-[#3a2a12]/75">Soy {childName}.</p>

        <label htmlFor="carta-portado" className={labelCls}>Cómo me he portado este año</label>
        <textarea
          id="carta-portado"
          value={portado}
          onChange={(e) => setPortado(e.target.value)}
          maxLength={CARTA_LIMITES.portado}
          rows={3}
          placeholder="Este año he aprendido a leer y he ayudado a recoger mis juguetes…"
          className={campoCls}
        />
        <div className="mt-1 rounded-xl bg-[#171233] px-2 py-0.5">
          <DictadoBoton token={token} surface="carta" onText={(t) => setPortado((p) => appendDictado(p, t, CARTA_LIMITES.portado))} />
        </div>

        <p className={`${labelCls} mt-4`}>Lo que más ilusión me hace</p>
        {deseos.map((d, i) => (
          <div key={i} className="mb-2">
            <label htmlFor={`carta-deseo-${i}`} className="sr-only">{`Deseo ${i + 1}`}</label>
            <input
              id={`carta-deseo-${i}`}
              value={d}
              onChange={(e) => setDeseo(i, e.target.value)}
              maxLength={CARTA_LIMITES.deseo}
              autoComplete="off"
              placeholder={['Un juego de mesa…', 'Unos patines…', 'Un libro de dinosaurios…'][i]}
              className={campoCls}
            />
            <div className="mt-1 rounded-xl bg-[#171233] px-2 py-0.5">
              <DictadoBoton token={token} surface="carta" onText={(t) => setDeseo(i, appendDictado(deseos[i] ?? '', t, CARTA_LIMITES.deseo))} />
            </div>
          </div>
        ))}

        <label htmlFor="carta-promesa" className={`${labelCls} mt-2`}>Gracias y una promesa</label>
        <textarea
          id="carta-promesa"
          value={promesa}
          onChange={(e) => setPromesa(e.target.value)}
          maxLength={CARTA_LIMITES.promesa}
          rows={2}
          placeholder="Os dejaré agua para los camellos. ¡Gracias por venir!"
          className={campoCls}
        />
        <div className="mt-1 rounded-xl bg-[#171233] px-2 py-0.5">
          <DictadoBoton token={token} surface="carta" onText={(t) => setPromesa((p) => appendDictado(p, t, CARTA_LIMITES.promesa))} />
        </div>

        <div className="mt-5 border-t border-dashed border-[#d9a23a]/50 pt-3">
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-[#8a6d1f]">Así quedará tu carta</p>
          <p className="whitespace-pre-line font-serif text-[15.5px] leading-relaxed text-[#3a2a12]">{previa}</p>
        </div>
      </div>

      <div className="px-3 pb-[max(0.8rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          disabled={!lista || sending}
          onClick={() => onSend(previa)}
          className="kid-font flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[17px] font-extrabold text-[#3a2208] shadow-lg shadow-black/40 transition-transform active:scale-95 disabled:opacity-50"
        >
          <span aria-hidden>✉️</span> {sending ? 'Enviando…' : 'Enviar a Oriente'}
        </button>
        {!lista && <p className="mt-1.5 text-center text-[12px] text-[#fff6dc]/60">Escribe o dicta al menos una parte y podrás enviarla.</p>}
      </div>
    </div>
  );
}
