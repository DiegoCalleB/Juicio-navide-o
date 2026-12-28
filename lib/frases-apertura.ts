/**
 * Frases de apertura en un toque para el panel de padres (dolor P2: la página
 * en blanco — el KPI «portal creado → primer mensaje» se queda en el 39 %
 * porque escribir el primer mensaje cuesta). Encima del compositor principal,
 * antes del primer mensaje del personaje, el panel ofrece 3-4 frases listas
 * según el personaje de la sala: tocar una la inserta en el compositor con el
 * mismo pegado del dictado (`appendDictado`, lib/dictado.ts), respetando lo
 * ya escrito, y el padre la adapta antes de enviar — el texto sigue siendo
 * suyo, que es el diferencial de la casa.
 *
 * Lógica pura, sin efectos ni red: se prueba tal cual en
 * tests/unit/frases-apertura.test.ts. Las plantillas llevan `{nombre}` donde
 * va el nombre del peque: si el panel lo conoce se interpola; si no, la
 * mención se retira con limpieza (nunca queda un marcador sin resolver).
 * En fase 'reyes' (lib/brand.ts) las frases de camino de los Reyes abren la
 * lista: es lo que un padre quiere decir en plena ventana de Reyes.
 */
import type { SeasonPhase } from '@/lib/brand';
import type { CharacterId } from '@/lib/characters';

interface FrasePlantilla {
  /** 'camino' = la de temporada de Reyes (llegada/cabalgata); 'saludo' = la de presentación. */
  clave: 'camino' | 'saludo' | 'extra';
  texto: string;
}

const REYES_JUNTOS: FrasePlantilla[] = [
  { clave: 'camino', texto: '¡Hola, {nombre}! Somos Melchor, Gaspar y Baltasar: ya estamos de camino, con los camellos cargados de ilusión. ¿Has dejado todo listo para esta noche?' },
  { clave: 'saludo', texto: '¡Hola, {nombre}! Te escribimos los tres Reyes Magos desde muy lejos: hemos leído tu carta con mucha atención y nos ha encantado.' },
  { clave: 'extra', texto: 'Esta noche es la gran noche, {nombre}: cuando todos duerman, entraremos en casa sin hacer ni un ruidito. Tú a dormir pronto, ¿vale?' },
  { clave: 'extra', texto: 'Cuéntame, {nombre}: ¿qué es lo que más ilusión te hace de esta noche? Te leo con los ojos bien abiertos, como buen rey.' },
];

const reySolo = (rey: string): FrasePlantilla[] => [
  { clave: 'camino', texto: `¡Hola, {nombre}! Soy el rey ${rey}: ya voy de camino con mi camello, siguiendo la estrella que me lleva hasta tu casa.` },
  { clave: 'saludo', texto: `¡Hola, {nombre}! Soy ${rey}, uno de los tres Reyes Magos. He leído tu carta en mi tienda de Oriente y me ha hecho mucha ilusión.` },
  { clave: 'extra', texto: 'Estoy preparando mi saco con mucho cuidado, {nombre}: cada regalo lleva tu nombre escrito con letras doradas.' },
  { clave: 'extra', texto: 'Dime, {nombre}: si esta noche pudieras pedirme una sola cosa más, ¿qué sería? Te escucho, que los reyes también sabemos escuchar.' },
];

const PAPA_NOEL: FrasePlantilla[] = [
  { clave: 'saludo', texto: '¡Hola, {nombre}! Soy Papá Noel: te escribo desde el Polo Norte, con los renos casi listos y el trineo brillando.' },
  { clave: 'extra', texto: 'Jo, jo, jo… ¡Hola, {nombre}! He repasado mi lista dos veces y tu nombre sale con letras bien grandes.' },
  { clave: 'extra', texto: 'Esta noche vuelo hasta tu casa, {nombre}: deja un vasito de leche si quieres, que el viaje es largo y el frío aprieta.' },
  { clave: 'extra', texto: 'Cuéntame, {nombre}: ¿cómo te has portado este año? Cuéntamelo tú, que yo prefiero oírlo de tu boca.' },
];

const RATONCITO: FrasePlantilla[] = [
  { clave: 'saludo', texto: '¡Hola, {nombre}! Soy el Ratoncito Pérez: esta noche, cuando duermas, pasaré por tu casa sin hacer ni un ruidito.' },
  { clave: 'extra', texto: 'Deja tu diente bien limpio debajo de la almohada, {nombre}: yo sabré encontrarlo aunque esté muy oscuro.' },
  { clave: 'extra', texto: 'Soy pequeñito pero muy rápido, {nombre}: recorro todas las casas en una noche y nunca me equivoco de almohada.' },
  { clave: 'extra', texto: '¿Sabes qué hago con los dientes que recojo, {nombre}? Los guardo en un cofre de cristal, brillantes como estrellitas.' },
];

