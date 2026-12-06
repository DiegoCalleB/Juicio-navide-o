import type { Faq } from '@/lib/seo';

/**
 * Guías informativas públicas (SEO de colas largas, 6-dic-2026): nombres del elfo, renos de Papá Noel, cuento del Ratoncito Pérez
 * e historia de los Reyes Magos. Texto propio y revisado: los datos históricos se dicen con cautela («según la tradición»).
 */
export interface GuideSection { h2: string; paras?: string[]; chips?: string[]; list?: { label: string; text?: string }[] }
export interface Guide {
  id: string;
  path: string;
  short: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Personaje con el que se abre /crear al pulsar el botón. */
  characterId: string;
  ctaLabel: string;
  sections: GuideSection[];
  faq: Faq[];
  links: { href: string; label: string }[];
}

const FREE = '__FREE__';

export type GuideId = 'nombres-elfo' | 'renos-papa-noel' | 'cuento-ratoncito' | 'historia-reyes';

export const GUIDES: Record<GuideId, Guide> = {
  'nombres-elfo': {
    id: 'nombres-elfo',
    path: '/nombres-elfo-travieso',
    short: 'Nombres para el elfo travieso',
    title: 'Nombres para el elfo travieso: 60 ideas',
    description: 'Nombres para el elfo travieso: divertidos, navideños, cortos y para elfa. Ideas para elegir el de tu elfo y cómo presentarlo en casa con una carta.',
    h1: 'Nombres para el elfo travieso: 60 ideas divertidas y originales',
    lead: 'Aquí tienes más de 60 nombres para el elfo travieso, agrupados por estilo, y un truco para que el nombre lo elija tu peque. Nuestro elfo se llama Chispa, pero cualquier nombre corto y alegre funciona.',
    characterId: 'duende_chispa',
    ctaLabel: 'Que el elfo le escriba por su nombre',
    sections: [
      { h2: 'Nombres divertidos y graciosos', chips: ['Pimpón', 'Cascabel', 'Bribón', 'Cosquillas', 'Gominola', 'Zascandil', 'Pelusín', 'Chiribita', 'Tarambana', 'Trasto', 'Chispín', 'Bolita', 'Pillín', 'Cachivache', 'Merengue'] },
      { h2: 'Nombres navideños', chips: ['Jengibre', 'Canela', 'Turrón', 'Polvorón', 'Mazapán', 'Muérdago', 'Acebo', 'Copito', 'Estrella', 'Villancico', 'Carámbano', 'Mantecado', 'Piruleta', 'Bastón', 'Cascanueces'] },
      { h2: 'Nombres cortos y fáciles de decir', paras: ['Para peques pequeños, mejor dos sílabas y sonidos sencillos.'], chips: ['Pipo', 'Tito', 'Lolo', 'Momo', 'Pepo', 'Kiko', 'Toto', 'Mimo', 'Bibi', 'Lulo', 'Tuti', 'Nino'] },
      { h2: 'Nombres para una elfa', chips: ['Luna', 'Brisa', 'Nieve', 'Pimpinela', 'Lentejuela', 'Azucena', 'Purpurina', 'Cascabela', 'Estrellita', 'Canelita', 'Pepita', 'Chispita'] },
      { h2: 'Nombres del Polo Norte', paras: ['Inspirados en el hielo, la nieve y las auroras de donde viene el elfo.'], chips: ['Aurora', 'Polar', 'Glaciar', 'Iglú', 'Témpano', 'Ventisca', 'Escarcha', 'Boreal', 'Nórdico'] },
      {
        h2: 'Cómo elegir el nombre del elfo',
        list: [
          { label: 'Que lo elija tu peque', text: 'Haced una votación en familia con tres o cuatro nombres de esta lista y que cada uno meta su papelito en una caja. El nombre ganador se estrena con la carta de llegada.' },
          { label: 'Corto y alegre', text: 'Dos o tres sílabas. Si es fácil de decir, tu peque lo repetirá cada mañana buscando al elfo.' },
          { label: 'Que no coincida con nadie de la familia', text: 'Evita nombres de personas cercanas para no mezclar al elfo con un hermano, un primo o una mascota.' },
          { label: 'Anúncialo con una carta', text: 'El elfo se presenta con su nombre en la carta de llegada y explica que lo ha elegido la familia.' },
        ],
      },
      { h2: 'Cómo presentar al elfo con su nombre', paras: ['Lo más bonito es que el nombre aparezca en la primera carta: «Soy [nombre], el elfo que vuestra familia ha elegido para vivir estas Navidades con vosotros». Tienes modelos de carta de llegada, bienvenida y despedida listos para copiar en nuestra página de cartas del elfo.'] },
    ],
    faq: [
      { q: '¿Cómo se llama el elfo travieso?', a: 'No tiene un nombre oficial: según la tradición, cada familia bautiza al suyo cuando llega. En Línea Mágica el elfo se llama Chispa, pero puedes ponerle el que prefieras.' },
      { q: '¿Cuándo se le pone nombre al elfo?', a: 'Lo mejor es el día que llega a casa, con la carta de llegada. Si ya lleva varios días, también vale hacerlo la mañana siguiente con una carta de bienvenida.' },
      { q: '¿Se puede cambiar el nombre después?', a: 'Sí, pero es más sencillo para tu peque mantenerlo todo el mes. Si cambias de nombre, el elfo puede contarlo en una nota.' },
      { q: '¿Puede un elfo tener nombre de niño o de niña?', a: 'Claro. Los elfos son de la magia: pueden llamarse como quieran. Hay nombres para elfo, para elfa y neutros en esta página.' },
      { q: '¿Puede el elfo escribirle a mi peque con su nombre?', a: 'Sí. Creas el portal de tu peque, eliges al elfo y le pones el nombre que hayáis escogido: el elfo le escribe por chat y tú contestas desde tu panel. ' + FREE },
    ],
    links: [
      { href: '/carta-elfo-travieso', label: 'Cartas del elfo travieso para copiar: llegada, bienvenida y despedida' },
      { href: '/ideas-elfo', label: 'Las 24 trastadas del elfo travieso, una por noche' },
      { href: '/chat-elfo-navidad', label: 'Chat con el elfo: que le escriba a tu peque cada mañana' },
    ],
  },
  'renos-papa-noel': {
    id: 'renos-papa-noel',
    path: '/renos-de-papa-noel',
    short: 'Los renos de Papá Noel',
    title: 'Renos de Papá Noel: nombres y cuántos son',
    description: 'Los nombres de los renos de Papá Noel, cuántos son, por qué Rudolph tiene la nariz roja y dónde vive Papá Noel. Explicado para niños, con datos reales.',
    h1: 'Los renos de Papá Noel: sus nombres, cuántos son y dónde viven',
    lead: 'Los renos de Papá Noel son nueve: Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen y Rudolph. Los ocho primeros aparecen en un poema de 1823 y Rudolph se sumó en 1939. Aquí tienes qué significa cada nombre y algunas curiosidades para contar a los peques.',
    characterId: 'papa_noel',
    ctaLabel: 'Que Papá Noel le escriba por su nombre',
    sections: [
      {
        h2: 'Los nueve renos y qué significan sus nombres',
        list: [
          { label: 'Dasher', text: 'El que corre veloz.' },
          { label: 'Dancer', text: 'El bailarín.' },
          { label: 'Prancer', text: 'El que brinca con elegancia.' },
          { label: 'Vixen', text: 'La zorrita, por lo astuta y traviesa.' },
          { label: 'Comet', text: 'El cometa.' },
          { label: 'Cupid', text: 'Cupido.' },
          { label: 'Donner (Donder)', text: 'Trueno. Viene de una palabra alemana y holandesa.' },
          { label: 'Blitzen (Blixem)', text: 'Rayo, también de origen alemán y holandés.' },
          { label: 'Rudolph (Rodolfo)', text: 'El reno de la nariz roja, el más famoso. En español se le llama a veces Rodolfo.' },
        ],
      },
      { h2: 'De dónde salen los nombres', paras: ['Los ocho primeros renos aparecen en el poema «Una visita de San Nicolás», publicado en 1823 y atribuido a Clement Clarke Moore. En el poema, Papá Noel los llama uno a uno por su nombre para que tiren del trineo.', 'Rudolph llegó mucho después: lo inventó Robert L. May en 1939 para una historia infantil de unos grandes almacenes estadounidenses, y su canción lo hizo famoso en todo el mundo.'] },
      { h2: '¿Por qué Rudolph tiene la nariz roja?', paras: ['En su historia, Rudolph nació con la nariz brillante y los demás renos se reían de él. Una Nochebuena de niebla muy espesa, Papá Noel le pidió que guiara el trineo con la luz de su nariz, y desde entonces es el reno que va el primero.'] },
      { h2: '¿Cuántos renos tiene Papá Noel?', paras: ['Con Rudolph son nueve. Según la versión, el trineo lo tiran ocho (los del poema) y Rudolph va delante alumbrando. Cada país y cada familia lo cuenta a su manera, así que puedes elegir la versión que más guste a tu peque.'] },
      { h2: '¿Qué comen los renos de Papá Noel?', paras: ['En la tradición, los niños dejan zanahorias y un poco de agua para los renos en Nochebuena. Los renos de verdad comen sobre todo líquenes y plantas de la tundra, pero a los renos mágicos les encantan las zanahorias.'] },
      { h2: '¿Dónde vive Papá Noel?', paras: ['Depende de a quién le preguntes. La tradición anglosajona dice que en el Polo Norte. En Finlandia se cuenta que vive en la Laponia finlandesa: la ciudad de Rovaniemi tiene la Aldea de Papá Noel junto al círculo polar, y la leyenda sitúa su casa en el monte Korvatunturi. En Dinamarca se dice que vive en Groenlandia.', 'En Línea Mágica, Papá Noel escribe a los niños desde el Polo Norte, rodeado de renos y duendes.'] },
    ],
    faq: [
      { q: '¿Cómo se llaman los renos de Papá Noel?', a: 'Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner (o Donder) y Blitzen, más Rudolph, el de la nariz roja. En español a veces se traducen: Rodolfo, Cometa, Cupido, Trueno y Rayo.' },
      { q: '¿Cuántos renos tiene Papá Noel?', a: 'Nueve contando a Rudolph. Los ocho primeros aparecen en un poema de 1823 y Rudolph se añadió en 1939.' },
      { q: '¿Por qué Rudolph tiene la nariz roja?', a: 'Según su historia, nació con la nariz brillante. Una Nochebuena con mucha niebla, Papá Noel le pidió que guiara el trineo con su luz.' },
      { q: '¿Qué comen los renos de Papá Noel?', a: 'En la tradición, zanahorias y agua que dejan los niños en Nochebuena. Los renos de verdad comen líquenes y plantas de la tundra.' },
      { q: '¿Dónde vive Papá Noel?', a: 'En el Polo Norte según la tradición anglosajona, en la Laponia finlandesa según Finlandia (Rovaniemi y el monte Korvatunturi) y en Groenlandia según Dinamarca.' },
      { q: '¿Puede Papá Noel escribirle a mi peque por su nombre?', a: 'Sí: creas su portal, eliges a Papá Noel y le das su enlace privado. Los mensajes los escribes tú desde tu panel. ' + FREE },
    ],
    links: [
      { href: '/chat-papa-noel', label: 'Chat con Papá Noel: que le escriba a tu peque por su nombre' },
      { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar' },
      { href: '/polo-norte', label: 'Rincones del Polo Norte: chistes, adivinanzas y el mapa' },
    ],
  },
  'cuento-ratoncito': {
    id: 'cuento-ratoncito',
    path: '/cuento-ratoncito-perez',
    short: 'El cuento del Ratoncito Pérez',
    title: 'El cuento del Ratoncito Pérez, resumido',
    description: 'El cuento del Ratoncito Pérez resumido para niños: quién lo escribió, dónde vive y por qué se lleva los dientes. Con su historia real y cartas para copiar.',
    h1: 'El cuento del Ratoncito Pérez (resumido para leer en voz alta)',
    lead: 'El Ratoncito Pérez lo inventó el escritor Luis Coloma, a finales del siglo XIX, para el rey niño Alfonso XIII, al que se le movía un diente. Aquí tienes el cuento resumido, en nuestras palabras, para leerlo en voz alta en un par de minutos.',
    characterId: 'raton_perez',
    ctaLabel: 'Que el Ratoncito le escriba por su nombre',
    sections: [
      {
        h2: 'El cuento, en versión resumida',
        paras: [
          'Había una vez un rey muy pequeño al que se le movía un diente. Un día, el diente se le cayó, y el rey se quedó muy serio mirando el huequito.',
          'En Madrid, en una caja de galletas de una confitería, vivía un ratoncito simpático llamado Pérez, que se enteró de lo que le pasaba al rey y decidió ayudarle.',
          'Esa noche, cuando todo el palacio dormía, el ratoncito salió de su caja, subió por las cortinas y llegó hasta la cama del niño. Con mucho cuidado, buscó el diente bajo la almohada y lo guardó.',
          'A cambio, dejó un regalo. Y por la mañana, el rey encontró su sorpresa y se olvidó de la pena del huequito. Desde entonces, cada vez que a un niño se le cae un diente, el Ratoncito Pérez sabe que tiene una visita que hacer.',
          'Esta es una versión libre y muy corta, no el texto original: el cuento de Luis Coloma es más largo y tiene muchos más detalles.',
        ],
      },
      { h2: 'Quién lo escribió y cuándo', paras: ['Lo escribió Luis Coloma, un escritor y sacerdote jesuita, para el rey Alfonso XIII cuando era un niño; según la tradición, por encargo de su madre, la reina regente María Cristina. Las fuentes no coinciden en la fecha exacta: se suele citar 1894, aunque algunas apuntan a 1891. Desde entonces, la costumbre de dejar el diente bajo la almohada se extendió por España y por muchos países de habla hispana.', 'El cuento original, completo y gratuito, está en el Proyecto Gutenberg: «Ratón Pérez: cuento infantil», de Luis Coloma.'] },
      { h2: '¿Dónde vive el Ratoncito Pérez?', paras: ['Según la leyenda, vive en Madrid, en una caja de galletas. La casa-museo del Ratoncito Pérez está en la calle Arenal, cerca de la Puerta del Sol, y mucha gente la visita en familia.'] },
      { h2: '¿Para qué quiere los dientes?', paras: ['Depende de la versión que cuentes en casa. La más popular dice que los usa para construir su casita o que los guarda en una colección muy especial. Lo importante es elegir una y contarla siempre igual para que no se líe tu peque.'] },
      {
        h2: 'Cómo contárselo a tu peque',
        list: [
          { label: 'Cuéntalo antes de que se caiga', text: 'Si el diente ya se mueve, lee el cuento en voz alta. Así sabrá que no pasa nada y que el Ratoncito vendrá.' },
          { label: 'Prepara una carta', text: 'Una carta del Ratoncito para el primer diente, otra para los siguientes y otra para el último. Tienes modelos listos para copiar.' },
          { label: 'Deja una sorpresa pequeña', text: 'Una moneda, un detalle o una nota bastan. Lo que de verdad le hace ilusión es encontrar algo suyo al despertar.' },
        ],
      },
    ],
    faq: [
      { q: '¿Quién inventó al Ratoncito Pérez?', a: 'El escritor y sacerdote jesuita Luis Coloma, a finales del siglo XIX (se suele citar 1894, aunque algunas fuentes dicen 1891), para el rey niño Alfonso XIII, al que se le movía un diente.' },
      { q: '¿Dónde vive el Ratoncito Pérez?', a: 'Según la leyenda, en una caja de galletas de una confitería de Madrid. La casa-museo está en la calle Arenal, cerca de la Puerta del Sol.' },
      { q: '¿Para qué quiere el Ratoncito Pérez los dientes?', a: 'Depende de la versión. La más popular dice que construye su casita con ellos o que los guarda en una colección. Elige una y cuéntala siempre igual.' },
      { q: '¿Es lo mismo que el Hada de los dientes?', a: 'Es la versión española. En los países de habla inglesa se llama Tooth Fairy (el Hada de los dientes) y deja una moneda bajo la almohada.' },
      { q: '¿Puede el Ratoncito escribirle a mi peque por su nombre?', a: 'Sí: creas su portal, eliges al Ratoncito Pérez y le das su enlace privado. Los mensajes los escribes tú desde tu panel. ' + FREE },
    ],
    links: [
      { href: '/carta-ratoncito-perez', label: 'Cartas del Ratoncito Pérez para copiar: primer diente, último diente y más' },
      { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez: que le escriba a tu peque' },
      { href: 'https://www.gutenberg.org/ebooks/36558', label: 'El cuento original completo, gratis, en el Proyecto Gutenberg (enlace externo)' },
    ],
  },
  'historia-reyes': {
    id: 'historia-reyes',
    path: '/historia-reyes-magos',
    short: 'La historia de los Reyes Magos',
    title: 'La historia de los Reyes Magos para niños',
    description: 'La historia de los Reyes Magos contada para niños: quiénes eran, por qué son tres, qué regalos llevaron y cómo nació la tradición de la cabalgata y los regalos.',
    h1: 'La historia de los Reyes Magos contada para niños',
    lead: 'Los Reyes Magos aparecen en el Evangelio de San Mateo como unos sabios que viajaron desde Oriente siguiendo una estrella para visitar al niño Jesús. Aquí tienes la historia, explicada sencilla, y las tradiciones que vinieron después.',
    characterId: 'melchor',
    ctaLabel: 'Que los Reyes le escriban por su nombre',
    sections: [
      { h2: 'Qué cuenta el Evangelio', paras: ['Según el Evangelio de San Mateo, unos magos de Oriente vieron una estrella extraordinaria y la siguieron hasta Belén. Allí encontraron al niño Jesús y le ofrecieron tres regalos: oro, incienso y mirra.', 'El Evangelio no dice cuántos eran, ni cómo se llamaban, ni que fueran reyes. Esos detalles se añadieron después, con la tradición.'] },
      { h2: 'Por qué son tres y cómo se llaman', paras: ['Como los regalos eran tres, la tradición decidió que los magos también eran tres. Con el tiempo se les llamó reyes y se les puso nombre: Melchor, Gaspar y Baltasar. Los nombres ya aparecen en obras de los primeros siglos del cristianismo, como un mosaico del siglo VI en Rávena (Italia).'] },
      {
        h2: 'Los tres Reyes y sus regalos',
        list: [
          { label: 'Melchor', text: 'El más anciano, de barba blanca. Lleva oro, el regalo de los reyes.' },
          { label: 'Gaspar', text: 'El más joven, de barba pelirroja. Lleva incienso, una resina aromática que se quemaba en las celebraciones.' },
          { label: 'Baltasar', text: 'De piel oscura y muy alegre. Lleva mirra, una resina que se usaba como perfume y medicina.' },
        ],
      },
      { h2: 'Cómo nació la tradición de los regalos', paras: ['En España y en muchos países de habla hispana, los Reyes Magos traen los regalos a los niños en la noche del 5 al 6 de enero, el día de la Epifanía. Los niños escriben una carta, dejan los zapatos preparados y, para los camellos, un poco de agua; para los Reyes, turrón o dulces.', 'Las cabalgatas, los desfiles en los que los Reyes reparten caramelos, se celebran la tarde del 5 de enero. La de Alcoy (Alicante) se considera la más antigua de España, con más de un siglo de historia.'] },
      {
        h2: 'Cómo contárselo a tu peque',
        list: [
          { label: 'Empieza por la estrella', text: 'La estrella que guía a los Reyes es lo que más ilusión suele hacer a los peques.' },
          { label: 'Escribid la carta juntos', text: 'Pídele que cuente qué ha hecho bien este año y qué le haría ilusión recibir.' },
          { label: 'Contesta como los Reyes', text: 'Tienes cartas de respuesta de los Reyes listas para copiar, con la víspera y la mañana del 6 de enero.' },
        ],
      },
    ],
    faq: [
      { q: '¿Quiénes eran los Reyes Magos?', a: 'Según el Evangelio de San Mateo, unos magos o sabios de Oriente que siguieron una estrella hasta Belén para visitar al niño Jesús. La tradición los convirtió en tres reyes.' },
      { q: '¿Por qué son tres los Reyes Magos?', a: 'Porque los regalos que llevaron eran tres: oro, incienso y mirra. El Evangelio no dice cuántos eran.' },
      { q: '¿Cómo se llaman los Reyes Magos?', a: 'Melchor, Gaspar y Baltasar. Sus nombres no aparecen en el Evangelio: se añadieron en la tradición de los primeros siglos.' },
      { q: '¿Qué regalo trajo cada Rey?', a: 'Melchor, oro; Gaspar, incienso; y Baltasar, mirra.' },
      { q: '¿Cuándo llegan los Reyes Magos?', a: 'En la noche del 5 al 6 de enero. La cabalgata se celebra la tarde del 5, y los regalos se encuentran la mañana del 6.' },
      { q: '¿Pueden los Reyes escribirle a mi peque por su nombre?', a: 'Sí: creas su portal, eliges a los Reyes (o a uno solo) y le das su enlace privado. Los mensajes los escribes tú desde tu panel. ' + FREE },
    ],
    links: [
      { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' },
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos: que le escriban a tu peque' },
      { href: '/chat-rey-melchor', label: 'Chat con el Rey Melchor' },
    ],
  },
};
