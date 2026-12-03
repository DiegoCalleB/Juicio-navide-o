import { TRIAL_DAYS } from '@/lib/billing';
import type { Faq } from '@/lib/seo';

export type LandingId = 'papa-noel' | 'reyes-magos' | 'ratoncito-perez' | 'elfo-navidad';

export interface Idea { situation: string; text: string }
export interface Landing {
  id: LandingId;
  path: string;
  /** Personaje con el que se abre /crear al pulsar el botón. */
  characterId: string;
  /** Nombre corto para enlaces entre landings. */
  short: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  who: string;
  steps: [string, string][];
  chat: { from: 'ninio' | 'personaje'; text: string }[];
  ideas: Idea[];
  faq: Faq[];
  /** Cuándo y cómo escribe (párrafo de contenido útil debajo del ejemplo). */
  extra: { title: string; text: string };
}

/** Respuestas comunes. Los cobros están apagados de momento: el texto lo dice con honestidad y cambia solo si se encienden. */
export const freeAnswer = (payments: boolean) =>
  payments
    ? `Puedes probarlo ${TRIAL_DAYS} días gratis, sin tarjeta. Después hay un pase de Navidad con el precio visible antes de pagar.`
    : 'De momento es gratis y no pide tarjeta. Si algún día cambia, lo diremos claramente antes de cobrar nada.';

const SAFE_ANSWER = 'Solo pedimos el nombre de pila de tu peque: nunca apellidos, dirección ni teléfono. No hay cuentas ni contraseñas: el portal se abre con un enlace privado que solo tiene quien tú elijas. La conversación se borra sola a los 45 días, o pasadas las fiestas si eso es más tarde, y tú puedes borrarla antes.';
const NOAPP_ANSWER = 'No. Todo funciona desde el navegador del móvil, la tablet o el ordenador, con un enlace. Si quieres, puedes añadirlo a la pantalla de inicio para abrirlo como una app.';
const PANEL_ANSWER = 'Desde el tuyo. Tienes un panel privado con la conversación en directo y respondes como el personaje, con texto, foto o vídeo, ahora mismo o programado para más tarde. Tu peque usa su propio enlace en su móvil o tablet.';

const STEPS = (who: string): [string, string][] => [
  ['Crea su portal', `Escribe solo el nombre de pila de tu peque y elige a ${who}. Tarda un minuto.`],
  ['Dale su enlace privado', `Es un enlace solo suyo: ábrelo en su móvil o tablet y ${who} le saluda por su nombre.`],
  ['Contesta como si fueras él', 'Desde tu panel ves la conversación y respondes con texto, fotos o vídeo. Si no sabes qué decir, tienes ideas de mensajes para cada momento.'],
];

