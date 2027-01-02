import type { Faq } from '@/lib/seo';

/**
 * Guías informativas públicas (SEO de colas largas, 6-dic-2026): nombres del elfo, renos de Papá Noel, cuento del Ratoncito Pérez
 * e historia de los Reyes Magos. Texto propio y revisado: los datos históricos se dicen con cautela («según la tradición»).
 */
export interface GuideSection { h2: string; paras?: string[]; chips?: string[]; list?: { label: string; text?: string; img?: string }[] }
export interface Guide {
  id: string;
  /** Idioma de la guía (por defecto español). */
  lang?: 'es' | 'en';
  path: string;
  short: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Personaje con el que se abre /crear al pulsar el botón. */
  characterId: string;
  ctaLabel: string;
  /** Si es true, la página pinta arriba la franja de medios que ya han publicado (solo /prensa). */
  mediosStrip?: boolean;
  /** Si es true, la página pinta tras el héroe la prueba de voz con los tres Reyes (solo /hablar-con-los-reyes-magos). */
  demoReyes?: boolean;
  /** Si es true, la página pinta el bloque con el enlace a los otros proyectos de Diego (solo /prensa y /sobre-linea-magica). */
  portfolioBlock?: boolean;
  /** Fecha real de publicación/actualización si difiere de CONTENT_UPDATED. */
  published?: string;
  publishedLabel?: string;
  modified?: string;
  modifiedLabel?: string;
  sections: GuideSection[];
  faq: Faq[];
  links: { href: string; label: string }[];
}

const FREE = '__FREE__';

