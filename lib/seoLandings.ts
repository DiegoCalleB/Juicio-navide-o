import { TRIAL_DAYS } from '@/lib/billing';
import { ITFR_LANDINGS } from '@/lib/seoLandingsItFr';
import { CAEU_LANDINGS } from '@/lib/seoLandingsCaEu';
import { MORE_LANDINGS, type MoreLandingId } from '@/lib/seoLandingsMore';
import type { Faq } from '@/lib/seo';

export type LandingId = 'papa-noel' | 'reyes-magos' | 'rey-melchor' | 'rey-gaspar' | 'rey-baltasar' | 'ratoncito-perez' | 'elfo-navidad' | 'olentzero' | 'tio-de-nadal' | 'apalpador' | 'befana' | 'saint-nicolas' | 'tio-de-nadal-ca' | 'olentzero-eu' | MoreLandingId;

export interface Idea { situation: string; text: string }
export type LandingLang = 'es' | 'it' | 'fr' | 'en' | 'ca' | 'eu';

/** Textos fijos de la plantilla de landing, por idioma. */
export interface LandingUi {
  homeLabel: string; crumbsAria: string; ctaTop: string; ctaBottom: string;
  freeLine: (payments: boolean) => string;
  stepsTitle: string; chatTitle: string; ideasTitle: string; ideasHint: string; copy: string; copied: string;
  cdUnits: [string, string, string, string]; cdToday: string;
  faqTitle: string; moreTitle: string; footer: [string, string][]; moreLinks?: [string, string];
}

