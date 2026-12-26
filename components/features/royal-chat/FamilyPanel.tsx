'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { R, useLocale } from '@/components/LocaleProvider';
import { CHARACTERS, resolveCharacter, type CharacterId } from '@/lib/characters';
import { trackClick, trackClient } from '@/lib/clientEvents';
import { saveFamily } from '@/lib/myFamily';
import { saveKids } from '@/lib/myKids';
import { saveRoom } from '@/lib/myRooms';
import type { FamilyView } from '@/services/rooms';
import { InstallApp } from '@/components/features/InstallApp';
import { PassOffer, type BillingInfo } from './PassOffer';
import { EmailLink } from './EmailLink';
import { FeedbackButton } from '@/components/features/FeedbackButton';
import { PinSettings } from './PinSettings';
import { useAutoLock } from './useAutoLock';
import { DeletePortal } from './DeletePortal';
import { RoyalAvatar } from './RoyalAvatar';
import QRCode from 'react-qr-code';

function timeLeft(iso: string): string {
  const h = Math.max(1, Math.ceil((Date.parse(iso) - Date.now()) / 3_600_000));
  if (h < 24) return h === 1 ? 'queda menos de 1 hora' : `quedan ${h} horas`;
  const d = Math.ceil(h / 24);
  return d === 1 ? 'queda 1 día' : `quedan ${d} días`;
}

function accessLabel(a: FamilyView['rooms'][number]['access'], annual = false): { text: string; tone: string } {
  if (a.plan === 'pass') return { text: annual ? 'Con Pase anual' : 'Con Pase de Navidad', tone: 'text-[#f6d77a]' };
  if (a.plan === 'trial' && a.trialEndsAt) {
    return a.locked
      ? { text: 'Prueba terminada', tone: 'text-[#ff8a8c]' }
      : { text: `Prueba gratis · ${timeLeft(a.trialEndsAt)}`, tone: 'text-[#5eead4]' };
  }
  return { text: 'Sin límite', tone: 'text-[#7ee2a8]' };
}

