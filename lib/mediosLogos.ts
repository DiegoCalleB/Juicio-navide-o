/**
 * URLs públicas de los logos de los medios que han publicado sobre Línea Mágica.
 *
 * Los binarios siguen viviendo como data URI en lib/<medio>-logo.ts (el conector
 * de GitHub no sube binarios), pero ya NO se incrustan en el HTML: los sirve la
 * ruta estática app/logos-medios/[medio] con caché inmutable de un año, y las
 * pastillas de portada y de /prensa los referencian por URL. Antes, portada y
 * /prensa cargaban ~214 KB de base64 dentro del propio documento.
 */
export const PLANAZO_LOGO_SRC = '/logos-medios/planazo.png';
export const PEQUEPLAN_ICON_SRC = '/logos-medios/pequeplan.png';
export const LADIVERSIVA_LOGO_SRC = '/logos-medios/ladiversiva.jpg';
export const PEQUEPLANES_LOGO_SRC = '/logos-medios/pequeplanes.svg';
export const SORTIRAMBNENS_LOGO_SRC = '/logos-medios/sortirambnens.png';
export const AGENDA_NAVARRA_LOGO_SRC = '/logos-medios/agendanavarra.png';
export const BILBAO_PLANES_LOGO_SRC = '/logos-medios/bilbaoplanes.png';
export const PEQUESBADAJOZ_LOGO_SRC = '/logos-medios/pequesbadajoz.jpg';
export const PITURDA_LOGO_SRC = '/logos-medios/piturda.png';
export const MIMUNDOPLANPEQUES_LOGO_SRC = '/logos-medios/mimundoplanpeques.jpg';
