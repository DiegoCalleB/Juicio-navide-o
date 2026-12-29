import { TrackedLink } from '@/components/features/TrackedLink';
import { PLANAZO_LOGO_SRC, PEQUEPLAN_ICON_SRC, LADIVERSIVA_LOGO_SRC, SORTIRAMBNENS_LOGO_SRC, AGENDA_NAVARRA_LOGO_SRC, BILBAO_PLANES_LOGO_SRC, PEQUESBADAJOZ_LOGO_SRC, PITURDA_LOGO_SRC, MIMUNDOPLANPEQUES_LOGO_SRC } from '@/lib/mediosLogos';

const PILL = 'inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 active:scale-95';
const PILL_GAP = 'inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 active:scale-95';
const GROUP_LABEL = 'mt-5 text-[12px] font-bold uppercase tracking-[.14em] text-[#fff6dc]/60';

/**
 * Franja de medios que YA han publicado sobre Línea Mágica, con el logo oficial
 * de cada uno y enlace a su publicación (medición prensa_clic, como en portada).
 * Solo entran medios que han publicado de verdad; con quien solo se ha hablado, no.
 * Es la misma franja de la portada, aquí arriba de /prensa.
 */
export function MediosStrip() {
  return (
    <section aria-labelledby="medios-strip" className="mt-9 rounded-3xl border border-white/15 bg-white/[.04] p-5 text-center">
      <h2 id="medios-strip" className="font-serif text-[24px] text-[#f6d77a]">Ya han hablado de Línea Mágica</h2>
      <p className="mx-auto mt-2 max-w-2xl text-[15px] leading-relaxed text-[#fff6dc]/85">
        Estos medios han publicado sobre el proyecto. Cada pastilla lleva a su publicación:
      </p>
      <p className={GROUP_LABEL}>Reportajes</p>
      <nav aria-label="Reportajes sobre Línea Mágica" className="mt-2 flex flex-wrap justify-center gap-2">
        <TrackedLink href="https://www.pequeplanmadrid.es/noticias/especial-navidad-chat-gratis-con-papa-noel-y-los-reyes-magos-descubre-la-magia-de-hablar-con-ellos-esta-navidad-9265.aspx" external ev="prensa_clic" detail="pequeplan" ariaLabel="Reportaje en Peque Plan Madrid" className={PILL_GAP}>
          <img src={PEQUEPLAN_ICON_SRC} alt="" width={128} height={128} className="h-8 w-8" />
          <span className="text-[15px] font-extrabold text-[#27306e]">Peque Plan Madrid</span>
        </TrackedLink>
        <TrackedLink href="https://ladiversiva.com/los-reyes-magos-pueden-escribirle-a-tu-peque-y-tener-una-conversacion/" external ev="prensa_clic" detail="ladiversiva" ariaLabel="Noticia en La Diversiva" className={PILL}>
          <img src={LADIVERSIVA_LOGO_SRC} alt="La Diversiva" width={482} height={129} className="h-8 w-auto" />
        </TrackedLink>
        <TrackedLink href="https://planazomurcia.com/linea-magica-reyes/" external ev="prensa_clic" detail="planazo_murcia" ariaLabel="Reportaje en Planazo Murcia" className={PILL}>
          <img src={PLANAZO_LOGO_SRC} alt="Planazo Murcia" width={630} height={191} className="h-8 w-auto" />
        </TrackedLink>
        <TrackedLink href="https://planazocostablanca.com/linea-magica-reyes/" external ev="prensa_clic" detail="planazo_costablanca" ariaLabel="Reportaje en Planazo Costa Blanca" className={PILL_GAP}>
          <svg viewBox="0 0 62 62" className="h-9 w-9" aria-hidden="true"><circle cx="31" cy="31" r="29" fill="#e6fbff" /><circle cx="31" cy="27" r="11" fill="#ffc23a" /><path d="M6 38q6-5 12.5 0t12.5 0 12.5 0 12.5 0" stroke="#05bfdb" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M10 47q5.5-4 10.5 0t10.5 0 10.5 0 10.5 0" stroke="#0a4d68" strokeWidth="5" fill="none" strokeLinecap="round" /></svg>
          <span className="flex flex-col items-start leading-[.9]">
            <b className="text-[19px] font-extrabold lowercase tracking-tight text-[#0a4d68]">planazo</b>
            <small className="mt-[2px] text-[11px] font-bold lowercase text-[#a8510a]">costa blanca</small>
          </span>
        </TrackedLink>
        <TrackedLink href="https://www.instagram.com/pequesplanesbadajoz/" external ev="prensa_clic" detail="pequesbadajoz" ariaLabel="Peques Planes Badajoz" className={PILL_GAP}>
          <img src={PEQUESBADAJOZ_LOGO_SRC} alt="" width={192} height={192} className="h-8 w-8 rounded-full" />
          <span className="text-[15px] font-extrabold text-[#27306e]">Peques Planes Badajoz</span>
        </TrackedLink>
      </nav>
      <p className={GROUP_LABEL}>Colaboraciones</p>
      <nav aria-label="Colaboraciones con Línea Mágica" className="mt-2 flex flex-wrap justify-center gap-2">
        <TrackedLink href="https://sortirambnens.cat/" external ev="prensa_clic" detail="sortirambnens" ariaLabel="Sortir amb Nens" className={PILL}>
          <img src={SORTIRAMBNENS_LOGO_SRC} alt="Sortir amb Nens" width={250} height={159} className="h-8 w-auto" />
        </TrackedLink>
        <TrackedLink href="https://agendanavarra.com/eventos/olentzero-ya-puede-escribir-a-los-peques-por-chat-3095" external ev="prensa_clic" detail="agendanavarra" ariaLabel="Agenda Navarra" className={PILL_GAP}>
          <img src={AGENDA_NAVARRA_LOGO_SRC} alt="" width={192} height={192} className="h-8 w-8 rounded-md" />
          <span className="text-[15px] font-extrabold text-[#1c1917]">Agenda Navarra</span>
        </TrackedLink>
        <TrackedLink href="https://bilbao.planesyocio.com/event/53ad1561-9852-492f-af14-146760285333" external ev="prensa_clic" detail="bilbaoplanes" ariaLabel="Bilbao Planes y Ocio" className={PILL_GAP}>
          <img src={BILBAO_PLANES_LOGO_SRC} alt="" width={64} height={64} className="h-8 w-8 rounded-md" />
          <span className="text-[15px] font-extrabold text-[#1c1917]">Bilbao Planes y Ocio</span>
        </TrackedLink>
        <TrackedLink href="https://piturda.com/evento/los-reyes-magos-escriben-a-tu-peque-por-chat-en-casa/" external ev="prensa_clic" detail="piturda" ariaLabel="Piturda" className={PILL}>
          <img src={PITURDA_LOGO_SRC} alt="Piturda" width={300} height={120} className="h-8 w-auto" />
        </TrackedLink>
        <TrackedLink href="https://www.instagram.com/mimundoplanpeques" external ev="prensa_clic" detail="mimundoplanpeques" ariaLabel="Mi Mundo Plan Peques" className={PILL_GAP}>
          <img src={MIMUNDOPLANPEQUES_LOGO_SRC} alt="" width={150} height={150} className="h-8 w-8 rounded-full" />
          <span className="text-[15px] font-extrabold text-[#27306e]">Mi Mundo Plan Peques</span>
        </TrackedLink>
      </nav>
    </section>
  );
}
