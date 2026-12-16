'use client';

import { useState } from 'react';
import { useChoose, useLocale } from '@/components/LocaleProvider';
import { DONATION_MAX_CENTS, DONATION_MIN_CENTS, DONATION_PRESETS } from '@/lib/donations';
import type { ApiResult } from './mapping';

/**
 * «Ayúdanos a mantener la magia»: donativo voluntario con Stripe. Solo en la zona de los padres, solo si DONATIONS_ON=1.
 * Honesto: el donativo ayuda a cubrir costes. Con roomToken (panel de la familia), si el apoyo alcanza el precio
 * del Pase, el Pase se activa para esa familia; sin roomToken (portada, /precios) es solo apoyo, sin activación.
 */
/** Traducciones de la tarjeta de apoyo para las portadas en italiano y francés (la clave es el texto en español). */
const IT_FR: Record<string, { it: string; fr: string }> = {
  'No se ha podido abrir el pago. Inténtalo de nuevo en un momento.': { it: 'Non è stato possibile aprire il pagamento. Riprova tra un momento.', fr: 'Impossible d’ouvrir le paiement. Réessayez dans un instant.' },
  '💛 Empezar es gratis. ¿Cuánto vale la ilusión de tu peque? Si os la ha dado, ayudadnos a mantenerla con un apoyo voluntario.': { it: '💛 Iniziare è gratis. Quanto vale la meraviglia del tuo piccolo? Se vi ha regalato un sorriso, aiutateci a mantenerla con un sostegno volontario.', fr: '💛 Commencer est gratuit. Combien vaut l’émerveillement de votre petit ? Si il vous a fait plaisir, aidez-nous à le faire durer avec un soutien volontaire.' },
  'Apoyar': { it: 'Sostieni', fr: 'Soutenir' },
  'Apoyo voluntario': { it: 'Sostegno volontario', fr: 'Soutien volontaire' },
  '💛 Para tu peque es gratis. Mantenerlo, no.': { it: '💛 Per il tuo piccolo è gratis. Mantenerla, no.', fr: '💛 Pour votre petit, c’est gratuit. La faire vivre, non.' },
  '💛 ¿Cuánto vale la ilusión de tu peque?': { it: '💛 Quanto vale la meraviglia del tuo piccolo?', fr: '💛 Combien vaut l’émerveillement de votre petit ?' },
  'Su ilusión no se paga con dinero, pero mantener Línea Mágica sí cuesta.': { it: 'La sua meraviglia non si paga con i soldi, ma mantenere Línea Mágica sì che costa.', fr: 'Son émerveillement ne se paie pas, mais faire vivre Línea Mágica, si.' },
  'Su carita cuando abre el mensaje no tiene precio.': { it: 'Il suo faccino quando apre il messaggio non ha prezzo.', fr: 'Son regard en ouvrant le message n’a pas de prix.' },
  'Empezar en Línea Mágica es gratis, pero mantenerla cuesta tiempo y dinero. Si os ha hecho ilusión, un apoyo nos ayuda a que siga llegando a más casas y a seguir mejorando 😄': { it: 'Iniziare con Línea Mágica è gratis, ma mantenerla costa tempo e denaro. Se vi ha fatto piacere, un sostegno ci aiuta a raggiungere più case e a migliorarla 😄', fr: 'Commencer sur Línea Mágica est gratuit, mais la faire vivre coûte du temps et de l’argent. Si elle vous a fait plaisir, votre soutien nous aide à atteindre plus de foyers et à continuer à l’améliorer 😄' },
  'Importe': { it: 'Importo', fr: 'Montant' },
  'Otra cantidad en euros': { it: 'Altra cifra in euro', fr: 'Autre montant en euros' },
  'Otra': { it: 'Altra', fr: 'Autre' },
  'Abriendo el pago…': { it: 'Apro il pagamento…', fr: 'Ouverture du paiement…' },
  'Apoyar con': { it: 'Sostieni con', fr: 'Soutenir avec' },
  'Elige un importe (1 a 200 €)': { it: 'Scegli un importo (da 1 a 200 €)', fr: 'Choisissez un montant (de 1 à 200 €)' },
  'Es voluntario: con o sin apoyo, tu portal funciona igual. El pago lo gestiona Stripe.': { it: 'È volontario: con o senza sostegno, il tuo portale funziona allo stesso modo. Il pagamento è gestito da Stripe.', fr: 'C’est volontaire : avec ou sans soutien, votre portail fonctionne de la même façon. Le paiement est géré par Stripe.' },
  'Es voluntario. Y si tu apoyo es de 3,99 € o más, tu Pase de Navidad se activa para tu familia. El pago lo gestiona Stripe.': { it: 'È volontario. E se il tuo sostegno è di 3,99 € o più, il tuo Pass di Natale si attiva per la tua famiglia. Il pagamento è gestito da Stripe.', fr: 'C’est volontaire. Et si votre soutien est de 3,99 € ou plus, votre Pass de Noël s’active pour votre famille. Le paiement est géré par Stripe.' },
  'Es voluntario: un apoyo para mantener la magia, sin más. El pago lo gestiona Stripe.': { it: 'È volontario: un sostegno per mantenere viva la magia, niente di più. Il pagamento è gestito da Stripe.', fr: 'C’est volontaire : un soutien pour faire vivre la magie, rien de plus. Le paiement est géré par Stripe.' },
};

