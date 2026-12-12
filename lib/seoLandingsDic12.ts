import type { Landing } from '@/lib/seoLandings';

/**
 * Páginas nuevas de los briefs de 12-dic (docs/seo/briefs/02 y 03). Mundo mágico en voz de los personajes (REGLA DE ORO).
 * Sin cifras de dinero ni datos inventados: lo que no tiene fuente se dice como costumbre o idea.
 */
export type DicLandingId = 'cuanto-ratoncito' | 'cuenta-atras-reyes';

const FREE = '__FREE__';

export const DIC12_LANDINGS: Record<DicLandingId, Landing> = {
  'cuanto-ratoncito': {
    id: 'cuanto-ratoncito',
    path: '/cuanto-deja-el-ratoncito-perez',
    characterId: 'raton_perez',
    short: 'Cuánto deja el Ratoncito Pérez',
    related: ['ratoncito-perez', 'carta-ratoncito', 'elfo-navidad'],
    title: 'Cuánto deja el Ratoncito Pérez por un diente · Ideas',
    description: 'Cuánto deja el Ratoncito Pérez por un diente: no hay una cifra oficial, así que aquí tienes ideas de lo que puede dejar según la edad y la ocasión.',
    h1: 'Cuánto deja el Ratoncito Pérez por un diente',
    lead: 'No hay una cifra oficial: cada casa tiene su costumbre y el Ratoncito Pérez deja lo que quiere. Estas son ideas para el primer diente, los siguientes y el último, y para cuando se olvida el regalo.',
    who: 'el Ratoncito Pérez',
    steps: [
      ['Mira las ideas', 'Elige la que encaje con la edad de tu peque y con lo que te apetezca dejar.'],
      ['Deja el diente con cuidado', 'Pon el diente bajo la almohada, en su cajita o en un papelito doblado.'],
      ['Déjale su carta', 'Si quieres, acompaña el regalo con una de las cartas del Ratoncito para copiar.'],
    ],
    chat: [
      { from: 'ninio', text: '¿Cuánto me vas a dejar por este diente?' },
      { from: 'personaje', text: '¡Qué buen diente! Lo guardo en mi colección y te dejo algo bonito para tu primer diente caído. ¿Ya has pensado qué te gustaría?' },
    ],
    ideasTitle: 'Ideas de lo que puede dejar el Ratoncito',
    ideasHint: 'Son ideas, no tarifas: cada familia elige lo suyo.',
    ideas: [
      { situation: 'Primer diente (3 a 5 años)', text: 'Una moneda pequeña y brillante, o un regalo sencillo que quepa en la mano. Lo importante es la sorpresa de la mañana.' },
      { situation: 'Dientes siguientes (6 a 8 años)', text: 'Una moneda un poco mayor o un libro pequeño. Muchos peques guardan los dientes en una cajita para enseñarlos.' },
      { situation: 'Último diente de leche (9 a 12 años)', text: 'Un detalle más especial: un juego, un cuaderno o una carta de despedida del Ratoncito con un consejo para los dientes nuevos.' },
      { situation: 'Si no ha dejado nada', text: 'Pasa por alto la noche anterior y deja un mensaje del Ratoncito pidiendo perdón por el despiste. Esa noche, la sorpresa vuelve.' },
    ],
    extra: {
      title: 'Por qué no hay una cifra fija',
      text: 'El Ratoncito Pérez tiene origen en el cuento de Luis Coloma (1894), que vive en Madrid. El cuento no fija ninguna cantidad, así que cada casa decide cuánto deja. Lo que sí se mantiene es la costumbre de guardar el diente bajo la almohada.',
    },
    links: [
      { href: '/carta-ratoncito-perez', label: 'Cartas del Ratoncito Pérez para copiar' },
      { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez: que le escriba a tu peque por su nombre' },
    ],
    faq: [
      { q: '¿Cuánto deja el Ratoncito Pérez por un diente?', a: 'No hay una cifra oficial. El cuento no la fija y cada familia tiene su costumbre. En esta página tienes ideas de lo que puede dejar según la edad y la ocasión.' },
      { q: '¿Cuánto dejaba antes el Ratoncito Pérez?', a: 'Tampoco hay una cifra histórica fiable. Lo que se mantiene de generación en generación es la costumbre de dejar el diente bajo la almohada y encontrar una sorpresa a la mañana siguiente.' },
      { q: '¿Qué pasa si el diente se pierde?', a: 'Es muy común. El Ratoncito puede dejar igualmente una sorpresa y explicar que sabía que se había caído. Hay una carta para ese caso en las cartas del Ratoncito Pérez.' },
      { q: '¿Qué hace el Ratoncito Pérez con los dientes?', a: 'Los guarda en su colección con mucho cariño. Así lo cuenta el cuento: cada diente es un recuerdo de que el peque está creciendo.' },
      { q: '¿Puede el Ratoncito escribirle a mi peque por chat?', a: `Sí. Creas su portal, eliges al Ratoncito Pérez y le das su enlace privado: el Ratoncito le escribe por su nombre. ${FREE} Funciona sin descargar nada.` },
    ],
  },
  'cuenta-atras-reyes': {
    id: 'cuenta-atras-reyes',
    path: '/cuenta-atras-reyes-magos',
    characterId: 'reyes_magos',
    short: 'Cuenta atrás de los Reyes Magos',
    related: ['reyes-magos', 'carta-reyes', 'papa-noel'],
    title: 'Cuántos días faltan para los Reyes Magos · Cuenta atrás',
    description: 'Cuántos días faltan para los Reyes Magos: cuenta atrás hasta el 6 de enero, con la fecha de la llegada de los Reyes a casa.',
    h1: 'Cuántos días faltan para los Reyes Magos',
    lead: 'Faltan los días que marca la cuenta atrás hasta el 6 de enero, Día de Reyes. La noche del 5 al 6 es la de la ilusión: los Reyes salen de Oriente y llegan a las casas.',
    who: 'los Reyes Magos',
    steps: [
      ['Mira los días que faltan', 'La cuenta atrás se actualiza sola con la fecha de hoy en Madrid.'],
      ['Escribe la carta', 'Tienes cartas de los Reyes para copiar, también para un bebé que aún no sabe leer.'],
      ['Abre su portal', 'Los Reyes pueden escribirle a tu peque por su nombre, con un enlace privado.'],
    ],
    chat: [
      { from: 'personaje', text: '¡Hola, Lucía! Ya nos queda poco para el 6 de enero. Estamos preparando los regalos con mucho cuidado.' },
      { from: 'ninio', text: '¿Cuántos días faltan?' },
      { from: 'personaje', text: 'Mira la cuenta atrás de la web: cada día un poco menos. Y recuerda dejarnos tu carta.' },
    ],
    countdown: { title: 'Los Reyes Magos llegan en…', dateText: '6 de enero · Día de Reyes', month: 1, day: 6 },
    ideasTitle: 'Qué hacer mientras faltan días',
    ideasHint: 'Ideas para la cuenta atrás. Cambia [Nombre] por el de tu peque.',
    ideas: [
      { situation: 'Una semana antes', text: 'Querido/a [Nombre]: Ya nos queda poquito. Estamos repasando tu carta, así que cuéntanos si has pensado algo más. Con cariño, los Reyes Magos.' },
      { situation: 'La víspera', text: 'Querido/a [Nombre]: Esta noche salimos de Oriente. Deja tus zapatos cerca de la ventana y un poco de agua para los camellos. Hasta mañana, los Reyes Magos.' },
      { situation: 'El 6 de enero por la mañana', text: 'Querido/a [Nombre]: Hemos llegado a tu casa. Hemos dejado algo para ti junto a tus zapatos. ¡Feliz Día de Reyes! Los Reyes Magos.' },
    ],
    extra: {
      title: 'Cuándo llegan los Reyes',
      text: 'La tradición en España fija la llegada en la noche del 5 al 6 de enero, con el regalo en la mañana del 6. Cada casa la vive a su manera, así que la cuenta atrás marca el día 6 como fecha de referencia.',
    },
    links: [
      { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' },
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos: que le escriban a tu peque por su nombre' },
    ],
    faq: [
      { q: '¿Cuántos días faltan para los Reyes Magos?', a: 'La cuenta atrás de esta página calcula los días que faltan para el 6 de enero, con la fecha de hoy en Madrid.' },
      { q: '¿Cuándo llegan los Reyes Magos a España?', a: 'En la tradición española, la noche del 5 al 6 de enero. Los regalos llegan la mañana del 6.' },
      { q: '¿Qué pasa si la carta llega tarde?', a: 'Los Reyes la leen igualmente en el último momento. Mejor escríbela con tiempo, pero nunca es tarde para mandar una carta.' },
      { q: '¿Y si mi peque aún no sabe leer?', a: 'Puedes escribir la carta en letra grande y leérsela en voz alta. Hay un modelo para bebés en la página de cartas de los Reyes.' },
      { q: '¿Es gratis escribirle a los Reyes por chat?', a: `${FREE} Funciona desde el navegador, sin descargar nada.` },
    ],
  },
};
