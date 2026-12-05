import Link from 'next/link';
import { UI } from '@/lib/seoLandings';

/** Enlaces a los personajes de cada país (en las portadas en inglés, italiano y francés), para que se encuentren desde la portada. */
const LINKS: Record<'en' | 'it' | 'fr', [string, string][]> = {
  en: [['/en/santa-claus', 'Santa Claus'], ['/en/elf', 'The mischievous elf'], ['/en/tooth-fairy', 'The Tooth Fairy']],
  it: [['/it/babbo-natale', 'Babbo Natale'], ['/it/elfo', 'L’elfo birichino'], ['/it/befana', 'La Befana']],
  fr: [['/fr/pere-noel', 'Père Noël'], ['/fr/lutin', 'Le lutin espiègle'], ['/fr/saint-nicolas', 'Saint-Nicolas']],
};

export function MasPersonajes({ lang }: { lang: 'en' | 'it' | 'fr' }) {
  return (
    <nav aria-label={UI[lang].moreTitle} className="mt-9">
      <h2 className="mb-3 text-center font-serif text-[22px] text-[#f6d77a]">{UI[lang].moreTitle}</h2>
      <ul className="flex flex-wrap justify-center gap-2">
        {LINKS[lang].map(([href, label]) => (
          <li key={href}>
            <Link href={href} lang={lang} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-[14px] font-semibold text-[#fff6dc] active:scale-95">{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const OTROS: { lang: string; title: string; links: [string, string][] }[] = [
  { lang: 'en', title: 'English', links: LINKS.en },
  { lang: 'it', title: 'Italiano', links: LINKS.it },
  { lang: 'fr', title: 'Français', links: LINKS.fr },
];

/** Bloque de la portada en español: acceso directo a los personajes de Inglaterra/EE. UU., Italia y Francia. */
export function PersonajesOtrosPaises() {
  return (
    <nav aria-label="Personajes de otros países" className="mx-auto mt-9 max-w-md text-center">
      <h2 className="mb-3 font-serif text-[20px] text-[#f6d77a]">Personajes de otros países</h2>
      <div className="space-y-3">
        {OTROS.map((o) => (
          <div key={o.lang}>
            <p className="mb-1.5 text-[12.5px] font-semibold uppercase tracking-widest text-[#fff6dc]/55">{o.title}</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {o.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} lang={o.lang} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-3.5 text-[13.5px] font-semibold text-[#fff6dc] active:scale-95">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