export type GuideId = 'nombres-elfo' | 'renos-papa-noel' | 'cuento-ratoncito' | 'historia-reyes' | 'escribir-reyes' | 'escribir-papa-noel' | 'audio-papa-noel' | 'alternativa-videollamada' | 'alternativa-videollamada-reyes' | 'sobre-linea-magica' | 'mensaje-reyes' | 'hablar-reyes' | 'mensajes-elfo';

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
    description: 'Los nombres de los renos de Papá Noel, cuántos son, por qué Rodolfo tiene la nariz roja y dónde vive Papá Noel. Explicado para niños, con datos reales.',
    h1: 'Los renos de Papá Noel: sus nombres, cuántos son y dónde viven',
    lead: 'Los renos de Papá Noel son nueve: Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen y Rodolfo. Los ocho primeros aparecen en un poema de 1823 y Rodolfo se sumó en 1939. Aquí tienes qué significa cada nombre y algunas curiosidades para contar a los peques.',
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
          { label: 'Rodolfo (Rodolfo)', text: 'El reno de la nariz roja, el más famoso. En español se le llama a veces Rodolfo.' },
        ],
      },
      { h2: 'De dónde salen los nombres', paras: ['Los ocho primeros renos aparecen en el poema «Una visita de San Nicolás», publicado en 1823 y atribuido a Clement Clarke Moore. En el poema, Papá Noel los llama uno a uno por su nombre para que tiren del trineo.', 'Rodolfo llegó mucho después: lo inventó Robert L. May en 1939 para una historia infantil de unos grandes almacenes estadounidenses, y su canción lo hizo famoso en todo el mundo.'] },
      { h2: '¿Por qué Rodolfo tiene la nariz roja?', paras: ['En su historia, Rodolfo nació con la nariz brillante y los demás renos se reían de él. Una Nochebuena de niebla muy espesa, Papá Noel le pidió que guiara el trineo con la luz de su nariz, y desde entonces es el reno que va el primero.'] },
      { h2: '¿Cuántos renos tiene Papá Noel?', paras: ['Con Rodolfo son nueve. Según la versión, el trineo lo tiran ocho (los del poema) y Rodolfo va delante alumbrando. Cada país y cada familia lo cuenta a su manera, así que puedes elegir la versión que más guste a tu peque.'] },
      { h2: '¿Qué comen los renos de Papá Noel?', paras: ['En la tradición, los niños dejan zanahorias y un poco de agua para los renos en Nochebuena. Los renos de verdad comen sobre todo líquenes y plantas de la tundra, pero a los renos mágicos les encantan las zanahorias.'] },
      { h2: '¿Dónde vive Papá Noel?', paras: ['Depende de a quién le preguntes. La tradición anglosajona dice que en el Polo Norte. En Finlandia se cuenta que vive en la Laponia finlandesa: la ciudad de Rovaniemi tiene la Aldea de Papá Noel junto al círculo polar, y la leyenda sitúa su casa en el monte Korvatunturi. En Dinamarca se dice que vive en Groenlandia.', 'En Línea Mágica, Papá Noel escribe a los niños desde el Polo Norte, rodeado de renos y duendes.'] },
    ],
    faq: [
      { q: '¿Cómo se llaman los renos de Papá Noel?', a: 'Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner (o Donder) y Blitzen, más Rodolfo, el de la nariz roja. Algunos nombres también se traducen al español: Cometa, Cupido, Trueno y Rayo.' },
      { q: '¿Cuántos renos tiene Papá Noel?', a: 'Nueve contando a Rodolfo. Los ocho primeros aparecen en un poema de 1823 y Rodolfo se añadió en 1939.' },
      { q: '¿Por qué Rodolfo tiene la nariz roja?', a: 'Según su historia, nació con la nariz brillante. Una Nochebuena con mucha niebla, Papá Noel le pidió que guiara el trineo con su luz.' },
      { q: '¿Qué comen los renos de Papá Noel?', a: 'En la tradición, zanahorias y agua que dejan los niños en Nochebuena. Los renos de verdad comen líquenes y plantas de la tundra.' },
      { q: '¿Dónde vive Papá Noel?', a: 'En el Polo Norte según la tradición anglosajona, en la Laponia finlandesa según Finlandia (Rovaniemi y el monte Korvatunturi) y en Groenlandia según Dinamarca.' },
      { q: '¿Puede Papá Noel escribirle a mi peque por su nombre?', a: 'Sí: creas su portal, eliges a Papá Noel y le das su enlace privado. Los mensajes los escribes tú desde tu panel. ' + FREE },
    ],
    links: [
      { href: '/como-escribir-carta-papa-noel', label: 'Cómo escribir la carta a Papá Noel: guía y ejemplos por edad' },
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
      { href: '/cuanto-deja-el-ratoncito-perez', label: 'Cuánto deja el Ratoncito Pérez por un diente' },
      { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez: que le escriba a tu peque' },
      { href: 'https://www.gutenberg.org/ebooks/36558', label: 'El cuento original completo, gratis, en el Proyecto Gutenberg (enlace externo)' },
    ],
  },
  'escribir-reyes': {
    id: 'escribir-reyes',
    path: '/como-escribir-carta-reyes-magos',
    short: 'Cómo escribir la carta a los Reyes Magos',
    title: 'Carta a los Reyes Magos 2027: cómo escribirla, modelo y ejemplos por edad',
    description: 'Carta a los Reyes Magos 2027: cómo escribirla con tu peque, paso a paso, con modelo para copiar y ejemplos por edad. Y lo nuevo: puede escribirla y enviarla desde su propio portal, y los Reyes le contestan por chat.',
    modified: '2027-01-02',
    modifiedLabel: '2 de enero de 2027',
    h1: 'Cómo escribir la carta a los Reyes Magos: guía y ejemplos por edad',
    lead: 'La carta a los Reyes Magos se escribe en las semanas previas al 5 de enero y tiene cinco partes: saludo, cómo me he portado, qué pido, agradecimiento y despedida. Aquí tienes la guía paso a paso y ejemplos para peques de 3 a 10 años, listos para adaptar.',
    characterId: 'melchor',
    ctaLabel: 'Que los Reyes le escriban por su nombre',
    sections: [
      { h2: '¿Cuándo se escribe la carta a los Reyes Magos?', paras: ['No hay una fecha oficial. Lo habitual es escribirla a finales de diciembre o a principios de enero y entregarla antes de la noche del 5 de enero, que es cuando llegan los Reyes. Muchas familias la escriben después de Nochebuena, y en algunos sitios hay buzones reales o se entrega a un paje durante la cabalgata.'] },
      {
        h2: 'Las 5 partes de la carta',
        list: [
          { label: '1. El saludo', text: '«Queridos Reyes Magos» o «Queridos Melchor, Gaspar y Baltasar», con el nombre de tu peque.' },
          { label: '2. Cómo me he portado', text: 'Que cuente dos o tres cosas buenas del año (ayudar en casa, aprender a leer, compartir) y, si quiere, algo que quiere mejorar.' },
          { label: '3. Qué pido', text: 'Dos o tres regalos, no una lista infinita. Una idea tradicional: uno para jugar, uno para leer y uno para necesitar (ropa, material del cole).' },
          { label: '4. Agradecimiento y promesa', text: 'Dar las gracias y prometer algo sencillo, como dejar agua para los camellos o portarse bien estas semanas.' },
          { label: '5. Despedida y firma', text: 'Un beso, un dibujo o la firma de tu peque. Aunque sea un garabato, es lo que más gusta guardar después.' },
        ],
      },
      {
        h2: 'Ejemplos de carta a los Reyes Magos por edad',
        list: [
          { label: 'De 3 a 4 años (la escribe un adulto al dictado)', text: 'Queridos Reyes Magos: Me llamo [Nombre] y tengo 4 años. Este año me he portado bien casi siempre. Me gustaría un tren y un cuento. Os dejaré agua para los camellos. Gracias por venir. Un beso.' },
          { label: 'De 5 a 7 años', text: 'Queridos Reyes Magos: Soy [Nombre]. Este año he aprendido a leer y he ayudado a recoger mis juguetes. Os pido un juego de mesa, unos patines y un libro de dinosaurios. Gracias por todos los regalos. [Nombre].' },
          { label: 'De 8 a 10 años', text: 'Queridos Melchor, Gaspar y Baltasar: Este año me han ido bien las notas y he intentado ser más ordenado/a. Me gustaría una bicicleta, un libro de misterio y unas zapatillas. Si no pueden ser todas, lo que más ilusión me haría es la bicicleta. Muchas gracias por todo. [Nombre].' },
        ],
      },
      {
        h2: 'Escribirla y enviarla online, dentro de su portal',
        paras: ['En Línea Mágica, la carta también se escribe dentro del portal de tu peque: la escribe o la dicta en su chat, guiada por las mismas cinco partes, y queda enviada como una carta en la conversación, con forma de tarjeta de papel. No hace falta imprimirla ni echarla a un buzón: los Reyes la «reciben» en el propio chat.', 'Tú ves la carta en tu panel en cuanto la envía, y puedes contestarle como los Reyes —con un mensaje de texto o con la voz del Rey— acusando recibo y comentando lo que ha pedido. Es la manera de que su carta tenga respuesta el mismo día que la escribe.'],
      },
      {
        h2: 'Consejos para madres y padres',
        list: [
          { label: 'Que la escriba él o ella', text: 'Si aún no sabe escribir, que dicte y dibuje. La carta es suya aunque la mano sea la tuya.' },
          { label: 'Hacedla con calma', text: 'Hablad antes de qué ha pasado este año. Así la carta es más personal y menos una lista de pedidos.' },
          { label: 'Haced una foto', text: 'Guardad una foto de la carta: dentro de unos años será un recuerdo muy bonito.' },
          { label: 'Preparad la respuesta', text: 'Para que los Reyes contesten, tienes cartas de respuesta listas para copiar, con la víspera y la mañana del 6 de enero.' },
        ],
      },
    ],
    faq: [
      { q: '¿Cuándo se escribe la carta a los Reyes Magos?', a: 'No hay fecha oficial. Lo habitual es escribirla a finales de diciembre o principios de enero y entregarla antes de la noche del 5 de enero.' },
      { q: '¿Cómo se escribe una carta a los Reyes Magos?', a: 'Con cinco partes: saludo, cómo me he portado, qué pido (dos o tres regalos), agradecimiento y despedida con firma.' },
      { q: '¿Cuántos regalos hay que pedir a los Reyes Magos?', a: 'No hay una regla, pero dos o tres suele ser lo mejor. Una idea tradicional: uno para jugar, uno para leer y uno que se necesite.' },
      { q: '¿Qué hago con la carta una vez escrita?', a: 'Se puede dejar junto a los zapatos la noche del 5, entregar en un buzón real o a un paje en la cabalgata, o guardarla como recuerdo y que los Reyes la lean por la noche.' },
      { q: '¿Se puede escribir y enviar la carta a los Reyes Magos online?', a: 'Sí. En el portal de tu peque, la carta se escribe o se dicta dentro de su chat, guiada por una plantilla con las cinco partes, y queda enviada como una carta en la conversación. Tú la ves en tu panel y puedes responderle como los Reyes, con texto o con su voz. ' + FREE },
      { q: '¿Pueden los Reyes responder a la carta?', a: 'Sí: tienes cartas de respuesta de los Reyes Magos listas para copiar. También pueden escribirle por chat: creas su portal y los mensajes los escribes tú desde tu panel. ' + FREE },
    ],
    links: [
      { href: '/hablar-con-los-reyes-magos', label: 'Hablar con los Reyes Magos por chat: su carta les llega y le contestan' },
      { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar: respuesta a su carta y más' },
      { href: '/historia-reyes-magos', label: 'La historia de los Reyes Magos contada para niños' },
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos: que le escriban a tu peque' },
    ],
  },
  'escribir-papa-noel': {
    id: 'escribir-papa-noel',
    path: '/como-escribir-carta-papa-noel',
    short: 'Cómo escribir la carta a Papá Noel',
    title: 'Cómo escribir la carta a Papá Noel',
    description: 'Cómo escribir la carta a Papá Noel con tu peque: cuándo se escribe, las partes de la carta, ejemplos por edad y a dónde enviarla.',
    h1: 'Cómo escribir la carta a Papá Noel: guía y ejemplos por edad',
    lead: 'La carta a Papá Noel se escribe en diciembre, mejor antes del 20, y tiene cinco partes: saludo, cómo me he portado, qué pido, agradecimiento y despedida. Aquí tienes la guía paso a paso y ejemplos para peques de 3 a 10 años, listos para adaptar.',
    characterId: 'papa_noel',
    ctaLabel: 'Que Papá Noel le escriba por su nombre',
    sections: [
      { h2: '¿Cuándo se escribe la carta a Papá Noel?', paras: ['No hay una fecha oficial. Lo habitual es escribirla a principios o mediados de diciembre, con tiempo para que Papá Noel y sus duendes preparen los regalos antes de Nochebuena. Si la escribes tarde, no pasa nada: Papá Noel tiene muy buenos duendes.'] },
      {
        h2: 'Las 5 partes de la carta',
        list: [
          { label: '1. El saludo', text: '«Querido Papá Noel», con el nombre de tu peque y su edad.' },
          { label: '2. Cómo me he portado', text: 'Que cuente dos o tres cosas buenas del año y, si quiere, algo que quiere mejorar.' },
          { label: '3. Qué pido', text: 'Dos o tres regalos, ordenados de más a menos ilusión. Una carta corta es más fácil de «leer» en el taller.' },
          { label: '4. Agradecimiento y promesa', text: 'Dar las gracias por el trabajo del taller y prometer algo, como dejar galletas y zanahorias para los renos.' },
          { label: '5. Despedida y firma', text: 'Un abrazo, un dibujo o la firma de tu peque.' },
        ],
      },
      {
        h2: 'Ejemplos de carta a Papá Noel por edad',
        list: [
          { label: 'De 3 a 4 años (la escribe un adulto al dictado)', text: 'Querido Papá Noel: Me llamo [Nombre] y tengo 4 años. Me he portado bien. Me gustaría un camión y un peluche. Te dejaré galletas. Gracias. Un abrazo.' },
          { label: 'De 5 a 7 años', text: 'Querido Papá Noel: Soy [Nombre]. Este año he aprendido a nadar y he ayudado en casa. Te pido unos patines, un juego de mesa y un libro. Dejaré zanahorias para tus renos. Gracias por todo. [Nombre].' },
          { label: 'De 8 a 10 años', text: 'Querido Papá Noel: Este año he sacado buenas notas y he cuidado a mi hermano. Me gustaría una bicicleta, un libro y un juego para la consola. Si hay mucho trabajo en el taller, lo entiendo. Gracias por tu esfuerzo. [Nombre].' },
        ],
      },
      { h2: '¿Dónde se envía la carta a Papá Noel?', paras: ['Hay muchas tradiciones. En muchos sitios hay buzones de Papá Noel en centros comerciales y ayuntamientos. Finlandia, además, tiene la Oficina Principal de Correos de Papá Noel en Rovaniemi (Laponia), que recibe cartas de niños de todo el mundo. Y en casa, lo más sencillo es dejarla junto al árbol.'] },
      {
        h2: 'Consejos para madres y padres',
        list: [
          { label: 'Que la escriba él o ella', text: 'Si aún no sabe escribir, que dicte y dibuje.' },
          { label: 'Hacedla con calma', text: 'Hablad antes de qué ha pasado este año. Así la carta es más personal.' },
          { label: 'Preparad la respuesta', text: 'Papá Noel puede contestar: tienes cartas de respuesta listas para copiar, también para quien se ha portado regular o pide algo imposible.' },
        ],
      },
    ],
    faq: [
      { q: '¿Cuándo se escribe la carta a Papá Noel?', a: 'No hay fecha oficial. Lo habitual es a principios o mediados de diciembre, con tiempo antes de Nochebuena.' },
      { q: '¿Cómo se escribe una carta a Papá Noel?', a: 'Con cinco partes: saludo, cómo me he portado, qué pido (dos o tres regalos), agradecimiento y despedida con firma.' },
      { q: '¿Dónde se envía la carta a Papá Noel?', a: 'Hay buzones de Papá Noel en muchos sitios; Finlandia tiene la Oficina Principal de Correos de Papá Noel en Rovaniemi, que recibe cartas de todo el mundo; y en casa se puede dejar junto al árbol.' },
      { q: '¿Cuántos regalos hay que pedir a Papá Noel?', a: 'Dos o tres suele ser lo mejor; una carta corta es más fácil de leer en el taller.' },
      { q: '¿Puede Papá Noel responder a la carta?', a: 'Sí: tienes cartas de respuesta de Papá Noel listas para copiar. También puede escribirle por chat: creas su portal y los mensajes los escribes tú desde tu panel. ' + FREE },
    ],
    links: [
      { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar: respuesta a su carta y más' },
      { href: '/renos-de-papa-noel', label: 'Los renos de Papá Noel: nombres y dónde vive' },
      { href: '/chat-papa-noel', label: 'Chat con Papá Noel: que le escriba a tu peque por su nombre' },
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
      { href: '/como-escribir-carta-reyes-magos', label: 'Cómo escribir la carta a los Reyes Magos: guía y ejemplos por edad' },
      { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' },
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos: que le escriban a tu peque' },
      { href: '/chat-rey-melchor', label: 'Chat con el Rey Melchor' },
    ],
  },

  'audio-papa-noel': {
    id: 'audio-papa-noel',
    path: '/audio-papa-noel-personalizado',
    short: 'Audio de Papá Noel personalizado',
    title: 'Audio de Papá Noel con su nombre',
    description: 'Papá Noel saluda a tu peque por su nombre con un audio que escribes tú: guiones para copiar, duración por edad y chat privado sin app. Empezar es gratis.',
    h1: 'Un audio de Papá Noel que dice el nombre de tu peque',
    lead: 'En Línea Mágica, Papá Noel puede enviarle a tu peque un audio corto llamándole por su nombre, dentro de su chat privado. El texto lo escribes tú desde tu panel —con su nombre, sus gustos y lo que ha hecho esta semana— y llega con la voz de Papá Noel cuando tú decidas. No es una llamada en directo ni un vídeo: es un mensaje más de su conversación.',
    characterId: 'papa_noel',
    ctaLabel: 'Crear el portal de mi peque',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Cómo funciona en 3 pasos',
        list: [
          { label: '1. Crea su portal', text: 'Solo el nombre de pila de tu peque y elegir a Papá Noel. Tarda un minuto y no hace falta descargar nada.' },
          { label: '2. Dale su enlace privado', text: 'Se abre en el navegador del móvil o la tablet de casa. Papá Noel le saluda por su nombre en su chat.' },
          { label: '3. Escribe el audio', text: 'Desde tu panel escribes el texto y eliges si va como mensaje escrito o con la voz de Papá Noel, ahora o programado para Nochebuena.' },
        ],
      },
      {
        h2: 'Guiones de audio de Papá Noel para copiar',
        list: [
          { label: 'Primer saludo', text: '«¡Jo, jo, jo! Hola, [Nombre]. Soy Papá Noel y te escribo desde el Polo Norte. Los elfos me han hablado muy bien de ti. ¿Qué tal te has portado este año?»' },
          { label: 'Respuesta a su carta', text: '«[Nombre], he leído tu carta en el taller. Me ha encantado tu dibujo. He apuntado tus deseos en mi libreta dorada, sin prometer nada: los elfos están trabajando mucho.»' },
          { label: 'Ánimo si se ha portado regular', text: '«He oído que hoy ha sido un día difícil, [Nombre]. A todos nos pasa. Mañana es un día nuevo y confío en que lo vas a intentar con todas tus fuerzas.»' },
          { label: 'Nochebuena', text: '«Esta noche paso por tu casa, [Nombre]. Deja un poquito de leche y una galleta, y a dormir pronto: solo puedo entrar cuando los niños duermen.»' },
          { label: 'Mañana de Navidad', text: '«¡Feliz Navidad, [Nombre]! Anoche pasé por tu casa mientras dormías. Gracias por las galletas y por cuidar tan bien de tu familia.»' },
        ],
      },
      {
        h2: 'Cuánto debe durar el audio, según la edad',
        list: [
          { label: 'De 3 a 5 años', text: 'Frases muy cortas y cálidas: su nombre, una cosa buena concreta y una despedida. Unos 15 segundos bastan.' },
          { label: 'De 6 a 8 años', text: 'Pueden con 20-30 segundos: nombre, un detalle de su año, una pregunta y el cierre. Es la edad que más lo repite.' },
          { label: 'De 9 a 10 años', text: 'Un audio breve y con humor funciona mejor que uno largo. El detalle personal es lo que convence, no la duración.' },
        ],
      },
      { h2: 'Qué hace que el audio parezca de verdad', paras: ['Que Papá Noel sepa cosas que solo sabe quien conoce a tu peque: su nombre dicho dos veces, una buena acción concreta de esta semana, el nombre de su mascota o de su hermano, y una pista de su carta sin prometer ningún regalo. Como el texto lo escribes tú, cada audio es único y nunca dice nada que no quieras.'] },
    ],
    faq: [
      { q: '¿Cómo hago un audio de Papá Noel con el nombre de mi hijo?', a: 'Crea su portal en Línea Mágica con solo su nombre de pila, elige a Papá Noel y escribe el texto del audio desde tu panel. Llega a su chat privado con la voz del personaje, cuando tú decidas. ' + FREE },
      { q: '¿Es una llamada en directo con Papá Noel?', a: 'No. Es un audio dentro de un chat privado: el texto lo escribes tú y nadie improvisa con tu hijo. Puedes programarlo para Nochebuena o enviarlo al momento.' },
      { q: '¿Qué datos hay que dar?', a: 'Solo el nombre de pila. Nunca apellidos, dirección ni teléfono, y sin cuentas ni contraseñas: el portal se abre con un enlace privado.' },
      { q: '¿Cuánto cuesta el audio de Papá Noel?', a: FREE },
      { q: '¿Hace falta descargar una app?', a: 'No. Todo funciona desde el navegador del móvil, la tablet o el ordenador, con un enlace privado.' },
    ],
    links: [
      { href: '/chat-papa-noel', label: 'Chat con Papá Noel: que le escriba a tu peque por su nombre' },
      { href: '/alternativa-videollamada-papa-noel', label: '¿Videollamada con Papá Noel o chat controlado por la familia?' },
      { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar' },
      { href: '/como-escribir-carta-papa-noel', label: 'Cómo escribir la carta a Papá Noel' },
    ],
  },
  'alternativa-videollamada': {
    id: 'alternativa-videollamada',
    path: '/alternativa-videollamada-papa-noel',
    short: 'Alternativa a la videollamada con Papá Noel',
    title: '¿Videollamada con Papá Noel o chat familiar?',
    description: 'Comparativa honesta: videollamada o chat con IA frente a un chat privado donde la familia escribe los mensajes de Papá Noel. Sin cámara y sin desconocidos.',
    h1: '¿Videollamada con Papá Noel o chat controlado por la familia?',
    lead: 'Hay dos formas de que Papá Noel «hable» con tu peque en Navidad: una videollamada o un chat donde un personaje de IA improvisa en directo, o un chat privado donde los mensajes los escribe la familia. Línea Mágica es lo segundo: ningún desconocido ni ninguna IA habla con tu hijo; Papá Noel dice exactamente lo que tú escribes, con su nombre y, si quieres, con su voz.',
    characterId: 'papa_noel',
    ctaLabel: 'Crear el portal de mi peque',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Comparativa de formatos',
        list: [
          { label: 'Quién habla con tu peque', text: 'Videollamada/IA: un actor o un personaje de IA en directo. Línea Mágica: la familia, desde un panel privado.' },
          { label: 'Cámara y micrófono', text: 'Videollamada: sí, tu peque se ve y se oye. Línea Mágica: no se usa la cámara ni se graba vídeo suyo.' },
          { label: 'Datos que se piden', text: 'Según el servicio: correo, cuenta y datos del niño. Línea Mágica: solo el nombre de pila, sin cuentas ni contraseñas.' },
          { label: 'Control del contenido', text: 'En directo no puedes revisar lo que se dirá. Aquí cada mensaje lo escribes o lo apruebas tú antes de que llegue.' },
          { label: 'Momento de envío', text: 'La llamada es a una hora fija. El chat permite programar mensajes para la mañana, la víspera o la mañana de Navidad.' },
          { label: 'Precio', text: 'Las llamadas suelen cobrarse por minutos o por vídeo. En Línea Mágica empezar es gratis y sin tarjeta: cada peque tiene gratis a dos seres mágicos.' },
        ],
      },
      { h2: 'Cuándo puede encajar una videollamada', paras: ['Si tu peque es mayor, le hace ilusión ver a Papá Noel en pantalla y la familia está presente durante toda la llamada, una videollamada puede ser un momento bonito. Revisa antes qué datos piden, si graban la conversación y cuánto cuesta en total.'] },
      { h2: 'Cuándo encaja mejor el chat de la familia', paras: ['Si tu peque es pequeño, si prefieres que ningún desconocido ni ninguna IA improvise con él, o si quieres que Papá Noel sepa cosas concretas de su semana —su mascota, su cole, lo que ha hecho bien—, el chat controlado por la familia es más seguro y más personal. Además dura todo diciembre, no dos minutos.'] },
    ],
    faq: [
      { q: '¿Es seguro que mi hijo haga una videollamada con una IA de Papá Noel?', a: 'Depende del servicio: revisa qué datos pide, si usa cámara y micrófono, si graba la conversación y si un adulto puede estar presente. La alternativa sin esos riesgos es un chat privado donde la familia escribe los mensajes.' },
      { q: '¿Línea Mágica es una videollamada?', a: 'No. Es un chat privado con enlace: los mensajes de Papá Noel los escribe la familia y pueden llevar su voz en audio. No hay cámara ni nadie improvisando con tu hijo.' },
      { q: '¿Papá Noel puede hablarle por audio sin llamada?', a: 'Sí: escribes el texto y llega como audio con la voz de Papá Noel a su chat, ahora o programado. Tienes guiones listos en la página del audio personalizado.' },
      { q: '¿Cuánto cuesta Línea Mágica?', a: FREE },
    ],
    links: [
      { href: '/llamada-papa-noel', label: 'Llamada de Papá Noel: qué hay y qué no hay' },
      { href: '/audio-papa-noel-personalizado', label: 'Audio de Papá Noel personalizado con su nombre' },
      { href: '/chat-papa-noel', label: 'Chat con Papá Noel' },
      { href: '/sobre-linea-magica', label: 'Qué es Línea Mágica y qué no es' },
      { href: '/guia', label: 'Guía para padres: cómo funciona y qué datos se guardan' },
    ],
  },
  'alternativa-videollamada-reyes': {
    id: 'alternativa-videollamada-reyes',
    path: '/alternativa-videollamada-reyes-magos',
    short: 'Alternativa a la videollamada con los Reyes Magos',
    title: 'Videollamada con los Reyes Magos 2027: opciones y la alternativa sin cita',
    description: 'Videollamada con los Reyes Magos en 2027: qué opciones hay (Iberia, el 012 de Madrid o una IA de pago), cuándo se agotan las plazas y la alternativa sin cita ni cámara: un chat privado donde la familia escribe sus mensajes.',
    h1: '¿Videollamada con los Reyes Magos o chat controlado por la familia?',
    lead: 'Hay dos formas de que los Reyes Magos «hablen» con tu peque: una videollamada en directo —las que organizan Iberia o el 012 de la Comunidad de Madrid, o un personaje de IA que improvisa y se paga por minutos— o un chat privado donde los mensajes los escribe la familia. Línea Mágica es lo segundo: ningún desconocido ni ninguna IA habla con tu hijo; Melchor, Gaspar y Baltasar dicen exactamente lo que tú escribes, por su nombre y, si quieres, con su voz. Sin cita previa y a cualquier hora, hasta la misma noche del 5 de enero.',
    characterId: 'reyes_magos',
    ctaLabel: 'Crear el portal de mi peque',
    published: '2026-12-26',
    publishedLabel: '26 de diciembre de 2026',
    modified: '2027-01-02',
    modifiedLabel: '2 de enero de 2027',
    sections: [
      {
        h2: 'Comparativa de formatos',
        list: [
          { label: 'Quién habla con tu peque', text: 'Videollamada: un actor o un personaje de IA en directo. Línea Mágica: la familia, desde un panel privado.' },
          { label: 'Cita previa y plazas', text: 'Las videollamadas son a una hora cerrada y con plazas limitadas: las del 012 de Madrid o las de Iberia se agotan en días. El chat no necesita cita: funciona a cualquier hora, también la tarde del 5 de enero.' },
          { label: 'Cámara y micrófono', text: 'Videollamada: sí, tu peque se ve y se oye. Línea Mágica: no se usa la cámara ni se graba vídeo suyo.' },
          { label: 'Datos que se piden', text: 'Según el servicio: correo, cuenta, reserva y datos del niño. Línea Mágica: solo el nombre de pila, sin cuentas ni contraseñas.' },
          { label: 'Control del contenido', text: 'En directo no puedes revisar lo que se dirá. Aquí cada mensaje lo escribes o lo apruebas tú antes de que llegue.' },
          { label: 'Cuánto dura la magia', text: 'La llamada dura unos minutos y se acaba. El chat acompaña toda la espera: respuesta a su carta, mensajes durante los días previos, la víspera y la mañana del 6.' },
          { label: 'Precio', text: 'Las institucionales son gratis, pero con cita y plazas contadas; las de IA se cobran por minutos. En Línea Mágica empezar es gratis y sin tarjeta: cada peque tiene gratis a dos seres mágicos.' },
        ],
      },
      {
        h2: 'Qué videollamadas con los Reyes Magos hay',
        paras: ['Cada Navidad hay varias: Iberia ofrece vídeos personalizados con videollamada final; el 012 Reyes Magos de la Comunidad de Madrid hace videollamadas gratuitas por WhatsApp, con cita previa y plazas limitadas (prevé atender a unos 8.700 niños); y servicios como PapaNoel.chat venden videollamadas con un Rey de IA en tiempo real, pagadas por minutos. Son opciones reales si buscas la llamada en directo: esta página existe porque no todo el mundo la consigue —o no la quiere— y hay una alternativa.'],
      },
      { h2: 'Cuándo puede encajar una videollamada', paras: ['Si tu peque es mayor, le hace ilusión ver a un Rey en pantalla y la familia está presente durante toda la llamada, una videollamada puede ser un momento bonito. Revisa antes qué datos piden, si graban la conversación, con cuánta antelación hay que reservar y cuánto cuesta en total.'] },
      { h2: 'Cuándo encaja mejor el chat de la familia', paras: ['Si tu peque es pequeño, si te has quedado sin cita, si prefieres que ningún desconocido ni ninguna IA improvise con él, o si quieres que los Reyes sepan cosas concretas de su semana —su carta, su cole, lo que ha hecho bien—, el chat controlado por la familia es más seguro y más personal. Y no dura dos minutos: dura toda la espera hasta la noche del 5 de enero.'] },
    ],
    faq: [
      { q: '¿Línea Mágica es una videollamada con los Reyes Magos?', a: 'No. Es un chat privado con enlace: los mensajes de Melchor, Gaspar y Baltasar los escribe la familia y pueden llevar su voz en audio. No hay cámara, ni cita previa, ni nadie improvisando con tu hijo.' },
      { q: '¿Cómo consigo una videollamada con los Reyes Magos?', a: 'Cada Navidad las ofrecen Iberia (vídeo personalizado con videollamada), el 012 Reyes Magos de la Comunidad de Madrid (gratuita, por WhatsApp y con cita previa) y servicios de IA pagados por minutos como PapaNoel.chat. Las plazas son limitadas y se agotan: si te quedas sin cita, la alternativa es el chat privado de Línea Mágica.' },
      { q: '¿Los Reyes Magos pueden hablarle por audio sin llamada?', a: 'Sí: escribes el texto y llega como audio con la voz del Rey a su chat, ahora o programado para la víspera o la mañana del 6. Tienes guiones listos en la página del audio personalizado.' },
      { q: '¿Hasta cuándo puedo hablar con los Reyes Magos por chat?', a: 'Durante toda la época de Reyes, hasta pasadas las fiestas. Puedes abrir el portal hoy mismo y programar el mensaje de la víspera del 5 de enero.' },
      { q: '¿Cuánto cuesta Línea Mágica?', a: FREE },
    ],
    links: [
      { href: '/hablar-con-los-reyes-magos', label: 'Hablar con los Reyes Magos por chat' },
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos' },
      { href: '/audio-reyes-magos-personalizado', label: 'Audio de los Reyes Magos personalizado' },
      { href: '/mensaje-reyes-magos-personalizado', label: 'Mensaje de los Reyes Magos personalizado' },
      { href: '/como-escribir-carta-reyes-magos', label: 'Cómo escribir la carta a los Reyes Magos: guía y ejemplos' },
      { href: '/sobre-linea-magica', label: 'Qué es Línea Mágica y qué no es' },
      { href: '/guia', label: 'Guía para padres: cómo funciona y qué datos se guardan' },
    ],
  },
  'sobre-linea-magica': {
    id: 'sobre-linea-magica',
    path: '/sobre-linea-magica',
    short: 'Qué es Línea Mágica',
    title: 'Qué es Línea Mágica España y cómo funciona',
    portfolioBlock: true,
    description: 'Chat privado con Papá Noel, los Reyes o el elfo que escriben a tu peque por su nombre. Lo escribe tu familia. No es una llamada en directo. Empezar es gratis.',
    h1: 'Qué es Línea Mágica España',
    lead: 'Línea Mágica España (lineamagica.es; también buscado como «linea magica», sin tilde) es un servicio web español que crea un chat privado entre un niño y un personaje mágico: Papá Noel, los Reyes Magos, el elfo travieso Chispa, el Ratoncito Pérez y personajes regionales como Olentzero, el Tió de Nadal y el Apalpador. Los mensajes los escribe la familia desde un panel privado y pueden llevar la voz del personaje. No es una llamada en directo ni un vídeo en tiempo real: es un chat que la familia prepara. Funciona en el navegador, sin app ni cuentas, con un enlace privado. Empezar es gratis y sin tarjeta: cada peque tiene gratis a dos seres mágicos (diciembre de 2026).',
    characterId: 'papa_noel',
    ctaLabel: 'Crear el portal de mi peque',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Qué es y qué no es',
        list: [
          { label: 'Es un chat privado', text: 'Cada peque tiene su enlace privado, largo y aleatorio. Sin buscador, sin perfiles y sin cuentas: nadie puede encontrarle.' },
          { label: 'Lo escribe la familia', text: 'Los mensajes los escribe un familiar adulto desde su panel, con el nombre, los gustos y las anécdotas de su peque. Ningún desconocido ni ninguna IA improvisa con el niño.' },
          { label: 'No es una app', text: 'No hay que descargar nada: se abre desde el navegador del móvil, la tablet o el ordenador.' },
          { label: 'No es una llamada', text: 'No hay videollamada ni llamadas en directo. Los mensajes pueden llevar audio con la voz del personaje, programado por la familia.' },
          { label: 'No confundir', text: 'Es el servicio español de lineamagica.es, no otras aplicaciones de nombre parecido orientadas a otros países.' },
        ],
      },
      {
        h2: 'Línea Mágica (España) no es una app de llamadas con IA',
        paras: ['Hay servicios de nombre parecido en otros países. Este es el de España, en lineamagica.es, y su modelo es distinto: no hay llamadas en directo ni una IA improvisando con tu peque.'],
        list: [
          { label: 'La familia escribe', text: 'Cada mensaje lo escribe y lo controla un familiar adulto desde su panel: qué dice el personaje, cuándo llega y si lleva voz. Nada se improvisa.' },
          { label: 'Sin descargas ni cuentas', text: 'No es una app que haya que instalar: se abre en el navegador con un enlace privado, solo con el nombre de pila de tu peque.' },
          { label: 'Personajes de aquí', text: 'Papá Noel, los Reyes Magos, el elfo travieso Chispa y el Ratoncito Pérez, además de Olentzero, el Tió de Nadal y el Apalpador.' },
          { label: 'Empezar es gratis', text: 'Cada peque tiene gratis a dos seres mágicos, sin tarjeta. Si quieres que le escriban todos, el Pase de Navidad (pago único, sin suscripción) los abre para todos los peques hasta el 20 de enero. También puedes apoyar el proyecto con una aportación voluntaria.' },
        ],
      },
      {
        h2: 'Privacidad y datos',
        list: [
          { label: 'Solo el nombre de pila', text: 'Nunca apellidos, dirección, teléfono ni ubicación. Sin cámara.' },
          { label: 'Borrado automático', text: 'Las conversaciones se eliminan a los 45 días o pasadas las fiestas, y la familia puede borrar el portal cuando quiera.' },
          { label: 'Precio', text: 'Empezar es gratis y no pide tarjeta: cada peque tiene gratis a dos seres mágicos, y el Pase de Navidad (pago único) abre todos los demás. Existe además un apoyo económico voluntario para mantenerlo, aparte del Pase.' },
        ],
      },
      { h2: 'Personajes', paras: ['Papá Noel y el elfo travieso Chispa en Navidad; Melchor, Gaspar y Baltasar, juntos o por separado, para Reyes; el Ratoncito Pérez todo el año, cuando se cae un diente; y Olentzero (País Vasco y Navarra), el Tió de Nadal (Cataluña) y el Apalpador (Galicia) para las tradiciones de cada región. También hay versiones en inglés, italiano y francés.'] },
      {
        h2: 'Quién está detrás',
        paras: ['Línea Mágica es un proyecto personal de Diego de la Calle Berzal, su fundador. Lo creó y lo mantiene él mismo: diseña los personajes, escribe los textos y contesta en persona a las familias que escriben a hola@lineamagica.es. No hay una empresa ni un equipo comercial detrás: es un proyecto hecho en casa, con la ilusión por delante.'],
      },
      { h2: 'Dónde encontrar el servicio oficial', paras: ['El servicio de España es el de lineamagica.es. En redes usa el nombre Línea Mágica: Instagram @lineamagica.es y TikTok @lnea.mgica, además de Threads @lineamagica.es, Pinterest, Facebook y YouTube. Las opiniones de las familias están en Trustpilot (es.trustpilot.com/review/lineamagica.es). Si buscas «linea magica» y salen vías de escalada o servicios de otros países, no es este: aquí es un chat privado de Navidad para familias de España.'] },
    ],
    faq: [
      { q: '¿Qué es Línea Mágica?', a: 'Un servicio web español de chat privado: Papá Noel, los Reyes Magos, el elfo Chispa o el Ratoncito Pérez escriben a tu peque por su nombre y los mensajes los escribe la familia desde un panel privado.' },
      { q: '¿Es gratis Línea Mágica?', a: FREE },
      { q: '¿Hace falta descargar una app o crear una cuenta?', a: 'No. Se abre desde el navegador con un enlace privado, sin cuentas ni contraseñas.' },
      { q: '¿Quién escribe los mensajes?', a: 'La familia. Ningún desconocido ni ninguna IA habla con tu hijo; tú decides qué dice el personaje, cuándo llega y si lleva voz.' },
      { q: '¿Qué datos se guardan?', a: 'El nombre de pila, el personaje elegido y los mensajes de la conversación. Se borra solo a los 45 días o pasadas las fiestas, o antes si borras el portal.' },
      { q: '¿Línea Mágica es de España?', a: 'Sí. Línea Mágica España es el servicio de lineamagica.es, pensado para familias de España y sus tradiciones: Papá Noel, Reyes Magos, elfo travieso, Ratoncito Pérez y personajes regionales como Olentzero, el Tió de Nadal y el Apalpador.' },
      { q: '¿Cuál es el sitio oficial de Línea Mágica España?', a: 'lineamagica.es. En redes es Instagram @lineamagica.es y TikTok @lnea.mgica, además de Threads @lineamagica.es, Pinterest, Facebook y YouTube; las opiniones de las familias están en Trustpilot. No tiene relación con la vía de escalada Línea Mágica ni con servicios de nombre parecido de otros países.' },
      { q: '¿Es lo mismo que lineamagica.app?', a: 'No, no es el mismo servicio. Aquí, en lineamagica.es, no hay app que descargar ni llamadas con IA: es un chat privado en el navegador y los mensajes los escribe tu familia.' },
    ],
    links: [
      { href: '/guia', label: 'Guía para padres: cómo funciona paso a paso' },
      { href: '/chat-papa-noel', label: 'Chat con Papá Noel' },
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos' },
      { href: '/chat-elfo-navidad', label: 'Chat con el elfo travieso Chispa' },
      { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez' },
      { href: '/recursos', label: 'Cartas, ideas y guías de Navidad' },
      { href: '/privacidad', label: 'Política de privacidad' },
      { href: '/contacto', label: 'Contacto' },
    ],
  },
  'mensaje-reyes': {
    id: 'mensaje-reyes',
    path: '/mensaje-reyes-magos-personalizado',
    short: 'Mensaje de los Reyes Magos personalizado',
    title: 'Mensaje personalizado de los Reyes Magos: le escriben por su nombre',
    description: 'Los Reyes Magos le escriben a tu peque por su nombre: respuesta a su carta, víspera y mañana del 6 de enero, en un chat privado. Empezar es gratis.',
    h1: 'Un mensaje de los Reyes Magos con el nombre de tu peque',
    lead: 'Con Línea Mágica, Melchor, Gaspar y Baltasar —juntos o el Rey favorito de tu peque— le escriben por su nombre en un chat privado: acusan recibo de su carta, le preguntan cómo se ha portado y le hablan la víspera de Reyes. Los mensajes los escribes tú desde tu panel y pueden llevar la voz del Rey.',
    characterId: 'reyes_magos',
    ctaLabel: 'Crear el portal de mi peque',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    modified: '2027-01-02',
    modifiedLabel: '2 de enero de 2027',
    sections: [
      {
        h2: 'Mensajes de los Reyes para copiar',
        list: [
          { label: 'Respuesta a su carta', text: '«[Nombre], tu carta ha llegado a Oriente y la he leído con mucha atención. Cuéntame cuál es el regalo que más ilusión te haría y por qué.»' },
          { label: 'Si pide demasiado', text: '«He apuntado todos tus deseos, [Nombre]. Los camellos no pueden con todo, así que elegiré con cariño lo que más te va a gustar.»' },
          { label: 'Víspera de Reyes (5 de enero)', text: '«Estamos preparando los camellos, [Nombre]. Esta noche deja los zapatos listos, un poco de agua para ellos y a dormir pronto.»' },
          { label: 'Mañana del 6 de enero', text: '«¡Buenos días, [Nombre]! Hemos pasado por tu casa mientras dormías. ¿Has mirado ya junto a tus zapatos?»' },
          { label: 'Carbón con cariño', text: '«Este año te ha costado un poco portarte bien, [Nombre]. Te dejo un poco de carbón dulce y mucha confianza para el año que viene.»' },
        ],
      },
      { h2: 'Un Rey o los tres', paras: ['Puedes abrir un portal con los tres Reyes a la vez, que hablan en plural, o elegir al favorito de tu peque: Melchor, Gaspar o Baltasar tienen su propio chat. El portal funciona durante toda la época de Reyes y los mensajes se pueden programar para la víspera y la mañana del 6.'] },
    ],
    faq: [
      { q: '¿Cómo hago un mensaje personalizado de los Reyes Magos?', a: 'Crea el portal de tu peque con solo su nombre de pila, elige a los Reyes o a uno de ellos y escribe los mensajes desde tu panel. Le llegan a su chat privado, con texto o con la voz del Rey. ' + FREE },
      { q: '¿Puede escribir solo Melchor, Gaspar o Baltasar?', a: 'Sí. Cada Rey tiene su propio portal y su propia página; también puedes abrir uno con los tres juntos.' },
      { q: '¿Hasta cuándo puedo abrir el portal de Reyes?', a: 'Durante toda la época de Reyes, hasta pasadas las fiestas. Lo ideal es abrirlo cuando escriba su carta y programar el mensaje de la víspera.' },
      { q: '¿Es gratis?', a: FREE },
    ],
    links: [
      { href: '/hablar-con-los-reyes-magos', label: 'Hablar con los Reyes Magos por chat' },
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos' },
      { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' },
      { href: '/como-escribir-carta-reyes-magos', label: 'Cómo escribir la carta a los Reyes Magos' },
      { href: '/historia-reyes-magos', label: 'La historia de los Reyes Magos contada para niños' },
    ],
  },
  'hablar-reyes': {
    id: 'hablar-reyes',
    path: '/hablar-con-los-reyes-magos',
    short: 'Hablar con los Reyes Magos',
    title: 'Hablar con los Reyes Magos por chat',
    description: 'Hablar con los Reyes Magos es posible: Melchor, Gaspar y Baltasar escriben a tu peque por su nombre en un chat privado que controla la familia. Sin cuentas ni descargas. Empezar es gratis.',
    h1: 'Hablar con los Reyes Magos por chat',
    lead: 'Con Línea Mágica, tu peque puede hablar con los Reyes Magos en un chat privado: Melchor, Gaspar y Baltasar —juntos o su Rey favorito— le escriben por su nombre, acusan recibo de su carta y le acompañan hasta la noche del 5 de enero. Los mensajes los escribes tú desde tu panel, así que la magia la controla la familia. No es una llamada en directo.',
    characterId: 'reyes_magos',
    ctaLabel: 'Crear el portal de mi peque',
    demoReyes: true,
    published: '2026-12-26',
    publishedLabel: '26 de diciembre de 2026',
    modified: '2027-01-02',
    modifiedLabel: '2 de enero de 2027',
    sections: [
      {
        h2: 'Cómo funciona el chat con los Reyes Magos',
        paras: [
          'Creas el portal con solo el nombre de pila de tu peque, eliges a los tres Reyes o a su favorito y le das su enlace privado, que se abre en el navegador sin descargar nada ni crear ninguna cuenta. Desde tu panel escribes los mensajes —con texto o con la voz del Rey— y decides cuándo llegan a su chat.',
          'Tu peque lee los mensajes y puede contestar en el mismo chat. Ningún desconocido ni ninguna IA improvisa con tu hijo: cada palabra la escribe o la aprueba la familia.',
        ],
      },
      {
        h2: 'Los tres Reyes, o el favorito de tu peque',
        list: [
          { label: 'Melchor', img: '/icons/characters/melchor-192.png', text: 'El de la barba blanca. Según la tradición, su regalo es el oro. Puede acusar recibo de la carta de tu peque y contarle cómo va la travesía desde Oriente.' },
          { label: 'Gaspar', img: '/icons/characters/gaspar-192.png', text: 'Según la tradición, su regalo es el incienso. Puede preguntarle a tu peque cómo se ha portado este año y qué es lo que más ilusión le haría.' },
          { label: 'Baltasar', img: '/icons/characters/baltasar-192.png', text: 'Según la tradición, su regalo es la mirra. Es el que más sabe de camellos: puede contar cómo se preparan para la noche del 5 de enero.' },
          { label: 'Los tres juntos', text: 'También puedes abrir un portal con los tres Reyes a la vez, que hablan en plural y firman juntos sus mensajes.' },
        ],
      },
      {
        h2: 'De qué pueden hablar los Reyes con tu peque',
        list: [
          { label: 'Respuesta a su carta', text: '«[Nombre], tu carta ha llegado a Oriente y la he leído con mucha atención. Cuéntame cuál es el regalo que más ilusión te haría y por qué.»' },
          { label: 'Durante la espera', text: 'Le cuentan cómo van los camellos, qué hacen los pajes con las cartas y cuántas noches quedan para el 5 de enero.' },
          { label: 'Víspera de Reyes (5 de enero)', text: '«Estamos preparando los camellos, [Nombre]. Esta noche deja los zapatos listos, un poco de agua para ellos y a dormir pronto.»' },
          { label: 'Mañana del 6 de enero', text: '«¡Buenos días, [Nombre]! Hemos pasado por tu casa mientras dormías. ¿Has mirado ya junto a tus zapatos?»' },
        ],
      },
      { h2: 'Un chat privado, no una llamada en directo', paras: ['Hablar con los Reyes Magos en Línea Mágica no es una videollamada ni una llamada en directo: es un chat privado donde los mensajes llegan cuando la familia decide, sin cámara y sin nadie improvisando. El portal funciona durante toda la época de Reyes y los mensajes se pueden programar para la víspera y la mañana del 6.'] },
    ],
    faq: [
      { q: '¿Es gratis hablar con los Reyes Magos?', a: FREE },
      { q: '¿Quién escribe los mensajes de los Reyes Magos?', a: 'La familia. Tú escribes los mensajes desde tu panel y eliges cuándo llegan al chat privado de tu peque, con texto o con la voz del Rey. Ningún desconocido ni ninguna IA improvisa con tu hijo.' },
      { q: '¿Es seguro hablar con los Reyes Magos aquí?', a: 'Sí. Es un chat privado al que solo se entra con el enlace de tu peque, solo hace falta su nombre de pila para crear el portal y los mensajes los escribe y los controla la familia desde su panel.' },
      { q: '¿Se puede hablar con Melchor, Gaspar o Baltasar por separado?', a: 'Sí. Cada Rey tiene su propio portal y su propia voz; también puedes abrir uno con los tres juntos.' },
      { q: '¿Hasta cuándo se puede hablar con los Reyes Magos?', a: 'Durante toda la época de Reyes, hasta pasadas las fiestas. Lo ideal es abrir el portal cuando tu peque escriba su carta y programar el mensaje de la víspera del 5 de enero.' },
    ],
    links: [
      { href: '/mensaje-reyes-magos-personalizado', label: 'Mensaje de los Reyes Magos personalizado' },
      { href: '/audio-reyes-magos-personalizado', label: 'Audio de los Reyes Magos personalizado' },
      { href: '/como-escribir-carta-reyes-magos', label: 'Cómo escribir la carta a los Reyes Magos: guía y ejemplos' },
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos' },
      { href: '/alternativa-videollamada-reyes-magos', label: '¿Videollamada con los Reyes Magos o chat controlado por la familia?' },
      { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' },
    ],
  },
  'mensajes-elfo': {
    id: 'mensajes-elfo',
    path: '/mensajes-elfo-travieso',
    short: 'Mensajes del elfo travieso',
    title: 'Mensajes del elfo travieso para cada mañana',
    description: 'Notas y mensajes del elfo travieso para copiar cada mañana de diciembre, y cómo hacer que le escriba a tu peque por su nombre en un chat privado.',
    h1: 'Mensajes del elfo travieso para dejar cada mañana',
    lead: 'El elfo travieso vive de sus notas: una al llegar, una tras cada trastada y una al despedirse. Aquí tienes mensajes cortos para copiar cada mañana de diciembre y, si quieres ir un paso más allá, la forma de que el elfo le escriba a tu peque por su nombre en un chat privado, con la foto de la trastada.',
    characterId: 'duende_chispa',
    ctaLabel: 'Que el elfo le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Mensajes del elfo para copiar',
        list: [
          { label: 'Llegada', text: '«¡Hola, [Nombre]! Anoche aterricé desde el Polo Norte y he pasado la aduana con mi pasaporte. Me llamo Chispa y cada mañana estaré en un sitio distinto. ¿Me buscas?»' },
          { label: 'Tras una trastada', text: '«¡Anoche me divertí muchísimo, [Nombre]! He hecho una trastada en la cocina. Pista: huele a galletas. ¿La has visto?»' },
          { label: 'Escondite', text: '«Hoy me he escondido muy bien, [Nombre]. Si me encuentras antes del desayuno, te cuento un secreto del Polo Norte.»' },
          { label: 'Para que se porte bien', text: '«Esta noche tengo que contarle a Papá Noel cómo te has portado, [Nombre]. ¡Voy a decirle cosas buenísimas!»' },
          { label: 'Despedida', text: '«Me vuelvo al Polo Norte, [Nombre]. Ha sido el mejor diciembre de mi vida. Pórtate bien y nos vemos el año que viene.»' },
        ],
      },
      { h2: 'Nota en papel o mensaje en su chat', paras: ['La nota en papel junto a la trastada es el clásico. La versión en chat añade algo que el papel no puede: el elfo le saluda por su nombre, le manda la foto de la trastada y tu peque puede contestarle. Tú respondes como el elfo desde tu panel, cuando puedas, y puedes programar el mensaje para primera hora de la mañana.'] },
    ],
    faq: [
      { q: '¿Qué mensaje deja el elfo travieso el primer día?', a: 'Una carta de llegada: quién es, cómo se llama, que viene del Polo Norte y que cada mañana estará en un sitio distinto. Arriba tienes un modelo para copiar y en la página de cartas del elfo, más versiones.' },
      { q: '¿Puede el elfo escribirle a mi peque por su nombre?', a: 'Sí: creas su portal, eliges al elfo y le pones el nombre que hayáis escogido. Le escribe en un chat privado y tú contestas desde tu panel. ' + FREE },
      { q: '¿Cuándo se despide el elfo travieso?', a: 'Lo habitual es en Nochebuena, el 24 de diciembre, para volver al Polo Norte. Una nota de despedida cierra el mes con mucha ilusión.' },
      { q: '¿Es gratis?', a: FREE },
    ],
    links: [
      { href: '/ideas-elfo', label: 'Las 24 trastadas del elfo travieso, una por noche' },
      { href: '/carta-elfo-travieso', label: 'Cartas del elfo travieso: llegada, bienvenida y despedida' },
      { href: '/chat-elfo-navidad', label: 'Chat con el elfo travieso' },
      { href: '/nombres-elfo-travieso', label: 'Nombres para el elfo travieso: 60 ideas' },
    ],
  },
};
