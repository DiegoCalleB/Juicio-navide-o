import { TRIAL_DAYS } from '@/lib/billing';
import { ITFR_LANDINGS } from '@/lib/seoLandingsItFr';
import type { Faq } from '@/lib/seo';

export type LandingId = 'papa-noel' | 'reyes-magos' | 'ratoncito-perez' | 'elfo-navidad' | 'olentzero' | 'tio-de-nadal' | 'apalpador' | 'befana' | 'saint-nicolas';

export interface Idea { situation: string; text: string }
export type LandingLang = 'es' | 'it' | 'fr';

/** Textos fijos de la plantilla de landing, por idioma. */
export interface LandingUi {
  homeLabel: string; crumbsAria: string; ctaTop: string; ctaBottom: string;
  freeLine: (payments: boolean) => string;
  stepsTitle: string; chatTitle: string; ideasTitle: string; ideasHint: string; copy: string; copied: string;
  faqTitle: string; moreTitle: string; footer: [string, string][]; moreLinks?: [string, string];
}

export const UI: Record<LandingLang, LandingUi> = {
  es: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Migas de pan', ctaTop: 'Abre su portal mágico', ctaBottom: 'Crear el portal de mi peque',
    freeLine: (p) => `${p ? 'Prueba gratis · sin tarjeta' : 'Gratis por ahora'} · privado · sin descargar nada`,
    stepsTitle: 'Cómo funciona en 3 pasos', chatTitle: 'Así puede ser la conversación', ideasTitle: 'Ideas de mensajes mágicos',
    ideasHint: 'Cambia [Nombre] por el de tu peque y cópialos tal cual.', copy: 'Copiar mensaje', copied: '¡Copiado!',
    faqTitle: 'Preguntas frecuentes', moreTitle: 'Más personajes mágicos',
    footer: [['/', 'Inicio'], ['/diario-de-chispa', 'Diario de Chispa'], ['/terminos', 'Condiciones de uso']],
    moreLinks: ['/privacidad', '/prueba'],
  },
  it: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Percorso', ctaTop: 'Apra il suo portale magico', ctaBottom: 'Crei il portale di mio figlio',
    freeLine: (p) => `${p ? 'Prova gratis · senza carta' : 'Gratis per ora'} · privato · niente da scaricare`,
    stepsTitle: 'Come funziona in 3 passi', chatTitle: 'Così può essere la conversazione', ideasTitle: 'Idee di messaggi magici',
    ideasHint: 'Sostituisca [Nome] con quello di suo figlio e li copi così come sono.', copy: 'Copia il messaggio', copied: 'Copiato!',
    faqTitle: 'Domande frequenti', moreTitle: 'Altre pagine',
    footer: [['/it', 'Home'], ['/it/privacy', 'Privacy'], ['/it/termini', 'Condizioni d’uso']],
  },
  fr: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Fil d’Ariane', ctaTop: 'Ouvrir son portail magique', ctaBottom: 'Créer le portail de mon enfant',
    freeLine: (p) => `${p ? 'Essai gratuit · sans carte' : 'Gratuit pour le moment'} · privé · rien à télécharger`,
    stepsTitle: 'Comment ça marche en 3 étapes', chatTitle: 'Voici à quoi peut ressembler la discussion', ideasTitle: 'Idées de messages magiques',
    ideasHint: 'Remplacez [Prénom] par celui de votre enfant et copiez-les tels quels.', copy: 'Copier le message', copied: 'Copié !',
    faqTitle: 'Questions fréquentes', moreTitle: 'Autres pages',
    footer: [['/fr', 'Accueil'], ['/fr/confidentialite', 'Confidentialité'], ['/fr/conditions', 'Conditions d’utilisation']],
  },
};

