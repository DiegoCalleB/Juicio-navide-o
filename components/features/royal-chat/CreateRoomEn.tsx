'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createRoomAction } from '@/app/reyes/actions';
import { readSrc } from '@/lib/srcKeep';
import { CHARACTERS, resolveCharacter, type CharacterId } from '@/lib/characters';
import { saveRoom } from '@/lib/myRooms';
import { DonateCard } from './DonateCard';
import { RoyalAvatar } from './RoyalAvatar';

const CHOICES: CharacterId[] = ['duende_chispa', 'papa_noel', 'tooth_fairy'];
const CARD = 'rounded-3xl border border-white/10 bg-white/[.05] p-4';

/** Abrir un portal en inglés: nombre de pila, quién escribe (Santa o el elfo) y consentimiento. Sin voz. */
export function CreateRoomEn({ donations = false }: { donations?: boolean }) {
  const [name, setName] = useState('');
  const [characterId, setCharacterId] = useState<CharacterId>('duende_chispa');
  const [elfName, setElfName] = useState('');
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ child: string; parent: string; name: string; who: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!name.trim()) return setError("Please type your child's first name.");
    if (!consent) return setError('We need your consent to open the portal.');
    setError(null);
    setBusy(true);
    try {
      const res = await createRoomAction({
        childName: name.trim(),
        characterId,
        ...(characterId === 'duende_chispa' && elfName.trim() ? { characterAlias: elfName.trim() } : {}),
        readingLevel: 'yes',
        locale: 'en',
        consent: true,
        src: readSrc() ?? 'en',
        website: trap,
      });
      if (!res.ok) {
        setError(res.error.code === 'RATE_LIMITED' ? 'Too many tries. Please wait a minute and try again.' : 'Something went wrong. Please check the details and try again.');
        return;
      }
      const origin = window.location.origin;
      const child = `${origin}/r/${res.data.childToken}`;
      const parent = `${origin}/paje/${res.data.parentToken}`;
      const who = resolveCharacter(CHARACTERS[characterId], { alias: elfName, locale: 'en' }).shortName;
      saveRoom({ childName: name.trim(), characterId, ...(characterId === 'duende_chispa' && elfName.trim() ? { characterAlias: elfName.trim() } : {}), parentPath: `/paje/${res.data.parentToken}`, childPath: `/r/${res.data.childToken}`, createdAt: new Date().toISOString() });
      setDone({ child, parent, name: name.trim(), who });
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin permisos */
    }
  };

  if (done) {
    const c = resolveCharacter(CHARACTERS[characterId], { alias: elfName, locale: 'en' });
    const msg = `Open this link on ${done.name}'s phone or tablet: ${done.child}`;
    return (
      <div className={`${CARD} space-y-4 animate-pop`}>
        <div className="text-center">
          <p aria-hidden className="text-4xl">🎉</p>
          <p className="mt-1 font-serif text-[22px] leading-tight text-[#f6d77a]">The portal is open!</p>
          <p className="mt-1 text-[13.5px] text-[#fff6dc]/70">{done.name} can now write to {done.who}.</p>
        </div>
        <section className="rounded-2xl border-2 border-[#f6d77a] bg-[#f6d77a]/[.09] p-4">
          <p className="text-[15.5px] font-extrabold text-[#f6d77a]">🔑 Save your parents' link now</p>
          <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/80">It's the only key to the portal: there is no account or password. Send it to yourself so you can come back from any phone. Don't share it with your child.</p>
          <div className="mt-3 flex gap-2 text-[13px]">
            <a href={`https://wa.me/?text=${encodeURIComponent(`My Línea Mágica parents' link: ${done.parent}`)}`} target="_blank" rel="noopener noreferrer" className="grid min-h-11 flex-1 place-items-center rounded-xl bg-[#25d366] font-bold text-[#062b14] active:scale-[0.98]">Send it to me on WhatsApp</a>
            <button type="button" onClick={() => copy(done.parent)} className="min-h-11 rounded-xl bg-white/10 px-3 font-semibold active:scale-[0.98]">{copied ? 'Copied!' : 'Copy'}</button>
          </div>
        </section>
        <div className="rounded-2xl border border-white/10 bg-white/[.04] p-3.5">
          <div className="flex items-center gap-3">
            <RoyalAvatar character={c} size={40} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">{done.name}</p>
              <p className="truncate text-[12.5px] text-[#fff6dc]/60">with {c.name}</p>
            </div>
          </div>
          <Link href={done.parent.replace(/^https?:\/\/[^/]+/, '')} className="mt-3 flex min-h-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] font-bold text-[#2a0f4a] active:scale-[0.99]">Open my parents' panel</Link>
          <p className="mt-2.5 text-[12px] text-[#fff6dc]/60">Link for {done.name}'s phone:</p>
          <div className="mt-1 flex gap-2 text-[13px]">
            <a href={`https://wa.me/?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" className="grid min-h-10 flex-1 place-items-center rounded-xl bg-white/10 font-semibold active:scale-[0.98]">Send on WhatsApp</a>
            <button type="button" onClick={() => copy(done.child)} className="min-h-10 rounded-xl bg-white/10 px-3 font-semibold active:scale-[0.98]">Copy</button>
          </div>
        </div>
        {donations && <DonateCard compact />}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`${CARD} space-y-4`}>
      <label className="block">
        <span className="text-[14px] font-semibold">Your child's first name</span>
        <input id="child-en" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} autoComplete="off" placeholder="e.g. Lucy" className="mt-1 min-h-12 w-full rounded-xl border border-white/15 bg-[#120822] px-3 text-[16px] focus:border-[#f6d77a] focus:outline-none" />
      </label>

      <div role="radiogroup" aria-label="Who writes to them" className="space-y-2">
        <span className="text-[14px] font-semibold">Who should write to them?</span>
        <div className="grid grid-cols-3 gap-2">
          {CHOICES.map((id) => {
            const c = resolveCharacter(CHARACTERS[id], { locale: 'en' });
            const on = characterId === id;
            return (
              <button key={id} type="button" role="radio" aria-checked={on} onClick={() => setCharacterId(id)} className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center active:scale-[0.98] ${on ? 'border-[#f6d77a] bg-[#f6d77a]/10' : 'border-white/15'}`}>
                <RoyalAvatar character={c} size={52} />
                <span className="text-[14px] font-bold">{id === 'duende_chispa' ? 'The mischievous elf' : id === 'tooth_fairy' ? 'The Tooth Fairy' : 'Santa Claus'}</span>
              </button>
            );
          })}
        </div>
        {characterId === 'duende_chispa' && (
          <label className="block">
            <span className="text-[13px] text-[#fff6dc]/75">Your elf's name (optional)</span>
            <input value={elfName} onChange={(e) => setElfName(e.target.value)} maxLength={20} placeholder="Sparkle" className="mt-1 min-h-11 w-full rounded-xl border border-white/15 bg-[#120822] px-3 text-[16px] focus:border-[#f6d77a] focus:outline-none" />
          </label>
        )}
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-[#fff6dc]/80">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[#f6d77a]" />
        <span>I am this child's parent or legal guardian. I agree to the <Link href="/en/privacy" className="underline">Privacy</Link> notice and the <Link href="/en/terms" className="underline">Terms of use</Link>, and I consent to storing their first name and the chat messages to make the portal work.</span>
      </label>

      <input tabIndex={-1} autoComplete="off" aria-hidden value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] size-0 opacity-0" name="website" />

      {error && <p role="alert" className="text-center text-sm text-[#ff8a8c]">{error}</p>}
      <button type="submit" disabled={busy} className="min-h-14 w-full rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[17px] font-extrabold text-[#2a0f4a] shadow-lg disabled:opacity-60 active:scale-[0.99]">
        {busy ? 'Opening…' : 'Open the portal'}
      </button>
    </form>
  );
}