/** Todos los portales de la familia, reconstruidas desde el enlace de familia. */
export function FamilyPanel({ familyToken, family, origin, billing, hasPin = false }: { familyToken: string; family: FamilyView; origin: string; billing: BillingInfo; hasPin?: boolean }) {
  // El PIN se pone y se quita con el enlace de padres de cualquiera de los portales (el de familia solo lo pide).
  const panelToken = family.rooms[0]?.parentToken ?? '';
  useAutoLock(hasPin, familyToken);
  const locale = useLocale();
  const familyLink = `${origin}/familia/${familyToken}`;
  const [name, setName] = useState(family.name ?? '');
  const [savedName, setSavedName] = useState(family.name ?? '');
  const [msg, setMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [offerOpen, setOfferOpen] = useState(false);
  const [pushOpen, setPushOpen] = useState(false);
  const [pushDismissed, setPushDismissed] = useState(() => {
    try { return localStorage.getItem(`lm_empujon_fuera_${familyToken}`) === '1'; } catch { return false; }
  });
  const [secondDismissed, setSecondDismissed] = useState(() => {
    try { return localStorage.getItem(`lm_segundo_fuera_${familyToken}`) === '1'; } catch { return false; }
  });
  const [trustDismissed, setTrustDismissed] = useState(() => {
    try { return localStorage.getItem(`lm_trustpilot_fuera_${familyToken}`) === '1'; } catch { return false; }
  });

  // Este móvil recuerda la familia y todos sus portales (así "Tus portales" se recupera en un móvil nuevo).
  useEffect(() => {
    saveFamily(familyToken);
    saveKids(family.rooms.map((r) => ({ name: r.childName, reading: r.readingLevel })));
    for (const room of [...family.rooms].reverse()) {
      saveRoom({
        childName: room.childName,
        characterId: room.character,
        characterAlias: room.characterAlias ?? undefined,
        characterGender: room.characterGender === 'f' ? 'f' : room.characterGender === 'm' ? 'm' : undefined,
        parentPath: `/paje/${room.parentToken}`,
        childPath: `/r/${room.childToken}`,
        createdAt: new Date().toISOString(),
      });
    }
  }, [familyToken, family.rooms]);

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
    } catch {
      /* sin permisos */
    }
  };

  const rename = async () => {
    const trimmed = name.trim();
    if (trimmed === savedName) return;
    setMsg(null);
    try {
      const res = await fetch(`/api/family/${familyToken}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: trimmed }) });
      const json = (await res.json()) as { ok: boolean; error?: { message: string } };
      if (!json.ok) throw new Error(json.error?.message ?? 'No se pudo guardar.');
      setSavedName(trimmed);
      setMsg('Guardado.');
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'No se pudo guardar.');
    }
  };

  // Empujón al siguiente ser (solo padres, solo si la familia no tiene Pase): el primer peque que ya
  // agotó sus seres gratis es el candidato natural al Pase. Se muestra del 6 al 20 de enero
  // (hora del navegador), cuando Reyes se despide y el Ratoncito toma el relevo todo el año.
  // La cuota cuenta seres, como en el servidor: cada personaje es un ser (cada Rey, el suyo;
  // el chat con los tres Reyes juntos es un solo ser).
  const BEING_NAMES: Partial<Record<CharacterId, string>> = {
    papa_noel: 'Papá Noel', san_nicolas: 'San Nicolás', reyes_magos: 'los Reyes Magos', melchor: 'el Rey Melchor',
    gaspar: 'el Rey Gaspar', baltasar: 'el Rey Baltasar', befana: 'la Befana', duende_chispa: 'el elfo travieso',
    raton_perez: 'el Ratoncito Pérez', tooth_fairy: 'el Hada de los dientes', olentzero: 'el Olentzero',
    tio_nadal: 'el Tió de Nadal', apalpador: 'el Apalpador',
  };
  const kidKey = (n: string) => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const byKid = new Map<string, { name: string; token: string; beings: Set<CharacterId> }>();
  for (const r of family.rooms) {
    const k = kidKey(r.childName);
    const e = byKid.get(k) ?? { name: r.childName, token: r.parentToken, beings: new Set<CharacterId>() };
    e.beings.add(r.character);
    byKid.set(k, e);
  }
  const freeGroups = billing.freeGroups ?? 2;
  const hasPass = family.rooms.some((r) => r.access.plan === 'pass');
  const quotaKid = !hasPass && billing.extraPortals ? [...byKid.values()].find((k) => k.beings.size >= freeGroups) : undefined;
  const nowDate = new Date();
  const inPushWindow = nowDate.getMonth() === 0 && nowDate.getDate() >= 6 && nowDate.getDate() <= 20;
  const quotaBeings = quotaKid ? [...quotaKid.beings].map((id) => BEING_NAMES[id] ?? CHARACTERS[id].name) : [];
  const beingsText = quotaBeings.length > 1 ? `${quotaBeings.slice(0, -1).join(', ')} y ${quotaBeings[quotaBeings.length - 1]}` : quotaBeings[0] ?? '';
  // La sugerencia nombra un ser que el peque aún no tiene (si ya tiene al Ratoncito, se ofrece el elfo).
  const pushSuggestion = billing.annual
    ? quotaKid && !quotaKid.beings.has('raton_perez') && !quotaKid.beings.has('tooth_fairy')
      ? 'Con el Pase anual puede sumar al Ratoncito Pérez —que le escribe cada vez que se le cae un diente, todo el año— y a cualquier otro ser, sin límite durante 12 meses.'
      : quotaKid && !quotaKid.beings.has('duende_chispa')
        ? 'Con el Pase anual puede sumar al elfo travieso y a cualquier otro ser, sin límite durante 12 meses.'
        : 'Con el Pase anual puede sumar a cualquier otro ser mágico, sin límite durante 12 meses.'
    : quotaKid && !quotaKid.beings.has('raton_perez') && !quotaKid.beings.has('tooth_fairy')
      ? 'Con el Pase de Navidad puede sumar al Ratoncito Pérez —que le escribe cada vez que se le cae un diente, todo el año— y a cualquier otro ser, sin límite hasta el 20 de enero.'
      : quotaKid && !quotaKid.beings.has('duende_chispa')
        ? 'Con el Pase de Navidad puede sumar al elfo travieso y a cualquier otro ser, sin límite hasta el 20 de enero.'
        : 'Con el Pase de Navidad puede sumar a cualquier otro ser mágico, sin límite hasta el 20 de enero.';
  // Aviso a los que solo tienen UN ser (idea de Diego, 22-dic): la mayoría de las familias no sabe
  // que el segundo ser de su peque también es gratis. Se sugiere el ser de la fiesta que viene
  // (Papá Noel hasta el 25, Reyes hasta el 5, el Ratoncito el resto del año) y no compite con la
  // tarjeta del Pase: si aquella se muestra, esta espera.
  const REY_IDS: CharacterId[] = ['reyes_magos', 'melchor', 'gaspar', 'baltasar'];
  const secondKid = !hasPass ? [...byKid.values()].find((k) => k.beings.size === 1) : undefined;
  const secondBeing = secondKid ? [...secondKid.beings][0] : undefined;
  const secondBeingName = secondBeing ? (BEING_NAMES[secondBeing] ?? CHARACTERS[secondBeing].name) : '';
  const hasReyes = secondKid ? REY_IDS.some((id) => secondKid.beings.has(id)) : false;
  // Prioridad por fecha, sin ofrecer nunca un ser cuya fiesta ya pasó:
  // hasta el 25 Papá Noel, del 26 al 5 los Reyes, y el resto del año el Ratoncito.
  const secondCandidates: CharacterId[] = nowDate.getMonth() === 11 && nowDate.getDate() <= 25
    ? ['papa_noel', 'reyes_magos', 'duende_chispa', 'raton_perez']
    : (nowDate.getMonth() === 11 || (nowDate.getMonth() === 0 && nowDate.getDate() <= 5))
      ? ['reyes_magos', 'duende_chispa', 'raton_perez']
      : ['raton_perez', 'duende_chispa'];
  const secondSuggestion: CharacterId | undefined = secondKid && secondBeing
    ? secondCandidates.find((c) => c !== secondBeing
        && !(hasReyes && REY_IDS.includes(c))
        && !((secondBeing === 'papa_noel' || secondBeing === 'san_nicolas') && (c === 'papa_noel' || c === 'san_nicolas')))
    : undefined;
  const secondSuggestionName = secondSuggestion ? (BEING_NAMES[secondSuggestion] ?? CHARACTERS[secondSuggestion].name) : '';
  const showSecondCard = Boolean(secondKid && secondSuggestion && secondSuggestion !== secondBeing && !secondDismissed && !(quotaKid && inPushWindow && !pushDismissed));
  const dismissSecond = () => {
    setSecondDismissed(true);
    try { localStorage.setItem(`lm_segundo_fuera_${familyToken}`, '1'); } catch { /* sin almacenamiento: volverá a salir */ }
  };
  useEffect(() => {
    if (showSecondCard) trackClient('segundo_ser_tarjeta_vista', secondSuggestion);
  }, [showSecondCard]);

  const dismissPush = () => {
    setPushDismissed(true);
    try { localStorage.setItem(`lm_empujon_fuera_${familyToken}`, '1'); } catch { /* sin almacenamiento: volverá a salir */ }
  };

  const dismissTrust = () => {
    setTrustDismissed(true);
    try { localStorage.setItem(`lm_trustpilot_fuera_${familyToken}`, '1'); } catch { /* sin almacenamiento: volverá a salir */ }
  };

  // La vista de la tarjeta se cuenta una vez por pestaña (trackClient ya lo garantiza).
  useEffect(() => {
    if (quotaKid && inPushWindow && !pushDismissed) trackClient('extra_pase_tarjeta_vista');
  }, [quotaKid, inPushWindow, pushDismissed]);

  const title = savedName || 'Tu familia';
  const mailSubject = `Tu enlace de Línea Mágica${savedName ? ` · ${savedName}` : ''}`;
  const trialRoom = family.rooms.find((r) => r.access.plan === 'trial');
  const openChildLink = (token: string) => `${origin}/r/${token}`;
  const startAnother = () => {
    saveFamily(familyToken);
  };

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#0a1220] text-[#e8f1ff]">
      <div className="mx-auto w-full max-w-md space-y-4 px-4 lg:grid lg:max-w-4xl lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0 lg:px-8 lg:pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8">
        <header className="text-center lg:col-span-2 lg:mb-2">
          <p className="text-[11px] font-bold uppercase tracking-[.25em] text-[#5eead4]">🔒 Zona secreta de los padres</p>
          <h1 className="mt-2 font-serif text-3xl">{title}</h1>
          <p className="mt-1 text-[13.5px] opacity-70"><R>Aquí están todos vuestros portales. Los peques no ven esta pantalla.</R></p>
        </header>

        <ul className={`space-y-3 lg:col-span-2 lg:grid lg:gap-4 lg:space-y-0 ${family.rooms.length > 1 ? 'lg:grid-cols-2' : 'lg:mx-auto lg:w-full lg:max-w-md'}`} aria-label="Portales de la familia">
          {family.rooms.map((room) => {
            const c = resolveCharacter(CHARACTERS[room.character], { alias: room.characterAlias, gender: room.characterGender, locale });
            const acc = accessLabel(room.access, billing.annual);
            const childLink = openChildLink(room.childToken);
            return (
              <li key={room.parentToken} className="rounded-2xl border border-white/10 bg-white/[.04] p-3.5">
                <div className="flex items-center gap-3">
                  <RoyalAvatar character={c} size={44} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[16px] font-semibold">{room.childName}</p>
                    <p className="truncate text-[12.5px] opacity-65">con {c.name}</p>
                    <p className={`text-[12px] font-semibold ${acc.tone}`}>{acc.text}</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[13.5px]">
                  <Link href={`/paje/${room.parentToken}`} className="grid min-h-11 place-items-center rounded-xl bg-[#5eead4] font-bold text-[#04302b] active:scale-[0.98]">
                    Abrir panel de {room.childName}
                  </Link>
                  <button type="button" onClick={() => copy(`c-${room.parentToken}`, childLink)} className="min-h-11 rounded-xl bg-white/10 font-semibold active:scale-[0.98]">
                    {copied === `c-${room.parentToken}` ? '¡Copiado!' : 'Copiar enlace del peque'}
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="w-[108px] shrink-0 rounded-lg bg-white p-1.5" aria-hidden="true">
                    <QRCode value={childLink} size={96} style={{ height: 'auto', maxWidth: '100%', width: '100%' }} />
                  </div>
                  <p className="text-[12.5px] leading-snug opacity-75">
                    <span className="font-semibold text-[#e8f1ff]">Pásalo a la tablet</span>
                    <br />
                    Escanea este código con la cámara de la tablet o el iPad y el portal de {room.childName} se abre allí, sin teclear el enlace.
                  </p>
                </div>
                <div className="mt-2 border-t border-white/10 pt-2"><DeletePortal token={room.parentToken} childName={room.childName} compact onDeleted={() => window.location.reload()} /></div>
              </li>
            );
          })}
        </ul>

        {quotaKid && inPushWindow && !pushDismissed && (pushOpen ? (
          <div className="lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-md"><PassOffer billing={billing} roomToken={quotaKid.token} title={`Más seres mágicos para ${quotaKid.name}`} childName={quotaKid.name} tone="panel" extra /></div>
        ) : (
          <section className="relative space-y-2 rounded-2xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.08] p-4 lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-md">
            <button type="button" onClick={dismissPush} aria-label="Ahora no" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[13px] active:scale-95">✕</button>
            <p className="text-[15px] font-extrabold text-[#f6d77a]">✨ ¿Un ser mágico más para {quotaKid.name}?</p>
            <p className="text-[13.5px] leading-snug opacity-85"><R>{quotaKid.name} ya tiene a {beingsText}: sus seres gratis están completos. {pushSuggestion}</R></p>
            <button type="button" onClick={() => { trackClick('extra_pase_tarjeta_clic'); setPushOpen(true); }} className="flex min-h-11 w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] font-bold text-[#2a0f4a] active:scale-[0.98]">
              Ver el Pase · {billing.price}
            </button>
          </section>
        ))}

        {showSecondCard && secondKid && secondSuggestion && (
          <section className="relative space-y-2 rounded-2xl border border-[#5eead4]/40 bg-[#5eead4]/[.06] p-4 lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-md">
            <button type="button" onClick={dismissSecond} aria-label="Ahora no" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[13px] active:scale-95">✕</button>
            <p className="text-[15px] font-extrabold text-[#5eead4]">¿Sabías que {secondKid.name} puede tener más seres mágicos?</p>
            <p className="text-[13.5px] leading-snug opacity-85"><R>De momento solo le escribe {secondBeingName}, pero su segundo ser también es gratis: crea su portal con {secondSuggestionName} y {secondKid.name} tendrá a los dos.</R></p>
            <Link href={`/crear?personaje=${secondSuggestion}&src=familia_segundo`} onClick={() => trackClick('segundo_ser_tarjeta_clic', secondSuggestion)} className="flex min-h-11 w-full items-center justify-center rounded-xl bg-[#5eead4] font-bold text-[#04302b] active:scale-[0.98]">
              Crear el portal con {secondSuggestionName} · gratis
            </Link>
          </section>
        )}

        {billing.enabled && trialRoom && (offerOpen ? (
          <div className="lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-md"><PassOffer billing={billing} roomToken={trialRoom.parentToken} title={billing.annual ? 'Pase anual para toda la familia' : 'Pase de Navidad para toda la familia'} tone="panel" /></div>
        ) : (
          <button type="button" onClick={() => setOfferOpen(true)} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl lg:col-span-2 border border-[#5eead4]/40 bg-[#5eead4]/[.06] px-4 text-[14px] font-semibold text-[#5eead4] active:scale-[0.99]">
            {billing.annual ? 'Pase anual' : 'Pase de Navidad'} para toda la familia · {billing.price}
          </button>
        ))}

        <Link href="/crear" onClick={startAnother} className="flex min-h-12 items-center justify-center rounded-2xl lg:col-span-2 border border-[#f6d77a]/50 px-4 text-center font-bold text-[#f6d77a] active:scale-[0.98]">
          + Abrir otro portal
        </Link>

        <section role="note" className="space-y-2.5 rounded-2xl border-2 border-[#f6d77a]/60 bg-[#f6d77a]/[.08] p-4 text-[13.5px] leading-snug">
          <p className="text-[15px] font-extrabold text-[#f6d77a]">⭐ Guarda este enlace</p>
          <p className="opacity-85"><R>Con él recuperáis todos los portales desde cualquier móvil, aunque borréis el navegador. Mandáoslo por WhatsApp o por correo y no lo compartáis con los peques.</R></p>
          <div className="flex gap-2">
            <button type="button" onClick={() => { trackClick('enlace_guardar', 'copiar'); copy('family', familyLink); }} className="min-h-10 flex-1 rounded-xl bg-white/10 font-semibold active:scale-[0.98]">
              {copied === 'family' ? '¡Copiado!' : 'Copiar enlace'}
            </button>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${mailSubject}: ${familyLink}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('enlace_guardar', 'whatsapp')} className="grid min-h-10 flex-1 place-items-center rounded-xl bg-[#25d366] font-bold text-[#062b14] active:scale-[0.98]">
              Por WhatsApp
            </a>
          </div>
          <a href={`mailto:?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(familyLink)}`} className="grid min-h-10 place-items-center rounded-xl border border-[#5eead4]/40 font-semibold text-[#5eead4] active:scale-[0.98]">
            Enviármelo por correo
          </a>
        </section>

        {panelToken && <PinSettings token={panelToken} hasPin={hasPin} intro="Si tu peque coge tu móvil, no podrá ver vuestros portales ni lo que escribes. El PIN vale para todas." />}

        <EmailLink token={familyToken} />

        <InstallApp what="tus portales" tone="panel" />

        <FeedbackButton token={familyToken} className="flex min-h-12 w-full items-center gap-2 rounded-2xl border border-white/10 bg-white/[.03] px-3.5 text-left text-[14px] font-bold active:scale-[0.99]">
          <span className="flex-1">💬 Cuéntanos qué mejorar<span className="block text-[11.5px] font-normal opacity-55">Problemas, ideas o dudas. Lo leemos todo</span></span>
        </FeedbackButton>

        <section aria-label="Apodo de la familia" className="space-y-1.5 rounded-2xl border border-white/10 bg-white/[.03] p-3.5 text-[13px]">
          <label htmlFor="family-name" className="font-semibold">Apodo de la familia <span className="font-normal opacity-60">(opcional)</span></label>
          <div className="flex gap-2">
            <input
              id="family-name"
              value={name}
              maxLength={30}
              placeholder="Los Estrella"
              autoComplete="off"
              onChange={(e) => setName(e.target.value)}
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-[#0a1220] px-3 text-[15px] focus:border-[#5eead4] focus:outline-none"
            />
            <button type="button" onClick={rename} disabled={name.trim() === savedName} className="rounded-xl bg-[#5eead4] px-4 font-bold text-[#04302b] disabled:opacity-40">
              Guardar
            </button>
          </div>
          <p className="text-[11.5px] opacity-55"><R>Solo se ve en esta página y en el asunto del correo. Mejor un apodo que un apellido.</R></p>
          {msg && <p role="status" className="text-[12px] text-[#7ee2a8]">{msg}</p>}
        </section>

        {!trustDismissed && (
          <section className="relative space-y-2 rounded-2xl border border-white/10 bg-white/[.03] p-4 lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-md">
            <button type="button" onClick={dismissTrust} aria-label="Ahora no" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[13px] active:scale-95">✕</button>
            <p className="text-[15px] font-extrabold">⭐ ¿Os ha hecho ilusión?</p>
            <p className="text-[13.5px] leading-snug opacity-85"><R>Línea Mágica es un proyecto personal: lo hago yo solo, sin empresa detrás. Si la magia ha llegado a vuestra casa, contarlo en Trustpilot me ayuda muchísimo a que otras familias lo descubran. Solo os llevará un minuto.</R></p>
            <a href="https://es.trustpilot.com/review/lineamagica.es" target="_blank" rel="noopener noreferrer" onClick={() => trackClick('trustpilot_clic')} className="flex min-h-11 w-full items-center justify-center rounded-xl bg-white/10 font-semibold active:scale-[0.98]">
              Contarlo en Trustpilot
            </a>
          </section>
        )}
      </div>
    </div>
  );
}