export interface Landing {
  id: LandingId;
  /** Idioma de la página (por defecto español). */
  lang?: LandingLang;
  /** Dónde lleva el botón (por defecto /crear con el personaje). */
  ctaHref?: string;
  /** Si tiene valor, se pintan solo estos enlaces cruzados (ids); por defecto, todas las landings en español. */
  related?: LandingId[];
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
  olentzero: {
    id: 'olentzero',
    path: '/chat-olentzero',
    characterId: 'olentzero',
    short: 'Olentzero',
    title: 'Chat con Olentzero online para niños',
    description: 'Olentzero, el carbonero que baja del monte en Nochebuena, escribe a tu peque por su nombre en un chat privado, en castellano o en euskera. Gratis por ahora.',
    h1: 'Habla con Olentzero por chat: el carbonero que baja del monte en Nochebuena',
    lead: 'En el País Vasco y Navarra, Olentzero baja del monte en Nochebuena con un saco de regalos. Con este chat privado, tu peque abre su enlace y lo encuentra esperándole: lo saluda por su nombre, le cuenta cosas del monte y le contesta en el momento, en castellano o en euskera. Tú decides qué le dice y cuándo.',
    who: 'Olentzero',
    steps: STEPS('Olentzero'),
    chat: [
      { from: 'personaje', text: '¡Hola, Ane! Soy Olentzero, el carbonero. Estoy en el monte preparando el carbón y los regalos para Nochebuena. ¿Cómo te has portado este año?' },
      { from: 'ninio', text: '¡Muy bien! ¿Vendrás a mi casa?' },
      { from: 'personaje', text: 'Claro que sí. Bajaré del monte cuando se haga de noche. Deja la ventana cerrada para que no se cuele el frío.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: '¡Hola, [Nombre]! Soy Olentzero, el carbonero. Bajo del monte en Nochebuena y quería saludarte antes de ponerme en camino.' },
      { situation: 'Para que se porte bien', text: 'En el monte me han contado que has ayudado en casa, [Nombre]. A un carbonero eso le llena de alegría.' },
      { situation: 'Para Nochebuena', text: 'Esta noche bajo del monte con mi saco, [Nombre]. ¡Duerme bien, que los regalos llegan mientras sueñas!' },
      { situation: 'La mañana de Navidad', text: '¡Feliz Navidad, [Nombre]! Anoche pasé por tu casa y dejé algo para ti. ¿Has mirado ya?' },
    ],
    extra: {
      title: 'Una tradición de aquí, en tu idioma',
      text: 'Olentzero es un personaje muy querido en el País Vasco y Navarra. Al crear el portal puedes elegir que le hable a tu peque en castellano o en euskera. El portal sigue abierto durante toda la época navideña.',
    },
    faq: [
      { q: '¿Cómo se habla con Olentzero por chat?', a: 'Crea el portal de tu peque, elige a Olentzero y dale su enlace privado. Olentzero le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Puede escribirle en euskera?', a: 'Sí. Al crear el portal puedes elegir entre castellano y euskera.' },
      { q: '¿Es gratis el chat con Olentzero?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  'tio-de-nadal': {
    id: 'tio-de-nadal',
    path: '/chat-tio-de-nadal',
    characterId: 'tio_nadal',
    short: 'Tió de Nadal',
    title: 'Chat con el Tió de Nadal online',
    description: 'El Tió de Nadal escribe a tu peque por su nombre: le pide que lo cuide, le habla de la mantita y de la canción. Chat privado, en castellano o catalán. Gratis por ahora.',
    h1: 'Habla con el Tió de Nadal por chat: el tronco que caga regalos',
    lead: 'Cuando llega diciembre, el Tió de Nadal necesita cariño: comida, una mantita y, el día de Navidad, la canción de siempre. Con este chat privado, tu peque abre su enlace y el Tió le escribe por su nombre, en castellano o en catalán. Tú decides qué le dice y cuándo.',
    who: 'el Tió de Nadal',
    steps: STEPS('el Tió de Nadal'),
    chat: [
      { from: 'personaje', text: '¡Hola, Pau! Soy el Tió de Nadal. Llevo un rato con la tripa vacía... ¿Me darías un poquito de comer?' },
      { from: 'ninio', text: '¡Claro! ¿Qué quieres?' },
      { from: 'personaje', text: 'Unas migas de pan y unas mondas de mandarina me encantan. Y tápame con una mantita, que hace mucho frío.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: '¡Hola, [Nombre]! Soy el Tió de Nadal y acabo de llegar a tu casa. ¿Me ayudas a cuidarme estos días?' },
      { situation: 'Hora de comer', text: 'Tengo mucha hambre, [Nombre]. ¿Me dejas un poquito de pan, mandarina o turrón en mi plato?' },
      { situation: 'La mantita', text: 'Esta noche hace mucho frío, [Nombre]. ¿Podrías taparme con una mantita para que no me resfríe?' },
      { situation: 'La canción', text: '¡Ya es Navidad, [Nombre]! Cantad conmigo la canción y dadme golpecitos con el palo. ¡Veréis qué sorpresas!' },
    ],
    extra: {
      title: 'Una tradición catalana para cuidar y cantar',
      text: 'El Tió de Nadal es una tradición de Cataluña: se le da de comer, se le tapa con una manta y, en Navidad, se le canta para que deje los regalos. Al crear el portal puedes elegir que le hable a tu peque en castellano o en catalán.',
    },
    faq: [
      { q: '¿Cómo se habla con el Tió de Nadal por chat?', a: 'Crea el portal de tu peque, elige al Tió de Nadal y dale su enlace privado. El Tió le escribe por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Puede escribirle en catalán?', a: 'Sí. Al crear el portal puedes elegir entre castellano y catalán.' },
      { q: '¿Es gratis el chat con el Tió de Nadal?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  apalpador: {
    id: 'apalpador',
    path: '/chat-apalpador',
    characterId: 'apalpador',
    short: 'Apalpador',
    title: 'Chat con el Apalpador online para niños',
    description: 'El Apalpador, el gigante gallego de las castañas, escribe a tu peque por su nombre: le habla de la montaña, de comer bien y de su visita de Nochebuena. Chat privado. Gratis por ahora.',
    h1: 'Habla con el Apalpador por chat: el gigante que reparte castañas',
    lead: 'En Galicia, cuando llega Nochebuena, el Apalpador baja de la montaña con un saco de castañas y toca la barriguita de los niños para saber si han comido bien. Con este chat privado, tu peque abre su enlace y el Apalpador le saluda por su nombre y le cuenta cómo va su camino. Tú decides qué le dice y cuándo.',
    who: 'el Apalpador',
    steps: STEPS('el Apalpador'),
    chat: [
      { from: 'personaje', text: '¡Bo Nadal, Noa! Soy el Apalpador. Estoy en la montaña asando castañas para bajar a tu aldea en Nochebuena. ¿Has cenado bien hoy?' },
      { from: 'ninio', text: '¡Sí! Me he comido todo el puré.' },
      { from: 'personaje', text: '¡Eso me gusta mucho! Los niños que comen bien crecen fuertes. Esa noche te dejaré unas castañas en la puerta.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: '¡Bo Nadal, [Nombre]! Soy el Apalpador, el gigante de la montaña. Bajo a las aldeas en Nochebuena y quería saludarte antes de ponerme en camino.' },
      { situation: 'Para que coma bien', text: 'Dicen en la montaña que [Nombre] se está comiendo toda la cena. ¡A un gigante eso le llena de alegría!' },
      { situation: 'Para Nochebuena', text: 'Esta noche bajo de la montaña con mi saco de castañas, [Nombre]. ¡Duerme bien, que paso a verte mientras sueñas!' },
      { situation: 'La mañana de Navidad', text: '¡Feliz Navidad, [Nombre]! Anoche pasé por tu casa y te dejé castañas para que nunca pases hambre. ¿Las has encontrado ya?' },
    ],
    extra: {
      title: 'Una tradición gallega, hecha de castañas',
      text: 'El Apalpador es un personaje muy querido en Galicia, sobre todo en las montañas de O Courel y sus alrededores. En Nochebuena baja a las aldeas, toca la barriguita de los niños para ver si han comido bien y les deja castañas para que nunca pasen hambre. El portal sigue abierto durante toda la época navideña.',
    },
    faq: [
      { q: '¿Cómo se habla con el Apalpador por chat?', a: 'Crea el portal de tu peque, elige al Apalpador y dale su enlace privado. El Apalpador le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Quién es el Apalpador?', a: 'Un gigante bonachón de las montañas de Galicia que en Nochebuena baja a las aldeas con un saco de castañas y toca la barriga de los niños para comprobar que han comido bien.' },
      { q: '¿Es gratis el chat con el Apalpador?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  ...ITFR_LANDINGS,
};

/** Landings en español, en el orden en que se enlazan entre sí. */
export const LANDING_ORDER: LandingId[] = ['papa-noel', 'reyes-magos', 'ratoncito-perez', 'elfo-navidad', 'olentzero', 'tio-de-nadal', 'apalpador'];

export const freeAnswerLang = (lang: LandingLang, payments: boolean) =>
  lang === 'it'
    ? payments ? `Può provarlo ${TRIAL_DAYS} giorni gratis, senza carta.` : 'Per ora sì, e non serve la carta. Se un giorno cambierà, lo diremo chiaramente prima di addebitare qualsiasi cosa.'
    : lang === 'fr'
      ? payments ? `Vous pouvez l’essayer ${TRIAL_DAYS} jours gratuitement, sans carte.` : 'Pour le moment, oui, et sans carte bancaire. Si cela change, nous le dirons clairement avant tout paiement.'
      : freeAnswer(payments);
