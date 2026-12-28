import { TRIAL_DAYS } from '@/lib/billing';
import { ITFR_LANDINGS } from '@/lib/seoLandingsItFr';
import { CAEU_LANDINGS } from '@/lib/seoLandingsCaEu';
import { MORE_LANDINGS, type MoreLandingId } from '@/lib/seoLandingsMore';
import { DIC12_LANDINGS, type DicLandingId } from '@/lib/seoLandingsDic12';
import type { Faq } from '@/lib/seo';

export type LandingId = 'papa-noel' | 'reyes-magos' | 'rey-melchor' | 'rey-gaspar' | 'rey-baltasar' | 'ratoncito-perez' | 'elfo-navidad' | 'olentzero' | 'tio-de-nadal' | 'apalpador' | 'befana' | 'saint-nicolas' | 'tio-de-nadal-ca' | 'olentzero-eu' | 'carta-ratoncito' | 'carta-elfo' | 'carta-papa-noel' | 'carta-reyes' | 'carta-olentzero' | 'carta-tio' | 'carta-apalpador' | MoreLandingId | DicLandingId;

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
    freeLine: (p) => `${p ? 'Prueba gratis · sin tarjeta' : 'Empezar es gratis'} · privado · sin descargar nada`,
    stepsTitle: 'Cómo funciona en 3 pasos', chatTitle: 'Así puede ser la conversación', ideasTitle: 'Ideas de mensajes mágicos',
    ideasHint: 'Cambia [Nombre] por el de tu peque y cópialos tal cual.', copy: 'Copiar mensaje', copied: '¡Copiado!',
    cdUnits: ['días', 'horas', 'min', 'seg'], cdToday: '¡Es hoy!',
    faqTitle: 'Preguntas frecuentes', moreTitle: 'Más personajes mágicos',
    footer: [['/', 'Inicio'], ['/recursos', 'Cartas, ideas y guías'], ['/guia', 'Cómo funciona'], ['/precios', 'Precios'], ['/sobre-linea-magica', 'Qué es Línea Mágica'], ['/diario-de-chispa', 'Diario del elfo travieso'], ['/terminos', 'Condiciones de uso']],
    moreLinks: ['/privacidad', '/prueba'],
  },
  en: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Breadcrumb', ctaTop: 'Open their magic portal', ctaBottom: 'Create the portal for my child',
    freeLine: (p) => `${p ? 'Free trial · no card' : 'Free to start'} · private · nothing to download`,
    stepsTitle: 'How it works in 3 steps', chatTitle: 'This is what the conversation can look like', ideasTitle: 'Magic message ideas',
    ideasHint: 'Replace [Name] with your child’s name and copy them as they are.', copy: 'Copy message', copied: 'Copied!',
    cdUnits: ['days', 'hours', 'min', 'sec'], cdToday: 'It’s today!',
    faqTitle: 'Frequently asked questions', moreTitle: 'Other pages',
    footer: [['/en', 'Home'], ['/en/privacy', 'Privacy'], ['/en/terms', 'Terms of use']],
  },
  it: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Percorso', ctaTop: 'Apra il suo portale magico', ctaBottom: 'Crei il portale di mio figlio',
    freeLine: (p) => `${p ? 'Prova gratis · senza carta' : 'Gratis per iniziare'} · privato · niente da scaricare`,
    stepsTitle: 'Come funziona in 3 passi', chatTitle: 'Così può essere la conversazione', ideasTitle: 'Idee di messaggi magici',
    ideasHint: 'Sostituisca [Nome] con quello di suo figlio e li copi così come sono.', copy: 'Copia il messaggio', copied: 'Copiato!',
    cdUnits: ['giorni', 'ore', 'min', 'sec'], cdToday: 'È oggi!',
    faqTitle: 'Domande frequenti', moreTitle: 'Altre pagine',
    footer: [['/it', 'Home'], ['/it/privacy', 'Privacy'], ['/it/termini', 'Condizioni d’uso']],
  },
  fr: {
    homeLabel: 'Línea Mágica', crumbsAria: 'Fil d’Ariane', ctaTop: 'Ouvrir son portail magique', ctaBottom: 'Créer le portail de mon enfant',
    freeLine: (p) => `${p ? 'Essai gratuit · sans carte' : 'Gratuit pour commencer'} · privé · rien à télécharger`,
    stepsTitle: 'Comment ça marche en 3 étapes', chatTitle: 'Voici à quoi peut ressembler la discussion', ideasTitle: 'Idées de messages magiques',
    ideasHint: 'Remplacez [Prénom] par celui de votre enfant et copiez-les tels quels.', copy: 'Copier le message', copied: 'Copié !',
    cdUnits: ['jours', 'heures', 'min', 'sec'], cdToday: 'C’est aujourd’hui !',
    faqTitle: 'Questions fréquentes', moreTitle: 'Autres pages',
    footer: [['/fr', 'Accueil'], ['/fr/confidentialite', 'Confidentialité'], ['/fr/conditions', 'Conditions d’utilisation']],
  },
  ca: {
    cdUnits: ['dies', 'hores', 'min', 'seg'], cdToday: 'És avui!',
    homeLabel: 'Línea Mágica', crumbsAria: 'Camí', ctaTop: 'Obre el seu portal màgic', ctaBottom: 'Crea el portal del meu fill o filla',
    freeLine: (p) => `${p ? 'Prova gratis · sense targeta' : 'Gratis per començar'} · privat · sense descarregar res`,
    stepsTitle: 'Com funciona en 3 passos', chatTitle: 'Així pot ser la conversa', ideasTitle: 'Idees de missatges màgics',
    ideasHint: 'Canvia [Nom] pel del teu fill o filla i copia’ls tal qual.', copy: 'Copia el missatge', copied: 'Copiat!',
    faqTitle: 'Preguntes freqüents', moreTitle: 'Més pàgines',
    footer: [['/', 'Inici'], ['/privacidad', 'Privadesa (en castellà)'], ['/terminos', 'Condicions d’ús (en castellà)']],
  },
  eu: {
    cdUnits: ['egun', 'ordu', 'min', 'seg'], cdToday: 'Gaur da!',
    homeLabel: 'Línea Mágica', crumbsAria: 'Bidea', ctaTop: 'Ireki bere ate magikoa', ctaBottom: 'Sortu nire seme-alabaren atea',
    freeLine: (p) => `${p ? 'Probatu doan · txartelik gabe' : 'Hastea doan'} · pribatua · ezer deskargatu gabe`,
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
  /** Títulos propios del bloque de ideas (las páginas de cartas hablan de «cartas», no de «mensajes»). */
  ideasTitle?: string;
  ideasHint?: string;
  faq: Faq[];
  /** Cuándo y cómo escribe (párrafo de contenido útil debajo del ejemplo). */
  extra: { title: string; text: string };
  /** Enlaces extra a contenido relacionado, tras el texto útil. */
  links?: { href: string; label: string }[];
  /** Cuenta atrás hasta la fecha en que llega el personaje (se repite cada año). Sin ella, no se pinta (p. ej. el Ratoncito, que no tiene fecha). */
  countdown?: { title: string; dateText: string; month: number; day: number };
  /** La historia que hay detrás del personaje (origen de la tradición). Opcional. */
  story?: { title: string; paragraphs: string[] };
  /** Secciones extra con su propia pregunta (H2), respuesta directa y, si hace falta, una lista. Van tras las ideas. */
  sections?: { id: string; title: string; answer: string; paragraphs?: string[]; items?: string[] }[];
}

/** Respuestas comunes. Los cobros están apagados de momento: el texto lo dice con honestidad y cambia solo si se encienden. */
export const freeAnswer = (payments: boolean, annual = false) =>
  payments
    ? annual
      ? `Puedes probarlo ${TRIAL_DAYS} días gratis, sin tarjeta. Después hay un pase anual con el precio visible antes de pagar.`
      : `Puedes probarlo ${TRIAL_DAYS} días gratis, sin tarjeta. Después hay un pase de Navidad con el precio visible antes de pagar.`
    : annual
      ? 'En Navidad, los dos primeros seres mágicos de cada peque son gratis. La excepción es el Ratoncito Pérez, que trabaja todo el año: su portal no entra en esos dos gratis y se abre siempre con el Pase anual (4,99 €, pago único, sin suscripción), que incluye todos los seres durante 12 meses.'
      : 'Los dos primeros seres mágicos de tu peque son gratis y no piden tarjeta. Si quieres que le escriban todos los seres mágicos, hay un Pase de Navidad de pago único (3,99 €), sin suscripción.';

const SAFE_ANSWER = 'Solo pedimos el nombre de pila de tu peque: nunca apellidos, dirección ni teléfono. No hay cuentas ni contraseñas: el portal se abre con un enlace privado que solo tiene quien tú elijas. La conversación se borra sola a los 45 días, o pasadas las fiestas si eso es más tarde, y tú puedes borrarla antes.';
const NOAPP_ANSWER = 'No. Todo funciona desde el navegador del móvil, la tablet o el ordenador, con un enlace. Si quieres, puedes añadirlo a la pantalla de inicio para abrirlo como una app.';
const PANEL_ANSWER = 'Desde el tuyo. Tienes un panel privado con la conversación en directo y respondes como el personaje, con texto, foto o vídeo, ahora mismo o programado para más tarde. Tu peque usa su propio enlace en su móvil o tablet.';

const STEPS = (who: string): [string, string][] => [
  ['Crea su portal', `Escribe solo el nombre de pila de tu peque y elige ${who.startsWith('el ') ? `al ${who.slice(3)}` : `a ${who}`}. Tarda un minuto.`],
  ['Dale su enlace privado', `Es un enlace solo suyo: ábrelo en su móvil o tablet y ${who} le saluda por su nombre.`],
  ['Contesta como si fueras él', 'Desde tu panel ves la conversación y respondes con texto, fotos o vídeo. Si no sabes qué decir, tienes ideas de mensajes para cada momento.'],
];

