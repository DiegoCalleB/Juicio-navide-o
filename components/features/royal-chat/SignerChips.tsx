'use client';

import { useCallback, useEffect, useState } from 'react';
import type { CharacterProfile } from '@/lib/characters';
import { SIGNERS, SIGNER_INFO, TRIO_PORTAL, defaultSigner, isSigner, type Signer } from '@/lib/kings';
import { fmtTime } from './mapping';
import { Bubble } from './RoyalChat';
import { signerCharacter } from './signers';
import type { ChatMessage } from './types';
import { RoyalAvatar } from './RoyalAvatar';

const storeKey = (token: string) => `magic-signer:${token.slice(-16)}`;

/** Último Rey elegido en este portal (se recuerda en el navegador de los padres). Solo en el portal de los tres. */
export function useSigner(token: string, portalId: string): [Signer, (s: Signer) => void] {
  const [signer, setSigner] = useState<Signer>(defaultSigner(portalId) ?? 'reyes');
  useEffect(() => {
    if (portalId !== TRIO_PORTAL) return;
    try {
      const saved = window.localStorage.getItem(storeKey(token));
      if (isSigner(saved)) setSigner(saved);
    } catch {
      /* sin almacenamiento: vale la firma por defecto */
    }
  }, [token, portalId]);
  const choose = useCallback(
    (s: Signer) => {
      setSigner(s);
      try {
        window.localStorage.setItem(storeKey(token), s);
      } catch {
        /* nada que guardar */
      }
    },
    [token],
  );
  return [signer, choose];
}

/** Cuatro chips encima del texto: quién firma este mensaje. */
export function SignerChips({ value, onChange, portal }: { value: Signer; onChange: (s: Signer) => void; portal: CharacterProfile }) {
  return (
    <div role="radiogroup" aria-label="Quién firma este mensaje" data-testid="signer-chips" className="grid grid-cols-4 gap-1.5">
      {SIGNERS.map((s) => {
        const on = value === s;
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={on}
            data-signer={s}
            onClick={() => onChange(s)}
            className={`flex min-h-[3.75rem] flex-col items-center justify-center gap-1 rounded-2xl border px-1 py-1.5 text-[12.5px] font-bold leading-none transition-colors ${on ? 'border-[#f6d77a] bg-[#f6d77a]/15 text-[#f6d77a]' : 'border-white/15 text-[#e8f1ff]/75 active:bg-white/10'}`}
          >
            <span aria-hidden className="flex"><RoyalAvatar character={signerCharacter(s, portal)} size={28} /></span>
            {SIGNER_INFO[s].label}
          </button>
        );
      })}
    </div>
  );
}

/** La burbuja tal como la verá el niño (mismo componente que el chat del niño). */
export function SignerPreview({ portal, signer, text, voice, childName }: { portal: CharacterProfile; signer: Signer; text: string; voice: boolean; childName: string }) {
  const base = { id: 'preview', from: 'king' as const, signer, time: fmtTime(new Date().toISOString()) };
  const message: ChatMessage = voice
    ? { ...base, kind: 'voice', duration: Math.min(60, Math.max(3, Math.round(text.length / 14))), seed: 11 }
    : { ...base, kind: 'text', text };
  return (
    <div data-testid="signer-preview" role="group" aria-label={`Así lo verá ${childName}`} className="rounded-2xl p-3" style={{ background: portal.theme.bg }}>
      <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#fff6dc]/60">Así lo verá {childName}</p>
      <div className={voice ? 'pointer-events-none' : undefined}>
        <Bubble message={message} character={portal} onOpenPhoto={() => undefined} />
      </div>
    </div>
  );
}
