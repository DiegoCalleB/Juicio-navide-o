'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createRoomAction } from '@/app/reyes/actions';
import { readSrc } from '@/lib/srcKeep';
import { CHARACTERS, resolveCharacter, type CharacterId } from '@/lib/characters';
import { ITFR_CHARACTER_IDS } from '@/lib/characters.itfr';
import { saveRoom } from '@/lib/myRooms';
import { RoyalAvatar } from './RoyalAvatar';
import { DonateCard } from './DonateCard';

type Lang = 'it' | 'fr';
const CARD = 'rounded-3xl border border-white/10 bg-white/[.05] p-4';

interface Copy {
  nameLabel: string;
  namePlaceholder: string;
  whoLabel: string;
  elfLabel: string;
  elfPlaceholder: string;
  consentA: string;
  privacy: string;
  consentAnd: string;
  terms: string;
  consentB: string;
  privacyHref: string;
  termsHref: string;
  errName: string;
  errConsent: string;
  errRate: string;
  errGeneric: string;
  submit: string;
  busy: string;
  doneTitle: string;
  canWrite: string;
  keyTitle: string;
  keyBody: string;
  keyWa: string;
  keyWaMsg: string;
  copy: string;
  copied: string;
  withWho: string;
  openPanel: string;
  childLink: (name: string) => string;
  childMsg: (name: string, url: string) => string;
  sendWa: string;
  label: Partial<Record<CharacterId, string>>;
  writeTo: Partial<Record<CharacterId, string>>;
}

const COPY: Record<Lang, Copy> = {
  it: {
    nameLabel: 'Il nome di suo figlio o di sua figlia (solo il nome)',
    namePlaceholder: 'es. Luca',
    whoLabel: 'Chi desidera che gli scriva?',
    elfLabel: 'Il nome del suo elfo (facoltativo)',
    elfPlaceholder: 'Chispa',
    consentA: 'Sono il genitore o il tutore legale di questo bambino. Accetto l’',
    privacy: 'informativa sulla privacy',
    consentAnd: ' e i ',
    terms: 'termini d’uso',
    consentB: ', e acconsento a conservare il suo nome e i messaggi della chat per far funzionare il portale.',
    privacyHref: '/it/privacy',
    termsHref: '/it/termini',
    errName: 'Scriva il nome di suo figlio.',
    errConsent: 'Ci serve il suo consenso per aprire il portale.',
    errRate: 'Troppi tentativi. Attenda un minuto e riprovi.',
    errGeneric: 'Qualcosa è andato storto. Controlli i dati e riprovi.',
    submit: 'Apri il portale',
    busy: 'Apertura…',
    doneTitle: 'Il portale è aperto!',
    canWrite: 'ora può scrivere',
    keyTitle: '🔑 Salvi subito il link dei genitori',
    keyBody: 'È l’unica chiave del portale: non ci sono né account né password. Lo invii a se stesso su WhatsApp per poter tornare da qualsiasi telefono. Non lo condivida con suo figlio.',
    keyWa: 'Inviarmelo su WhatsApp',
    keyWaMsg: 'Il mio link dei genitori di Línea Mágica: ',
    copy: 'Copia',
    copied: 'Copiato!',
    withWho: 'con',
    openPanel: 'Apri il mio pannello dei genitori',
    childLink: (n) => `Link per il telefono di ${n}:`,
    childMsg: (n, u) => `Apra questo link sul telefono o sul tablet di ${n}: ${u}`,
    sendWa: 'Invia su WhatsApp',
    label: { duende_chispa: 'L’elfo dispettoso', papa_noel: 'Babbo Natale', befana: 'La Befana' },
    writeTo: { duende_chispa: 'a {elf}', papa_noel: 'a Babbo Natale', befana: 'alla Befana' },
  },
  fr: {
    nameLabel: 'Le prénom de votre enfant (uniquement le prénom)',
    namePlaceholder: 'ex. Léa',
    whoLabel: 'Qui souhaitez-vous voir lui écrire ?',
    elfLabel: 'Le nom de votre lutin (facultatif)',
    elfPlaceholder: 'Chispa',
    consentA: 'Je suis le parent ou le représentant légal de cet enfant. J’accepte la ',
    privacy: 'politique de confidentialité',
    consentAnd: ' et les ',
    terms: 'conditions d’utilisation',
    consentB: ', et je consens à la conservation de son prénom et des messages du chat pour faire fonctionner le portail.',
    privacyHref: '/fr/confidentialite',
    termsHref: '/fr/conditions',
    errName: 'Veuillez saisir le prénom de votre enfant.',
    errConsent: 'Nous avons besoin de votre consentement pour ouvrir le portail.',
    errRate: 'Trop de tentatives. Attendez une minute et réessayez.',
    errGeneric: 'Une erreur est survenue. Vérifiez les informations et réessayez.',
    submit: 'Ouvrir le portail',
    busy: 'Ouverture…',
    doneTitle: 'Le portail est ouvert !',
    canWrite: 'peut maintenant écrire',
    keyTitle: '🔑 Enregistrez dès maintenant le lien des parents',
    keyBody: 'C’est l’unique clé du portail : il n’y a ni compte ni mot de passe. Envoyez-le-vous pour pouvoir revenir depuis n’importe quel téléphone. Ne le partagez pas avec votre enfant.',
    keyWa: 'Me l’envoyer sur WhatsApp',
    keyWaMsg: 'Mon lien parents Línea Mágica : ',
    copy: 'Copier',
    copied: 'Copié !',
    withWho: 'avec',
    openPanel: 'Ouvrir mon espace parents',
    childLink: (n) => `Lien pour le téléphone de ${n} :`,
    childMsg: (n, u) => `Ouvrez ce lien sur le téléphone ou la tablette de ${n} : ${u}`,
    sendWa: 'Envoyer sur WhatsApp',
    label: { duende_chispa: 'Le lutin espiègle', papa_noel: 'Le Père Noël', san_nicolas: 'Saint Nicolas' },
    writeTo: { duende_chispa: 'à {elf}', papa_noel: 'au Père Noël', san_nicolas: 'à Saint Nicolas' },
  },
};

