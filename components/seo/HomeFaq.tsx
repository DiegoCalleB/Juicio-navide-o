import { JsonLd } from '@/components/seo/JsonLd';
import { annualPassActive, paymentsEnabled } from '@/lib/billing';
import { faqLd, graphLd } from '@/lib/seo';
import { freeAnswerLang } from '@/lib/seoLandings';

type HomeLang = 'es' | 'en' | 'it' | 'fr';

/** Preguntas visibles de la portada (FAQPage). Cada respuesta debe poder leerse igual en la página: el JSON-LD repite el texto visible. */
const FAQS: Record<HomeLang, { title: string; items: { q: string; a: string }[] }> = {
  es: {
    title: 'Preguntas frecuentes',
    items: [
      { q: '¿Qué es Línea Mágica?', a: 'Un chat privado donde Papá Noel, los Reyes Magos, el elfo travieso o el Ratoncito Pérez —y también el Olentzero, el Tió de Nadal o el Apalpador— escriben a tu peque por su nombre. Los mensajes los escribes tú como familia.' },
      { q: '¿Hace falta descargar algo?', a: 'No. Se abre desde el navegador del móvil, la tablet o el ordenador, con un enlace privado.' },
      { q: '¿Cuánto cuesta?', a: '__FREE__' },
    ],
  },
  en: {
    title: 'Frequently asked questions',
    items: [
      { q: 'What is Línea Mágica?', a: 'A private chat where Santa Claus, the Three Kings, the mischievous elf or the Tooth Fairy write to your child by name. You write the messages as a family.' },
      { q: 'Do I need to download anything?', a: 'No. It opens in the browser on your phone, tablet or computer, with a private link.' },
      { q: 'How much does it cost?', a: '__FREE__' },
    ],
  },
  it: {
    title: 'Domande frequenti',
    items: [
      { q: 'Che cos’è Línea Mágica?', a: 'Una chat privata in cui Babbo Natale, i Re Magi, l’elfo birichino o la Fata dei denti scrivono al bambino chiamandolo per nome. I messaggi li scrive Lei, in famiglia.' },
      { q: 'Serve scaricare qualcosa?', a: 'No. Si apre dal browser del telefono, del tablet o del computer, con un link privato.' },
      { q: 'Quanto costa?', a: '__FREE__' },
    ],
  },
  fr: {
    title: 'Questions fréquentes',
    items: [
      { q: 'Qu’est-ce que Línea Mágica ?', a: 'Une discussion privée où le Père Noël, les Rois Mages, le lutin espiègle ou la Petite Souris écrivent à votre enfant par son prénom. Les messages, c’est vous, en famille, qui les écrivez.' },
      { q: 'Faut-il rien télécharger ?', a: 'Non. Tout s’ouvre depuis le navigateur du téléphone, de la tablette ou de l’ordinateur, avec un lien privé.' },
      { q: 'Combien ça coûte ?', a: '__FREE__' },
    ],
  },
};

/** Bloque de preguntas frecuentes de la portada, con FAQPage en JSON-LD. `path` es la URL de la portada en ese idioma. */
export function HomeFaq({ lang, path }: { lang: HomeLang; path: string }) {
  const pay = paymentsEnabled();
  const faqs = FAQS[lang].items.map((f) => ({ q: f.q, a: f.a.replace('__FREE__', freeAnswerLang(lang, pay, annualPassActive())) }));
  return (
    <section aria-labelledby="home-faq" lang={lang} className="mt-10">
      <JsonLd data={graphLd(faqLd(path, faqs, lang))} />
      <h2 id="home-faq" className="mb-3 text-center font-serif text-[24px] text-[#f6d77a]">{FAQS[lang].title}</h2>
      <div className="mx-auto max-w-2xl space-y-2">
        {faqs.map((f) => (
          <details key={f.q} className="rounded-2xl border border-white/10 bg-white/[.05] p-4">
            <summary className="cursor-pointer text-[15.5px] font-bold">{f.q}</summary>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#fff6dc]/80">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