export function DonateCard({ roomToken, compact = false, publico = false, variante = 'a', id, className = '' }: { roomToken?: string; compact?: boolean; publico?: boolean; variante?: 'a' | 'b'; id?: string; className?: string }) {
  const choose = useChoose();
  const locale = useLocale();
  const L = (es: string, en: string) => ((locale === 'it' || locale === 'fr') && IT_FR[es] ? IT_FR[es][locale] : choose(es, en));
  const [amount, setAmount] = useState<number>(DONATION_PRESETS[1]);
  const [custom, setCustom] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cents = custom.trim() ? Math.round(Number(custom.replace(',', '.')) * 100) : amount;
  const valid = Number.isFinite(cents) && cents >= DONATION_MIN_CENTS && cents <= DONATION_MAX_CENTS;

  const donate = async () => {
    if (!valid || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/donar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amountCents: cents, variant: variante, ...(roomToken ? { roomToken } : {}) }) });
      const json = (await res.json()) as ApiResult<{ url: string }>;
      if (!json.ok || !json.data?.url) throw new Error('x');
      window.location.href = json.data.url;
    } catch {
      setError(L('No se ha podido abrir el pago. Inténtalo de nuevo en un momento.', "We couldn't open the payment. Please try again in a moment."));
      setBusy(false);
    }
  };

  const eur = (c: number) => `${c / 100} €`;

  if (compact) {
    return (
      <p className={`text-center text-[12.5px] leading-snug text-[#fff6dc]/65 ${className}`}>
        {L('💛 Empezar es gratis. ¿Cuánto vale la ilusión de tu peque? Si os la ha dado, ayudadnos a mantenerla con un apoyo voluntario.', '💛 It is free to start. How much is your little one\'s wonder worth? If we gave you some, help us keep it going with a little support.')}{' '}
        <button type="button" onClick={() => void donate()} disabled={busy} className="font-bold text-[#f6d77a] underline underline-offset-2">{L('Apoyar', 'Support')} ({eur(amount)})</button>
      </p>
    );
  }

  return (
    <section id={id} aria-label={L('Apoyo voluntario', 'Voluntary support')} className={`rounded-2xl border border-[#f6d77a]/35 bg-[#f6d77a]/[.07] p-3.5 text-[13px] leading-relaxed ${className}`}>
      <p className="font-serif text-[19px] leading-snug text-[#f6d77a]">{variante === 'b' ? L('💛 Para tu peque es gratis. Mantenerlo, no.', '💛 It is free for your little one. Keeping it going is not.') : L('💛 ¿Cuánto vale la ilusión de tu peque?', '💛 How much is your little one\'s wonder worth?')}</p>
      <p className="mt-1 text-[14px] font-semibold text-[#fff6dc]">{variante === 'b' ? L('Su ilusión no se paga con dinero, pero mantener Línea Mágica sí cuesta.', 'Their wonder can\'t be bought, but keeping Línea Mágica going does cost.') : L('Su carita cuando abre el mensaje no tiene precio.', 'The look on their face when the message arrives is priceless.')}</p>
      <p className="mt-1 opacity-85">
        {publico
          ? L('Empezar en Línea Mágica es gratis, pero mantenerla cuesta tiempo y dinero. Si os ha hecho ilusión, un apoyo nos ayuda a que siga llegando a más casas y a seguir mejorando 😄', 'Línea Mágica is free to start, but keeping it going takes time and money. If it made you smile, your support helps us reach more homes and keep improving 😄')
          : L('Ahora mismo empezar en Línea Mágica es gratis. Mantenerla cuesta dinero (servidores, las voces de los personajes y el resto de herramientas) y muchísimo tiempo. Si os ha hecho ilusión, un apoyo nos ayuda a seguir mejorando 😄', 'Línea Mágica is free to start right now. Keeping it going costs money (servers, the characters\' voices and the other tools) and a great deal of time. If it made you smile, your support helps us keep improving 😄')}
      </p>
      <div role="radiogroup" aria-label={L('Importe', 'Amount')} className="mt-3 flex flex-wrap gap-1.5">
        {DONATION_PRESETS.map((c) => (
          <button key={c} type="button" role="radio" aria-checked={!custom.trim() && amount === c} onClick={() => { setAmount(c); setCustom(''); }} className={`min-h-10 flex-1 rounded-xl px-3 font-bold ${!custom.trim() && amount === c ? 'bg-[#f6d77a] text-[#2a0f4a]' : 'bg-white/10'}`}>{eur(c)}</button>
        ))}
        <input
          inputMode="decimal"
          aria-label={L('Otra cantidad en euros', 'Other amount in euros')}
          placeholder={L('Otra', 'Other')}
          value={custom}
          onChange={(e) => setCustom(e.target.value.replace(/[^\d.,]/g, '').slice(0, 6))}
          className="min-h-10 w-28 min-w-0 flex-1 rounded-xl border border-white/20 bg-black/25 px-3 text-center focus:border-[#f6d77a] focus:outline-none"
        />
      </div>
      {error && <p role="alert" className="mt-2 text-[#ff8a8c]">{error}</p>}
      <button type="button" onClick={() => void donate()} disabled={!valid || busy} className="mt-3 min-h-11 w-full rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] font-extrabold text-[#2a0f4a] disabled:opacity-50 active:scale-[0.98]">
        {busy ? L('Abriendo el pago…', 'Opening payment…') : valid ? `${L('Apoyar con', 'Support with')} ${eur(cents)}` : L('Elige un importe (1 a 200 €)', 'Choose an amount (1 to 200 €)')}
      </button>
      <p className="mt-2 text-[11.5px] opacity-60">{roomToken ? L('Es voluntario. Y si tu apoyo es de 3,99 € o más, tu Pase de Navidad se activa para tu familia. El pago lo gestiona Stripe.', 'It is voluntary. And if your support is €3.99 or more, your Christmas Pass switches on for your family. Payment is handled by Stripe.') : L('Es voluntario: un apoyo para mantener la magia, sin más. El pago lo gestiona Stripe.', 'It is voluntary: just support to keep the magic going. Payment is handled by Stripe.')}</p>
    </section>
  );
}