/** Abrir un portal en italiano o francés: nombre de pila, quién escribe y consentimiento. Sin voz. Trata a los padres de usted. */
export function CreateRoomItFr({ lang, donations = false }: { lang: Lang; donations?: boolean }) {
  const T = COPY[lang];
  const choices = ITFR_CHARACTER_IDS[lang];
  const [name, setName] = useState('');
  const [characterId, setCharacterId] = useState<CharacterId>('duende_chispa');
  const [elfName, setElfName] = useState('');
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ child: string; parent: string; name: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const who = (id: CharacterId) => (T.writeTo[id] ?? '').replace('{elf}', elfName.trim() || 'Chispa');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!name.trim()) return setError(T.errName);
    if (!consent) return setError(T.errConsent);
    setError(null);
    setBusy(true);
    try {
      const alias = characterId === 'duende_chispa' && elfName.trim() ? { characterAlias: elfName.trim() } : {};
      const res = await createRoomAction({
        childName: name.trim(),
        characterId,
        ...alias,
        readingLevel: 'yes',
        locale: lang,
        consent: true,
        src: readSrc() ?? lang,
        website: trap,
      });
      if (!res.ok) {
        setError(res.error.code === 'RATE_LIMITED' ? T.errRate : T.errGeneric);
        return;
      }
      const origin = window.location.origin;
      saveRoom({ childName: name.trim(), characterId, ...alias, parentPath: `/paje/${res.data.parentToken}`, childPath: `/r/${res.data.childToken}`, createdAt: new Date().toISOString() });
      setDone({ child: `${origin}/r/${res.data.childToken}`, parent: `${origin}/paje/${res.data.parentToken}`, name: name.trim() });
    } catch {
      setError(T.errGeneric);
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
    const c = resolveCharacter(CHARACTERS[characterId], { alias: elfName, locale: lang });
    return (
      <div className={`${CARD} space-y-4 animate-pop`}>
        <div className="text-center">
          <p aria-hidden className="text-4xl">🎉</p>
          <p className="mt-1 font-serif text-[22px] leading-tight text-[#f6d77a]">{T.doneTitle}</p>
          <p className="mt-1 text-[13.5px] text-[#fff6dc]/70">{done.name} {T.canWrite} {who(characterId)}.</p>
        </div>
        <section className="rounded-2xl border-2 border-[#f6d77a] bg-[#f6d77a]/[.09] p-4">
          <p className="text-[15.5px] font-extrabold text-[#f6d77a]">{T.keyTitle}</p>
          <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/80">{T.keyBody}</p>
          <div className="mt-3 flex gap-2 text-[13px]">
            <a href={`https://wa.me/?text=${encodeURIComponent(`${T.keyWaMsg}${done.parent}`)}`} target="_blank" rel="noopener noreferrer" className="grid min-h-11 flex-1 place-items-center rounded-xl bg-[#25d366] font-bold text-[#062b14] active:scale-[0.98]">{T.keyWa}</a>
            <button type="button" onClick={() => copy(done.parent)} className="min-h-11 rounded-xl bg-white/10 px-3 font-semibold active:scale-[0.98]">{copied ? T.copied : T.copy}</button>
          </div>
        </section>
        <div className="rounded-2xl border border-white/10 bg-white/[.04] p-3.5">
          <div className="flex items-center gap-3">
            <RoyalAvatar character={c} size={40} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">{done.name}</p>
              <p className="truncate text-[12.5px] text-[#fff6dc]/60">{T.withWho} {c.shortName}</p>
            </div>
          </div>
          <Link href={done.parent.replace(/^https?:\/\/[^/]+/, '')} className="mt-3 flex min-h-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] font-bold text-[#2a0f4a] active:scale-[0.99]">{T.openPanel}</Link>
          <p className="mt-2.5 text-[12px] text-[#fff6dc]/60">{T.childLink(done.name)}</p>
          <div className="mt-1 flex gap-2 text-[13px]">
            <a href={`https://wa.me/?text=${encodeURIComponent(T.childMsg(done.name, done.child))}`} target="_blank" rel="noopener noreferrer" className="grid min-h-10 flex-1 place-items-center rounded-xl bg-white/10 font-semibold active:scale-[0.98]">{T.sendWa}</a>
            <button type="button" onClick={() => copy(done.child)} className="min-h-10 rounded-xl bg-white/10 px-3 font-semibold active:scale-[0.98]">{T.copy}</button>
          </div>
        </div>
        {donations && <DonateCard compact />}
      </div>
    );
  }

  return (
    <form onSubmit={submit} lang={lang} className={`${CARD} space-y-4`}>
      <label className="block">
        <span className="text-[14px] font-semibold">{T.nameLabel}</span>
        <input id={`child-${lang}`} value={name} onChange={(e) => setName(e.target.value)} maxLength={30} autoComplete="off" placeholder={T.namePlaceholder} className="mt-1 min-h-12 w-full rounded-xl border border-white/15 bg-[#120822] px-3 text-[16px] focus:border-[#f6d77a] focus:outline-none" />
      </label>

      <div role="radiogroup" aria-label={T.whoLabel} className="space-y-2">
        <span className="text-[14px] font-semibold">{T.whoLabel}</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {choices.map((id) => {
            const c = resolveCharacter(CHARACTERS[id], { locale: lang });
            const on = characterId === id;
            return (
              <button key={id} type="button" role="radio" aria-checked={on} onClick={() => setCharacterId(id)} className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center active:scale-[0.98] ${on ? 'border-[#f6d77a] bg-[#f6d77a]/10' : 'border-white/15'}`}>
                <RoyalAvatar character={c} size={52} />
                <span className="text-[14px] font-bold">{T.label[id] ?? c.name}</span>
              </button>
            );
          })}
        </div>
        {characterId === 'duende_chispa' && (
          <label className="block">
            <span className="text-[13px] text-[#fff6dc]/75">{T.elfLabel}</span>
            <input value={elfName} onChange={(e) => setElfName(e.target.value)} maxLength={20} placeholder={T.elfPlaceholder} className="mt-1 min-h-11 w-full rounded-xl border border-white/15 bg-[#120822] px-3 text-[16px] focus:border-[#f6d77a] focus:outline-none" />
          </label>
        )}
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-[#fff6dc]/80">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[#f6d77a]" />
        <span>{T.consentA}<Link href={T.privacyHref} className="underline">{T.privacy}</Link>{T.consentAnd}<Link href={T.termsHref} className="underline">{T.terms}</Link>{T.consentB}</span>
      </label>

      <input tabIndex={-1} autoComplete="off" aria-hidden value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] size-0 opacity-0" name="website" />

      {error && <p role="alert" className="text-center text-sm text-[#ff8a8c]">{error}</p>}
      <button type="submit" disabled={busy} className="min-h-14 w-full rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] text-[17px] font-extrabold text-[#2a0f4a] shadow-lg disabled:opacity-60 active:scale-[0.99]">
        {busy ? T.busy : T.submit}
      </button>
    </form>
  );
}
