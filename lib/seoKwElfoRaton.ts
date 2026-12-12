import type { Guide } from '@/lib/seoGuides';

/**
 * Guías SEO de colas largas (12-dic-2026): fechas y reglas del elfo travieso,
 * elfo para peques pequeños y el Ratoncito Pérez (mensaje, visita y primer diente).
 * Texto propio y revisado: las costumbres se cuentan con cautela («según la tradición»)
 * y el producto se describe tal cual es: un chat privado donde la familia escribe
 * los mensajes y pueden llevar la voz del personaje.
 */
const FREE = '__FREE__';

export const KW_ELFO_RATON: Record<string, Guide> = {
  'cuando-llega-el-elfo-travieso': {
    id: 'cuando-llega-el-elfo-travieso',
    path: '/cuando-llega-el-elfo-travieso',
    short: 'Cuándo llega el elfo travieso',
    title: 'Cuándo llega el elfo travieso y cuándo se va',
    description: 'El elfo travieso suele llegar el 1 de diciembre y despedirse en Nochebuena. Qué hacer si llega tarde y cómo anunciar su llegada y su despedida.',
    h1: 'Cuándo llega el elfo travieso (y cuándo se despide)',
    lead: 'Según la tradición más extendida, el elfo travieso llega a casa el 1 de diciembre —algunas familias lo reciben a finales de noviembre— y se despide en Nochebuena, el 24 de diciembre, para volver al Polo Norte. No hay una fecha oficial: la que elija tu familia es la buena, y si un año llega tarde, tiene arreglo con una nota.',
    characterId: 'duende_chispa',
    ctaLabel: 'Que el elfo le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'El día que llega el elfo',
        paras: ['La fecha más habitual es el 1 de diciembre, coincidiendo con el calendario de adviento: así el elfo acompaña a tu peque durante las 24 noches previas a Navidad. Otras familias lo reciben el último fin de semana de noviembre, el día que montan el árbol o en el puente de diciembre. Lo importante es que la llegada sea un momento claro: el elfo aparece una mañana en un sitio visible, con su carta de llegada al lado.'],
        list: [
          { label: '1 de diciembre', text: 'La opción clásica: 24 noches de trastadas, una por cada día del calendario de adviento.' },
          { label: 'Finales de noviembre', text: 'Si montáis el árbol pronto, el elfo puede llegar con las cajas de adornos y «ayudar» a decorar.' },
          { label: 'En el puente de diciembre', text: 'Si el 1 os pilla de viaje o con mucho lío, llegar unos días después no rompe nada: su carta puede decir que venía de camino.' },
          { label: 'Solo la última semana', text: 'Con peques muy pequeños, siete noches de elfo pueden ser más que suficientes y mucho más llevaderas.' },
        ],
      },
      {
        h2: 'Cuándo se va el elfo travieso',
        paras: ['Según la tradición, el elfo se despide en Nochebuena: la noche del 24 de diciembre vuelve al Polo Norte con Papá Noel y ya no aparece el día 25. Muchas familias dejan esa mañana una carta de despedida —o un último mensaje— para cerrar el mes sin un corte brusco. Si en tu casa los regalos fuertes son los Reyes, también vale que el elfo se quede unos días más «de vacaciones» y se despida el 5 de enero; es vuestra tradición y mandáis vosotros.'],
      },
      {
        h2: 'Qué hacer si el elfo llega tarde (o se olvida una noche)',
        paras: ['Pasa en todas las casas: un día el elfo no se ha movido o directamente no ha llegado cuando tocaba. La solución es una notita breve que lo explique con humor, sin convertirlo en un drama.'],
        list: [
          { label: 'Llegó tarde', text: '«Perdón por el retraso, [Nombre]: había una tormenta de nieve sobre el Polo Norte y mi trineo de bolsillo se quedó sin pilas. ¡Ya estoy aquí!»' },
          { label: 'No se movió una noche', text: '«Anoche me quedé dormido abrazado a un cojín. Estaba tan a gusto que ni las campanitas de Papá Noel me despertaron.»' },
          { label: 'Estuvo de misión', text: '«Papá Noel me pidió ayuda urgente en el taller de juguetes. He vuelto con las manos llenas de purpurina.»' },
          { label: 'Se escondió demasiado bien', text: '«¡Estuve todo el día escondido y no me encontrasteis! Mañana me pondré en un sitio más fácil, lo prometo.»' },
        ],
      },
      {
        h2: 'Cómo anunciar la llegada y la despedida',
        paras: ['La carta de llegada presenta al elfo: cómo se llama, de dónde viene y que cada mañana estará en un sitio distinto. La de despedida cierra el círculo la mañana de Navidad o en Nochebuena, dando las gracias por el mes. Tienes modelos de ambas, listos para copiar, en la página de cartas del elfo travieso. Y si quieres que el anuncio llegue además a su chat, en Línea Mágica el elfo le escribe a tu peque por su nombre: el mensaje lo escribes tú desde tu panel y puedes programarlo para primera hora de la mañana, con texto o con la voz del elfo.'],
      },
    ],
    faq: [
      { q: '¿Qué día llega el elfo travieso?', a: 'Lo más habitual es el 1 de diciembre, aunque algunas familias lo reciben a finales de noviembre o cuando montan el árbol. No hay una fecha oficial.' },
      { q: '¿Cuánto tiempo se queda el elfo en casa?', a: 'Según la tradición, desde el 1 hasta el 24 de diciembre: 24 noches. Con peques pequeños, una o dos semanas también funciona muy bien.' },
      { q: '¿Cuándo se despide el elfo travieso?', a: 'En Nochebuena, el 24 de diciembre, para volver al Polo Norte. Muchas familias dejan una carta de despedida esa noche o la mañana de Navidad.' },
      { q: '¿Y si un día el elfo no aparece o no se mueve?', a: 'Deja una nota breve con una excusa divertida: una tormenta de nieve, una misión urgente en el taller o que se quedó dormido. Para tu peque será parte del juego.' },
      { q: '¿Puede el elfo avisar de su llegada por chat?', a: 'Sí: creas el portal de tu peque con solo su nombre de pila, eliges al elfo y escribes tú el mensaje de llegada desde tu panel; puede llevar la voz del elfo y programarse para la mañana que quieras. ' + FREE },
    ],
    links: [
      { href: '/carta-elfo-travieso', label: 'Cartas del elfo travieso: llegada, bienvenida y despedida para copiar' },
      { href: '/mensajes-elfo-travieso', label: 'Mensajes del elfo travieso para dejar cada mañana' },
      { href: '/ideas-elfo', label: 'Las 24 trastadas del elfo travieso, una por noche' },
      { href: '/chat-elfo-navidad', label: 'Chat con el elfo: que le escriba a tu peque por su nombre' },
    ],
  },
  'reglas-del-elfo-travieso': {
    id: 'reglas-del-elfo-travieso',
    path: '/reglas-del-elfo-travieso',
    short: 'Las reglas del elfo travieso',
    title: 'Reglas del elfo travieso: qué pasa si lo tocas',
    description: 'Las reglas del elfo travieso sin miedo: no tocarlo, no se mueve de día e informa a Papá Noel. Qué pasa si lo toca y cómo adaptarlas según la edad.',
    h1: 'Las reglas del elfo travieso, explicadas sin miedo',
    lead: 'Según la tradición, el elfo travieso tiene tres reglas: no hay que tocarlo (si se toca, pierde un poco de magia), de día no se mueve y cada noche le cuenta a Papá Noel cómo se ha portado tu peque. Son reglas de juego, no de castigo: puedes contarlas en su versión más suave y adaptarlas a la edad de tu hijo o hija.',
    characterId: 'duende_chispa',
    ctaLabel: 'Que el elfo le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Las tres reglas clásicas del elfo',
        list: [
          { label: 'No tocarlo', text: 'Según la tradición, si un niño toca al elfo, este pierde parte de su magia y esa noche no puede volar al Polo Norte. Por eso se le mira, pero no se le coge.' },
          { label: 'De día no se mueve', text: 'El elfo hace sus trastadas de noche, mientras todos duermen. De día se queda quieto como un muñeco en el sitio donde amaneció.' },
          { label: 'Informa a Papá Noel', text: 'Cada noche vuela al Polo Norte y le cuenta a Papá Noel las cosas buenas que ha visto en casa. Al amanecer está de vuelta, en un sitio nuevo.' },
        ],
      },
      {
        h2: '¿Qué pasa si tu peque toca al elfo?',
        paras: ['Pasará, y no tiene por qué ser un disgusto. La versión clásica dice que el elfo pierde su magia, pero muchas familias prefieren salidas suaves que mantienen el juego sin miedo ni culpa. Elige una y cuéntala siempre igual:'],
        list: [
          { label: 'Descansa una noche', text: '«Si me tocas, me entra mucho sueño y esa noche me quedo dormido en casa en vez de volar. Mañana estaré en el mismo sitio.»' },
          { label: 'Nota de disculpa', text: 'Tu peque le deja una notita o un dibujo pidiendo perdón, y al día siguiente el elfo amanece recuperado, con una respuesta cariñosa.' },
          { label: 'El abrazo de emergencia', text: 'Algunas familias permiten un único abrazo el día de la despedida, en Nochebuena, como premio de fin de mes.' },
          { label: 'Sin consecuencias', text: 'También vale decir que tocarlo no pasa nada y que la regla es solo para que no se pierda ni se rompa. La tradición la manda tu casa.' },
        ],
      },
      {
        h2: 'Cómo adaptar las reglas según la edad',
        list: [
          { label: 'De 2 a 4 años', text: 'Reglas mínimas y positivas: «el elfo duerme de día y jugamos a buscarlo». Sin vigilancia ni informes: a esta edad manda la sorpresa, no el comportamiento.' },
          { label: 'De 5 a 7 años', text: 'Ya entienden las tres reglas clásicas. Funciona bien que el informe a Papá Noel sea de cosas buenas: «le he contado que compartiste tus juguetes».' },
          { label: 'De 8 años en adelante', text: 'Pueden asumir un papel de ayudantes: dejarle notas, proponerle trastadas para los hermanos pequeños o cuidar de que nadie lo toque.' },
        ],
      },
      {
        h2: 'Reglas que conviene evitar',
        paras: ['El elfo funciona mejor como un juego alegre que como un vigilante. Estas versiones suelen dar más disgustos que ilusión, y siempre hay una alternativa amable:'],
        list: [
          { label: 'En vez de «si te portas mal, no hay regalos»', text: 'Di «el elfo le cuenta a Papá Noel las cosas buenas que haces». El refuerzo positivo sostiene el juego todo el mes.' },
          { label: 'En vez de trastadas que rompen o manchan', text: 'Elige travesuras inofensivas: esconderse, disfrazar un peluche o dejar una pista. Nada que haya que limpiar enfadado.' },
          { label: 'En vez de «te está mirando todo el rato»', text: 'Si a tu peque le incomoda sentirse observado, el elfo puede ser solo un visitante dormilón que amanece en sitios graciosos.' },
        ],
      },
    ],
    faq: [
      { q: '¿Se puede tocar al elfo travieso?', a: 'Según la tradición, no: si se le toca pierde un poco de magia. En la práctica, muchas familias usan una versión suave, como que esa noche descansa en casa, o permiten un abrazo el día de la despedida.' },
      { q: '¿Qué pasa si mi hijo toca al elfo sin querer?', a: 'Nada grave: deja una nota de disculpa o un dibujo y al día siguiente el elfo amanece como nuevo. Lo importante es que no se sienta culpable ni tema quedarse sin regalos.' },
      { q: '¿El elfo se mueve durante el día?', a: 'Según la tradición, no: hace sus trastadas de noche y de día se queda quieto donde amaneció. Por eso cada mañana hay que buscarlo en un sitio nuevo.' },
      { q: '¿El elfo le cuenta a Papá Noel cómo se porta mi peque?', a: 'Esa es la historia clásica: cada noche vuela al Polo Norte a informar. Contado en positivo —las cosas buenas que ha visto— es un refuerzo precioso y sin amenazas.' },
      { q: '¿Puede el elfo contarle las reglas a mi peque por chat?', a: 'Sí: en su chat privado el elfo puede presentarse y explicar sus reglas con su nombre. Los mensajes los escribes tú desde tu panel y pueden llevar la voz del elfo. ' + FREE },
    ],
    links: [
      { href: '/cuando-llega-el-elfo-travieso', label: 'Cuándo llega el elfo travieso y cuándo se despide' },
      { href: '/ideas-elfo', label: 'Las 24 trastadas del elfo travieso, una por noche' },
      { href: '/nombres-elfo-travieso', label: 'Nombres para el elfo travieso: 60 ideas' },
      { href: '/chat-elfo-navidad', label: 'Chat con el elfo: que le escriba a tu peque por su nombre' },
    ],
  },
  'elfo-travieso-para-ninos-pequenos': {
    id: 'elfo-travieso-para-ninos-pequenos',
    path: '/elfo-travieso-para-ninos-pequenos',
    short: 'Elfo travieso para niños pequeños',
    title: 'Elfo travieso para niños pequeños: a qué edad',
    description: 'Elfo travieso con 2, 3 y 4 años: trastadas suaves sin sustos, qué hacer si le da miedo y la alternativa de notas o chat sin muñeco en casa.',
    h1: 'El elfo travieso para niños pequeños: desde qué edad y cómo',
    lead: 'El elfo travieso puede empezar hacia los 2-3 años, pero a esa edad funciona como un juego de buscar y sorprenderse, no como un vigilante: trastadas muy suaves, sin sustos y sin reglas de comportamiento. Si a tu peque le da miedo, se baja la intensidad o se cambia el muñeco por notas y mensajes en su chat.',
    characterId: 'duende_chispa',
    ctaLabel: 'Que el elfo le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'A qué edad empieza a funcionar el elfo',
        list: [
          { label: 'Con 2 años', text: 'Entiende lo esencial: un muñequito que amanece en sitios distintos. El juego es encontrarlo y señalarlo. Una semana de elfo basta.' },
          { label: 'Con 3 años', text: 'Ya sigue una historia sencilla y espera la sorpresa de la mañana. Puede «hablar» con el elfo y dejarle un dibujo.' },
          { label: 'Con 4 años', text: 'Disfruta las reglas básicas y las pistas. Es la edad en la que el elfo suele convertirse en tradición familiar de verdad.' },
          { label: 'De 5 años en adelante', text: 'Aguanta el mes completo, entiende el informe a Papá Noel y empieza a proponer sus propias trastadas.' },
        ],
      },
      {
        h2: 'Trastadas suaves para peques de 2 a 4 años',
        paras: ['A esta edad, menos es más: una sorpresa pequeña y amable cada mañana, siempre en sitios seguros y a su altura de vista. Nada de aparecer en su cama, en el baño a oscuras o haciendo ruido.'],
        list: [
          { label: 'El peluche abrigado', text: 'El elfo amanece poniéndole su bufanda al peluche favorito de tu peque.' },
          { label: 'Desayuno preparado', text: 'Sentado junto a su cuenco con una cucharita, como si esperara el desayuno con él o ella.' },
          { label: 'Cuento abierto', text: 'Con su cuento favorito abierto por la página más bonita y una pegatina de estrella.' },
          { label: 'Calcetines desparejados', text: 'Ha «ordenado» los calcetines y los ha dejado todos desparejados en una fila.' },
          { label: 'Dibujo de regalo', text: 'Le deja un dibujo sencillo hecho «por el elfo»: un árbol, una estrella y su nombre.' },
          { label: 'Escondido a la vista', text: 'Asomando desde una estantería baja o dentro de una zapatilla grande, fácil de encontrar.' },
        ],
      },
      {
        h2: 'Si el elfo le da miedo',
        paras: ['Algunos peques se inquietan con un muñeco que «se mueve solo» o que les mira. Es normal y tiene solución sin forzar nada: el elfo puede quedarse unos días en un sitio alto y lejano, aparecer solo con notas alegres o despedirse antes de tiempo con una carta cariñosa que diga que vuelve el año que viene, cuando sea más mayor. Nunca lo uses para amenazar («el elfo te está viendo») y no le obligues a tocarlo ni a buscarlo si no quiere: el juego solo funciona si le hace ilusión.'],
      },
      {
        h2: 'La alternativa sin muñeco: notas y chat',
        paras: ['Si el muñeco no encaja en tu casa, el elfo puede existir solo en papel y en mensajes: una notita con un dibujo cada mañana, o su chat privado en Línea Mágica, donde le saluda por su nombre con mensajes cortos que escribes tú y que pueden llevar la voz del elfo. Para un peque de 3 o 4 años, un audio de diez segundos con su nombre suele ser más mágico —y menos inquietante— que cualquier trastada.'],
        list: [
          { label: 'Primer saludo', text: '«¡Hola, [Nombre]! Soy Chispa, tu elfo. He venido a pasar la Navidad contigo.»' },
          { label: 'Mañana cualquiera', text: '«¡Buenos días, [Nombre]! Hoy me he escondido cerca de los libros. ¿Me ves?»' },
          { label: 'Antes de dormir', text: '«Buenas noches, [Nombre]. Duerme bien, que mañana te preparo una sorpresa.»' },
        ],
      },
    ],
    faq: [
      { q: '¿A qué edad se puede empezar con el elfo travieso?', a: 'Hacia los 2-3 años ya disfrutan buscando dónde ha amanecido. La tradición completa, con reglas e informe a Papá Noel, suele funcionar mejor desde los 4-5 años.' },
      { q: '¿Y si a mi peque le da miedo el elfo?', a: 'Baja la intensidad: déjalo en un sitio alto, pasa a notas sin muñeco o despídelo con una carta cariñosa hasta el año que viene. Nunca lo uses para amenazar ni le obligues a acercarse.' },
      { q: '¿Tiene que durar todo diciembre?', a: 'No. Con niños pequeños, una o dos semanas —por ejemplo, la previa a Navidad— mantiene la ilusión sin cansar a nadie.' },
      { q: '¿Puede haber elfo sin muñeco en casa?', a: 'Sí: solo con notas y dibujos, o con su chat privado, donde el elfo le escribe por su nombre. Los mensajes los escribes tú desde tu panel y pueden llevar su voz.' },
      { q: '¿Cuánto cuesta el chat del elfo?', a: FREE },
    ],
    links: [
      { href: '/ideas-elfo/sin-tiempo', label: 'Trastadas del elfo sin tiempo: ideas de un minuto' },
      { href: '/mensajes-elfo-travieso', label: 'Mensajes del elfo travieso para dejar cada mañana' },
      { href: '/reglas-del-elfo-travieso', label: 'Las reglas del elfo travieso, explicadas sin miedo' },
      { href: '/chat-elfo-navidad', label: 'Chat con el elfo: que le escriba a tu peque por su nombre' },
    ],
  },
  'mensaje-ratoncito-perez-personalizado': {
    id: 'mensaje-ratoncito-perez-personalizado',
    path: '/mensaje-ratoncito-perez-personalizado',
    short: 'Mensaje del Ratoncito Pérez personalizado',
    title: 'Mensaje del Ratoncito Pérez con su nombre',
    description: 'El Ratoncito Pérez le escribe a tu peque por su nombre: guiones para cuando el diente se mueve, la noche que se cae y la mañana siguiente. Gratis.',
    h1: 'Un mensaje del Ratoncito Pérez personalizado con su nombre',
    lead: 'En Línea Mágica, el Ratoncito Pérez le escribe a tu peque por su nombre en un chat privado: cuando el diente empieza a moverse, la noche que se cae y la mañana en que encuentra su sorpresa. Los mensajes los escribes tú desde tu panel, con sus detalles, y pueden llegar con la voz del Ratoncito. Aquí tienes guiones listos para copiar.',
    characterId: 'raton_perez',
    ctaLabel: 'Que el Ratoncito le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Guiones del Ratoncito Pérez para copiar',
        list: [
          { label: 'El diente se mueve', text: '«Hola, [Nombre]. Soy el Ratoncito Pérez. Me han contado que tienes un diente que baila. Cuídalo mucho: cuando se caiga, vendré a buscarlo mientras duermes.»' },
          { label: 'La noche del diente', text: '«Esta noche pasaré por tu casa, [Nombre]. Deja tu diente bajo la almohada o en tu cajita y duerme bien: soy muy silencioso y no te despertaré.»' },
          { label: 'La mañana siguiente', text: '«¡Buenos días, [Nombre]! Anoche recogí tu diente y lo he guardado en mi colección. Te he dejado una sorpresa. ¡Qué valiente has sido!»' },
          { label: 'El último diente', text: '«[Nombre], este es tu último diente de leche. Ha sido un honor visitarte todos estos años. Guárdame un huequito en tu memoria, que yo guardaré tus dientes en la mía.»' },
          { label: 'Si está nervioso o nerviosa', text: '«Sé que da un poco de cosilla, [Nombre], pero no duele: el diente se cae cuando está listo, como una hoja en otoño. Yo estaré pendiente.»' },
        ],
      },
      {
        h2: 'Cómo personalizar el mensaje sin dar datos de más',
        paras: ['Lo que hace mágico el mensaje no es la cantidad de datos, sino un detalle concreto que solo conoce quien conoce a tu peque. Con su nombre de pila basta para abrir el portal; el resto lo añades tú en el texto, si quieres.'],
        list: [
          { label: 'Su nombre, dos veces', text: 'Al saludar y al despedirse. Es lo que más le impresiona al escucharlo con la voz del Ratoncito.' },
          { label: 'Qué diente es', text: '«Tu primer diente», «el de abajo» o «ya van tres»: demuestra que el Ratoncito lleva la cuenta.' },
          { label: 'Algo valiente que hizo', text: 'Que no lloró, que lo enseñó en el cole o que se lo contó a la abuela. Un detalle real vale más que diez frases bonitas.' },
          { label: 'Una pista de la sorpresa', text: 'Sin decir qué es: «te he dejado algo que brilla» o «busca bien bajo la almohada».' },
        ],
      },
      {
        h2: 'Cómo llega el mensaje a tu peque',
        list: [
          { label: '1. Crea su portal', text: 'Solo su nombre de pila y elegir al Ratoncito Pérez. Sin cuentas, sin contraseñas y sin descargar nada.' },
          { label: '2. Dale su enlace privado', text: 'Se abre en el navegador del móvil o la tablet de casa. El Ratoncito le saluda por su nombre en su chat.' },
          { label: '3. Escribe y programa', text: 'Desde tu panel escribes el mensaje y eliges si va en texto o con la voz del Ratoncito, ahora o programado para la mañana siguiente.' },
        ],
      },
      {
        h2: 'Mensajes para casos especiales',
        list: [
          { label: 'El diente tarda en caerse', text: '«Sigo pendiente de tu diente, [Nombre]. No hay prisa: los dientes buenos se caen cuando están listos. Avísame cuando baile más.»' },
          { label: 'Se le cayó en el cole', text: '«Me han dicho que tu diente se cayó en el cole, [Nombre]. ¡Qué sitio tan emocionante! Esta noche pasaré a recogerlo a tu casa.»' },
          { label: 'Dos dientes a la vez', text: '«¡Dos dientes de una vez, [Nombre]! Esta noche tendré que traer mi mochila grande. Prepáralos bien juntitos.»' },
        ],
      },
    ],
    faq: [
      { q: '¿Cómo hago un mensaje personalizado del Ratoncito Pérez?', a: 'Crea el portal de tu peque con solo su nombre de pila, elige al Ratoncito Pérez y escribe el mensaje desde tu panel usando los guiones de arriba. Le llega a su chat privado, en texto o con la voz del personaje. ' + FREE },
      { q: '¿Es una llamada o una videollamada con el Ratoncito?', a: 'No. Es un chat privado: los mensajes los escribes tú y nadie improvisa con tu peque. Puedes programarlos para la noche del diente o para la mañana siguiente.' },
      { q: '¿Qué datos hay que dar?', a: 'Solo el nombre de pila. Nunca apellidos, dirección ni teléfono, y sin cuentas ni contraseñas: el portal se abre con un enlace privado.' },
      { q: '¿Cuándo es mejor enviar el mensaje?', a: 'El de la noche, antes de dormir, cuando el diente ya está bajo la almohada; y el de la mañana, programado para cuando se despierte y encuentre su sorpresa.' },
      { q: '¿Cuánto cuesta?', a: FREE },
    ],
    links: [
      { href: '/carta-ratoncito-perez', label: 'Cartas del Ratoncito Pérez para copiar: primer diente y más' },
      { href: '/cuanto-deja-el-ratoncito-perez', label: 'Cuánto deja el Ratoncito Pérez por un diente' },
      { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez: que le escriba a tu peque' },
      { href: '/cuento-ratoncito-perez', label: 'El cuento del Ratoncito Pérez, resumido para leer en voz alta' },
    ],
  },
  'cuando-viene-el-ratoncito-perez': {
    id: 'cuando-viene-el-ratoncito-perez',
    path: '/cuando-viene-el-ratoncito-perez',
    short: 'Cuándo viene el Ratoncito Pérez',
    title: 'Cuándo viene el Ratoncito Pérez (y si se olvida)',
    description: 'El Ratoncito Pérez viene la noche en que se cae el diente. Dónde dejarlo, qué pasa si se pierde o se lo traga y cómo arreglarlo si una noche no viene.',
    h1: 'Cuándo viene el Ratoncito Pérez (y qué pasa si se olvida)',
    lead: 'Según la tradición, el Ratoncito Pérez viene la misma noche en que se cae el diente, mientras tu peque duerme, y deja una sorpresa a cambio. Si el diente se pierde, se lo traga o una noche el Ratoncito no aparece, todo tiene arreglo con una notita: aquí tienes cómo contarlo.',
    characterId: 'raton_perez',
    ctaLabel: 'Que el Ratoncito le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'La noche en que viene el Ratoncito',
        paras: ['La costumbre es sencilla: el día que se cae el diente, tu peque lo deja preparado antes de dormir y esa misma noche el Ratoncito pasa a recogerlo. Si el diente se cae por la mañana, la visita es esa noche; si se cae de madrugada, muchas familias lo dejan para la noche siguiente y lo cuentan así desde el principio, para no improvisar. Lo importante es que la sorpresa esté al despertar: moneda, detalle o nota, lo que ilusiona es encontrar algo suyo.'],
      },
      {
        h2: 'Dónde dejar el diente',
        list: [
          { label: 'Bajo la almohada', text: 'Lo clásico, según la tradición. Mejor dentro de una cajita o un sobrecito, para que no se pierda entre las sábanas.' },
          { label: 'En la mesilla', text: 'En un vasito o una cajita junto a la cama. Es más fácil de «recoger» sin despertar a nadie y tu peque lo ve al acostarse.' },
          { label: 'En una zapatilla', text: 'Algunas familias lo dejan en la zapatilla junto a la cama, como los zapatos de Reyes. Funciona igual de bien.' },
          { label: 'Con una nota al lado', text: 'Una cartita o un dibujo de tu peque junto al diente convierte la espera en parte del ritual.' },
        ],
      },
      {
        h2: 'Si el diente se pierde o se lo traga',
        paras: ['Pasa muchísimo: el diente se cae comiendo, en el patio o directamente no aparece. La solución tradicional es dejar una nota explicándolo, y el Ratoncito viene igual. Estos textos funcionan muy bien dictados o escritos por tu peque:'],
        list: [
          { label: 'Diente perdido', text: '«Querido Ratoncito Pérez: se me cayó un diente y no lo encuentro. Te dejo este dibujo para que sepas cómo era. Soy [Nombre].»' },
          { label: 'Diente tragado', text: '«Querido Ratoncito: creo que me tragué mi diente sin querer. Era de los de abajo y se movía mucho. ¿Puedes venir igualmente? [Nombre].»' },
          { label: 'Respuesta del Ratoncito', text: '«No te preocupes, [Nombre]: a mí me basta con saber que el diente se cayó. Tu dibujo va directo a mi colección. Te dejo tu sorpresa.»' },
        ],
      },
      {
        h2: 'Si una noche el Ratoncito no viene',
        paras: ['Alguna mañana la sorpresa no estará: se os olvidó, el diente apareció tarde o el día fue un caos. No culpes a tu peque («será que no te portaste bien» es lo peor que se puede decir) y resuélvelo esa misma mañana con una nota de disculpa del Ratoncito y la visita esa noche.'],
        list: [
          { label: 'Mucha faena', text: '«Perdóname, [Nombre]: anoche se cayeron tantos dientes en tu barrio que no me dio tiempo a llegar. Esta noche eres el primero de mi lista.»' },
          { label: 'No encontró el diente', text: '«Pasé por tu casa, [Nombre], pero no encontré el diente. Déjalo esta noche en tu cajita sobre la mesilla y lo recogeré seguro.»' },
          { label: 'Estaba de viaje', text: '«Estaba visitando a unos primos en otra ciudad y volví tardísimo. Tu diente sigue guardado, ¿verdad? Esta noche vengo sin falta.»' },
        ],
      },
    ],
    faq: [
      { q: '¿El Ratoncito Pérez viene la misma noche en que se cae el diente?', a: 'Según la tradición, sí: esa noche, mientras tu peque duerme. Si el diente se cae de madrugada, muchas familias pasan la visita a la noche siguiente.' },
      { q: '¿Qué pasa si el diente se pierde o se lo traga?', a: 'Se deja una nota explicándolo, a menudo con un dibujo del diente, y el Ratoncito viene igual. Es de lo más habitual y forma parte del ritual.' },
      { q: '¿Y si una noche no viene el Ratoncito?', a: 'Deja una nota de disculpa esa mañana —mucha faena, no encontró el diente— y haz la visita la noche siguiente. Nunca lo atribuyas a que tu peque se haya portado mal.' },
      { q: '¿Viene el Ratoncito si dormimos fuera de casa?', a: 'Claro: según la tradición, el Ratoncito sabe dónde duerme cada niño. Basta con dejar el diente preparado en la casa de los abuelos, el hotel o donde estéis.' },
      { q: '¿Puede el Ratoncito avisar de su visita por chat?', a: 'Sí: en su chat privado puede anunciar que viene esta noche y dar las gracias por la mañana. Los mensajes los escribes tú desde tu panel y pueden llevar su voz. ' + FREE },
    ],
    links: [
      { href: '/mensaje-ratoncito-perez-personalizado', label: 'Mensaje del Ratoncito Pérez personalizado con su nombre' },
      { href: '/cuanto-deja-el-ratoncito-perez', label: 'Cuánto deja el Ratoncito Pérez por un diente' },
      { href: '/carta-ratoncito-perez', label: 'Cartas del Ratoncito Pérez para copiar' },
      { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez: que le escriba a tu peque' },
    ],
  },
  'primer-diente-que-hacer': {
    id: 'primer-diente-que-hacer',
    path: '/primer-diente-que-hacer',
    short: 'El primer diente que se mueve',
    title: 'Primer diente que se mueve: qué hacer paso a paso',
    description: 'A tu peque se le mueve el primer diente: edades orientativas, cómo contárselo sin miedo y cómo preparar la carta y la sorpresa del Ratoncito Pérez.',
    h1: 'Se le mueve el primer diente: qué hacer y cómo contarlo',
    lead: 'El primer diente de leche suele empezar a moverse entre los 5 y los 7 años, aunque cada peque lleva su ritmo. No hace falta hacer nada especial: contárselo con calma, presentarle al Ratoncito Pérez y preparar juntos la carta y la cajita para cuando se caiga. Ante cualquier duda sobre su boca, quien mejor te orienta es su dentista.',
    characterId: 'raton_perez',
    ctaLabel: 'Que el Ratoncito le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'A qué edad se cae el primer diente',
        paras: ['Como orientación general, los primeros dientes de leche empiezan a moverse entre los 5 y los 7 años, y el proceso completo de cambio puede durar hasta los 11 o 12. Hay peques a los que se les cae el primero con 4 años y otros que esperan hasta los 7 u 8, y ambas cosas pueden ser normales. Esta página es una guía familiar, no un consejo médico: si el diente duele, se mueve tras un golpe, hay inflamación o simplemente te preocupa, consulta con su dentista o pediatra.'],
      },
      {
        h2: 'Cómo contárselo según su reacción',
        list: [
          { label: 'Si le hace ilusión', text: 'Aprovecha el entusiasmo: leed el cuento del Ratoncito Pérez y dejad que enseñe el diente que baila a quien quiera.' },
          { label: 'Si le da miedo', text: 'Explícale que el diente se cae solo cuando está listo, como una hoja en otoño, y que debajo ya viene el de mayor. Sin prisas y sin forzarlo.' },
          { label: 'Si no quiere que se caiga', text: 'Valida lo que siente: es su diente y es normal que le dé pena. El Ratoncito puede «esperar» sin problema hasta que se caiga.' },
          { label: 'Si pregunta si dolerá', text: 'La respuesta honesta y tranquila: suele notarse una cosilla y ya está. Si en algún momento le duele de verdad, al dentista.' },
        ],
      },
      {
        h2: 'Mientras el diente se mueve',
        paras: ['El diente puede tardar días o semanas en caerse desde que empieza a bailar, y ese tiempo es parte de la ilusión: contarlo en el cole, mirarlo en el espejo y preparar el ritual. No hace falta tirar de él ni forzarlo; lo habitual es que se caiga solo comiendo o tocándolo con la lengua. Si notas dolor, mal olor, inflamación o que el diente nuevo sale torcido detrás del de leche, pide cita con el dentista y que lo valore en persona.'],
      },
      {
        h2: 'Preparar la carta y la sorpresa',
        list: [
          { label: 'La carta a su manera', text: 'Que dicte o escriba una carta breve al Ratoncito: su nombre, que es su primer diente y un dibujo. Guárdala después como recuerdo.' },
          { label: 'Una cajita para el diente', text: 'Una cajita pequeña o un sobrecito junto a la cama evita que el diente se pierda entre las sábanas la noche clave.' },
          { label: 'El mensaje de la víspera', text: 'En su chat privado, el Ratoncito puede avisar de que está pendiente de su diente. El mensaje lo escribes tú y puede llevar su voz.' },
          { label: 'La sorpresa de la mañana', text: 'Una moneda, un detalle pequeño o una nota del Ratoncito bastan. Lo que recordará es encontrar algo suyo al despertar.' },
          { label: 'Foto del huequito', text: 'Hazle una foto sonriendo con el hueco: dentro de unos años será de las fotos que más gracia os hagan.' },
        ],
      },
    ],
    faq: [
      { q: '¿A qué edad se cae el primer diente de leche?', a: 'Como orientación, entre los 5 y los 7 años suele moverse el primero, con mucha variación entre peques. Ante cualquier duda, su dentista es quien mejor puede orientarte.' },
      { q: '¿Cuánto tarda en caerse un diente que se mueve?', a: 'Puede tardar días o varias semanas. Es normal que baile un tiempo antes de caerse solo; no hace falta forzarlo.' },
      { q: '¿Qué le digo si le da miedo que se le caiga?', a: 'Que el diente se cae cuando está listo, como una hoja en otoño, y que el Ratoncito Pérez vendrá a buscarlo con una sorpresa. Leer su cuento antes ayuda mucho.' },
      { q: '¿Qué hay que preparar para la noche del primer diente?', a: 'Una cajita o sobre para el diente, una carta o dibujo de tu peque y una sorpresa pequeña para la mañana. Con eso basta para que sea un recuerdo precioso.' },
      { q: '¿Puede el Ratoncito escribirle antes de que se caiga?', a: 'Sí: creas su portal con solo su nombre de pila y el Ratoncito le escribe que está pendiente de su diente. Los mensajes los escribes tú desde tu panel y pueden llevar su voz. ' + FREE },
    ],
    links: [
      { href: '/cuento-ratoncito-perez', label: 'El cuento del Ratoncito Pérez, resumido para leer en voz alta' },
      { href: '/cuando-viene-el-ratoncito-perez', label: 'Cuándo viene el Ratoncito Pérez y qué pasa si se olvida' },
      { href: '/carta-ratoncito-perez', label: 'Cartas del Ratoncito Pérez para copiar: primer diente y más' },
      { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez: que le escriba a tu peque' },
    ],
  },
};
