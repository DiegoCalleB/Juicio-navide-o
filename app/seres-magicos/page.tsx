import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { SERES } from '@/lib/seresMagicos';
import { PieProyecto } from '@/components/features/PieProyecto';
import { breadcrumbLd, graphLd, SITE_NAME, absUrl } from '@/lib/seo';

const PATH = '/seres-magicos';
const TITLE = 'Seres mágicos de Navidad: Papá Noel y más';
const DESC = 'Todos los seres mágicos de Línea Mágica: Papá Noel, los Reyes Magos, el Ratoncito Pérez, el elfo travieso, Olentzero y más, con sus chats y cartas para copiar.';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} · ${SITE_NAME}` },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'es_ES', title: TITLE, description: DESC, url: PATH, images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/opengraph-image'] },
};

/** Hub indexable: enlaza a cada ser mágico y a todas sus páginas públicas. */
export default function SeresPage() {
  const items = SERES.flatMap((s) => s.pages.map((p) => ({ '@type': 'ListItem', position: 0, name: p.label, url: absUrl(p.href) })));
  items.forEach((it, i) => { it.position = i + 1; });
  return (
    <div data-scroll-root lang="es" className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <JsonLd data={graphLd({ '@type': 'ItemList', '@id': `${absUrl(PATH)}#list`, name: 'Seres mágicos de Línea Mágica', itemListElement: items }, breadcrumbLd(PATH, [{ name: SITE_NAME, path: '/' }, { name: 'Seres mágicos', path: PATH }]))} />
      <div className="relative mx-auto w-full max-w-md px-5 pb-10 pt-8 lg:max-w-3xl">
        <nav aria-label="Migas de pan" className="mb-4 text-[13px] text-[#fff6dc]/60">
          <Link href="/" className="underline underline-offset-2">{SITE_NAME}</Link> <span aria-hidden>›</span> <span>Seres mágicos</span>
        </nav>
        <header className="text-center">
          <h1 className="font-serif text-[30px] leading-tight lg:text-[40px]">Seres mágicos de Navidad</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#fff6dc]/80">Papá Noel, los Reyes Magos, el Ratoncito Pérez, el elfo travieso y los personajes de cada región, con sus chats, cartas y guías para copiar.</p>
        </header>
        <ul className="mt-8 space-y-4">
          {SERES.map((s) => (
            <li key={s.name} className="rounded-2xl border border-white/10 bg-white/[.05] p-4">
              <div className="flex items-center gap-3">
                <Image src={s.img} alt="" width={56} height={56} sizes="56px" className="size-14 shrink-0 rounded-full border-2 border-[#f2c94c]/70 object-cover" />
                <div>
                  <h2 className="font-serif text-[22px] leading-tight text-[#f6d77a]">{s.name}</h2>
                  <p className="text-[13.5px] text-[#fff6dc]/65">{s.region}</p>
                </div>
              </div>
              <ul className="mt-2 space-y-1">
                {s.pages.map((p) => (
                  <li key={p.href}><Link href={p.href} className="text-[14.5px] text-[#fff6dc] underline underline-offset-2">{p.label}</Link></li>
                ))}
              </ul>
              {s.note && <p className="mt-2 text-[12.5px] text-[#fff6dc]/55">{s.note}</p>}
            </li>
          ))}
        </ul>
        <footer className="mt-10 border-t border-white/10 pt-5 text-center text-[12.5px] text-[#fff6dc]/45">
          <PieProyecto />
        </footer>
      </div>
    </div>
  );
}
