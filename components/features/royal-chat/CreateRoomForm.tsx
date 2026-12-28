'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useTransition } from 'react';
import { loadFamily, saveFamily } from '@/lib/myFamily';
import { isLockedDevice } from '@/lib/myLock';
import { loadKids, mergeKids, saveKids, type Kid } from '@/lib/myKids';
import { loadPass } from '@/lib/myPass';
import { isTestName } from '@/lib/testNames';
import { PassOffer, type BillingInfo } from './PassOffer';
import { PinSettings } from './PinSettings';
import { createRoomAction } from '@/app/reyes/actions';
import { Honeypot } from '@/components/ui/Honeypot';
import { EmailLink } from './EmailLink';
import { trackClick } from '@/lib/clientEvents';
import { readSrc } from '@/lib/srcKeep';
import { FeedbackButton } from '@/components/features/FeedbackButton';
import { CHARACTERS, CHARACTER_GROUPS, resolveCharacter, type CharacterId } from '@/lib/characters';
import { loadRooms, saveRoom } from '@/lib/myRooms';
import { createRoomSchema } from '@/lib/schemas';
import { RoyalAvatar } from './RoyalAvatar';
import { isChristmasDayArrival } from '@/lib/daysUntil';
import { DonateCard } from './DonateCard';
import { InviteFamilies } from './InviteFamilies';
import { SocialInvite } from './SocialInvite';
import { InstallApp } from '@/components/features/InstallApp';
import { R, useLocale, useRegional } from '@/components/LocaleProvider';
import type { Locale } from '@/lib/i18n';

const CARD = 'rounded-3xl border border-white/10 bg-[#1d0b3a]/80 p-5 shadow-2xl backdrop-blur';

type Reading = 'yes' | 'learning' | 'no';
interface Extra { name: string; characterId: CharacterId | ''; reading: Reading }
interface CreatedRoom { name: string; characterId: CharacterId; alias: string; gender: 'm' | 'f'; child: string; parent: string }

