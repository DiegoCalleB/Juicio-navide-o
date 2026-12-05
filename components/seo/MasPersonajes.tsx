import Link from 'next/link';
import { UI } from '@/lib/seoLandings';

/** Enlaces a los personajes de cada país (en las portadas en inglés, italiano y francés), para que se encuentren desde la portada. */
const LINKS: Record<'en' | 'it' | 'fr', [string, string][]> = {
  en: [['/en/santa-claus', 'Santa Claus'], ['/en/elf', 'The mischievous elf'], ['/en/tooth-fairy', 'The Tooth Fairy']],
  it: [['/it/babbo-natale', 'Babbo Natale'], ['/it/elfo', 'L’elfo birbante'], ['/it/befana', 'La Befana']],
  fr: [['/fr/pere-noel', 'Père Noël'], ['/fr/lutin', 'Le lutin malicieux'], ['/fr/saint-nicolas', 'Saint-Nicolas']],
};

export function MasPersonajes({ lang }: { lang: 'en' | 'it' | 'fr' }) {
  return (
    <nav aria-label={UI[lang].moreTitle} className="mt-9">
      <h2 className="mb-3 text-center font-serif text-[22px] text-[#f6d77a]">{UI[lang].moreTitle}</h2>
      <ul className="flex flex-wrap justify-center gap-2">
        {LINKS[lang].map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-[14px] font-semibold text-[#fff6dc] active:scale-95">{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