export const UI: Record<LandingLang, LandingUi> = {
  es: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Migas de pan', ctaTop: 'Abre su portal mágico', ctaBottom: 'Crear el portal de mi peque',
    freeLine: (p) => `${p ? 'Prueba gratis · sin tarjeta' : 'Gratis por ahora'} · privado · sin descargar nada`,
    stepsTitle: 'Cómo funciona en 3 pasos', chatTitle: 'Así puede ser la conversación', ideasTitle: 'Ideas de mensajes mágicos',
    ideasHint: 'Cambia [Nombre] por el de tu peque y cópialos tal cual.', copy: 'Copiar mensaje', copied: '¡Copiado!',
    cdUnits: ['días', 'horas', 'min', 'seg'], cdToday: '¡Es hoy!',
    faqTitle: 'Preguntas frecuentes', moreTitle: 'Más personajes mágicos',
    footer: [['/', 'Inicio'], ['/diario-de-chispa', 'Diario del elfo travieso'], ['/terminos', 'Condiciones de uso']],
    moreLinks: ['/privacidad', '/prueba'],
  },
  en: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Breadcrumb', ctaTop: 'Open their magic portal', ctaBottom: 'Create the portal for my child',
    freeLine: (p) => `${p ? 'Free trial · no card' : 'Free for now'} · private · nothing to download`,
    stepsTitle: 'How it works in 3 steps', chatTitle: 'This is what the conversation can look like', ideasTitle: 'Magic message ideas',
    ideasHint: 'Replace [Name] with your child’s name and copy them as they are.', copy: 'Copy message', copied: 'Copied!',
    cdUnits: ['days', 'hours', 'min', 'sec'], cdToday: 'It’s today!',
    faqTitle: 'Frequently asked questions', moreTitle: 'Other pages',
    footer: [['/en', 'Home'], ['/en/privacy', 'Privacy'], ['/en/terms', 'Terms of use']],
  },
  it: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Percorso', ctaTop: 'Apra il suo portale magico', ctaBottom: 'Crei il portale di mio figlio',
    freeLine: (p) => `${p ? 'Prova gratis · senza carta' : 'Gratis per ora'} · privato · niente da scaricare`,
    stepsTitle: 'Come funziona in 3 passi', chatTitle: 'Così può essere la conversazione', ideasTitle: 'Idee di messaggi magici',
    ideasHint: 'Sostituisca [Nome] con quello di suo figlio e li copi così come sono.', copy: 'Copia il messaggio', copied: 'Copiato!',
    cdUnits: ['giorni', 'ore', 'min', 'sec'], cdToday: 'È oggi!',
    faqTitle: 'Domande frequenti', moreTitle: 'Altre pagine',
    footer: [['/it', 'Home'], ['/it/privacy', 'Privacy'], ['/it/termini', 'Condizioni d’uso']],
  },
  fr: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Fil d’Ariane', ctaTop: 'Ouvrir son portail magique', ctaBottom: 'Créer le portail de mon enfant',
    freeLine: (p) => `${p ? 'Essai gratuit · sans carte' : 'Gratuit pour le moment'} · privé · rien à télécharger`,
    stepsTitle: 'Comment ça marche en 3 étapes', chatTitle: 'Voici à quoi peut ressembler la discussion', ideasTitle: 'Idées de messages magiques',
    ideasHint: 'Remplacez [Prénom] par celui de votre enfant et copiez-les tels quels.', copy: 'Copier le message', copied: 'Copié !',
    cdUnits: ['jours', 'heures', 'min', 'sec'], cdToday: 'C’est aujourd’hui !',
    faqTitle: 'Questions fréquentes', moreTitle: 'Autres pages',
    footer: [['/fr', 'Accueil'], ['/fr/confidentialite', 'Confidentialité'], ['/fr/conditions', 'Conditions d’utilisation']],
  },
  ca: {
    cdUnits: ['dies', 'hores', 'min', 'seg'], cdToday: 'És avui!',
    homeLabel: 'Línea Mágica', crumbsAria: 'Camí', ctaTop: 'Obre el seu portal màgic', ctaBottom: 'Crea el portal del meu fill o filla',
    freeLine: (p) => `${p ? 'Prova gratis · sense targeta' : 'Gratis de moment'} · privat · sense descarregar res`,
    stepsTitle: 'Com funciona en 3 passos', chatTitle: 'Així pot ser la conversa', ideasTitle: 'Idees de missatges màgics',
    ideasHint: 'Canvia [Nom] pel del teu fill o filla i copia’ls tal qual.', copy: 'Copia el missatge', copied: 'Copiat!',
    faqTitle: 'Preguntes freqüents', moreTitle: 'Més pàgines',
    footer: [['/', 'Inici'], ['/privacidad', 'Privadesa (en castellà)'], ['/terminos', 'Condicions d’ús (en castellà)']],
  },
  eu: {
    cdUnits: ['egun', 'ordu', 'min', 'seg'], cdToday: 'Gaur da!',
    homeLabel: 'Línea Mágica', crumbsAria: 'Bidea', ctaTop: 'Ireki bere ate magikoa', ctaBottom: 'Sortu nire seme-alabaren atea',
    freeLine: (p) => `${p ? 'Probatu doan · txartelik gabe' : 'Oraingoz doan'} · pribatua · ezer deskargatu gabe`,
    stepsTitle: 'Nola dabilen 3 urratsetan', chatTitle: 'Horrelakoa izan daiteke elkarrizketa', ideasTitle: 'Mezu magikoen ideiak',
    ideasHint: 'Aldatu [Izena] zure seme-alabarenarekin eta kopiatu bere horretan.', copy: 'Kopiatu mezua', copied: 'Kopiatuta!',
    faqTitle: 'Maiz egiten diren galderak', moreTitle: 'Orri gehiago',
    footer: [['/', 'Hasiera'], ['/privacidad', 'Pribatutasuna (gaztelaniaz)'], ['/terminos', 'Erabilera-baldintzak (gaztelaniaz)']],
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
  /** Enlaces extra a contenido relacionado, tras el texto útil. */
  links?: { href: string; label: string }[];
  /** Cuenta atrás hasta la fecha en que llega el personaje (se repite cada año). Sin ella, no se pinta (p. ej. el Ratoncito, que no tiene fecha). */
  countdown?: { title: string; dateText: string; month: number; day: number };
  /** La historia que hay detrás del personaje (origen de la tradición). Opcional. */
  story?: { title: string; paragraphs: string[] };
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
    countdown: { title: 'Papá Noel llega en…', dateText: 'Nochebuena · 24 de diciembre', month: 12, day: 24 },
    story: {
      title: 'La historia de Papá Noel',
      paragraphs: [
        'Todo empezó con un obispo del siglo IV: san Nicolás de Mira, en lo que hoy es Turquía. Se cuenta que ayudaba en secreto a las familias con menos suerte, dejando monedas por las noches para que nadie supiera quién había sido.',
        'Siglos después, los holandeses lo llamaban Sinterklaas y lo llevaron a Nueva York, donde acabó convertido en Santa Claus. Un famoso poema de 1823 le puso un trineo y ocho renos voladores, y los dibujos del siglo XIX le dieron su barba blanca, su traje rojo y su casa en el Polo Norte.',
        'Hoy es Papá Noel: un abuelo risueño al que cada familia imagina a su manera, y que siempre tiene tiempo para leer las cartas de los niños.',
      ],
    },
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
    characterId: 'reyes_magos',
    short: 'Reyes Magos',
    title: 'Escribe a los Reyes Magos online · Chat',
    description: 'Un chat privado con los tres Reyes Magos a la vez, o con Melchor, Gaspar o Baltasar por separado: escriben a tu peque por su nombre, le preguntan por su carta y le hablan la víspera de Reyes. Gratis por ahora.',
    h1: 'Escribe a los Reyes Magos online: chat con Melchor, Gaspar y Baltasar',
    lead: 'Elige a los tres Reyes juntos o al Rey que más ilusión le haga a tu peque: Melchor, Gaspar o Baltasar. Le saludan por su nombre desde Oriente, le pregunta por su carta y le habla la víspera de Reyes, en una conversación privada y en tiempo real. Tú decides qué le dice y cuándo.',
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
    countdown: { title: 'Los Reyes Magos llegan en…', dateText: 'Noche de Reyes · 5 de enero', month: 1, day: 5 },
    story: {
      title: 'La historia de los Reyes Magos',
      paragraphs: [
        'El Evangelio de Mateo cuenta que unos magos de Oriente siguieron una estrella hasta Belén para llevar regalos al niño Jesús: oro, incienso y mirra. No dice cuántos eran ni cómo se llamaban.',
        'Con los siglos, la tradición fue dándoles forma: tres, por los tres regalos; reyes; y con los nombres que conocemos hoy, Melchor, Gaspar y Baltasar. En España la fiesta se hizo tan querida que la noche del 5 de enero es la más esperada por los niños.',
        'Las cabalgatas, con sus carrozas y sus caramelos, vienen de esa misma costumbre: recibir en la calle a los Reyes que llegan de Oriente, siguiendo la estrella, para dejar los regalos mientras todos duermen.',
      ],
    },
    extra: {
      title: 'Melchor, Gaspar o Baltasar',
      text: 'Puedes abrir un portal con los tres Reyes a la vez, que hablan siempre en plural, o elegir al favorito de tu peque: cada Rey tiene su propio portal y su propia página. Funciona durante toda la época de Reyes, hasta pasadas las fiestas.',
    },
    faq: [
      { q: '¿Cómo se escribe a los Reyes Magos online?', a: 'Crea el portal de tu peque, elige a Melchor, Gaspar o Baltasar y dale el enlace privado. El Rey le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Puedo elegir a un Rey en concreto?', a: 'Sí. Puedes elegir a Melchor, a Gaspar o a Baltasar, o bien a los tres Reyes juntos en la misma conversación.' },
      { q: '¿Es gratis el chat con los Reyes Magos?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  'rey-melchor': {
    id: 'rey-melchor',
    path: '/chat-rey-melchor',
    characterId: 'melchor',
    short: 'Rey Melchor',
    title: 'Chat con el Rey Melchor online para niños',
    description: 'El Rey Mago Melchor escribe a tu peque por su nombre: le habla de el oro, de su carta y de la noche de Reyes. Chat privado. Gratis por ahora.',
    h1: 'Habla con el Rey Melchor por chat: un mensaje mágico desde Oriente',
    lead: 'Tu peque abre un enlace privado en su móvil o tablet y encuentra al Rey Melchor esperándole: le saluda por su nombre, le cuenta cómo va el viaje con sus camellos y le contesta en el momento. Tú decides qué le dice y cuándo. Sin descargar nada.',
    who: 'el Rey Melchor',
    steps: STEPS('el Rey Melchor'),
    chat: [
      { from: 'personaje', text: 'Querido Mateo, soy Melchor. He cogido un poquito de oro del cofre para ti. Cuéntame, ¿qué tal te has portado?' },
      { from: 'ninio', text: '¡Muy bien! ¿Llegaréis a mi casa?' },
      { from: 'personaje', text: 'Los camellos son muy rápidos y la estrella nos guía. Deja los zapatos preparados y un poco de agua para ellos.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: 'Querido [Nombre], soy Melchor y vengo de muy lejos siguiendo la estrella. Quería saludarte antes de la noche de Reyes.' },
      { situation: 'Para su carta', text: '[Nombre], tu carta ha llegado a Oriente. Cuéntame cuál es el regalo que más ilusión te haría y por qué.' },
      { situation: 'Víspera de Reyes', text: 'Esta noche los camellos y yo pasamos por tu casa, [Nombre]. Deja los zapatos preparados y acuéstate pronto.' },
      { situation: 'La mañana de Reyes', text: '¡Buenos días, [Nombre]! Pasé por tu casa mientras dormías. ¿Has mirado ya junto a tus zapatos?' },
    ],
    countdown: { title: 'El Rey Melchor llega en…', dateText: 'Noche de Reyes · 5 de enero', month: 1, day: 5 },
    story: {
      title: 'La historia del Rey Melchor',
      paragraphs: ['Según la tradición, Melchor es el más anciano de los tres Reyes: un sabio de barba blanca y larga que viene de Europa. Su nombre se suele explicar como «mi rey es luz».', 'Su regalo es el oro, el tesoro de los reyes: con él quiso decir al niño Jesús que lo reconocía como rey.', 'Por eso en las cabalgatas Melchor suele ir en el primer lugar, con su capa blanca y su corona dorada, y es el que reparte más cariño y más caramelos.'],
    },
    extra: {
      title: 'Melchor, el Rey del oro',
      text: 'El Rey Melchor tiene su propio portal: puedes abrirlo solo con él o añadir también a los otros dos Reyes. Funciona durante toda la época de Reyes, hasta pasadas las fiestas.',
    },
    faq: [
      { q: '¿Cómo se habla con el Rey Melchor por chat?', a: 'Crea el portal de tu peque, elige al Rey Melchor y dale su enlace privado. El Rey le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Quién es el Rey Melchor?', a: 'Según la tradición, el más anciano de los Reyes Magos, de barba blanca, que lleva oro como regalo.' },
      { q: '¿Es gratis el chat con el Rey Melchor?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  'rey-gaspar': {
    id: 'rey-gaspar',
    path: '/chat-rey-gaspar',
    characterId: 'gaspar',
    short: 'Rey Gaspar',
    title: 'Chat con el Rey Gaspar online para niños',
    description: 'El Rey Mago Gaspar escribe a tu peque por su nombre: le habla de el incienso, de su carta y de la noche de Reyes. Chat privado. Gratis por ahora.',
    h1: 'Habla con el Rey Gaspar por chat: un mensaje mágico desde Oriente',
    lead: 'Tu peque abre un enlace privado en su móvil o tablet y encuentra al Rey Gaspar esperándole: le saluda por su nombre, le cuenta cómo va el viaje con sus camellos y le contesta en el momento. Tú decides qué le dice y cuándo. Sin descargar nada.',
    who: 'el Rey Gaspar',
    steps: STEPS('el Rey Gaspar'),
    chat: [
      { from: 'personaje', text: 'Querido Mateo, soy Gaspar. He guardado para ti un poquito de incienso con olor a estrellas. Cuéntame, ¿qué tal te has portado?' },
      { from: 'ninio', text: '¡Muy bien! ¿Cuándo llegáis?' },
      { from: 'personaje', text: 'El cinco de enero por la noche, cuando todos duermen. Deja los zapatos preparados y un poco de agua para los camellos.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: 'Querido [Nombre], soy Gaspar. Vengo de muy lejos con mis camellos y quería saludarte antes de la noche de Reyes.' },
      { situation: 'Para su carta', text: '[Nombre], tu carta ha llegado a Oriente. ¿Qué es lo que más te gustaría encontrar junto a tus zapatos?' },
      { situation: 'Víspera de Reyes', text: 'Esta noche pasamos por tu casa, [Nombre]. Deja los zapatos listos y un poco de agua para los camellos.' },
      { situation: 'La mañana de Reyes', text: '¡Feliz día de Reyes, [Nombre]! Anoche pasé por tu casa. ¿Has encontrado ya tus regalos?' },
    ],
    countdown: { title: 'El Rey Gaspar llega en…', dateText: 'Noche de Reyes · 5 de enero', month: 1, day: 5 },
    story: {
      title: 'La historia del Rey Gaspar',
      paragraphs: ['Según la tradición, Gaspar es el Rey más joven de los tres, de rostro sonrosado y barba pelirroja, que viene de Asia.', 'Su regalo es el incienso, una resina de aroma muy especial que se quemaba en las celebraciones importantes: con él quiso mostrar su respeto y su admiración por el recién nacido.', 'En las cabalgatas suele ir en medio, con su capa verde y su sonrisa, y es el que más tiempo dedica a cada niño.'],
    },
    extra: {
      title: 'Gaspar, el Rey del incienso',
      text: 'El Rey Gaspar tiene su propio portal: puedes abrirlo solo con él o añadir también a los otros dos Reyes. Funciona durante toda la época de Reyes, hasta pasadas las fiestas.',
    },
    faq: [
      { q: '¿Cómo se habla con el Rey Gaspar por chat?', a: 'Crea el portal de tu peque, elige al Rey Gaspar y dale su enlace privado. El Rey le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Quién es el Rey Gaspar?', a: 'Según la tradición, el más joven de los tres Reyes Magos, de barba rojiza, que lleva incienso como regalo.' },
      { q: '¿Es gratis el chat con el Rey Gaspar?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  'rey-baltasar': {
    id: 'rey-baltasar',
    path: '/chat-rey-baltasar',
    characterId: 'baltasar',
    short: 'Rey Baltasar',
    title: 'Chat con el Rey Baltasar online para niños',
    description: 'El Rey Mago Baltasar escribe a tu peque por su nombre: le habla de la mirra, de su carta y de la noche de Reyes. Chat privado. Gratis por ahora.',
    h1: 'Habla con el Rey Baltasar por chat: un mensaje mágico desde Oriente',
    lead: 'Tu peque abre un enlace privado en su móvil o tablet y encuentra al Rey Baltasar esperándole: le saluda por su nombre, le cuenta cómo va el viaje con sus camellos y le contesta en el momento. Tú decides qué le dice y cuándo. Sin descargar nada.',
    who: 'el Rey Baltasar',
    steps: STEPS('el Rey Baltasar'),
    chat: [
      { from: 'personaje', text: '¡Hola, Mateo! Soy Baltasar. Llevo mirra con olor a estrella para ti. Cuéntame, ¿qué tal te has portado?' },
      { from: 'ninio', text: '¡Muy bien! ¿Me traerás caramelos?' },
      { from: 'personaje', text: 'Claro que sí. Pero antes, déjame los zapatos listos y un poquito de agua para los camellos.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: '¡Hola, [Nombre]! Soy Baltasar. Vengo de muy lejos con mis camellos y quería saludarte antes de la noche de Reyes.' },
      { situation: 'Para su carta', text: '[Nombre], tu carta ha llegado a Oriente. Cuéntame cuál es el regalo que más ilusión te haría.' },
      { situation: 'Víspera de Reyes', text: 'Esta noche pasamos por tu casa, [Nombre]. Deja los zapatos listos y acuéstate pronto.' },
      { situation: 'La mañana de Reyes', text: '¡Feliz día de Reyes, [Nombre]! Anoche pasé por tu casa. ¿Has mirado ya junto a tus zapatos?' },
    ],
    countdown: { title: 'El Rey Baltasar llega en…', dateText: 'Noche de Reyes · 5 de enero', month: 1, day: 5 },
    story: {
      title: 'La historia del Rey Baltasar',
      paragraphs: ['Según la tradición, Baltasar es el Rey de piel oscura, con barba negra, que viene de África. Es el más alegre y bonachón de los tres.', 'Su regalo es la mirra, una resina aromática que se usaba como perfume y medicina: con ella quiso mostrar su cariño por el recién nacido.', 'En las cabalgatas se le recibe con mucha alegría, porque es el que más caramelos lanza a los niños.'],
    },
    extra: {
      title: 'Baltasar, el Rey de la mirra',
      text: 'El Rey Baltasar tiene su propio portal: puedes abrirlo solo con él o añadir también a los otros dos Reyes. Funciona durante toda la época de Reyes, hasta pasadas las fiestas.',
    },
    faq: [
      { q: '¿Cómo se habla con el Rey Baltasar por chat?', a: 'Crea el portal de tu peque, elige al Rey Baltasar y dale su enlace privado. El Rey le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Quién es el Rey Baltasar?', a: 'Según la tradición, el Rey de piel oscura que viene de África y lleva mirra como regalo.' },
      { q: '¿Es gratis el chat con el Rey Baltasar?', a: '__FREE__' },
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
    story: {
      title: 'La historia del Ratoncito Pérez',
      paragraphs: [
        'El Ratoncito Pérez nació hacia 1894, cuando el escritor Luis Coloma, jesuita, escribió un cuento para el joven rey Alfonso XIII, que acababa de perder un diente. En la historia, un ratón simpático vive en una caja de galletas y se lleva los dientes de leche a cambio de un regalo.',
        'Desde entonces, la costumbre se extendió por toda España y por muchos países de habla hispana: se deja el diente bajo la almohada y, por la mañana, el ratoncito ha pasado dejando una sorpresa.',
        'Tiene tanto cariño popular que hasta cuenta con su propia casa-museo en Madrid, cerca de la Puerta del Sol, donde se cuenta que vive.',
      ],
    },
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
    description: 'El elfo travieso escribe a tu peque cada mañana: dónde se escondió, qué travesura hizo y qué pasó por la noche. Un chat privado y gratis por ahora.',
    h1: 'Chat con el elfo travieso de Navidad: mensajes y travesuras cada mañana',
    lead: 'El elfo travieso llega a casa en diciembre y escribe a tu peque por su nombre: dónde se escondió, qué travesura hizo anoche y qué ha visto desde la estantería. Puedes ponerle el nombre que quieras. Tú decides qué cuenta y cuándo.',
    who: 'el elfo',
    steps: STEPS('el elfo'),
    chat: [
      { from: 'personaje', text: '¡Buenos días, Lucas! Soy el elfo travieso. Anoche, mientras dormías, me colé en la cocina y... ¡no te lo vas a creer! ¿Adivinas dónde me he escondido hoy?' },
      { from: 'ninio', text: '¿En la nevera?' },
      { from: 'personaje', text: '¡Casi! Pista: hace mucho frío, pero no es ahí. Ve a buscarme y cuéntame qué has encontrado.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: '¡Hola, [Nombre]! Soy el elfo travieso y acabo de llegar del Polo Norte. Mañana me esconderé por la casa: ¿te atreves a buscarme?' },
      { situation: 'Una travesura de la noche', text: '¡Anoche me divertí muchísimo, [Nombre]! Me columpié de la lámpara y me comí una galleta. ¿Lo has visto?' },
      { situation: 'Para que se porte bien', text: 'Esta noche tengo que contarle a Papá Noel cómo te has portado, [Nombre]. ¡Voy a decirle cosas buenísimas!' },
      { situation: 'Despedida del día', text: 'Me voy a dormir un ratito, [Nombre]. Mañana seguro que me escondo en un sitio nuevo. ¡Hasta mañana!' },
    ],
    links: [{ href: '/ideas-elfo', label: 'Las 24 trastadas del elfo travieso, una por noche' }, { href: '/ideas-elfo/sin-tiempo', label: 'Trastadas del elfo para cuando no tienes tiempo' }],
    countdown: { title: 'El elfo travieso se despide en…', dateText: 'Nochebuena · 24 de diciembre', month: 12, day: 24 },
    story: {
      title: 'La historia de los elfos y del elfo travieso',
      paragraphs: [
        'Los duendes y elfos de las casas vienen del folclore del norte de Europa. En Suecia y Noruega, el tomte o nisse es un pequeño guardián de la granja y del hogar que, si lo tratas bien, cuida la casa por la noche.',
        'Con el tiempo, esos duendes se mudaron al mundo de la Navidad: se convirtieron en los ayudantes del taller de Papá Noel. Y desde hace unos años, en muchas casas hay un elfo que llega en diciembre, se mueve por las noches y aparece cada mañana en un sitio distinto.',
        'Nuestro elfo es travieso, curioso y muy risueño. Llega con la primera nieve de diciembre y se queda hasta Nochebuena haciendo de las suyas.',
      ],
    },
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
    countdown: { title: 'Olentzero baja del monte en…', dateText: 'Nochebuena · 24 de diciembre', month: 12, day: 24 },
    story: {
      title: 'La historia de Olentzero',
      paragraphs: [
        'Olentzero es un carbonero que vive en el monte, en el País Vasco y Navarra. Su origen es muy antiguo y nadie lo sabe con certeza: unos dicen que era un gigante de los bosques, otros que simplemente era un hombre bueno que bajaba al pueblo cuando llegaban los días más fríos del año.',
        'La tradición dice que en Nochebuena baja a las casas con su txapela, su pipa y su cesta de regalos, mientras los niños cantan: «Olentzero joan zaigu mendira lanera…».',
        'Hoy se le recibe en muchos pueblos y barrios con pasacalles, canciones y villancicos, y para los niños es el gran protagonista de la Navidad vasca y navarra.',
      ],
    },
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
    countdown: { title: 'El Tió «suelta» los regalos en…', dateText: 'Navidad · 25 de diciembre', month: 12, day: 25 },
    story: {
      title: 'La historia del Tió de Nadal',
      paragraphs: [
        'El Tió de Nadal es una tradición muy catalana: un tronco con una carita sonriente, a veces con una barretina roja, que aparece en casa a principios de diciembre.',
        'Durante los días siguientes los niños lo cuidan como a un amigo: le dan de comer, le tapan con una mantita para que no pase frío y le cuentan cómo va todo. Así, dicen, el Tió engorda y se prepara para el gran día.',
        'En Navidad, los niños le cantan «Caga tió» y le dan golpecitos con un palo. Al terminar, levantan la manta y ¡sorpresa!: debajo hay turrones, juguetes y golosinas.',
      ],
    },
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
    title: 'Portal mágico del Apalpador: mensaje personalizado para niños',
    description: 'Línea Mágica España: el portal mágico del Apalpador, el gigante gallego de las castañas. Un mensaje personalizado para tu peque por su nombre, en chat privado. Gratis por ahora.',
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
    countdown: { title: 'El Apalpador baja de la montaña en…', dateText: 'Nochebuena · 24 de diciembre (en algunos sitios, Nochevieja)', month: 12, day: 24 },
    story: {
      title: 'La historia del Apalpador',
      paragraphs: [
        'El Apalpador es un personaje de la tradición gallega, sobre todo de las montañas de O Courel, en Lugo. Se le imagina como un carbonero gigante, grande y bonachón, que vive en lo alto de la montaña.',
        'Según la tradición, en Nochebuena baja a las aldeas con un saco de castañas. Toca la barriguita de los niños para saber si han comido bien y, si están flaquitos, les deja castañas para que no pasen hambre.',
        'Durante un tiempo casi se olvidó, pero en los últimos años muchos pueblos de Galicia lo han recuperado, y hoy vuelve a visitar a los niños en Navidad.',
      ],
    },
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
  ...CAEU_LANDINGS,
  ...MORE_LANDINGS,
};

/** Landings en español, en el orden en que se enlazan entre sí. */
export const LANDING_ORDER: LandingId[] = ['papa-noel', 'reyes-magos', 'rey-melchor', 'rey-gaspar', 'rey-baltasar', 'ratoncito-perez', 'elfo-navidad', 'olentzero', 'tio-de-nadal', 'apalpador'];

export const freeAnswerLang = (lang: LandingLang, payments: boolean) =>
  lang === 'en'
    ? payments ? `You can try it free for ${TRIAL_DAYS} days, no card needed.` : 'For now it is free, and no card is needed. If that ever changes, we will say so clearly before charging anything.'
    : lang === 'it'
    ? payments ? `Può provarlo ${TRIAL_DAYS} giorni gratis, senza carta.` : 'Per ora sì, e non serve la carta. Se un giorno cambierà, lo diremo chiaramente prima di addebitare qualsiasi cosa.'
    : lang === 'fr'
      ? payments ? `Vous pouvez l’essayer ${TRIAL_DAYS} jours gratuitement, sans carte.` : 'Pour le moment, oui, et sans carte bancaire. Si cela change, nous le dirons clairement avant tout paiement.'
      : lang === 'ca'
        ? payments ? `Pots provar-ho ${TRIAL_DAYS} dies gratis, sense targeta.` : 'De moment sí, i no demana targeta. Si algun dia canvia, ho direm clarament abans de cobrar res.'
        : lang === 'eu'
          ? payments ? `${TRIAL_DAYS} egunez doan proba dezakezu, txartelik gabe.` : 'Oraingoz bai, eta ez da txartelik eskatzen. Egunen batean aldatzen bada, argi esango dugu ezer kobratu aurretik.'
          : freeAnswer(payments);
