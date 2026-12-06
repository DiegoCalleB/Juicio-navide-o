'use client';

import { useState } from 'react';
import { useChoose, useLocale } from '@/components/LocaleProvider';
import { DONATION_MAX_CENTS, DONATION_MIN_CENTS, DONATION_PRESETS } from '@/lib/donations';
import type { ApiResult } from './mapping';

/** Italiano y francés del apoyo voluntario, por el texto en español (el español y el inglés van en cada llamada a `L`). */
const IT_FR: Record<string, [string, string]> = {
  "No se ha podido abrir el pago. Inténtalo de nuevo en un momento.": [
    "Non è stato possibile aprire il pagamento. Riprova tra un momento.",
    "Impossible d’ouvrir le paiement. Réessayez dans un instant."
  ],
  "💛 De momento es gratis. ¿Cuánto vale la ilusión de tu peque? Si os la ha dado, ayudadnos a mantenerla con un apoyo voluntario.": [
    "💛 Per ora è gratis. Quanto vale la meraviglia del tuo piccolo? Se ve l’ha regalata, aiutateci a mantenerla con un sostegno volontario.",
    "💛 Pour l’instant, c’est gratuit. Combien vaut l’émerveillement de votre enfant ? S’il vous en a offert, aidez-nous à le faire durer avec un soutien volontaire."
  ],
  "Apoyar": [
    "Sostieni",
    "Soutenir"
  ],
  "Apoyo voluntario": [
    "Sostegno volontario",
    "Soutien volontaire"
  ],
  "💛 Para tu peque es gratis. Mantenerlo, no.": [
    "💛 Per il tuo piccolo è gratis. Mantenerlo, no.",
    "💛 Pour votre enfant, c’est gratuit. Le faire vivre, non."
  ],
  "💛 ¿Cuánto vale la ilusión de tu peque?": [
    "💛 Quanto vale la meraviglia del tuo piccolo?",
    "💛 Combien vaut l’émerveillement de votre enfant ?"
  ],
  "Su ilusión no se paga con dinero, pero mantener Línea Mágica sí cuesta.": [
    "La sua meraviglia non si compra, ma mantenere Línea Mágica ha un costo.",
    "Son émerveillement ne s’achète pas, mais faire vivre Línea Mágica a un coût."
  ],
  "Su carita cuando abre el mensaje no tiene precio.": [
    "La sua faccina quando apre il messaggio non ha prezzo.",
    "Sa petite frimousse quand il ouvre le message n’a pas de prix."
  ],
  "De momento Línea Mágica es gratis, pero mantenerla cuesta tiempo y dinero. Si os ha hecho ilusión, un apoyo nos ayuda a que siga llegando a más casas y a seguir mejorando 😄": [
    "Per ora Línea Mágica è gratuita, ma mantenerla richiede tempo e denaro. Se vi ha emozionato, un sostegno ci aiuta a portarla in più case e a continuare a migliorare 😄",
    "Pour l’instant, Línea Mágica est gratuite, mais la faire vivre demande du temps et de l’argent. Si elle vous a émerveillés, un soutien nous aide à atteindre plus de foyers et à continuer à nous améliorer 😄"
  ],
  "Ahora mismo Línea Mágica es gratis. Mantenerla cuesta dinero (servidores, las voces de los personajes y el resto de herramientas) y muchísimo tiempo. Si os ha hecho ilusión, un apoyo nos ayuda a seguir mejorando 😄": [
    "In questo momento Línea Mágica è gratuita. Mantenerla costa denaro (server, le voci dei personaggi e gli altri strumenti) e moltissimo tempo. Se vi ha emozionato, un sostegno ci aiuta a continuare a migliorare 😄",
    "Pour l’instant, Línea Mágica est gratuite. La faire vivre coûte de l’argent (serveurs, voix des personnages et autres outils) et énormément de temps. Si elle vous a émerveillés, un soutien nous aide à continuer à nous améliorer 😄"
  ],
  "Importe": [
    "Importo",
    "Montant"
  ],
  "Otra cantidad en euros": [
    "Altro importo in euro",
    "Autre montant en euros"
  ],
  "Otra": [
    "Altro",
    "Autre"
  ],
  "Abriendo el pago…": [
    "Apertura del pagamento…",
    "Ouverture du paiement…"
  ],
  "Elige un importe (1 a 200 €)": [
    "Scegli un importo (da 1 a 200 €)",
    "Choisissez un montant (de 1 à 200 €)"
  ],
  "Es voluntario: con o sin apoyo, todo funciona igual. El pago lo gestiona Stripe.": [
    "È volontario: con o senza sostegno, tutto funziona allo stesso modo. Il pagamento è gestito da Stripe.",
    "C’est volontaire : avec ou sans soutien, tout fonctionne pareil. Le paiement est géré par Stripe."
  ]
};