export function CreateRoomForm({ billing, defaultCharacter, initialCharacter, src, reyesSeason }: { billing: BillingInfo; defaultCharacter?: CharacterId; initialCharacter?: CharacterId; src?: string; reyesSeason?: boolean }) {
  // `defaultCharacter` ya no se marca solo: se destaca como "De temporada" y se obliga a elegir, para que se vean todas las opciones.
  const locale = useLocale();
  const r = useRegional();
  const [pending, startTransition] = useTransition();
  const [childName, setChildName] = useState('');
  const [characterId, setCharacterId] = useState<CharacterId | null>(initialCharacter ?? null);
  const [alias, setAlias] = useState('');
  const [gender, setGender] = useState<'m' | 'f'>('m');
  const [reading, setReading] = useState<Reading>('yes');
  /** Idioma en el que habla el personaje (Olentzero: castellano o euskera · Tió de Nadal: castellano o catalán). */
  const [speech, setSpeech] = useState<'es' | 'ca' | 'eu'>('es');
  const speechOptions: ('es' | 'ca' | 'eu')[] = characterId === 'olentzero' ? ['es', 'eu'] : characterId === 'tio_nadal' ? ['es', 'ca'] : ['es'];
  const effectiveSpeech = speechOptions.includes(speech) ? speech : 'es';
  const roomLocale: Locale = effectiveSpeech === 'es' ? locale : effectiveSpeech;
  const [consent, setConsent] = useState(false);
  const [trialUsed, setTrialUsed] = useState(false);
  const [passRequired, setPassRequired] = useState(false);
  const [plan, setPlan] = useState<'free' | 'trial' | 'pass'>('free');
  const [familyPin, setFamilyPin] = useState<'none' | 'open' | 'locked'>('none');
  const [hasPass, setHasPass] = useState(false);
  useEffect(() => setHasPass(!!loadPass()), []);
  const [trap, setTrap] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<CreatedRoom[] | null>(null);
  const [familyLink, setFamilyLink] = useState<string | null>(null);
  const [savedKids, setSavedKids] = useState<Kid[]>([]);
  const [extras, setExtras] = useState<Extra[]>([]);
  const [pinDone, setPinDone] = useState(false);
  /** El selector de personajes se pliega al elegir uno, para que se vea lo que sigue. */
  const [pickerOpen, setPickerOpen] = useState(!initialCharacter);
  /** En temporada de Reyes, los personajes de la Navidad ya pasada van en un bloque plegado, cerrado por defecto. */
  const [navidadOpen, setNavidadOpen] = useState(false);
  /** Paso a paso: 1 = el peque (nombre, lectura, consentimiento) · 2 = el personaje y crear. */
  const [step, setStep] = useState<1 | 2>(1);
  const goStep = (n: 1 | 2) => {
    setStep(n);
    setError(null);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelector('[data-scroll-root]')?.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const next = () => {
    if (!childName.trim()) return setError('Escribe el nombre de tu peque.');
    if (!consent) return setError('Necesitamos tu consentimiento para crear el portal.');
    goStep(2);
  };
  const [familyName, setFamilyName] = useState('');
  const [hasFamily, setHasFamily] = useState(true);
  const doneRef = useRef<HTMLDivElement>(null);
  // Al crear, la confirmación se coloca arriba de la pantalla: es lo siguiente que hay que hacer.
  useEffect(() => {
    if (created) doneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [created]);
  useEffect(() => {
    // Con PIN en este móvil, la portada no enseña nombres de peques (el que coja el móvil no debe verlos).
    if (isLockedDevice()) {
      setSavedKids([]);
      setHasFamily(!!loadFamily());
      return;
    }
    // Peques conocidos: la lista propia de este móvil + los portales guardados + (si hay familia) los de la familia en el servidor.
    const local = mergeKids(loadKids(), loadRooms().map((x) => ({ name: x.childName, reading: 'yes' as const })));
    setSavedKids(local);
    const fam = loadFamily();
    if (fam) {
      fetch(`/api/family/${fam}`)
        .then((res) => res.json() as Promise<{ ok: boolean; data?: { kids?: Kid[] } }>)
        .then((j) => {
          if (j.ok && j.data?.kids) {
            const merged = mergeKids(j.data.kids, local);
            setSavedKids(merged);
            saveKids(merged);
          }
        })
        .catch(() => {});
    }
    setHasFamily(!!loadFamily());
  }, [created]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const passToken = loadPass() ?? undefined;
    // El origen de la familia (de ?src= o de la sesión): para saber qué red o publicación trae portales.
    const origen = src ?? readSrc();
    const base = { consent, website: trap, locale, ...(origen ? { src: origen } : {}), ...(passToken ? { passToken } : {}) };
    const kids: { name: string; characterId: CharacterId; reading: Reading; alias: string; gender: 'm' | 'f'; payload: Record<string, unknown> }[] = [];
    if (!characterId) {
      setPickerOpen(true);
      setError('Elige con quién va a hablar tu peque.');
      return;
    }
    const isElf = characterId === 'duende_chispa';
    kids.push({
      name: childName.trim(), characterId, reading, alias, gender,
      payload: { ...base, locale: roomLocale, childName, characterId, readingLevel: reading, ...(isElf ? { characterAlias: alias.trim() || undefined, characterGender: gender } : {}) },
    });
    for (const x of extras) {
      if (!x.characterId) {
        setError(`Elige quién le contesta a ${x.name.trim() || 'el otro peque'}.`);
        return;
      }
      kids.push({ name: x.name.trim(), characterId: x.characterId as CharacterId, reading: x.reading, alias: '', gender: 'm', payload: { ...base, childName: x.name, characterId: x.characterId, readingLevel: x.reading } });
    }
    // Se valida todo antes de crear nada: o salen todos los portales o ninguna por un dato mal puesto.
    for (const k of kids) {
      const check = createRoomSchema.safeParse(k.payload);
      if (!check.success) {
        const f = check.error.flatten().fieldErrors;
        setError(f.childName?.[0] ?? f.consent?.[0] ?? 'Revisa los datos.');
        return;
      }
    }
    startTransition(async () => {
      const origin = window.location.origin;
      let familyToken = loadFamily() ?? undefined;
      const done: CreatedRoom[] = [];
      let lastPlan: 'free' | 'trial' | 'pass' = 'free';
      let lastPin: 'none' | 'open' | 'locked' = 'none';
      for (const [i, k] of kids.entries()) {
        const res = await createRoomAction({ ...k.payload, ...(familyToken ? { familyToken } : {}), ...(i === 0 && !familyToken && familyName.trim() ? { familyName: familyName.trim() } : {}) });
        if (!res.ok) {
          if (res.error.code === 'TRIAL_USED') setTrialUsed(true);
          if (res.error.code === 'PASS_REQUIRED') setPassRequired(true);
          setError(done.length > 0 ? `${res.error.message} (Se han abierto ${done.length} de ${kids.length} portales.)` : res.error.message);
          break;
        }
        familyToken = res.data.familyToken;
        saveFamily(familyToken);
        lastPlan = res.data.plan;
        lastPin = res.data.familyPin ?? 'none';
        const aliasOut = k.characterId === 'duende_chispa' ? (k.alias.trim() || undefined) : undefined;
        const genderOut = k.characterId === 'duende_chispa' ? k.gender : undefined;
        saveKids([{ name: k.name, reading: k.reading }]);
        saveRoom({ childName: k.name, characterId: k.characterId, characterAlias: aliasOut, characterGender: genderOut, parentPath: `/paje/${res.data.parentToken}`, childPath: `/r/${res.data.childToken}`, createdAt: new Date().toISOString() });
        done.push({ name: k.name, characterId: k.characterId, alias: k.alias, gender: k.gender, child: `${origin}/r/${res.data.childToken}`, parent: `${origin}/paje/${res.data.parentToken}` });
      }
      if (done.length > 0 && familyToken) {
        setPlan(lastPlan);
        setFamilyPin(lastPin);
        setFamilyLink(`${origin}/familia/${familyToken}`);
        setCreated(done);
      }
    });
  };

  if (created && familyLink) {
    const multi = created.length > 1;
    const first = created[0];
    const firstChar = first ? resolveCharacter(CHARACTERS[first.characterId], { alias: first.alias, gender: first.gender, locale }) : null;
    const mailSubject = `Tu enlace de Línea Mágica${familyName.trim() ? ` · ${familyName.trim()}` : ''}`;
    const familyPath = familyLink.replace(/^https?:\/\/[^/]+/, '');
    return (
      <div ref={doneRef} className={`${CARD} scroll-mt-4 space-y-4 animate-pop`}>
        <div className="text-center">
          <p aria-hidden className="text-4xl">🎉</p>
          <p className="mt-1 font-serif text-[22px] leading-tight text-[#f6d77a]">{multi ? '¡Los portales están abiertos!' : '¡El portal está abierto!'}</p>
          <p className="mt-1 text-[13.5px] text-[#fff6dc]/70">
            {multi ? `${created.map((x) => x.name).join(', ')} ya pueden escribir.` : `${first?.name} ya puede escribir a ${firstChar?.shortName}.`}
            {plan === 'trial' && ' Prueba gratis de 3 días.'}
            {plan === 'pass' && (billing.annual ? ' Con tu Pase anual.' : ' Con tu Pase de Navidad.')}
          </p>
        </div>
        {error && <p role="alert" className="text-center text-sm text-[#ff8a8c]">{error}</p>}

        <ul className="space-y-2.5" aria-label="Portales abiertos">
          {created.map((room) => {
            const c = resolveCharacter(CHARACTERS[room.characterId], { alias: room.alias, gender: room.gender, locale });
            const childMsg = `${r(`Abre este enlace en el móvil de ${room.name}`)}: ${room.child}`;
            return (
              <li key={room.parent} data-child-link={room.child} className="rounded-2xl border border-white/10 bg-white/[.04] p-3.5">
                <div className="flex items-center gap-3">
                  <RoyalAvatar character={c} size={40} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold text-[#fff6dc]">{room.name}</p>
                    <p className="truncate text-[12.5px] text-[#fff6dc]/60">con {c.name}</p>
                  </div>
                </div>
                <a href={room.parent} className="mt-3 flex min-h-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] font-bold text-[#2a0f4a] active:scale-[0.99]">
                  {multi ? `Abrir el panel de ${room.name}` : 'Abrir mi panel de los padres'}
                </a>
                <p className="mt-2.5 text-[12px] text-[#fff6dc]/60"><R>{`Enlace para el móvil de ${room.name}:`}</R></p>
                <div className="mt-1 flex gap-2 text-[13px]">
                  <a href={`https://wa.me/?text=${encodeURIComponent(childMsg)}`} target="_blank" rel="noopener noreferrer"
                    className="grid min-h-10 flex-1 place-items-center rounded-xl bg-white/10 font-semibold text-[#fff6dc] active:scale-[0.98]">
                    Enviar por WhatsApp
                  </a>
                  <CopyButton text={room.child} label="Copiar" />
                </div>
              </li>
            );
          })}
        </ul>

        <section data-family-link={familyLink} className="rounded-2xl border-2 border-[#f6d77a] bg-[#f6d77a]/[.09] p-4">
          <p className="text-[15.5px] font-extrabold text-[#f6d77a]">🔑 Guarda el enlace de tu familia ahora</p>
          <p className="mt-1 text-[13px] leading-snug text-[#fff6dc]/80">
            <R>Es la única llave de vuestros portales: no hay cuenta ni contraseña. Mándatelo y podrás volver desde cualquier móvil.</R>
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-[13px]">
            <a href={`https://wa.me/?text=${encodeURIComponent(`${mailSubject}: ${familyLink}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('enlace_guardar', 'whatsapp')}
              className="col-span-3 grid min-h-11 place-items-center rounded-xl bg-[#25d366] font-bold text-[#062b14] active:scale-[0.98]">
              Mandármelo por WhatsApp
            </a>
            <div className="col-span-3 flex"><CopyButton text={familyLink} label="Copiar el enlace" onCopy={() => trackClick('enlace_guardar', 'copiar')} /></div>
          </div>
        </section>

        {familyPin !== 'locked' && <EmailLink token={familyLink.split('/familia/')[1] ?? ''} tone="landing" />}

        {familyPin !== 'none' ? (
          <p role="status" className="rounded-2xl border border-[#7ee2a8]/40 bg-[#7ee2a8]/10 p-3 text-center text-[13.5px] leading-snug text-[#7ee2a8]">
            🔒 Tu familia ya tiene PIN: es el que elegiste al abrir tu primer portal, no hace falta poner otro.
            {familyPin === 'locked' && <span className="mt-1 block text-[12.5px] opacity-85">Para mandarte el enlace por correo, abre antes «Mi familia» con ese PIN. Si no lo recuerdas, ahí mismo está «Olvidé el PIN» con tu código de rescate.</span>}
          </p>
        ) : pinDone ? (
          <p role="status" className="rounded-2xl border border-[#7ee2a8]/40 bg-[#7ee2a8]/10 p-3 text-center text-[13.5px] font-semibold text-[#7ee2a8]">🔒 Panel protegido con tu PIN</p>
        ) : (
          <PinSettings
            token={created[0]?.parent.split('/paje/')[1] ?? ''}
            hasPin={false}
            tone="landing"
            intro="Recomendado: si tu peque coge tu móvil, no podrá ver el panel ni lo que escribes como el personaje."
            onDone={() => setPinDone(true)}
          />
        )}


        <InstallApp what="tus portales" tone="landing" />
        <InviteFamilies />
        {billing.donations && <DonateCard compact />}
        <SocialInvite />

        <div className="flex flex-col items-center gap-2 pt-1 text-[13.5px]">
          <button
            type="button"
            onClick={() => {
              setCreated(null);
              setStep(1);
              setFamilyLink(null);
              setError(null);
              setChildName('');
              setExtras([]);
              setPinDone(false);
              setCharacterId(null);
              setPickerOpen(true);
              setConsent(false);
            }}
            className="min-h-11 w-full rounded-2xl border border-white/20 font-semibold text-[#fff6dc]/85 active:scale-[0.99]"
          >
            Abrir otro portal (otro peque u otro personaje)
          </button>
          <Link href={familyPath} className="py-1 text-[#f6d77a] underline underline-offset-2">
            Ver todos los portales de la familia
          </Link>
          <FeedbackButton token={familyLink.split('/familia/')[1]} tone="landing" className="py-1 text-[12.5px] text-[#fff6dc]/60 underline underline-offset-2">
            ¿Algo no va bien o tienes una idea? Cuéntanoslo
          </FeedbackButton>
        </div>
      </div>
    );
  }

  const elfBlock = characterId === 'duende_chispa' && (
            <div className="mt-2 space-y-3 rounded-2xl border border-[#f6d77a]/25 bg-[#f6d77a]/[.05] p-4">
              <p className="text-sm font-semibold text-[#fff6dc]/90">Vuestro elfo travieso</p>
              <div className="space-y-1.5">
                <label htmlFor="elf-alias" className="block text-[13px] text-[#fff6dc]/75"><R>Nombre (el que queráis)</R></label>
                <input
                  id="elf-alias"
                  value={alias}
                  maxLength={20}
                  onChange={(e) => setAlias(e.target.value)}
                  placeholder="Chispa"
                  autoComplete="off"
                  className="min-h-12 w-full rounded-2xl border border-white/15 bg-[#120822] px-4 text-base text-[#fff6dc] placeholder:text-[#fff6dc]/30 focus:border-[#f6d77a] focus:outline-none"
                />
              </div>
              <div role="radiogroup" aria-label="Es un elfo o una elfa" className="flex gap-2">
                {([['m', 'Es un elfo'], ['f', 'Es una elfa']] as const).map(([g, label]) => (
                  <button
                    key={g}
                    type="button"
                    role="radio"
                    aria-checked={gender === g}
                    onClick={() => setGender(g)}
                    className={`min-h-11 flex-1 rounded-2xl border text-[14px] font-bold ${gender === g ? 'border-[#f6d77a] bg-[#f6d77a]/15 text-[#fff6dc]' : 'border-white/10 bg-white/[.03] text-[#fff6dc]/70'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
  );
  const picked = characterId ? resolveCharacter(CHARACTERS[characterId], { alias, gender, locale: roomLocale }) : null;

  /** Temporada de Reyes (decisión del dueño, 25-dic): los Reyes arriba del todo del selector y los
   * seres de la Navidad que ya pasó (elfo, Papá Noel, Olentzero y Tió) juntos en un bloque plegado
   * al final. El Ratoncito (todo el año) y el Apalpador (aún viene el 31) se quedan en la lista,
   * sin plegar y en su orden. Fuera de la fase, el selector se pinta exactamente como siempre. */
  const GRUPOS_NAVIDAD_PASADA: readonly string[] = ['duende', 'noel', 'olentzero', 'tio'];
  const gruposNavidad = reyesSeason ? CHARACTER_GROUPS.filter((g) => GRUPOS_NAVIDAD_PASADA.includes(g.id)) : [];
  const gruposVisibles = reyesSeason
    ? [
        ...CHARACTER_GROUPS.filter((g) => g.id === 'reyes_juntos' || g.id === 'reyes'),
        ...CHARACTER_GROUPS.filter((g) => g.id !== 'reyes_juntos' && g.id !== 'reyes' && !GRUPOS_NAVIDAD_PASADA.includes(g.id)),
      ]
    : CHARACTER_GROUPS;
  const renderGroup = (group: (typeof CHARACTER_GROUPS)[number]) => (
    <div key={group.id}>
      <p className="mb-1.5 text-[11px] font-bold uppercase tracking-widest text-[#f6d77a]/80">{group.label}</p>
      <div className={`grid gap-2 ${group.ids.length === 1 ? 'grid-cols-1' : 'grid-cols-3'}`}>
        {group.ids.map((id) => {
          const c = resolveCharacter(CHARACTERS[id], { locale });
          const selected = characterId === id;
          return (
            <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition-colors ${group.ids.length === 1 ? 'flex-row' : 'flex-col text-center'} ${selected ? 'border-[#f6d77a] bg-[#f6d77a]/10' : 'border-white/10 bg-white/[.03]'}`}>
              <input type="radio" name="character" value={id} checked={selected} onChange={() => setCharacterId(id)} onClick={() => setPickerOpen(false)} className="sr-only" />
              <RoyalAvatar character={c} size={group.ids.length === 1 ? 52 : 48} />
              {(defaultCharacter === id || isChristmasDayArrival(id)) && (
                <span className="rounded-full bg-[#7ee2a8]/15 px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide text-[#7ee2a8]">En temporada</span>
              )}
              <span className={group.ids.length === 1 ? '' : 'contents'}>
                <span className="block text-[14px] font-bold text-[#fff6dc]">{group.ids.length === 1 ? c.name : c.shortName}</span>
                <span className="block text-[11px] leading-tight text-[#fff6dc]/55">{c.tagline}</span>
              </span>
              {id === 'raton_perez' && billing.extraPortals && billing.annual && !hasPass && (
                <span className="shrink-0 rounded-full bg-[#f6d77a] px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide text-[#2a0f4a]">Pase anual</span>
              )}
            </label>
          );
        })}
      </div>
      {group.id === 'duende' && elfBlock}
    </div>
  );

  return (
    <>
    <div className="mb-3 text-center">
      <p className="text-[12px] font-bold uppercase tracking-[.2em] text-[#f6d77a]/80">Paso {step} de 2</p>
      <div aria-hidden className="mx-auto mt-2 flex max-w-[10rem] gap-1.5">
        {[1, 2].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= step ? 'bg-[#f6d77a]' : 'bg-white/15'}`} />)}
      </div>
      <h2 className="mt-3 font-serif text-2xl text-[#fff6dc]">{step === 1 ? 'Abre el portal para tu peque' : '¿Con quién quiere hablar?'}</h2>
      <p className="mt-1 text-[13.5px] text-[#fff6dc]/60">{step === 1 ? 'Esta Navidad podrá hablar con sus seres mágicos. Sin registrarte, en un minuto.' : `Elige al ser mágico que le escribirá a ${childName.trim() || 'tu peque'}.`}</p>
    </div>
    <form onSubmit={submit} noValidate className={`${CARD} relative space-y-5`}>
      {hasPass && <p className="text-center text-xs text-[#f6d77a]/80"><R>{billing.annual ? 'Tienes un Pase anual en este móvil: tu portal no tendrá límite.' : 'Tienes un Pase de Navidad en este móvil: tu portal no tendrá límite.'}</R></p>}
      {step === 1 && (<>
      <div className="space-y-1.5">
        {savedKids.length > 0 && (
          <div className="mb-2">
            <label htmlFor="kid-pick" className="block text-sm font-semibold text-[#fff6dc]/85">Tus peques</label>
            <select
              id="kid-pick"
              value={savedKids.some((k) => k.name === childName) ? childName : ''}
              onChange={(e) => {
                const kid = savedKids.find((k) => k.name === e.target.value);
                setChildName(e.target.value);
                if (kid) setReading(kid.reading);
              }}
              className="mt-1 min-h-12 w-full rounded-2xl border border-white/15 bg-[#120822] px-4 text-base text-[#fff6dc] focus:border-[#f6d77a] focus:outline-none"
            >
              <option value="">Otro peque…</option>
              {savedKids.map((k) => <option key={k.name} value={k.name}>{k.name}</option>)}
            </select>
          </div>
        )}
        <label htmlFor="child" className="block text-sm font-semibold text-[#fff6dc]/85">Nombre del niño o niña</label>
        <input id="child" value={childName} onChange={(e) => setChildName(e.target.value)} maxLength={30} autoComplete="off"
          placeholder="Lucía" className="min-h-12 w-full rounded-2xl border border-white/15 bg-[#120822] px-4 text-base text-[#fff6dc] placeholder:text-[#fff6dc]/30 focus:border-[#f6d77a] focus:outline-none" />
        <p className="text-[12.5px] leading-snug text-[#fff6dc]/65">Solo el nombre de pila (puedes usar un apodo). Nunca pedimos apellidos ni dirección, y se borra solo. <Link href="/prueba" target="_blank" className="text-[#f6d77a] underline underline-offset-2">Cómo funciona</Link></p>
      </div>

      <fieldset className="space-y-1.5">
        <legend className="mb-1.5 text-sm font-semibold text-[#fff6dc]/85">¿{childName.trim() || 'Tu peque'} ya lee?</legend>
        <div role="radiogroup" aria-label="Nivel de lectura" className="grid grid-cols-3 gap-2">
          {([['yes', 'Sí'], ['learning', 'Está empezando'], ['no', 'Todavía no']] as const).map(([v, label]) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={reading === v}
              onClick={() => setReading(v)}
              className={`min-h-11 rounded-2xl border px-1 text-[13px] font-bold leading-tight ${reading === v ? 'border-[#f6d77a] bg-[#f6d77a]/15 text-[#fff6dc]' : 'border-white/10 bg-white/[.03] text-[#fff6dc]/70'}`}
            >
              {label}
            </button>
          ))}
        </div>
        {reading !== 'yes' && (
          <p className="text-xs leading-snug text-[#fff6dc]/55">
            {reading === 'learning'
              ? 'Verá todo en MAYÚSCULAS y te daremos consejos para escribirle frases fáciles. ¡Querrá leer cada mensaje!'
              : 'Verá todo en MAYÚSCULAS. Léelo con él y usa fotos: puede contestar con notas de voz.'}
          </p>
        )}
      </fieldset>

      <label className="flex items-start gap-3 text-[13px] leading-snug text-[#fff6dc]/75">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[#f6d77a]" />
        <span>
          Soy su madre, padre o tutor. Acepto que los mensajes, audios y fotos se guarden en privado, solo para esta conversación, y se borren solos a los 45 días o pasadas las fiestas.{' '}
          <Link href="/privacidad" target="_blank" className="text-[#f6d77a] underline underline-offset-2">Más información</Link>
        </span>
      </label>

      {error && <p role="alert" className="text-sm text-[#ff8a8c]">{error}</p>}
      <button type="button" onClick={next}
        className="flex min-h-12 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] font-bold text-[#2a0f4a] shadow-lg">
        Siguiente →
      </button>

      </>)}

      {step === 2 && (<>
      <fieldset className="space-y-3">
        <legend className="mb-1.5 text-sm font-semibold text-[#fff6dc]/85">¿Con quién quiere hablar?</legend>
        {!pickerOpen && picked && characterId && (
          <>
            <div className="flex items-center gap-3 rounded-2xl border border-[#f6d77a] bg-[#f6d77a]/10 p-3">
              <RoyalAvatar character={picked} size={52} />
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-[15px] font-bold text-[#fff6dc]">
                  <span>{characterId === 'duende_chispa' ? 'Elfo travieso' : picked.name}</span>
                  {characterId === 'raton_perez' && billing.extraPortals && billing.annual && !hasPass && (
                    <span className="rounded-full bg-[#f6d77a] px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide text-[#2a0f4a]">Pase anual</span>
                  )}
                </p>
                <p className="text-[12px] leading-tight text-[#fff6dc]/60">{picked.tagline}</p>
              </div>
              <button type="button" onClick={() => setPickerOpen(true)} aria-label="Cambiar de personaje" className="shrink-0 rounded-full border border-white/25 px-3 py-1.5 text-[13px] font-semibold text-[#fff6dc] active:scale-95">
                Cambiar
              </button>
            </div>
            {elfBlock}
            {speechOptions.length > 1 && (
              <div className="mt-2 space-y-2 rounded-2xl border border-[#f6d77a]/25 bg-[#f6d77a]/[.05] p-4">
                <p className="text-sm font-semibold text-[#fff6dc]/90">¿En qué idioma le habla?</p>
                <div role="radiogroup" aria-label="Idioma del personaje" className="flex gap-2">
                  {speechOptions.map((o) => (
                    <button
                      key={o}
                      type="button"
                      role="radio"
                      aria-checked={effectiveSpeech === o}
                      onClick={() => setSpeech(o)}
                      className={`min-h-11 flex-1 rounded-2xl border text-[14px] font-bold ${effectiveSpeech === o ? 'border-[#f6d77a] bg-[#f6d77a]/15 text-[#fff6dc]' : 'border-white/10 bg-white/[.03] text-[#fff6dc]/70'}`}
                    >
                      {o === 'es' ? 'Castellano' : o === 'eu' ? 'Euskera' : 'Català'}
                    </button>
                  ))}
                </div>
                <p className="text-[12px] text-[#fff6dc]/60">Los mensajes que le salgan a tu peque, y los que prepares con un toque, irán en ese idioma. Tú escribes los tuyos como quieras.</p>
              </div>
            )}
          </>
        )}
        {pickerOpen && gruposVisibles.map((group) => renderGroup(group))}
        {pickerOpen && gruposNavidad.length > 0 && (
          <div>
            <button type="button" onClick={() => setNavidadOpen((v) => !v)} aria-expanded={navidadOpen} className="flex w-full items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[.03] px-3 py-2.5 text-left">
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-widest text-[#f6d77a]/80">Personajes de Navidad</span>
                <span className="mt-0.5 block text-[11px] leading-tight text-[#fff6dc]/55">Su día ya ha pasado este año, pero puedes elegirlos igualmente.</span>
              </span>
              <span className="shrink-0 text-[12px] font-semibold text-[#f6d77a]">{navidadOpen ? 'Ocultar ▴' : 'Toca para verlos ▾'}</span>
            </button>
            {navidadOpen && (
              <div className="mt-3 space-y-3">
                {gruposNavidad.map((group) => renderGroup(group))}
              </div>
            )}
          </div>
        )}
      </fieldset>

      {extras.map((x, i) => (
        <fieldset key={i} className="space-y-2 rounded-2xl border border-white/10 bg-white/[.03] p-3.5">
          <legend className="px-1 text-sm font-semibold text-[#fff6dc]/85">Otro peque ({i + 2})</legend>
          {savedKids.filter((k) => k.name !== childName && !extras.some((y, j) => j !== i && y.name === k.name)).length > 0 && (
            <select
              aria-label={`Elegir el peque ${i + 2} de tu lista`}
              value=""
              onChange={(e) => {
                const kid = savedKids.find((k) => k.name === e.target.value);
                if (kid) setExtras((list) => list.map((y, j) => (j === i ? { ...y, name: kid.name, reading: kid.reading } : y)));
              }}
              className="min-h-11 w-full rounded-xl border border-white/15 bg-[#120822] px-3 text-[14px] text-[#fff6dc]"
            >
              <option value="">Elegir de tus peques…</option>
              {savedKids.filter((k) => k.name !== childName && !extras.some((y, j) => j !== i && y.name === k.name)).map((k) => <option key={k.name} value={k.name}>{k.name}</option>)}
            </select>
          )}
          <label htmlFor={`extra-name-${i}`} className="sr-only">Nombre del otro peque {i + 2}</label>
          <input
            id={`extra-name-${i}`}
            value={x.name}
            maxLength={30}
            autoComplete="off"
            placeholder="Mateo"
            onChange={(e) => setExtras((list) => list.map((y, j) => (j === i ? { ...y, name: e.target.value } : y)))}
            className="min-h-12 w-full rounded-2xl border border-white/15 bg-[#120822] px-4 text-base text-[#fff6dc] placeholder:text-[#fff6dc]/30 focus:border-[#f6d77a] focus:outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[12px] text-[#fff6dc]/65">
              Le contesta
              <select
                value={x.characterId}
                onChange={(e) => setExtras((list) => list.map((y, j) => (j === i ? { ...y, characterId: e.target.value as CharacterId | '' } : y)))}
                className="mt-1 min-h-11 w-full rounded-xl border border-white/15 bg-[#120822] px-2 text-[14px] text-[#fff6dc]"
              >
                <option value="">Elige…</option>
                {CHARACTER_GROUPS.flatMap((g) => g.ids).map((id) => <option key={id} value={id}>{resolveCharacter(CHARACTERS[id], { locale }).name}</option>)}
              </select>
            </label>
            <label className="text-[12px] text-[#fff6dc]/65">
              ¿Ya lee?
              <select
                value={x.reading}
                onChange={(e) => setExtras((list) => list.map((y, j) => (j === i ? { ...y, reading: e.target.value as Reading } : y)))}
                className="mt-1 min-h-11 w-full rounded-xl border border-white/15 bg-[#120822] px-2 text-[14px] text-[#fff6dc]"
              >
                <option value="yes">Sí</option>
                <option value="learning">Está empezando</option>
                <option value="no">Todavía no</option>
              </select>
            </label>
          </div>
          <button type="button" onClick={() => setExtras((list) => list.filter((_, j) => j !== i))} className="text-[12.5px] text-[#ff8a8c] underline underline-offset-2">
            Quitar este peque
          </button>
        </fieldset>
      ))}
      {extras.length < 4 && (
        <button
          type="button"
          onClick={() => setExtras((list) => [...list, { name: '', characterId: '', reading: 'yes' }])}
          className="min-h-11 w-full rounded-2xl border border-dashed border-[#f6d77a]/40 text-[14px] font-semibold text-[#f6d77a]/90 active:scale-[0.99]"
        >
          + Añadir otro peque (portales a la vez)
        </button>
      )}


      {!hasFamily && (
        <div className="space-y-1">
          <label htmlFor="family-nick" className="block text-sm font-semibold text-[#fff6dc]/85">Apodo de la familia <span className="font-normal text-[#fff6dc]/50">(opcional)</span></label>
          <input id="family-nick" value={familyName} maxLength={30} autoComplete="off" placeholder="Los Estrella" onChange={(e) => setFamilyName(e.target.value)}
            className="min-h-11 w-full rounded-2xl border border-white/15 bg-[#120822] px-4 text-base text-[#fff6dc] placeholder:text-[#fff6dc]/30 focus:border-[#f6d77a] focus:outline-none" />
        </div>
      )}

      <Honeypot value={trap} onChange={setTrap} />
      {error && <p role="alert" className="text-sm text-[#ff8a8c]">{error}</p>}
      {trialUsed && billing.enabled && <PassOffer billing={billing} title={billing.annual ? 'Pase anual' : 'Pase de Navidad'} tone="landing" />}
      {passRequired && billing.extraPortals && <PassOffer billing={billing} title="Seguir la aventura con todos los seres mágicos" tone="landing" extra noTrack={isTestName(childName) || isTestName(alias) || extras.some((x) => isTestName(x.name))} />}

      {!billing.enabled && billing.extraPortals && !hasPass && (
        <p data-extra-note className="rounded-2xl border border-[#f6d77a]/25 bg-[#f6d77a]/[.05] p-3 text-center text-[13px] leading-snug text-[#fff6dc]/80">
          {billing.annual
            ? <>Los dos primeros seres mágicos de cada peque son gratis, sin tarjeta. El portal del Ratoncito Pérez y cualquier ser más se abren con el Pase anual ({billing.price}, pago único), que los incluye todos para todos tus peques durante 12 meses y ayuda a mantener la web.</>
            : <>Los dos primeros seres mágicos de cada peque son gratis, sin tarjeta. Si la aventura sigue con más seres, el Pase de Navidad ({billing.price}, pago único) los abre todos para todos tus peques, hasta el 20 de enero, y ayuda a mantener la web.</>}
        </p>
      )}
      <button type="submit" disabled={pending}
        className="flex min-h-12 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] font-bold text-[#2a0f4a] shadow-lg disabled:opacity-60">
        {pending ? 'Abriendo el portal…' : extras.length > 0 ? `Abrir los ${extras.length + 1} portales` : 'Abrir el portal'}
      </button>
      {billing.enabled && !hasPass && (
        <p className="text-center text-xs text-[#fff6dc]/50">Gratis 3 días · después, {billing.annual ? 'Pase anual' : 'Pase de Navidad'} {billing.price} (pago único)</p>
      )}
      <button type="button" onClick={() => goStep(1)} className="mx-auto block text-[13px] text-[#fff6dc]/60 underline underline-offset-2">
        ← Volver
      </button>
      </>)}
    </form>
    </>
  );
}

function CopyButton({ text, label = 'Copiar enlace', onCopy }: { text: string; label?: string; onCopy?: () => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          onCopy?.();
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch { /* sin permisos */ }
      }}
      className="min-h-10 flex-1 rounded-xl bg-white/10 font-semibold text-[#fff6dc] active:scale-[0.98]"
    >
      {copied ? '¡Copiado!' : label}
    </button>
  );
}