const ELFO: FrasePlantilla[] = [
  { clave: 'saludo', texto: '¡Hola, {nombre}! Soy Chispa, tu elfo travieso: ya estoy en casa y he venido a vigilar… y a hacer alguna que otra trastada.' },
  { clave: 'extra', texto: 'Anoche me colé por la casa sin que nadie me viera, {nombre}. ¿A que no adivinas dónde me escondí?' },
  { clave: 'extra', texto: 'Soy los ojos de Papá Noel en tu casa, {nombre}: lo apunto todo en mi libreta, lo bueno y lo travieso.' },
  { clave: 'extra', texto: 'Esta noche preparo una sorpresa, {nombre}: mañana al despertar, mira bien por dónde pisas…' },
];

const OLENTZERO: FrasePlantilla[] = [
  { clave: 'saludo', texto: 'Kaixo, {nombre}! Soy Olentzero y ya estoy bajando del monte: traigo el saco lleno y muchas ganas de verte.' },
  { clave: 'extra', texto: 'En el monte ya huele a castañas y a leña, {nombre}: eso quiere decir que mi visita está muy, muy cerca.' },
  { clave: 'extra', texto: 'Dicen que ronco como un oso, {nombre}, pero para llegar a tu casa camino despacito y sin hacer ruido.' },
];

const TIO: FrasePlantilla[] = [
  { clave: 'saludo', texto: '¡Hola, {nombre}! Soy el Tió de Nadal: estoy bajo mi manta, esperando que me cuides y me des de comer.' },
  { clave: 'extra', texto: 'Si me cantas mi canción y me das mandarinas, {nombre}, el día de Navidad te lo agradeceré como solo un Tió sabe.' },
  { clave: 'extra', texto: 'Estoy calentito bajo la manta, {nombre}: tú cuídame mucho estos días y verás qué sorpresa te preparo.' },
];

const APALPADOR: FrasePlantilla[] = [
  { clave: 'saludo', texto: '¡Hola, {nombre}! Soy el Apalpador: ya vengo bajando de la montaña, con la barba llena de hojas del bosque.' },
  { clave: 'extra', texto: 'Dicen que toco las barriguitas para ver si habéis comido bien, {nombre}: la tuya seguro que suena a castañas.' },
  { clave: 'extra', texto: 'Camino despacio entre los castaños, {nombre}, pero nunca fallo: esta Navidad también pasaré por tu casa.' },
];

/** Para cualquier personaje sin lista propia (Befana, San Nicolás, el Hada…): neutra y cálida. */
const GENERICA: FrasePlantilla[] = [
  { clave: 'saludo', texto: '¡Hola, {nombre}! Te estaba esperando: tenía muchísimas ganas de hablar contigo.' },
  { clave: 'extra', texto: 'Qué alegría poder escribirte por fin, {nombre}: tengo tantas cosas que contarte…' },
  { clave: 'extra', texto: 'Esta noche va a ser especial, {nombre}: abre bien los ojos, que la magia sabe encontrar tu casa.' },
];

const POR_PERSONAJE: Partial<Record<CharacterId, FrasePlantilla[]>> = {
  reyes_magos: REYES_JUNTOS,
  melchor: reySolo('Melchor'),
  gaspar: reySolo('Gaspar'),
  baltasar: reySolo('Baltasar'),
  papa_noel: PAPA_NOEL,
  raton_perez: RATONCITO,
  duende_chispa: ELFO,
  olentzero: OLENTZERO,
  tio_nadal: TIO,
  apalpador: APALPADOR,
};

/**
 * Rellena el nombre del peque en la plantilla. Sin nombre conocido, la
 * mención se retira entera («, {nombre}» / « {nombre}») y el resto de la
 * frase queda gramatical: jamás se pinta un marcador sin resolver.
 */
function conNombre(plantilla: string, nombre: string | null | undefined): string {
  const limpio = (nombre ?? '').trim();
  if (limpio) return plantilla.replaceAll('{nombre}', limpio);
  return plantilla
    .replaceAll(', {nombre}', '')
    .replaceAll(' {nombre}', '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Las frases de apertura de la sala: las del personaje, con el nombre del
 * peque ya puesto. En fase 'reyes', la frase de camino de los Reyes abre la
 * lista; el resto del año abre el saludo de presentación.
 */
export function frasesApertura(characterId: CharacterId, childName?: string | null, phase?: SeasonPhase): string[] {
  const lista = POR_PERSONAJE[characterId] ?? GENERICA;
  const ordenada = phase === 'reyes'
    ? [...lista].sort((a, b) => (a.clave === 'camino' ? 0 : 1) - (b.clave === 'camino' ? 0 : 1))
    : [...lista].sort((a, b) => (a.clave === 'saludo' ? 0 : 1) - (b.clave === 'saludo' ? 0 : 1));
  return ordenada.map((f) => conNombre(f.texto, childName));
}