/**
 * «Ayúdanos a mantener la magia»: donativo voluntario con Stripe. Solo en la zona de los padres, solo si DONATIONS_ON=1.
 * Honesto: hoy es gratis; el donativo ayuda a cubrir costes y no da ninguna ventaja.
 */
export function DonateCard({ roomToken, compact = false, publico = false, variante = 'a', id, className = '' }: { roomToken?: string; compact?: boolean; publico?: boolean; variante?: 'a' | 'b'; id?: string; className?: string }) {
  const L0 = useChoose();
  const locale = useLocale();
  const lang: 'es' | 'en' | 'it' | 'fr' = locale === 'en' || locale === 'it' || locale === 'fr' ? locale : 'es';
  const L = (es: string, en: string): string => {
    if (lang === 'it' || lang === 'fr') {
      const t = IT_FR[es];
      if (t) return t[lang === 'it' ? 0 : 1];
    }
    return L0(es, en);
  };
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
      const res = await fetch('/api/donar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amountCents: cents, variant: variante, lang, ...(roomToken ? { roomToken } : {}) }) });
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
        {L('💛 De momento es gratis. ¿Cuánto vale la ilusión de tu peque? Si os la ha dado, ayudadnos a mantenerla con un apoyo voluntario.', '💛 It is free for now. How much is your little one\'s wonder worth? If we gave you some, help us keep it going with a little support.')}{' '}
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
          ? L('De momento Línea Mágica es gratis, pero mantenerla cuesta tiempo y dinero. Si os ha hecho ilusión, un apoyo nos ayuda a que siga llegando a más casas y a seguir mejorando 😄', 'Línea Mágica is free for now, but keeping it going takes time and money. If it made you smile, your support helps us reach more homes and keep improving 😄')
          : L('Ahora mismo Línea Mágica es gratis. Mantenerla cuesta dinero (servidores, las voces de los personajes y el resto de herramientas) y muchísimo tiempo. Si os ha hecho ilusión, un apoyo nos ayuda a seguir mejorando 😄', 'Línea Mágica is free right now. Keeping it going costs money (servers, the characters\' voices and the other tools) and a great deal of time. If it made you smile, your support helps us keep improving 😄')}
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
        {busy ? L('Abriendo el pago…', 'Opening payment…') : valid ? lang === 'it' ? `Sostieni con ${eur(cents)}` : lang === 'fr' ? `Soutenir avec ${eur(cents)}` : L(`Apoyar con ${eur(cents)}`, `Support with ${eur(cents)}`) : L('Elige un importe (1 a 200 €)', 'Choose an amount (1 to 200 €)')}
      </button>
      <p className="mt-2 text-[11.5px] opacity-60">{L('Es voluntario: con o sin apoyo, todo funciona igual. El pago lo gestiona Stripe.', 'It is voluntary: everything works the same with or without support. Payment is handled by Stripe.')}</p>
    </section>
  );
}