export const LANDINGS: Record<LandingId, Landing> = {
  'papa-noel': {
    id: 'papa-noel',
    path: '/chat-papa-noel',
    characterId: 'papa_noel',
    short: 'Papá Noel',
    title: 'Chat con Papá Noel online para niños',
    description: 'Crea en un minuto un chat privado donde Papá Noel escribe a tu peque por su nombre: noticias del taller, preguntas y la sorpresa de Nochebuena. Gratis por ahora.',
    h1: 'Habla con Papá Noel por chat: un mensaje mágico para tu peque',
    lead: 'Tu hijo o tu hija abre un enlace privado en su móvil o tablet y encuentra a Papá Noel esperándole: lo saluda por su nombre, le cuenta cómo va el taller del Polo Norte y le contesta en el momento. Tú decides qué le dice y cuándo. Sin descargar nada.',
    who: 'Papá Noel',
    steps: STEPS('Papá Noel'),
    chat: [
      { from: 'personaje', text: '¡Jo, jo, jo! Hola, Lucía. Soy Papá Noel y acabo de recibir tu mensaje en el Polo Norte. Los elfos están a tope con el taller. ¿Qué tal te has portado este mes?' },
      { from: 'ninio', text: '¡Muy bien! He ayudado a mamá a poner la mesa.' },
      { from: 'personaje', text: '¡Eso me hace muy feliz! Lo apunto ahora mismo en la lista de los niños que se portan bien.' },
    ],
    ideas: [
      { situation: 'Para que se porte bien', text: '[Nombre], los renos me han contado que esta semana has recogido tus juguetes sin que te lo pidieran. ¡Eso vale muchas estrellas!' },
      { situation: 'Para que se lave los dientes', text: 'Mis elfos dicen que los dientes que brillan por la noche iluminan mejor mi trineo. ¿Te los has cepillado hoy, [Nombre]?' },
      { situation: 'Para su carta de deseos', text: 'Cuéntame, [Nombre]: ¿qué tres cosas pondrías en tu carta? Las apunto en mi libreta dorada.' },
      { situation: 'Para Nochebuena', text: 'Esta noche paso por tu ciudad. Deja un poquito de leche y una galleta y... ¡no te quedes despierto mucho rato!' },
    ],
    extra: {
      title: 'Cuándo escribe Papá Noel',
      text: 'Puedes abrir el portal en cuanto empiece diciembre y dejar que Papá Noel acompañe a tu peque hasta Nochebuena: un primer saludo, noticias del taller, preguntas sobre cómo se ha portado y, si quieres, una pantalla sorpresa para la mañana de Navidad.',
    },
    faq: [
      { q: '¿Cómo puedo hablar con Papá Noel por chat?', a: 'Crea el portal de tu peque en un minuto, elige a Papá Noel y dale su enlace privado. Papá Noel le saluda por su nombre y mantenéis la conversación en tiempo real, desde cada móvil.' },
      { q: '¿Es gratis el chat con Papá Noel?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  'reyes-magos': {
    id: 'reyes-magos',
    path: '/chat-reyes-magos',
    characterId: 'melchor',
    short: 'Reyes Magos',
    title: 'Escribe a los Reyes Magos online · Chat',
    description: 'Un chat privado con Melchor, Gaspar o Baltasar: escriben a tu peque por su nombre, le preguntan por su carta y le hablan la víspera de Reyes. Gratis por ahora.',
    h1: 'Escribe a los Reyes Magos online: chat con Melchor, Gaspar y Baltasar',
    lead: 'Elige al Rey que más ilusión le haga a tu peque: Melchor, Gaspar o Baltasar. Él le saluda por su nombre desde Oriente, le pregunta por su carta y le habla la víspera de Reyes, en una conversación privada y en tiempo real. Tú decides qué le dice y cuándo.',
    who: 'el Rey Mago',
    steps: STEPS('el Rey Mago que elijas'),
    chat: [
      { from: 'personaje', text: 'Querido Mateo, soy Melchor. Mis camellos y yo hemos recibido tu carta en Oriente. Cuéntame, ¿qué tal te has portado?' },
      { from: 'ninio', text: 'Bien. ¿Os va a dar tiempo a llegar a mi casa?' },
      { from: 'personaje', text: 'Los camellos son muy rápidos y las estrellas nos guían. Deja los zapatos preparados y un poco de agua para ellos.' },
    ],
    ideas: [
      { situation: 'Para su carta a los Reyes', text: '[Nombre], tu carta ha llegado a Oriente. Cuéntame cuál es el regalo que más ilusión te haría y por qué.' },
      { situation: 'Para que se porte bien', text: 'Los Reyes lo vemos todo desde las estrellas, [Nombre]. Me han dicho que últimamente ayudas más en casa. ¡Sigue así!' },
      { situation: 'Para la víspera de Reyes', text: 'Estamos preparando los camellos, [Nombre]. Esta noche dejad los zapatos listos y un poco de agua para ellos.' },
      { situation: 'Para la mañana de Reyes', text: '¡Buenos días, [Nombre]! Hemos pasado por tu casa mientras dormías. ¿Has mirado ya junto a tus zapatos?' },
    ],
    extra: {
      title: 'Melchor, Gaspar o Baltasar',
      text: 'Cada Rey tiene su propio portal, así que puedes elegir al favorito de tu peque o abrir uno por Rey. Funciona durante toda la época de Reyes, hasta pasadas las fiestas.',
    },
    faq: [
      { q: '¿Cómo se escribe a los Reyes Magos online?', a: 'Crea el portal de tu peque, elige a Melchor, Gaspar o Baltasar y dale el enlace privado. El Rey le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Puedo elegir a un Rey en concreto?', a: 'Sí. Puedes elegir a Melchor, a Gaspar o a Baltasar para tu peque.' },
      { q: '¿Es gratis el chat con los Reyes Magos?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  'ratoncito-perez': {
    id: 'ratoncito-perez',
    path: '/chat-ratoncito-perez',
    characterId: 'raton_perez',
    short: 'Ratoncito Pérez',
    title: 'Chat con el Ratoncito Pérez online',
    description: 'Cuando a tu peque se le cae un diente, el Ratoncito Pérez le escribe por su nombre en un chat privado. Mensajes para la primera visita y la mañana después.',
    h1: 'Habla con el Ratoncito Pérez: un chat para cuando se cae un diente',
    lead: 'Un diente que se mueve es el mejor momento para que el Ratoncito Pérez aparezca. Tu peque abre su enlace privado, el Ratoncito le saluda por su nombre desde su casita y le cuenta qué hace con los dientes. Sirve todo el año, cada vez que se caiga uno.',
    who: 'el Ratoncito Pérez',
    steps: STEPS('el Ratoncito Pérez'),
    chat: [
      { from: 'personaje', text: '¡Hola, Sofía! Soy el Ratoncito Pérez. Me han dicho que se te mueve un diente. ¡Qué emoción! ¿Está ya muy flojito?' },
      { from: 'ninio', text: 'Sí, ya casi se cae.' },
      { from: 'personaje', text: 'Cuando se caiga, déjalo bajo tu almohada. Esa noche iré a recogerlo con mucho cuidado.' },
    ],
    ideas: [
      { situation: 'Antes de que se caiga', text: 'Me han dicho que se te mueve un diente, [Nombre]. ¡Qué ganas tengo de conocerlo! Cuando se caiga, déjalo bajo tu almohada.' },
      { situation: 'Para que se lave los dientes', text: 'Los dientes limpios son los que más me gustan, [Nombre]. Los que brillan los guardo en mi colección especial.' },
      { situation: 'La noche de la visita', text: 'Esta noche he pasado por tu casa de puntillas, [Nombre]. He cogido tu diente y te he dejado una sorpresa. ¡Mira bajo la almohada!' },
      { situation: 'Para contarle qué hace con los dientes', text: 'Con los dientes como el tuyo construyo mi casita, [Nombre]. Es el mejor material que existe. ¡Gracias por tu diente!' },
    ],
    extra: {
      title: 'Todo el año, cada diente',
      text: 'El Ratoncito Pérez no es solo de Navidad: puedes abrir un portal cada vez que a tu peque se le caiga un diente. Le acompaña antes de que se caiga, la noche de la visita y la mañana siguiente, cuando encuentra su sorpresa.',
    },
    faq: [
      { q: '¿Cómo puedo hablar con el Ratoncito Pérez?', a: 'Crea el portal de tu peque, elige al Ratoncito Pérez y dale su enlace privado. El Ratoncito le escribe por su nombre y le contesta en el chat.' },
      { q: '¿Cuándo es buen momento para empezar?', a: 'Cuando el diente ya se mueve, para que el Ratoncito le prepare la visita. También puedes abrir el portal la misma noche que se caiga.' },
      { q: '¿Es gratis el chat con el Ratoncito Pérez?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  'elfo-navidad': {
    id: 'elfo-navidad',
    path: '/chat-elfo-navidad',
    characterId: 'duende_chispa',
    short: 'Elfo de Navidad',
    title: 'Chat con el elfo travieso de Navidad',
    description: 'Chispa, el elfo travieso, escribe a tu peque cada mañana: dónde se escondió, qué travesura hizo y qué pasó por la noche. Un chat privado y gratis por ahora.',
    h1: 'Chat con el elfo travieso de Navidad: mensajes y travesuras cada mañana',
    lead: 'Chispa, el elfo travieso, llega a casa en diciembre y escribe a tu peque por su nombre: dónde se escondió, qué travesura hizo anoche y qué ha visto desde la estantería. Puedes ponerle el nombre que quieras. Tú decides qué cuenta y cuándo.',
    who: 'el elfo',
    steps: STEPS('el elfo'),
    chat: [
      { from: 'personaje', text: '¡Buenos días, Lucas! Soy Chispa. Anoche, mientras dormías, me colé en la cocina y... ¡no te lo vas a creer! ¿Adivinas dónde me he escondido hoy?' },
      { from: 'ninio', text: '¿En la nevera?' },
      { from: 'personaje', text: '¡Casi! Pista: hace mucho frío, pero no es ahí. Ve a buscarme y cuéntame qué has encontrado.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: '¡Hola, [Nombre]! Soy Chispa y acabo de llegar del Polo Norte. Mañana me esconderé por la casa: ¿te atreves a buscarme?' },
      { situation: 'Una travesura de la noche', text: '¡Anoche me divertí muchísimo, [Nombre]! Me columpié de la lámpara y me comí una galleta. ¿Lo has visto?' },
      { situation: 'Para que se porte bien', text: 'Esta noche tengo que contarle a Papá Noel cómo te has portado, [Nombre]. ¡Voy a decirle cosas buenísimas!' },
      { situation: 'Despedida del día', text: 'Me voy a dormir un ratito, [Nombre]. Mañana seguro que me escondo en un sitio nuevo. ¡Hasta mañana!' },
    ],
    extra: {
      title: 'Una travesura nueva cada día',
      text: 'El elfo es el personaje que más se disfruta día a día: un saludo al llegar, la travesura de cada noche, el escondite de cada mañana y una despedida. Puedes escribir cuando quieras o programar los mensajes para que lleguen a primera hora.',
    },
    faq: [
      { q: '¿Cómo funciona el chat con el elfo de Navidad?', a: 'Creas el portal de tu peque, eliges al elfo y le das su enlace privado. El elfo le escribe por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Puedo ponerle nombre al elfo?', a: 'Sí. Por defecto se llama Chispa, pero puedes ponerle el nombre que tu peque prefiera.' },
      { q: '¿Es gratis el chat con el elfo?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
};

export const LANDING_ORDER: LandingId[] = ['papa-noel', 'reyes-magos', 'ratoncito-perez', 'elfo-navidad'];
