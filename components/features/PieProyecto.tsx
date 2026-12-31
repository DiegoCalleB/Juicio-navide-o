'use client';

import { TrackedLink } from './TrackedLink';

export const PORTFOLIO_URL = 'https://diegodelacalle.vercel.app/personal';

/**
 * Línea sobria del pie de las páginas públicas: Línea Mágica es el proyecto
 * personal de Diego y su nombre enlaza a la vista personal de su portfolio
 * (solo proyectos personales, sin su trabajo por cuenta ajena). El clic se
 * cuenta como `portfolio_clic` con detalle «pie». Solo se pinta en superficies
 * públicas: nunca en la vista del peque, el panel de padres ni los embeds.
 */
export function PieProyecto({ className }: { className?: string }) {
  return (
    <p className={className}>
      Línea Mágica es el proyecto personal de{' '}
      <TrackedLink href={PORTFOLIO_URL} ev="portfolio_clic" detail="pie" external className="text-[#fff6dc]/65 underline-offset-2 hover:underline">
        Diego de la Calle
      </TrackedLink>
    </p>
  );
}

/**
 * Bloque «Quién está detrás» de /prensa y de /sobre-linea-magica: la historia
 * en primera persona (voz de fundador) y el enlace a sus otros proyectos.
 * En /prensa lleva su propio titular; en /sobre-linea-magica la página ya
 * cuenta quién está detrás en una sección, así que el bloque va sin titular,
 * como continuación con el enlace. El clic se cuenta como `portfolio_clic`
 * con el detalle de la superficie («prensa» o «sobre»).
 */
export function BloquePortfolio({ detail, conTitulo = true }: { detail: 'prensa' | 'sobre'; conTitulo?: boolean }) {
  return (
    <section aria-labelledby={conTitulo ? 'quien-esta-detras' : undefined} className="mt-9">
      {conTitulo && (
        <h2 id="quien-esta-detras" className="mb-2 font-serif text-[24px] text-[#f6d77a]">
          Quién está detrás
        </h2>
      )}
      <p className="mb-3 text-[15px] leading-relaxed text-[#fff6dc]/80">
        Detrás de Línea Mágica estoy yo solo: analista, desarrollador, creador de contenido y marketing digital. El código, las voces, los vídeos y la difusión salen de las mismas manos.
      </p>
      <p className="text-[15px] leading-relaxed">
        <TrackedLink href={PORTFOLIO_URL} ev="portfolio_clic" detail={detail} external className="font-semibold text-[#f6d77a] underline underline-offset-2">
          Ver mis otros proyectos
        </TrackedLink>
      </p>
    </section>
  );
}