export const LANDINGS: Record<LandingId, Landing> = {
  'papa-noel': {
    id: 'papa-noel',
    path: '/chat-papa-noel',
    characterId: 'papa_noel',
    short: 'Papá Noel',
    title: 'Chat con Papá Noel y mensajes personalizados',
    description: 'Habla con Papá Noel por un chat privado: mensajes personalizados con el nombre de tu peque, escritos por ti, sin descargar nada. Empezar es gratis.',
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
      { situation: 'Si se ha portado mal', text: 'He oído que hoy ha sido un día difícil, [Nombre]. A todos nos pasa. Mañana es un día nuevo y sé que vas a intentarlo con todas tus fuerzas. ¡Confío en ti!' },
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
    links: [{ href: '/audio-papa-noel-personalizado', label: 'Audio de Papá Noel personalizado con su nombre' }, { href: '/alternativa-videollamada-papa-noel', label: '¿Videollamada con Papá Noel o chat controlado por la familia?' }, { href: '/como-escribir-carta-papa-noel', label: 'Cómo escribir la carta a Papá Noel: guía y ejemplos' }, { href: '/renos-de-papa-noel', label: 'Los renos de Papá Noel: nombres, cuántos son y dónde vive' }, { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar: respuesta a su carta y más' }],
    extra: {
      title: 'Cuándo escribe Papá Noel',
      text: 'Puedes abrir el portal en cuanto empiece diciembre y dejar que Papá Noel acompañe a tu peque hasta Nochebuena: un primer saludo, noticias del taller, preguntas sobre cómo se ha portado y, si quieres, una pantalla sorpresa para la mañana de Navidad.',
    },
    sections: [
      {
        id: 'audio-papa-noel',
        title: '¿Papá Noel puede hablarle a mi peque por audio?',
        answer: 'Sí. Además del chat escrito, Papá Noel puede enviarle un audio corto con su nombre, para escucharlo desde el móvil o la tablet con su enlace privado.',
        paragraphs: [
          'Escribes tú el texto y el audio sale con la voz de Papá Noel. No es una llamada en directo ni un vídeo: es un mensaje más de su chat, y decides cuándo llega.',
          'Solo se usa el nombre de pila de tu peque. No hace falta instalar nada.',
        ],
      },
    ],
    faq: [
      { q: '¿Cómo puedo hablar con Papá Noel por chat?', a: 'Crea el portal de tu peque en un minuto, elige a Papá Noel y dale su enlace privado. Papá Noel le saluda por su nombre y mantenéis la conversación en tiempo real, desde cada móvil.' },
      { q: '¿Cómo hago un mensaje de Papá Noel personalizado para mi hijo?', a: 'Crea su portal con solo su nombre de pila y escribe tú los mensajes como Papá Noel desde tu panel: con su nombre, con texto, foto o vídeo, ahora o programados para Nochebuena. No es un vídeo genérico: cada mensaje lo decides tú, y si quieres puede llevar la voz del personaje.' },
      { q: '¿Es una videollamada o una IA que habla con mi hijo?', a: 'Ni una cosa ni otra. Es un chat privado: los mensajes de Papá Noel los escribes tú (o quien elijas de la familia) y tu peque los lee en su móvil o tablet. No hay videollamada ni nadie improvisando con tu hijo.' },
      { q: '¿Se puede hablar con Papá Noel en español y sin app?', a: 'Sí. Está en español de España y funciona desde el navegador del móvil, la tablet o el ordenador con un enlace privado, sin descargar nada.' },
      { q: '¿Qué mensaje le mando a un niño que se ha portado mal?', a: 'Mejor un mensaje cariñoso que un castigo: reconoce lo ocurrido, dile que Papá Noel confía en que mañana lo hará mejor y propón un pequeño reto. Tienes un ejemplo listo para copiar en «Ideas de mensajes mágicos».' },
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
    description: 'Un chat privado con los Reyes Magos: Melchor, Gaspar y Baltasar escriben a tu peque por su nombre y le hablan en la víspera. Empezar es gratis.',
    h1: 'Escribe a los Reyes Magos online: chat con Melchor, Gaspar y Baltasar',
    lead: 'Elige a los tres Reyes juntos o al Rey que más ilusión le haga a tu peque: Melchor, Gaspar o Baltasar. Le saludan por su nombre desde Oriente, le preguntan por su carta y le hablan la víspera de Reyes, en una conversación privada y en tiempo real. Tú decides qué le dice y cuándo.',
    who: 'el Rey Mago',
    steps: [
      ['Crea su portal', 'Escribe solo el nombre de pila de tu peque y elige al Rey Mago que quieras. Tarda un minuto.'],
      ['Dale su enlace privado', 'Es un enlace solo suyo: ábrelo en su móvil o tablet y el Rey Mago que elijas le saluda por su nombre.'],
      ['Contesta como si fueras él', 'Desde tu panel ves la conversación y respondes con texto, fotos o vídeo. Si no sabes qué decir, tienes ideas de mensajes para cada momento.'],
    ],
    chat: [
      { from: 'personaje', text: 'Querido Mateo, soy Melchor. Mis camellos y yo hemos recibido tu carta en Oriente. Cuéntame, ¿qué tal te has portado?' },
      { from: 'ninio', text: 'Bien. ¿Os va a dar tiempo a llegar a mi casa?' },
      { from: 'personaje', text: 'Los camellos son muy rápidos y las estrellas nos guían. Deja los zapatos preparados y un poco de agua para ellos.' },
    ],
    ideas: [
      { situation: 'Para su carta a los Reyes', text: '[Nombre], tu carta ha llegado a Oriente. Cuéntame cuál es el regalo que más ilusión te haría y por qué.' },
      { situation: 'Para que se porte bien', text: 'Los Reyes lo vemos todo desde las estrellas, [Nombre]. Me han dicho que últimamente ayudas más en casa. ¡Sigue así!' },
      { situation: 'Para la víspera de Reyes', text: 'Estamos preparando los camellos, [Nombre]. Esta noche deja los zapatos listos y un poco de agua para ellos.' },
      { situation: 'Para la mañana de Reyes', text: '¡Buenos días, [Nombre]! Hemos pasado por tu casa mientras dormías. ¿Has mirado ya junto a tus zapatos?' },
      { situation: 'Si no llega todo lo que pidió', text: '[Nombre], he leído tu carta con mucha atención. Los camellos no pueden con todo, pero he elegido con mucho cariño lo que más te va a gustar.' },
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
    links: [{ href: '/hablar-con-los-reyes-magos', label: 'Hablar con los Reyes Magos por chat' }, { href: '/alternativa-videollamada-reyes-magos', label: '¿Videollamada con los Reyes Magos o chat controlado por la familia?' }, { href: '/mensaje-reyes-magos-personalizado', label: 'Mensaje de los Reyes Magos personalizado con su nombre' }, { href: '/como-escribir-carta-reyes-magos', label: 'Cómo escribir la carta a los Reyes Magos: guía y ejemplos' }, { href: '/historia-reyes-magos', label: 'La historia de los Reyes Magos contada para niños' }, { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar: respuesta a su carta y más' }],
    extra: {
      title: 'Melchor, Gaspar o Baltasar',
      text: 'Puedes abrir un portal con los tres Reyes a la vez, que hablan siempre en plural, o elegir al favorito de tu peque: cada Rey tiene su propio portal y su propia página. Funciona durante toda la época de Reyes, hasta pasadas las fiestas.',
    },
    faq: [
      { q: '¿Cómo se escribe a los Reyes Magos online?', a: 'Crea el portal de tu peque, elige a Melchor, Gaspar o Baltasar y dale el enlace privado. El Rey le saluda por su nombre y desde el panel de padres le contestáis en el chat, en tiempo real, con su voz.' },
      { q: '¿Cómo respondo a la carta a los Reyes Magos de mi hijo?', a: 'Abre su portal y contesta tú como los Reyes: acusa recibo de la carta, comenta algo concreto de lo que ha pedido, pregúntale cómo se ha portado y, si hace falta, avísale con cariño de que no todo cabe en los camellos. Abajo tienes ideas de mensajes para copiar.' },
      { q: '¿Cuándo se escribe la carta a los Reyes Magos?', a: 'No hay una fecha oficial. Lo habitual es escribirla a finales de diciembre o a principios de enero y entregarla antes de la noche del 5 de enero, que es cuando llegan los Reyes.' },
      { q: '¿Qué hago si no puedo traerle todo lo que ha pedido?', a: 'Es lo normal. Los Reyes pueden contestar que no todo cabe en los camellos y celebrar lo que sí llega. Tienes un mensaje listo para copiar en «Ideas de mensajes mágicos».' },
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
    description: 'El Rey Mago Melchor escribe a tu peque por su nombre: le habla del oro, de su carta y de la noche de Reyes. Chat privado. Empezar es gratis.',
    h1: 'Habla con el Rey Melchor por chat: un mensaje mágico desde Oriente',
    lead: 'Melchor es el más anciano de los tres: lo encuentra con su barba blanca y su capa, le saluda por su nombre y le cuenta cómo va el viaje con sus camellos. Tú decides qué le escribe y cuándo. Sin descargar nada.',
    who: 'el Rey Melchor',
    steps: STEPS('el Rey Melchor'),
    chat: [
      { from: 'personaje', text: 'Querido Mateo, soy Melchor. He cogido un poquito de oro del cofre para ti. Cuéntame, ¿qué tal te has portado?' },
      { from: 'ninio', text: '¡Muy bien! ¿Llegaréis a mi casa?' },
      { from: 'personaje', text: 'Los camellos son muy rápidos y la estrella nos guía. Deja los zapatos preparados y un poco de agua para ellos.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: 'Querido [Nombre], soy Melchor, el más anciano de los tres. Te escribo para saludarte antes de la noche de Reyes.' },
      { situation: 'Para su carta', text: '[Nombre], he leído tu carta con calma. ¿Hay algo más que quieras contarme antes del cinco de enero?' },
      { situation: 'Víspera de Reyes', text: 'Esta noche el oro y yo pasamos por tu casa, [Nombre]. Deja los zapatos preparados y acuéstate pronto.' },
      { situation: 'La mañana de Reyes', text: '¡Buenos días, [Nombre]! He dejado algo de oro junto a tus zapatos. ¿Ya lo has visto?' },
    ],
    countdown: { title: 'El Rey Melchor llega en…', dateText: 'Noche de Reyes · 5 de enero', month: 1, day: 5 },
    story: {
      title: 'La historia del Rey Melchor',
      paragraphs: ['Según la tradición, Melchor es el más anciano de los tres Reyes: un sabio de barba blanca y larga que viene de Europa. Su nombre se suele explicar como «mi rey es luz».', 'Su regalo es el oro, el tesoro de los reyes: con él quiso decir al niño Jesús que lo reconocía como rey.', 'Por eso en las cabalgatas Melchor suele ir en el primer lugar, con su capa blanca y su corona dorada, y es el que reparte más cariño y más caramelos.'],
    },
    extra: {
      title: 'Melchor, el Rey del oro',
      text: 'Puedes abrir el portal de Melchor solo con él o unirlo a Gaspar y Baltasar. Sigue activo durante toda la época de Reyes.',
    },
    faq: [
      { q: '¿Cómo se habla con el Rey Melchor por chat?', a: 'Crea el portal de tu peque, elige al Rey Melchor y dale su enlace privado. El Rey le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Qué regalo lleva el Rey Melchor?', a: 'Oro, el tesoro de los reyes: según la tradición, con él quiso reconocer al niño Jesús como rey.' },
      { q: '¿Cómo es el Rey Melchor: barba, ropa y de dónde viene?', a: 'Según la tradición es el más anciano de los tres Reyes Magos: barba blanca y larga, capa blanca y corona dorada, y viene de Europa. En las cabalgatas suele ir el primero.' },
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
    description: 'El Rey Mago Gaspar escribe a tu peque por su nombre: le habla del incienso, de su carta y de la noche de Reyes. Chat privado. Empezar es gratis.',
    h1: 'Habla con el Rey Gaspar por chat: un mensaje mágico desde Oriente',
    lead: 'Gaspar es, según la tradición, el más joven de los tres: lo encuentra con su capa verde, le saluda por su nombre y le cuenta cómo va el viaje con sus camellos. Tú decides qué le escribe y cuándo. Sin descargar nada.',
    who: 'el Rey Gaspar',
    steps: STEPS('el Rey Gaspar'),
    chat: [
      { from: 'personaje', text: 'Querido Mateo, soy Gaspar. He guardado para ti un poquito de incienso con olor a estrellas. Cuéntame, ¿qué tal te has portado?' },
      { from: 'ninio', text: '¡Muy bien! ¿Cuándo llegáis?' },
      { from: 'personaje', text: 'El cinco de enero por la noche, cuando todos duermen. Deja los zapatos preparados y un poco de agua para los camellos.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: 'Hola, [Nombre]. Soy Gaspar, el más joven de los tres. Quería saludarte antes de la noche de Reyes.' },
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
      text: 'El portal de Gaspar puede ser solo suyo o compartido con Melchor y Baltasar. Funciona hasta pasadas las fiestas.',
    },
    faq: [
      { q: '¿Cómo se habla con el Rey Gaspar por chat?', a: 'Crea el portal de tu peque, elige al Rey Gaspar y dale su enlace privado. El Rey le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Qué regalo lleva el Rey Gaspar?', a: 'Incienso, la resina aromática que se quemaba en las celebraciones importantes: con él quiso mostrar su respeto por el recién nacido.' },
      { q: '¿Cómo es el Rey Gaspar: barba, ropa y de dónde viene?', a: 'Según la tradición es el más joven de los tres: rostro sonrosado, barba pelirroja y capa verde, y viene de Asia. En las cabalgatas suele ir en medio.' },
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
    description: 'El Rey Mago Baltasar escribe a tu peque por su nombre: le habla de la mirra, de su carta y de la noche de Reyes. Chat privado. Empezar es gratis.',
    h1: 'Habla con el Rey Baltasar por chat: un mensaje mágico desde Oriente',
    lead: 'Baltasar es, según la tradición, el más alegre de los tres, y el que más caramelos reparte en las cabalgatas. Lo encuentra tu peque por su nombre, le cuenta cómo va el viaje con sus camellos y responde en el momento. Tú decides qué le escribe y cuándo. Sin descargar nada.',
    who: 'el Rey Baltasar',
    steps: STEPS('el Rey Baltasar'),
    chat: [
      { from: 'personaje', text: '¡Hola, Mateo! Soy Baltasar. Llevo mirra con olor a estrella para ti. Cuéntame, ¿qué tal te has portado?' },
      { from: 'ninio', text: '¡Muy bien! ¿Me traerás caramelos?' },
      { from: 'personaje', text: 'Claro que sí. Pero antes, déjame los zapatos listos y un poquito de agua para los camellos.' },
    ],
    ideas: [
      { situation: 'Primer saludo', text: '¡Hola, [Nombre]! Soy Baltasar, y me ha hecho mucha ilusión saludarte antes de la noche de Reyes.' },
      { situation: 'Para su carta', text: '[Nombre], tu carta ha llegado a Oriente. Cuéntame cuál es el regalo que más ilusión te haría.' },
      { situation: 'Víspera de Reyes', text: 'Esta noche llevo caramelos para ti, [Nombre]. Deja los zapatos listos y acuéstate pronto.' },
      { situation: 'La mañana de Reyes', text: '¡Feliz día de Reyes, [Nombre]! Anoche pasé por tu casa. ¿Has mirado ya junto a tus zapatos?' },
    ],
    countdown: { title: 'El Rey Baltasar llega en…', dateText: 'Noche de Reyes · 5 de enero', month: 1, day: 5 },
    story: {
      title: 'La historia del Rey Baltasar',
      paragraphs: ['Según la tradición, Baltasar es el Rey de piel oscura, con barba negra, que viene de África. Es el más alegre y bonachón de los tres.', 'Su regalo es la mirra, una resina aromática que se usaba como perfume y medicina: con ella quiso mostrar su cariño por el recién nacido.', 'En las cabalgatas se le recibe con mucha alegría, porque es el que más caramelos lanza a los niños.'],
    },
    extra: {
      title: 'Baltasar, el Rey de la mirra',
      text: 'Baltasar puede tener un portal propio o compartido con sus compañeros de viaje. Sigue activo hasta pasadas las fiestas.',
    },
    faq: [
      { q: '¿Cómo se habla con el Rey Baltasar por chat?', a: 'Crea el portal de tu peque, elige al Rey Baltasar y dale su enlace privado. El Rey le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Qué regalo lleva el Rey Baltasar?', a: 'Mirra, una resina aromática que se usaba como perfume y medicina: con ella quiso mostrar su cariño por el recién nacido.' },
      { q: '¿Cómo es el Rey Baltasar: barba, ropa y de dónde viene?', a: 'Según la tradición es el Rey de piel oscura y barba negra que viene de África, y el más alegre y bonachón de los tres. En las cabalgatas se le recibe con mucha alegría.' },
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
    title: 'Ratoncito Pérez: chat y carta personalizada',
    description: 'Cartas y mensajes del Ratoncito Pérez con el nombre de tu peque, para el primer diente y el último. Chat privado, sin descargar nada. Empezar es gratis.',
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
      { situation: 'Primer diente', text: '¡Enhorabuena, [Nombre]! Es tu primer diente y para mí es muy especial. Lo voy a guardar con muchísimo cuidado.' },
      { situation: 'Si se te ha olvidado dejar el regalo', text: '[Nombre], anoche había tantos dientes que recoger que no me dio tiempo a llegar a tu casa. Esta noche paso sin falta. ¡Deja tu diente bajo la almohada otra vez!' },
    ],
    links: [{ href: '/cuento-ratoncito-perez', label: 'El cuento del Ratoncito Pérez, resumido' }, { href: '/carta-ratoncito-perez', label: 'Cartas del Ratoncito Pérez para copiar: primer diente, último diente y más' }],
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
      { q: '¿Cómo puedo hablar con el Ratoncito Pérez?', a: 'Crea el portal de tu peque, elige al Ratoncito Pérez y dale su enlace privado. El Ratoncito le escribe por su nombre y desde el panel de padres le contestáis en el chat, en tiempo real, con su voz.' },
      { q: '¿Qué le dejo debajo de la almohada a cambio del diente?', a: 'No hay una regla fija: cada familia decide. Lo más habitual es una moneda pequeña o un detalle sencillo, acompañado de una nota del Ratoncito con el nombre de tu peque. Lo importante es que al despertar encuentre algo y una carta suya.' },
      { q: '¿Qué hago si se me olvida dejar el regalo?', a: 'Pasa en muchas casas. Escribe como el Ratoncito: esa noche había muchísimos dientes que recoger y no le dio tiempo a llegar, pero esta noche pasa sin falta. Tienes el mensaje listo para copiar en «Ideas de mensajes mágicos».' },
      { q: '¿Para qué quiere el Ratoncito Pérez los dientes?', a: 'Depende de la versión que cuentes en casa. La más popular dice que los usa para construir su casita o que los guarda en una colección especial. Elige la que más guste a tu peque y cuéntala siempre igual.' },
      { q: '¿Cuántos años tiene el Ratoncito Pérez y dónde vive?', a: 'Nació como personaje de cuento hacia 1894, así que tiene más de 130 años. Según la leyenda vive en Madrid, en una caja de galletas, y su casa-museo está cerca de la Puerta del Sol.' },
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
    description: 'El elfo travieso escribe a tu peque cada mañana: carta de llegada, travesuras y despedida. Un chat privado, sin descargar nada. Empezar es gratis.',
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
    links: [{ href: '/mensajes-elfo-travieso', label: 'Mensajes del elfo travieso para dejar cada mañana' }, { href: '/nombres-elfo-travieso', label: 'Nombres para el elfo travieso: más de 60 ideas' }, { href: '/carta-elfo-travieso', label: 'Cartas del elfo travieso para copiar: llegada, bienvenida y despedida' }, { href: '/ideas-elfo', label: 'Las 24 trastadas del elfo travieso, una por noche' }, { href: '/ideas-elfo/sin-tiempo', label: 'Trastadas del elfo para cuando no tienes tiempo' }],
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
      { q: '¿Cuándo llega el elfo travieso y cuándo se va?', a: 'No hay una fecha oficial. Lo más habitual es que llegue a principios de diciembre (muchas familias lo reciben el 1) y se despida en Nochebuena, el 24, para volver al Polo Norte. Si empiezas más tarde no pasa nada: con una carta de llegada vale.' },
      { q: '¿Cómo llega el elfo travieso a casa?', a: 'Lo mejor es que aparezca una mañana con una carta de llegada que cuente quién es, qué hace y cuáles son sus normas. En nuestra página de cartas del elfo tienes modelos de llegada, bienvenida y despedida para copiar.' },
      { q: '¿Cómo funciona el elfo travieso? ¿Se puede tocar?', a: 'Cada noche el elfo vuelve al Polo Norte a contarle a Papá Noel cómo se ha portado tu peque y por la mañana aparece en un sitio distinto. La regla más extendida es no tocarlo para que no pierda su magia; si alguien lo toca, se le puede escribir una nota para que se recupere.' },
      { q: '¿Qué nombre le pongo al elfo travieso?', a: 'Chispa es el nombre de nuestro elfo, pero puedes elegir el que más guste: Pimpón, Copito, Jengibre, Piruleta, Canela o Turrón. Lo más divertido es dejar que lo elija tu peque.' },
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
    description: 'Olentzero, el carbonero que baja del monte en Nochebuena, escribe a tu peque por su nombre en un chat privado, en castellano o en euskera. Empezar es gratis.',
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
    links: [{ href: '/carta-olentzero', label: 'Cartas de Olentzero para copiar' }],
    extra: {
      title: 'Una tradición de aquí, en tu idioma',
      text: 'Olentzero es un personaje muy querido en el País Vasco y Navarra. Al crear el portal puedes elegir que le hable a tu peque en castellano o en euskera. El portal sigue abierto durante toda la época navideña.',
    },
    faq: [
      { q: '¿Cómo se habla con Olentzero por chat?', a: 'Crea el portal de tu peque, elige a Olentzero y dale su enlace privado. Olentzero le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Cuándo viene Olentzero?', a: 'En Nochebuena, el 24 de diciembre: baja del monte con su saco de regalos. En muchos pueblos y barrios se le recibe esos días con pasacalles y villancicos.' },
      { q: '¿Cómo se pronuncia Olentzero?', a: 'Más o menos «o-len-tsé-ro»: la tz del euskera suena como una «ts». Si prefieres el euskera, al crear el portal puedes elegir ese idioma.' },
      { q: '¿Quién es Mari Domingi?', a: 'En muchas versiones de la tradición es la compañera de Olentzero, y por eso a veces se escribe «a Olentzero y Mari Domingi». En el portal quien escribe a tu peque es Olentzero; puedes mencionarla en tus mensajes si es tradición en tu familia.' },
      { q: '¿Se puede pedir un mensaje personalizado de Olentzero?', a: 'Sí: con el nombre de tu peque, en un chat privado donde escribes tú como Olentzero, en castellano o en euskera, con texto, foto o vídeo.' },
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
    description: 'El Tió de Nadal escribe a tu peque por su nombre: le pide que lo cuide y le habla de la mantita y la canción. Chat privado, en castellano o catalán.',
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
      { situation: 'La canción', text: '¡Ya es Navidad, [Nombre]! Canta conmigo la canción y dame golpecitos con el palo. ¡Verás qué sorpresas!' },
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
    links: [{ href: '/carta-tio-de-nadal', label: 'Cartas del Tió de Nadal para copiar' }],
    extra: {
      title: 'Una tradición catalana para cuidar y cantar',
      text: 'El Tió de Nadal es una tradición de Cataluña: se le da de comer, se le tapa con una manta y, en Navidad, se le canta para que deje los regalos. Al crear el portal puedes elegir que le hable a tu peque en castellano o en catalán.',
    },
    faq: [
      { q: '¿Cómo se habla con el Tió de Nadal por chat?', a: 'Crea el portal de tu peque, elige al Tió de Nadal y dale su enlace privado. El Tió le escribe por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿Cuándo se empieza a cuidar al Tió de Nadal?', a: 'Según la tradición, desde el 8 de diciembre en muchas casas: cada día se le da de comer unas migas o mondas, se le tapa con una manta para que no pase frío y se le cuida. En Navidad se le canta y se le golpea con un palo para que «cague» los regalos.' },
      { q: '¿Cómo es la canción del Tió de Nadal?', a: 'Es una canción popular que empieza «Caga tió, caga torró, avellanes i mató…». Se canta mientras se golpea al Tió con el palo. Hay varias versiones según la zona.' },
      { q: '¿El Tió de Nadal y el Caga Tió son lo mismo?', a: 'Sí. Se le llama Tió de Nadal, Caga Tió o simplemente Tió: es el tronco con cara que deja regalos en Navidad en Cataluña.' },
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
    title: 'Apalpador: chat y mensaje personalizado',
    description: 'Línea Mágica España: el Apalpador, el gigante gallego de las castañas, escribe a tu peque por su nombre en un chat privado. Empezar es gratis.',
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
      { situation: 'Para que coma bien', text: 'Dicen en la montaña que te estás comiendo toda la cena, [Nombre]. ¡A un gigante eso le llena de alegría!' },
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
    links: [{ href: '/carta-apalpador', label: 'Cartas del Apalpador para copiar' }],
    extra: {
      title: 'Una tradición gallega, hecha de castañas',
      text: 'El Apalpador es un personaje muy querido en Galicia, sobre todo en las montañas de O Courel y sus alrededores. En Nochebuena baja a las aldeas, toca la barriguita de los niños para ver si han comido bien y les deja castañas para que nunca pasen hambre. El portal sigue abierto durante toda la época navideña.',
    },
    faq: [
      { q: '¿Cómo se habla con el Apalpador por chat?', a: 'Crea el portal de tu peque, elige al Apalpador y dale su enlace privado. El Apalpador le saluda por su nombre y le contesta en el chat, en tiempo real.' },
      { q: '¿De dónde viene el Apalpador y cómo se le llama?', a: 'Es un personaje de la tradición gallega, sobre todo de la sierra de O Courel, en Lugo. En algunas zonas se le conoce también como Pandigueiro.' },
      { q: '¿Cuándo viene el Apalpador?', a: 'Tradicionalmente en Nochebuena, aunque en algunas zonas se celebra en Nochevieja. En el portal eliges tú cuándo llegan sus mensajes.' },
      { q: '¿Se puede pedir una carta personalizada del Apalpador?', a: 'Sí: con el nombre de tu peque, en un chat privado donde escribes tú como el Apalpador, con texto, foto o vídeo.' },
      { q: '¿Quién es el Apalpador?', a: 'Un gigante bonachón de las montañas de Galicia que en Nochebuena baja a las aldeas con un saco de castañas y toca la barriga de los niños para comprobar que han comido bien.' },
      { q: '¿Es gratis el chat con el Apalpador?', a: '__FREE__' },
      { q: '¿Tengo que descargar alguna app?', a: NOAPP_ANSWER },
      { q: '¿Es seguro para mi hijo?', a: SAFE_ANSWER },
      { q: '¿Desde qué móvil contesto yo?', a: PANEL_ANSWER },
    ],
  },
  'carta-ratoncito': {
    id: 'carta-ratoncito',
    path: '/carta-ratoncito-perez',
    characterId: 'raton_perez',
    short: 'Cartas del Ratoncito Pérez',
    related: ['ratoncito-perez', 'elfo-navidad', 'papa-noel'],
    title: 'Cartas del Ratoncito Pérez para copiar',
    description: 'Cartas del Ratoncito Pérez para el primer diente, el segundo y el último, listas para copiar con el nombre de tu peque. O deja que le escriba en un chat privado.',
    h1: 'Cartas del Ratoncito Pérez: primer diente, último diente y más (para copiar)',
    lead: 'Una carta del Ratoncito Pérez para copiar es la nota que deja bajo la almohada cuando se cae un diente. Aquí tienes cartas listas para copiar: cambia [Nombre] por el de tu peque, escríbela en un papel pequeño y déjala bajo la almohada junto al diente. Hay una para el primer diente, otra para los siguientes, una para el último y otras para cuando surgen imprevistos. Si prefieres que el Ratoncito le escriba por chat, también puedes abrir su portal.',
    who: 'el Ratoncito Pérez',
    steps: [
      ['Elige la carta', 'Busca la que encaje: primer diente, siguientes, último diente, diente perdido o regalo olvidado.'],
      ['Copia el texto', 'Pulsa «Copiar mensaje», pégala donde quieras y cambia [Nombre] por el de tu peque. Puedes imprimirla o escribirla a mano.'],
      ['Déjala con el diente', 'Colócala bajo la almohada. Si quieres más magia, abre su portal y el Ratoncito le escribe por chat.'],
    ],
    chat: [
      { from: 'personaje', text: '¡Hola, Sofía! Soy el Ratoncito Pérez. Me han dicho que se te mueve un diente. ¡Qué emoción! ¿Está ya muy flojito?' },
      { from: 'ninio', text: 'Sí, ya casi se cae.' },
      { from: 'personaje', text: 'Cuando se caiga, déjalo bajo tu almohada con esta carta. Esa noche iré a recogerlo con mucho cuidado.' },
    ],
    ideasTitle: 'Cartas del Ratoncito Pérez para copiar',
    ideasHint: 'Cambia [Nombre] por el de tu peque. Cada carta está pensada para dejarla junto al diente, bajo la almohada.',
    ideas: [
      { situation: 'Carta del primer diente', text: 'Querido/a [Nombre]: ¡Enhorabuena! Es tu primer diente y para mí es muy especial. Lo voy a guardar con muchísimo cuidado en mi colección y te dejo una sorpresa para celebrarlo. Sigue cepillándote los dientes, que los nuevos que vienen son los que te acompañarán toda la vida. Con cariño, el Ratoncito Pérez.' },
      { situation: 'Carta de los siguientes dientes', text: 'Querido/a [Nombre]: ¡Otro diente para mi colección! Cada vez que te cae uno sé que creces un poquito más. Lo he recogido de puntillas para no despertarte y aquí te dejo tu sorpresa. Hasta el próximo, el Ratoncito Pérez.' },
      { situation: 'Carta del último diente', text: 'Querido/a [Nombre]: Hoy me has traído tu último diente de leche, y eso significa que ya eres mayor. Ha sido un honor visitarte tantas noches. Guardo todos tus dientes con mucho cariño y siempre me acordaré de ti. Cuida bien los dientes nuevos. Tu amigo, el Ratoncito Pérez.' },
      { situation: 'Si ha perdido el diente', text: 'Querido/a [Nombre]: No te preocupes si no encuentras tu diente, a mí también se me pierden cosas. Sé que se te cayó y que has sido muy valiente. Esta noche te dejo igualmente una sorpresa. Un abrazo, el Ratoncito Pérez.' },
      { situation: 'Si se te ha olvidado dejar el regalo', text: 'Querido/a [Nombre]: Anoche había tantos dientes que recoger que no me dio tiempo a llegar a tu casa. Perdóname. Esta noche paso sin falta: deja tu diente otra vez bajo la almohada. El Ratoncito Pérez.' },
      { situation: 'Para que se cepille los dientes', text: 'Querido/a [Nombre]: Los dientes limpios y brillantes son los que más me gustan. Si te los cepillas bien por la mañana y por la noche, los que te nazcan serán fuertes y blancos. Te estaré vigilando con cariño. El Ratoncito Pérez.' },
    ],
    extra: {
      title: 'Cómo hacer que la carta parezca del Ratoncito',
      text: 'Escríbela con letra pequeña y, si puedes, con la mano contraria, en un papelito doblado o enrollado. Déjala junto al diente y, si quieres, unas huellas de patitas con un poco de harina cerca de la almohada. Si prefieres no escribir a mano, copia el texto aquí y pégalo en tu editor; cada carta es un texto para cambiar a tu gusto.',
    },
    links: [{ href: '/cuento-ratoncito-perez', label: 'El cuento del Ratoncito Pérez, resumido' }, { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez: que le escriba a tu peque por su nombre' }],
    faq: [
      { q: '¿Cómo escribo una carta del Ratoncito Pérez?', a: 'Elige una de las cartas de esta página, copia el texto y cambia [Nombre] por el de tu peque. Escríbela en un papel pequeño, con letra distinta a la tuya, y déjala bajo la almohada junto al diente.' },
      { q: '¿Qué pongo en la carta del primer diente?', a: 'Una felicitación, que el Ratoncito guardará el diente con cuidado y la sorpresa que deja. Mejor corta y cariñosa: tienes un modelo listo en «Cartas del Ratoncito Pérez para copiar».' },
      { q: '¿Hay carta del Ratoncito Pérez para imprimir o editable?', a: 'Puedes copiar cualquier carta de esta página y pegarla en tu editor (Word, Google Docs, Canva) para imprimirla o cambiarla a tu gusto.' },
      { q: '¿Y si el diente se ha perdido?', a: 'Es muy común. Hay una carta para ese caso: el Ratoncito explica que sabe que se cayó y deja igualmente la sorpresa.' },
      { q: '¿Puede el Ratoncito escribirle por chat en vez de con una carta?', a: 'Sí. Creas su portal, eliges al Ratoncito Pérez y le das su enlace privado: el Ratoncito le escribe por su nombre y tú contestas desde tu panel. __FREE__ Funciona sin descargar nada.' },
    ],
  },
  'carta-elfo': {
    id: 'carta-elfo',
    path: '/carta-elfo-travieso',
    characterId: 'duende_chispa',
    short: 'Cartas del elfo travieso',
    related: ['elfo-navidad', 'ratoncito-perez', 'papa-noel'],
    title: 'Cartas del elfo travieso para copiar',
    description: 'Carta de llegada, de bienvenida y de despedida del elfo travieso, y notas para cada mañana: textos para copiar con el nombre de tu peque.',
    h1: 'Cartas del elfo travieso: llegada, bienvenida y despedida (para copiar)',
    lead: 'Una carta del elfo travieso es la nota con la que llega a casa, le da la bienvenida al niño y se despide en Nochebuena. Aquí tienes cartas listas para copiar: la de llegada, la de bienvenida, notas para cada mañana y la de despedida de Nochebuena. Cambia [Nombre] por el de tu peque, escríbela a mano o imprímela y colócala junto al elfo. Si quieres que el elfo le escriba cada mañana por chat, abre su portal.',
    who: 'el elfo',
    steps: [
      ['Elige la carta', 'Llegada, bienvenida, buenos días, si lo han tocado o despedida: usa la que toque cada día.'],
      ['Copia el texto', 'Pulsa «Copiar mensaje», pégala donde quieras y cambia [Nombre] por el de tu peque.'],
      ['Déjala junto al elfo', 'Ponla al lado del elfo por la noche. Si quieres, abre su portal y el elfo le escribe también por chat.'],
    ],
    chat: [
      { from: 'personaje', text: '¡Buenos días, Lucas! Soy el elfo travieso. Anoche, mientras dormías, me colé en la cocina y... ¿Adivinas dónde me he escondido hoy?' },
      { from: 'ninio', text: '¿En la nevera?' },
      { from: 'personaje', text: '¡Casi! Pista: hace mucho frío, pero no es ahí. Ve a buscarme y cuéntame qué has encontrado.' },
    ],
    ideasTitle: 'Cartas del elfo travieso para copiar',
    ideasHint: 'Cambia [Nombre] por el de tu peque. Cada carta se deja junto al elfo, por la noche.',
    ideas: [
      { situation: 'Carta de llegada', text: 'Querido/a [Nombre]: Soy tu elfo travieso y acabo de llegar del Polo Norte. Papá Noel me ha enviado para ver cómo te portas. Cada noche volveré volando a contarle y cada mañana aparecerás en un sitio distinto de casa. No me toques para que no pierda mi magia. ¡Espero que nos divirtamos mucho! Tu elfo.' },
      { situation: 'Carta de bienvenida (si llega tarde)', text: 'Querido/a [Nombre]: Perdona que llegue un poco tarde: ¡el viaje desde el Polo Norte fue larguísimo! Ya estoy aquí y me quedo hasta Nochebuena. Cada mañana me esconderé en un sitio nuevo. ¿Me encuentras? Tu elfo.' },
      { situation: 'Nota de buenos días', text: '¡Buenos días, [Nombre]! Anoche volé hasta el Polo Norte y le conté a Papá Noel lo bien que te has portado. Hoy me he escondido en un sitio nuevo. ¿Me encuentras? Tu elfo.' },
      { situation: 'Si alguien ha tocado al elfo', text: 'Querido/a [Nombre]: Me han tocado y se me ha ido un poquito de magia. No pasa nada: esta noche voy al Polo Norte a recuperarla y mañana vuelvo como nuevo. Pero tengo que pedirte que no me toquemos más. ¡Gracias! Tu elfo.' },
      { situation: 'Si el elfo no se ha movido', text: 'Querido/a [Nombre]: Hoy no he podido moverme: ¡anoche había tanto trabajo en el taller que se me hizo muy tarde! Esta noche lo compenso con una travesura enorme. Tu elfo.' },
      { situation: 'Carta de despedida (24 de diciembre)', text: 'Querido/a [Nombre]: Hoy es Nochebuena y tengo que volver al Polo Norte para ayudar a Papá Noel. Ha sido un placer vivir contigo estas semanas y le he contado todo lo bien que te has portado. Me acordaré de ti todo el año. Hasta la próxima Navidad. Tu elfo.' },
    ],
    countdown: { title: 'El elfo travieso se despide en…', dateText: 'Nochebuena · 24 de diciembre', month: 12, day: 24 },
    extra: {
      title: 'Cuándo dejar cada carta',
      text: 'La carta de llegada va el día que el elfo aparece por primera vez, normalmente a principios de diciembre. Las notas de buenos días se dejan cada mañana junto a la travesura. La de «si lo han tocado» solo cuando haga falta. Y la de despedida, la noche del 23 al 24 de diciembre, para que la encuentren en Nochebuena.',
    },
    links: [{ href: '/nombres-elfo-travieso', label: 'Nombres para el elfo travieso: más de 60 ideas' }, { href: '/ideas-elfo', label: 'Las 24 trastadas del elfo travieso, una por noche' }, { href: '/ideas-elfo/4', label: 'Idea de elfo travieso: se ha ido a pescar… al váter' }, { href: '/ideas-elfo/2', label: 'Idea de elfo travieso: tirolina por el salón' }, { href: '/chat-elfo-navidad', label: 'Chat con el elfo travieso: que le escriba cada mañana' }],
    faq: [
      { q: '¿Cómo hago la carta de llegada del elfo travieso?', a: 'Copia la carta de llegada de esta página, cambia [Nombre] por el de tu peque y déjala junto al elfo la primera noche. Cuenta quién es, que vuelve cada noche al Polo Norte y que no se le toca.' },
      { q: '¿Y si empiezo con el elfo a mitad de diciembre?', a: 'No pasa nada. Usa la carta de bienvenida para llegar tarde: el elfo se disculpa por el largo viaje y se queda hasta Nochebuena.' },
      { q: '¿Cuándo se deja la carta de despedida del elfo?', a: 'La noche del 23 al 24 de diciembre, para que la encuentren en Nochebuena, cuando el elfo vuelve al Polo Norte.' },
      { q: '¿Hay cartas del elfo travieso para imprimir o editables?', a: 'Puedes copiar cualquier carta de esta página y pegarla en tu editor (Word, Google Docs, Canva) para imprimirla o cambiarla a tu gusto.' },
      { q: '¿Puede el elfo escribirle por chat cada mañana?', a: 'Sí. Creas su portal, eliges al elfo y le das su enlace privado: el elfo le escribe por su nombre y tú contestas desde tu panel. __FREE__ Funciona sin descargar nada.' },
    ],
  },
  'carta-papa-noel': {
    id: 'carta-papa-noel',
    path: '/carta-papa-noel',
    characterId: 'papa_noel',
    short: 'Cartas de Papá Noel',
    related: ['papa-noel', 'reyes-magos', 'elfo-navidad'],
    title: 'Carta a Papá Noel para imprimir y copiar',
    description: 'Carta a Papá Noel para imprimir o copiar, para niños, con su nombre: respuesta a su carta, si se ha portado regular, si pide algo imposible y Nochebuena.',
    h1: 'Cartas de Papá Noel para niños: respuesta a su carta y más (para copiar)',
    lead: 'Una carta de Papá Noel para copiar es la respuesta que el niño encuentra junto al árbol, con su nombre. Aquí tienes cartas listas para copiar: cambia [Nombre] por el de tu peque, escríbela a mano o imprímela y déjala en un sobre junto al árbol. Hay una respuesta a su carta, otra de bienvenida, una para cuando se ha portado regular, otra si pide algo imposible y la de Nochebuena. Si prefieres que Papá Noel le escriba por chat, también puedes abrir su portal.',
    who: 'Papá Noel',
    steps: [
      ['Elige la carta', 'Respuesta a su carta, bienvenida, buen comportamiento, si se ha portado regular, si pide algo imposible o Nochebuena.'],
      ['Copia el texto', 'Pulsa «Copiar mensaje», pégala donde quieras y cambia [Nombre] por el de tu peque. Puedes imprimirla o escribirla a mano.'],
      ['Déjala en un sobre', 'Colócala junto al árbol o con las galletas. Si quieres más magia, abre su portal y Papá Noel le escribe por chat.'],
    ],
    chat: [
      { from: 'personaje', text: '¡Jo, jo, jo! Hola, Martina. He recibido tu carta en el Polo Norte y los duendes ya están buscando lo que me pides.' },
      { from: 'ninio', text: '¿Y me lo vas a traer?' },
      { from: 'personaje', text: 'Eso depende de lo bien que te portes hasta Nochebuena. ¡Pero tengo muy buenos informes tuyos!' },
    ],
    ideasTitle: 'Cartas de Papá Noel para copiar',
    ideasHint: 'Cambia [Nombre] por el de tu peque. Cada carta se deja en un sobre, junto al árbol o con las galletas de Nochebuena.',
    ideas: [
      { situation: 'Respuesta a su carta', text: 'Querido/a [Nombre]: He recibido tu carta en el Polo Norte y la he leído con muchísima atención. Mis duendes ya han apuntado lo que me pides y están mirando en el taller qué podemos preparar. Sigue portándote bien, que yo me entero de todo. Con cariño, Papá Noel.' },
      { situation: 'Primera carta de bienvenida', text: 'Querido/a [Nombre]: Soy Papá Noel y hoy te escribo por primera vez desde el Polo Norte. Mis duendes me han contado lo bien que lo haces. Estoy preparando el trineo y repasando mi lista: ¡ya falta poco! Un abrazo muy grande, Papá Noel.' },
      { situation: 'Para un niño que se ha portado muy bien', text: 'Querido/a [Nombre]: Mis duendes me han contado todo lo que has hecho este año: ayudar en casa, compartir tus juguetes y ser cariñoso/a. Estoy muy orgulloso de ti. Sigue así hasta Nochebuena. Papá Noel.' },
      { situation: 'Si se ha portado regular', text: 'Querido/a [Nombre]: Mis duendes me han contado que últimamente ha habido algún día complicado. A todos nos pasa. Sé que puedes hacerlo mejor y que en el fondo eres un niño/a muy bueno/a. Aún queda tiempo hasta Nochebuena para demostrarlo. ¡Confío en ti! Papá Noel.' },
      { situation: 'Si pide algo imposible', text: 'Querido/a [Nombre]: He leído con mucho cariño lo que me pides. Algunas cosas no caben en mi trineo ni en mi taller, pero te prometo que elegiré con muchísimo cuidado algo que te haga mucha ilusión. Papá Noel.' },
      { situation: 'Carta de Nochebuena', text: 'Querido/a [Nombre]: Esta noche salgo con el trineo y tengo muchísimo trabajo. Deja unas galletas para mí y una zanahoria para mis renos, y acuéstate pronto: ¡paso mientras duermes! Feliz Navidad. Papá Noel.' },
    ],
    extra: {
      title: 'Cómo hacer que la carta parezca de Papá Noel',
      text: 'Usa un sobre rojo o con un sello de lacre y escríbela con letra distinta a la tuya, con un boli de otro color. Si puedes, déjala junto a las galletas con un poco de «nieve» (azúcar o harina) alrededor. La carta de respuesta se deja pocos días antes de Nochebuena, y la última, esa misma noche.',
    },
    links: [{ href: '/como-escribir-carta-papa-noel', label: 'Cómo escribir la carta a Papá Noel: guía y ejemplos' }, { href: '/renos-de-papa-noel', label: 'Los renos de Papá Noel: nombres y curiosidades' }, { href: '/chat-papa-noel', label: 'Chat con Papá Noel: que le escriba a tu peque por su nombre' }, { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' }],
    faq: [
      { q: '¿Cómo respondo a la carta que mi hijo escribió a Papá Noel?', a: 'Copia la carta de respuesta de esta página, cambia [Nombre] por el de tu peque, comenta algo concreto de lo que pidió y déjala en un sobre junto al árbol o con las galletas. Mejor escrita con una letra distinta a la tuya.' },
      { q: '¿Qué le escribo a un niño que se ha portado mal?', a: 'Una carta cariñosa que reconozca lo ocurrido, diga que Papá Noel confía en él y le proponga un pequeño reto hasta Nochebuena. Tienes un modelo listo en «Cartas de Papá Noel para copiar».' },
      { q: '¿Y si pide algo que no puedo regalarle?', a: 'Es muy habitual. Papá Noel puede contestar que no todo cabe en su trineo y que elegirá con cariño algo especial. Hay una carta preparada para ese caso.' },
      { q: '¿Hay carta de Papá Noel para imprimir o editable?', a: 'Puedes copiar cualquier carta de esta página y pegarla en tu editor (Word, Google Docs, Canva) para imprimirla o cambiarla a tu gusto.' },
      { q: '¿Cuándo se entrega la carta de Papá Noel?', a: 'No hay fecha oficial. La respuesta a su carta suele dejarse unos días antes de Nochebuena, y la de Nochebuena, esa misma noche junto a las galletas.' },
      { q: '¿Puede Papá Noel escribirle por chat en vez de con una carta?', a: 'Sí. Creas su portal, eliges a Papá Noel y le das su enlace privado: Papá Noel le escribe por su nombre y los mensajes los escribes tú desde tu panel. __FREE__ Funciona sin descargar nada.' },
    ],
  },
  'carta-reyes': {
    id: 'carta-reyes',
    path: '/carta-reyes-magos',
    characterId: 'melchor',
    short: 'Cartas de los Reyes Magos',
    related: ['reyes-magos', 'papa-noel', 'elfo-navidad'],
    title: 'Cartas a los Reyes Magos para copiar',
    description: 'Cartas a los Reyes Magos para imprimir o copiar, para niños: respuesta a su carta, si pide mucho, la víspera de Reyes y la mañana del 6 de enero.',
    h1: 'Cartas de los Reyes Magos: respuesta a su carta y más (para copiar)',
    lead: 'Una carta de los Reyes Magos para copiar es la respuesta que el niño encuentra junto a sus zapatos, con su nombre. Aquí tienes cartas listas para copiar: cambia [Nombre] por el de tu peque, escríbela a mano o imprímela y déjala junto a sus zapatos. Hay una respuesta a su carta, otra si ha pedido mucho, una para cuando se ha portado regular, la de la víspera y la de la mañana de Reyes. Si prefieres que Melchor, Gaspar y Baltasar le escriban por chat, también puedes abrir su portal.',
    who: 'los Reyes Magos',
    steps: [
      ['Elige la carta', 'Respuesta a su carta, si pide mucho, si se ha portado regular, víspera de Reyes o mañana del 6 de enero.'],
      ['Copia el texto', 'Pulsa «Copiar mensaje», pégala donde quieras y cambia [Nombre] por el de tu peque. Puedes imprimirla o escribirla a mano.'],
      ['Déjala junto a sus zapatos', 'Colócala con el agua y el turrón de los Reyes. Si quieres más magia, abre su portal y los Reyes le escriben por chat.'],
    ],
    chat: [
      { from: 'personaje', text: 'Querido Mateo, soy Melchor. Hemos recibido tu carta en Oriente y la hemos leído los tres Reyes. ¡Qué ilusión!' },
      { from: 'ninio', text: '¿Vais a traerme todo lo que he pedido?' },
      { from: 'personaje', text: 'Los camellos van muy cargados, pero elegiremos con mucho cariño lo que más te va a gustar.' },
    ],
    ideasTitle: 'Cartas de los Reyes Magos para copiar',
    ideasHint: 'Cambia [Nombre] por el de tu peque. Cada carta se deja junto a sus zapatos, con el agua y el turrón.',
    ideas: [
      { situation: 'Respuesta a su carta', text: 'Querido/a [Nombre]: Tu carta ha llegado a Oriente y los tres Reyes Magos la hemos leído con mucha atención. Hemos apuntado todo lo que nos pides. Seguimos tu estrella hasta tu casa: ¡pórtate muy bien estos días! Melchor, Gaspar y Baltasar.' },
      { situation: 'Si ha pedido muchas cosas', text: 'Querido/a [Nombre]: Hemos leído tu larga lista con muchísimo cariño. Los camellos no pueden con todo, así que hemos elegido lo que más ilusión te va a hacer. Lo importante es que estés muy contento/a. Los Reyes Magos.' },
      { situation: 'Si se ha portado regular', text: 'Querido/a [Nombre]: Nos han llegado noticias de que algunos días no has estado tan atento/a como te gustaría. Aún estás a tiempo: unos días de buen comportamiento y los camellos dejarán sus regalos en tu casa. Confiamos en ti. Los Reyes Magos.' },
      { situation: 'Si algún regalo no puede llegar', text: 'Querido/a [Nombre]: Hay regalos que son muy difíciles de llevar en camello, pero te hemos preparado otros pensados con mucho cariño. Esperamos que te gusten. Los Reyes Magos.' },
      { situation: 'Víspera de Reyes (5 de enero)', text: 'Querido/a [Nombre]: Esta noche pasamos por tu casa con los camellos. Deja tus zapatos preparados, un poco de agua para ellos y algo de turrón para nosotros, y acuéstate pronto. ¡Hasta mañana! Melchor, Gaspar y Baltasar.' },
      { situation: 'Mañana de Reyes (6 de enero)', text: 'Querido/a [Nombre]: Hemos pasado por tu casa mientras dormías. Gracias por el agua para los camellos y por el turrón: estaban deliciosos. ¡Mira junto a tus zapatos! Feliz Día de Reyes. Melchor, Gaspar y Baltasar.' },
    ],
    countdown: { title: 'Llegan los Reyes Magos en…', dateText: 'Noche de Reyes · 5 de enero', month: 1, day: 5 },
    extra: {
      title: 'Cuándo dejar cada carta',
      text: 'La carta de respuesta se deja unos días antes de la noche del 5 de enero, para que tu peque sepa que los Reyes han leído la suya. La de la víspera, esa misma noche, junto a los zapatos. Y la de la mañana de Reyes, junto a los regalos, para que la encuentre al despertar. Si prefieres no escribir a mano, copia el texto y pégalo en tu editor.',
    },
    links: [{ href: '/como-escribir-carta-reyes-magos', label: 'Cómo escribir la carta a los Reyes Magos: guía y ejemplos' }, { href: '/historia-reyes-magos', label: 'La historia de los Reyes Magos contada para niños' }, { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos: que le escriban a tu peque por su nombre' }, { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar' }],
    sections: [
      {
        id: 'carta-bebe',
        title: '¿Se puede escribir una carta a los Reyes para un bebé?',
        answer: 'Sí. Los Reyes la leen aunque el peque todavía no sepa leer, y la carta queda como recuerdo para guardar.',
        paragraphs: [
          'Escríbela en letra grande y clara, en tres o cuatro líneas, y guárdala junto a su primer libro de cuentos o su juguete favorito.',
        ],
        items: [
          'Modelo corto: «Queridísimo/a [Nombre]: los Reyes te hemos visto crecer. Este año te traemos algo para jugar y descubrir. Con cariño, los Reyes Magos.»',
          'Qué pedir a esa edad: juguetes por tipo (sonido, encajar piezas, cuentos de tela), no por marca.',
          'Elige juguetes para su edad: mira siempre la indicación del fabricante.',
        ],
      },
    ],
    faq: [
      { q: '¿Cómo respondo a la carta a los Reyes Magos de mi hijo?', a: 'Copia la carta de respuesta de esta página, cambia [Nombre] por el de tu peque, comenta algo concreto de lo que pidió y déjala junto a sus zapatos unos días antes del 5 de enero.' },
      { q: '¿Qué hago si pide muchas cosas?', a: 'Es normal. Los Reyes pueden contestar que no todo cabe en los camellos y que han elegido con cariño lo que más ilusión le va a hacer. Hay una carta preparada para ese caso.' },
      { q: '¿Qué escribo si no puedo traerle un regalo que pidió?', a: 'Una carta que explique que ese regalo es muy difícil de llevar, y que celebre los que sí llegan. Tienes un modelo en «Si algún regalo no puede llegar».' },
      { q: '¿Hay carta de los Reyes Magos para imprimir o editable?', a: 'Puedes copiar cualquier carta de esta página y pegarla en tu editor (Word, Google Docs, Canva) para imprimirla o cambiarla a tu gusto.' },
      { q: '¿Cuándo se entrega la carta de los Reyes Magos?', a: 'No hay fecha oficial. La respuesta a su carta suele dejarse unos días antes de la noche del 5 de enero; la de la víspera, esa misma noche, y la de la mañana de Reyes, junto a los regalos.' },
      { q: '¿Pueden los Reyes escribirle por chat en vez de con una carta?', a: 'Sí. Creas su portal, eliges a los Reyes Magos (o a uno solo) y le das su enlace privado: le escriben por su nombre y los mensajes los escribes tú desde tu panel. __FREE__ Funciona sin descargar nada.' },
    ],
  },
  'carta-olentzero': {
    id: 'carta-olentzero',
    path: '/carta-olentzero',
    characterId: 'olentzero',
    short: 'Cartas de Olentzero',
    related: ['olentzero', 'papa-noel', 'reyes-magos'],
    title: 'Olentzero: carta para copiar e imprimir',
    description: 'Carta de Olentzero para imprimir o copiar, para niños: respuesta a su carta (con Mari Domingi), buen comportamiento, Nochebuena y mañana de Navidad.',
    h1: 'Cartas de Olentzero para niños: respuesta a su carta y más (para copiar)',
    lead: 'Aquí tienes cartas de Olentzero listas para copiar: cambia [Nombre] por el de tu peque, escríbela a mano o imprímela y déjala junto a la chimenea o al árbol. Hay una respuesta a su carta, otra de bienvenida, una para cuando se ha portado bien, la de Nochebuena y la de la mañana de Navidad. Si prefieres que Olentzero le escriba por chat, también puedes abrir su portal.',
    who: 'Olentzero',
    steps: [
      ['Elige la carta', 'Respuesta a su carta, bienvenida, buen comportamiento, Nochebuena o mañana de Navidad.'],
      ['Copia el texto', 'Pulsa «Copiar mensaje», pégala donde quieras y cambia [Nombre] por el de tu peque. Puedes imprimirla o escribirla a mano.'],
      ['Déjala en un sobre', 'Colócala junto al árbol o la chimenea. Si quieres más magia, abre su portal y Olentzero le escribe por chat.'],
    ],
    chat: [
      { from: 'personaje', text: '¡Hola, Ane! Soy Olentzero, el carbonero. Estoy en el monte preparando el carbón y los regalos para Nochebuena. ¿Cómo te has portado este año?' },
      { from: 'ninio', text: '¡Muy bien! ¿Vendrás a mi casa?' },
      { from: 'personaje', text: 'Claro que sí. Bajaré del monte cuando se haga de noche.' },
    ],
    ideasTitle: 'Cartas de Olentzero para copiar',
    ideasHint: 'Cambia [Nombre] por el de tu peque. Cada carta se deja en un sobre, en un sitio visible de casa.',
    ideas: [
      { situation: 'Respuesta a su carta (con Mari Domingi)', text: 'Querido/a [Nombre]: Tu carta ha llegado al monte y Mari Domingi y yo la hemos leído junto al fuego. Hemos apuntado todo lo que nos pides. Seguid portándoos bien: en Nochebuena bajaré a vuestra casa con mi saco. Olentzero.' },
      { situation: 'Primera carta de bienvenida', text: 'Querido/a [Nombre]: Soy Olentzero, el carbonero del monte. Hoy te escribo por primera vez, mientras hago carbón y preparo mi cesta. Dentro de poco bajaré al pueblo. ¡Ya falta poco! Olentzero.' },
      { situation: 'Para un niño que se ha portado bien', text: 'Querido/a [Nombre]: En el monte me han contado que has ayudado en casa y has sido muy cariñoso/a. A un carbonero eso le llena de alegría. Sigue así hasta Nochebuena. Olentzero.' },
      { situation: 'Si pide algo muy grande', text: 'Querido/a [Nombre]: He leído tu carta con mucho cariño. Algunas cosas no caben en mi cesta, pero te prometo que elegiré algo que te haga mucha ilusión. Olentzero.' },
      { situation: 'Carta de Nochebuena', text: 'Querido/a [Nombre]: Esta noche bajo del monte con mi txapela, mi pipa y mi cesta de regalos. Acuéstate pronto y duerme bien: paso mientras sueñas. Feliz Navidad. Olentzero.' },
      { situation: 'Mañana de Navidad', text: 'Querido/a [Nombre]: Anoche pasé por tu casa y dejé algo para ti. Gracias por esperarme tan bien. ¡Feliz Navidad! Olentzero.' },
    ],
    countdown: { title: 'Olentzero baja del monte en…', dateText: 'Nochebuena · 24 de diciembre', month: 12, day: 24 },
    extra: { title: 'Cuándo dejar cada carta', text: 'La carta de respuesta se deja unos días antes de Nochebuena. La de Nochebuena, esa misma noche junto al árbol o la chimenea, y la de la mañana de Navidad, junto a los regalos. En muchas casas vascas y navarras, Olentzero baja el 24 por la tarde; los niños le esperan con canciones.' },
    links: [{ href: '/chat-olentzero', label: 'Chat con Olentzero: que le escriba a tu peque en castellano o euskera' }, { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar' }],
    faq: [
      { q: '¿Cómo respondo a la carta a Olentzero de mi hijo?', a: 'Copia la carta de respuesta de esta página, cambia [Nombre] por el de tu peque, comenta algo concreto de lo que pidió y déjala en un sobre junto al árbol o la chimenea unos días antes de Nochebuena.' },
      { q: '¿Quién es Mari Domingi?', a: 'En muchas versiones de la tradición es la compañera de Olentzero. En la carta de respuesta aparece para que tu peque sepa que los dos leen su carta.' },
      { q: '¿Hay carta de Olentzero para imprimir o editable?', a: 'Puedes copiar cualquier carta de esta página y pegarla en tu editor (Word, Google Docs, Canva) para imprimirla o cambiarla a tu gusto.' },
      { q: '¿Puede Olentzero escribirle por chat en euskera?', a: 'Sí. Creas su portal, eliges a Olentzero y el idioma (castellano o euskera): el mensaje lo escribes tú desde tu panel. __FREE__ Funciona sin descargar nada.' },
      { q: '¿Cuándo baja Olentzero?', a: 'En Nochebuena, el 24 de diciembre. En muchos pueblos y barrios se le recibe esos días con pasacalles y villancicos.' },
    ],
  },
  'carta-tio': {
    id: 'carta-tio',
    path: '/carta-tio-de-nadal',
    characterId: 'tio_nadal',
    short: 'Cartas del Tió de Nadal',
    related: ['tio-de-nadal', 'papa-noel', 'reyes-magos'],
    title: 'Cartas del Tió de Nadal para copiar',
    description: 'Cartas del Tió de Nadal para niños, listas para copiar: presentación, comida, mantita, canción y mañana de Navidad. Para tu peque, en castellano.',
    h1: 'Cartas del Tió de Nadal para niños: presentación, comida, canción y más (para copiar)',
    lead: 'Aquí tienes cartas del Tió de Nadal (el Caga Tió) listas para copiar: cambia [Nombre] por el de tu peque, escríbela a mano o imprímela y déjala junto al tronco, bajo su mantita. Hay una de presentación, otra para pedirle de comer, otra para la mantita, la de la canción y la de la mañana de Navidad. Si prefieres que el Tió le escriba por chat, también puedes abrir su portal.',
    who: 'el Tió de Nadal',
    steps: [
      ['Elige la carta', 'Presentación, comida, mantita, canción o mañana de Navidad.'],
      ['Copia el texto', 'Pulsa «Copiar mensaje», pégala donde quieras y cambia [Nombre] por el de tu peque. Puedes imprimirla o escribirla a mano.'],
      ['Déjala junto al tronco', 'Colócala debajo de su mantita. Si quieres más magia, abre su portal y el Tió le escribe por chat.'],
    ],
    chat: [
      { from: 'personaje', text: '¡Hola, Pau! Soy el Tió de Nadal. Llevo un rato con la tripa vacía... ¿Me darías un poquito de comer?' },
      { from: 'ninio', text: '¡Claro! ¿Qué quieres?' },
      { from: 'personaje', text: 'Unas migas de pan y unas mondas de mandarina me encantan. Y tápame con una mantita, que hace mucho frío.' },
    ],
    ideasTitle: 'Cartas de Tió de Nadal para copiar',
    ideasHint: 'Cambia [Nombre] por el de tu peque. Cada carta se deja en un sobre, en un sitio visible de casa.',
    ideas: [
      { situation: 'Carta de presentación', text: 'Querido/a [Nombre]: Soy el Tió de Nadal y acabo de llegar a tu casa. Estoy un poco cansado del viaje y necesito que me cuides hasta Navidad. Dame de comer y tápame con una mantita. ¡Ya verás lo que pasa! Tu Tió.' },
      { situation: 'Para pedirle de comer', text: 'Querido/a [Nombre]: Tengo muchísima hambre. ¿Me dejas un poco de pan, mandarina o turrón en mi platito? Cuanto mejor me alimentes, más regalos podré hacerte. Gracias. Tu Tió.' },
      { situation: 'Para la mantita', text: 'Querido/a [Nombre]: Esta noche hace mucho frío. ¿Podrías taparme con una mantita para que no me resfríe? Así dormiré calentito. Tu Tió.' },
      { situation: 'Cuando le toca cantar', text: 'Querido/a [Nombre]: Ya es Navidad. Es el momento: canta conmigo la canción, dame golpecitos con el palo y verás las sorpresas. Tu Tió.' },
      { situation: 'Si tarda en «cagar» regalos', text: 'Querido/a [Nombre]: Hoy me cuesta un poquito. Dame más golpecitos, canta más alto y tápame muy bien. ¡Mañana verás qué sorpresas! Tu Tió.' },
      { situation: 'Mañana de Navidad', text: 'Querido/a [Nombre]: ¡Mira lo que he dejado debajo de mi mantita! Gracias por cuidarme tan bien estos días. ¡Feliz Navidad! Tu Tió.' },
    ],
    countdown: { title: 'El Tió de Nadal «caga» regalos en…', dateText: 'Navidad · 25 de diciembre', month: 12, day: 25 },
    extra: { title: 'Cuándo dejar cada carta', text: 'La de presentación, el día que llega el Tió (en muchas casas, hacia el 8 de diciembre). Las de comida y mantita, durante los días siguientes. La de la canción, en Navidad, y la última, junto a los regalos. Si prefieres no escribir a mano, copia el texto y pégalo en tu editor.' },
    links: [{ href: '/chat-tio-de-nadal', label: 'Chat con el Tió de Nadal: que le escriba a tu peque en castellano o catalán' }, { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' }],
    faq: [
      { q: '¿Cómo hago una carta del Tió de Nadal para mi hijo?', a: 'Copia una de las cartas de esta página, cambia [Nombre] por el de tu peque y déjala junto al tronco, debajo de su mantita.' },
      { q: '¿Cuándo se empieza a cuidar al Tió?', a: 'Según la tradición, desde el 8 de diciembre en muchas casas: cada día se le da de comer y se le tapa con una manta. En Navidad se le canta y se le golpea con un palo.' },
      { q: '¿Hay carta del Tió de Nadal para imprimir o editable?', a: 'Puedes copiar cualquier carta de esta página y pegarla en tu editor (Word, Google Docs, Canva) para imprimirla o cambiarla a tu gusto.' },
      { q: '¿Puede el Tió escribirle por chat en catalán?', a: 'Sí. Creas su portal, eliges al Tió de Nadal y el idioma (castellano o catalán): el mensaje lo escribes tú desde tu panel. __FREE__ Funciona sin descargar nada.' },
    ],
  },
  'carta-apalpador': {
    id: 'carta-apalpador',
    path: '/carta-apalpador',
    characterId: 'apalpador',
    short: 'Cartas del Apalpador',
    related: ['apalpador', 'papa-noel', 'reyes-magos'],
    title: 'Apalpador: carta para copiar e imprimir',
    description: 'Carta del Apalpador para imprimir o copiar, para niños: bienvenida, castañas, buena cena, Nochebuena y mañana de Navidad. Para tu peque, en castellano.',
    h1: 'Cartas del Apalpador para niños: bienvenida, castañas y Nochebuena (para copiar)',
    lead: 'Aquí tienes cartas del Apalpador, el gigante gallego de las castañas, listas para copiar: cambia [Nombre] por el de tu peque, escríbela a mano o imprímela y déjala junto a la puerta o el hogar. Hay una de bienvenida, otra para cuando cena bien, la de Nochebuena y la de la mañana de Navidad. Si prefieres que el Apalpador le escriba por chat, también puedes abrir su portal.',
    who: 'el Apalpador',
    steps: [
      ['Elige la carta', 'Bienvenida, buena cena, respuesta a su carta, Nochebuena o mañana de Navidad.'],
      ['Copia el texto', 'Pulsa «Copiar mensaje», pégala donde quieras y cambia [Nombre] por el de tu peque. Puedes imprimirla o escribirla a mano.'],
      ['Déjala junto a la puerta', 'Colócala con unas castañas. Si quieres más magia, abre su portal y el Apalpador le escribe por chat.'],
    ],
    chat: [
      { from: 'personaje', text: '¡Bo Nadal, Noa! Soy el Apalpador. Estoy en la montaña asando castañas para bajar a tu aldea en Nochebuena. ¿Has cenado bien hoy?' },
      { from: 'ninio', text: '¡Sí! Me he comido todo el puré.' },
      { from: 'personaje', text: '¡Eso me gusta mucho! Los niños que comen bien crecen fuertes.' },
    ],
    ideasTitle: 'Cartas de Apalpador para copiar',
    ideasHint: 'Cambia [Nombre] por el de tu peque. Cada carta se deja en un sobre, en un sitio visible de casa.',
    ideas: [
      { situation: 'Carta de bienvenida', text: 'Querido/a [Nombre]: ¡Bo Nadal! Soy el Apalpador, el gigante de la montaña. Bajo a las aldeas en Nochebuena con un saco de castañas y quería saludarte antes de ponerme en camino. Un abrazo grande. Apalpador.' },
      { situation: 'Cuando cena bien', text: 'Querido/a [Nombre]: Me han dicho en la montaña que cenas muy bien. ¡A un gigante eso le llena de alegría! Los niños que comen bien crecen fuertes y sanos. Sigue así. Apalpador.' },
      { situation: 'Respuesta a su carta', text: 'Querido/a [Nombre]: Tu carta ha llegado a la montaña y la he leído junto al fuego, mientras asaba castañas. Haré lo posible por dejarte algo especial. Apalpador.' },
      { situation: 'Carta de Nochebuena', text: 'Querido/a [Nombre]: Esta noche bajo de la montaña con mi saco de castañas. Voy a tocar tu barriguita mientras duermes para ver si has comido bien. ¡Duerme tranquilo/a! Apalpador.' },
      { situation: 'Mañana de Navidad', text: 'Querido/a [Nombre]: Anoche pasé por tu casa y te dejé castañas para que nunca pases hambre. ¿Las has encontrado ya? ¡Feliz Navidad! Apalpador.' },
      { situation: 'Despedida', text: 'Querido/a [Nombre]: Vuelvo a mi montaña hasta el año que viene. Gracias por esperarme. Cuida de tu familia y come mucho. ¡Hasta la próxima Navidad! Apalpador.' },
    ],
    countdown: { title: 'El Apalpador baja de la montaña en…', dateText: 'Nochebuena · 24 de diciembre', month: 12, day: 24 },
    extra: { title: 'Cuándo dejar cada carta', text: 'La de bienvenida, unos días antes de Nochebuena. La de buena cena, cuando toque. La de Nochebuena, esa misma noche junto a la puerta con unas castañas, y la de la mañana de Navidad, junto a los regalos. En algunas zonas el Apalpador viene en Nochevieja; adapta las fechas a tu familia.' },
    links: [{ href: '/chat-apalpador', label: 'Chat con el Apalpador: que le escriba a tu peque por su nombre' }, { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar' }],
    faq: [
      { q: '¿Cómo hago una carta del Apalpador para mi hijo?', a: 'Copia una de las cartas de esta página, cambia [Nombre] por el de tu peque y déjala junto a la puerta con unas castañas.' },
      { q: '¿Cuándo viene el Apalpador?', a: 'Tradicionalmente en Nochebuena, aunque en algunas zonas se celebra en Nochevieja.' },
      { q: '¿Hay carta del Apalpador para imprimir o editable?', a: 'Puedes copiar cualquier carta de esta página y pegarla en tu editor (Word, Google Docs, Canva) para imprimirla o cambiarla a tu gusto.' },
      { q: '¿Puede el Apalpador escribirle por chat?', a: 'Sí. Creas su portal, eliges al Apalpador y le das su enlace privado: el mensaje lo escribes tú desde tu panel. __FREE__ Funciona sin descargar nada.' },
    ],
  },
  ...ITFR_LANDINGS,
  ...CAEU_LANDINGS,
  ...MORE_LANDINGS,
  ...DIC12_LANDINGS,
};

/** Landings en español, en el orden en que se enlazan entre sí. */
export const LANDING_ORDER: LandingId[] = ['papa-noel', 'reyes-magos', 'rey-melchor', 'rey-gaspar', 'rey-baltasar', 'ratoncito-perez', 'elfo-navidad', 'olentzero', 'tio-de-nadal', 'apalpador'];

export const freeAnswerLang = (lang: LandingLang, payments: boolean, annual = false) =>
  lang === 'en'
    ? payments ? `You can try it free for ${TRIAL_DAYS} days, no card needed.` : annual ? 'At Christmas, each child’s first two magical beings are free. The rest of the year belongs to the Tooth Fairy’s friend: the Annual Pass (one-off €4.99, no subscription) opens every being for 12 months.' : 'Your little one’s first two magical beings are free, and no card is needed. If you want every magical being to write to them, there is a one-off Christmas Pass — no subscription.'
    : lang === 'it'
    ? payments ? `Può provarlo ${TRIAL_DAYS} giorni gratis, senza carta.` : annual ? 'A Natale, i primi due esseri magici di ogni piccolo sono gratis. Il resto dell’anno comanda il Topino dei denti: il suo portale si apre con il Pass annuale (pagamento unico, senza abbonamento), che include tutti gli esseri per 12 mesi.' : 'I primi due esseri magici del tuo piccolo sono gratis, e non serve la carta. Se vuoi che gli scrivano tutti gli esseri magici, c’è un Pass di Natale con pagamento unico, senza abbonamento.'
    : lang === 'fr'
      ? payments ? `Vous pouvez l’essayer ${TRIAL_DAYS} jours gratuitement, sans carte.` : annual ? 'À Noël, les deux premiers êtres magiques de chaque enfant sont gratuits. Le reste de l’année, c’est la Petite Souris qui commande : son portail s’ouvre avec le Pass annuel (paiement unique, sans abonnement), qui inclut tous les êtres pendant 12 mois.' : 'Les deux premiers êtres magiques de votre enfant sont gratuits, et sans carte bancaire. Si vous voulez que tous les êtres magiques lui écrivent, il existe un Pass de Noël en paiement unique, sans abonnement.'
      : lang === 'ca'
        ? payments ? `Pots provar-ho ${TRIAL_DAYS} dies gratis, sense targeta.` : annual ? 'Per Nadal, els dos primers éssers màgics de cada petit són gratis. La resta de l’any mana el Ratolí Pérez: el seu portal s’obre amb el Passi anual (pagament únic, sense subscripció), que inclou tots els éssers durant 12 mesos.' : 'Els dos primers éssers màgics del teu petit són gratis, i no demanen targeta. Si vols que li escriguin tots els éssers màgics, hi ha un Passi de Nadal de pagament únic, sense subscripció.'
        : lang === 'eu'
          ? payments ? `${TRIAL_DAYS} egunez doan proba dezakezu, txartelik gabe.` : annual ? 'Gabonetan, haur bakoitzaren lehen bi izaki magikoak doan dira. Urtearen gainerakoan Maritxu Teilatukoa da nagusi: bere ataria Urteko Pasearekin irekitzen da (ordainketa bakarra, harpidetzarik gabe), izaki guztiak 12 hilabetez barne.' : 'Zure txikiaren lehen bi izaki magikoak doan dira, eta ez da txartelik eskatzen. Izaki magiko guztiek idaztea nahi baduzu, ordainketa bakarreko Gabonetako Pasea dago, harpidetzarik gabe.'
          : freeAnswer(payments, annual);

