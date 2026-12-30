/**
 * La carta a los Reyes dentro del chat: lógica pura (puerta por personaje,
 * plantilla guiada y composición del texto final). Sin efectos ni red: se
 * prueba tal cual en tests/unit/carta.test.ts.
 *
 * La carta viaja como un mensaje de texto más del peque (sender 'child',
 * kind 'text') con la marca effect='letter' — el mismo precedente que el
 * modo sorpresa ('surprise') — y se pinta como tarjeta-papel en su vista y
 * en el panel de los padres. La plantilla es la de las cinco partes de la
 * guía /como-escribir-carta-reyes-magos: saludo, cómo me he portado, qué
 * pido, agradecimiento y promesa, despedida y firma.
 *
 * La base de datos admite 600 caracteres por mensaje; el compositor normal
 * del peque corta a 300 y la carta NO pasa por él: lleva su propia vía de
 * envío con su esquema (lib/schemas.ts, childLetterSchema). Los topes por
 * campo de aquí están calculados para que ni con el nombre más largo que
 * admite el alta (30) la carta compuesta pase de 600.
 */

/** Personajes con carta en esta primera versión: los Reyes de verdad. */
const REYES_CON_CARTA: ReadonlySet<string> = new Set(['melchor', 'gaspar', 'baltasar', 'reyes_magos']);

/**
 * ¿Es un portal de los Reyes con carta? NO vale mirar el grupo 'reyes' de
 * lib/characters.ts: la Befana cuelga de ese mismo grupo y no es una
 * destinataria de esta carta. La lista es cerrada y por id.
 */
export function esPortalDeReyes(characterId: string): boolean {
  return REYES_CON_CARTA.has(characterId);
}

/** Topes por campo del compositor guiado (la suma nunca pasa de CARTA_MAX_TOTAL). */
export const CARTA_LIMITES = {
  portado: 180,
  deseo: 50,
  deseosMax: 3,
  promesa: 140,
} as const;

/** El tope de la base de datos para el cuerpo de un mensaje. */
export const CARTA_MAX_TOTAL = 600;

const SALUDOS: Record<string, string> = {
  reyes_magos: 'Queridos Reyes Magos:',
  melchor: 'Querido Rey Melchor:',
  gaspar: 'Querido Rey Gaspar:',
  baltasar: 'Querido Rey Baltasar:',
};

const TITULOS: Record<string, string> = {
  reyes_magos: 'Carta a los Reyes Magos',
  melchor: 'Carta al Rey Melchor',
  gaspar: 'Carta al Rey Gaspar',
  baltasar: 'Carta al Rey Baltasar',
};

/** Saludo de apertura según el destinatario («Queridos Reyes Magos:», «Querido Rey Melchor:»…). */
export function saludoCarta(characterId: string): string {
  return SALUDOS[characterId] ?? 'Queridos Reyes Magos:';
}

/** Cabecera de la tarjeta-papel («Carta a los Reyes Magos», «Carta al Rey Melchor»…). */
export function tituloCarta(characterId: string): string {
  return TITULOS[characterId] ?? 'Carta a los Reyes Magos';
}

/** Los campos que rellena el peque en el compositor guiado. */
export interface CartaCampos {
  /** «Cómo me he portado»: lo bueno del año (y, si quiere, algo a mejorar). */
  portado: string;
  /** Hasta tres deseos, en orden de ilusión. */
  deseos: string[];
  /** Agradecimiento y promesa («Os dejaré agua para los camellos…»). */
  promesa: string;
}

const limpio = (s: string, max: number): string => s.replace(/\s+/g, ' ').trim().slice(0, max);

/** Cierra la frase con punto si no trae ya puntuación final. */
const conPunto = (s: string): string => (/[.!?…]$/.test(s) ? s : `${s}.`);

/** Lista a la española: «una bici», «una bici y un cuento», «una bici, un cuento y unos patines». */
export function listaDeseos(deseos: string[]): string {
  if (deseos.length <= 1) return deseos[0] ?? '';
  if (deseos.length === 2) return `${deseos[0]} y ${deseos[1]}`;
  return `${deseos.slice(0, -1).join(', ')} y ${deseos[deseos.length - 1]}`;
}

/**
 * Compone el texto final de la carta, con los saludos y la firma ya puestos
 * (son las partes fijas de la plantilla) y los campos del peque saneados y
 * cortados a sus topes. Garantiza ≤ CARTA_MAX_TOTAL caracteres.
 */
export function componerCarta(characterId: string, childName: string, campos: CartaCampos): string {
  const nombre = limpio(childName, 30) || 'tu peque';
  const portado = limpio(campos.portado, CARTA_LIMITES.portado);
  const deseos = campos.deseos.map((d) => limpio(d, CARTA_LIMITES.deseo)).filter(Boolean).slice(0, CARTA_LIMITES.deseosMax);
  const promesa = limpio(campos.promesa, CARTA_LIMITES.promesa);

  const lineas: string[] = [saludoCarta(characterId)];
  lineas.push(portado ? conPunto(`Soy ${nombre}. ${portado}`) : `Soy ${nombre}.`);
  if (deseos.length > 0) {
    lineas.push(conPunto(`${characterId === 'reyes_magos' ? 'Os pido' : 'Te pido'} ${listaDeseos(deseos)}`));
  }
  if (promesa) lineas.push(conPunto(promesa));
  lineas.push(`Un beso,\n${nombre}`);

  const texto = lineas.join('\n');
  // Red de seguridad: con los topes por campo no debería hacer falta nunca.
  return texto.length > CARTA_MAX_TOTAL ? texto.slice(0, CARTA_MAX_TOTAL).trimEnd() : texto;
}

/** ¿Hay carta que enviar? Sin ningún campo relleno no se manda una carta vacía. */
export function cartaTieneContenido(campos: CartaCampos): boolean {
  return campos.portado.trim().length > 0 || campos.promesa.trim().length > 0 || campos.deseos.some((d) => d.trim().length > 0);
}
