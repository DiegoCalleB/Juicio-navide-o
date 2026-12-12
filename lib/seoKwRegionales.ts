import type { Guide } from '@/lib/seoGuides';

/**
 * Guías SEO regionales (12-dic-2026): Olentzero, Tió de Nadal, Apalpador, Befana y San Nicolás.
 * Texto propio: las tradiciones se cuentan con cautela («según la tradición») y respeto por cada cultura.
 * Producto: chat privado donde la familia escribe los mensajes; pueden llevar la voz del personaje.
 * No es llamada ni videollamada en directo, ni un personaje de IA improvisando con el niño.
 */
const FREE = '__FREE__';

export const KW_REGIONALES: Record<string, Guide> = {
  'quien-es-olentzero': {
    id: 'quien-es-olentzero',
    path: '/quien-es-olentzero',
    short: 'Quién es Olentzero',
    title: 'Quién es Olentzero: historia y tradición vasca',
    description: 'Quién es Olentzero, el carbonero vasco-navarro que baja del monte en Nochebuena: su historia, la canción, qué dejarle y cómo contarlo a los peques.',
    h1: 'Quién es Olentzero: el carbonero que baja del monte en Nochebuena',
    lead: 'Olentzero es el personaje navideño del País Vasco y Navarra: según la tradición, un carbonero bonachón, con txapela y pipa, que baja del monte en Nochebuena cargado de regalos para los niños. Aquí tienes su historia contada con respeto, qué se le deja en casa y cómo explicárselo a tu peque.',
    characterId: 'olentzero',
    ctaLabel: 'Que Olentzero le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Un carbonero del monte, no un rey ni un santo',
        paras: [
          'A diferencia de Papá Noel o los Reyes Magos, Olentzero es un personaje popular y humilde: un carbonero (ikazkina, en euskera, «el que hace carbón») que, según la tradición, vive en el monte haciendo carbón en su txabola, su cabaña. Se le representa con la cara tiznada, txapela, camisa de cuadros, abarcas y una pipa, a veces con un saco de carbón a la espalda.',
          'Su origen es antiguo y se cuenta de formas distintas según el pueblo y el valle. En algunos relatos se le relaciona con viejos personajes del invierno y con el solsticio; en otros, es simplemente el carbonero que baja una vez al año. Lo importante, y en lo que coinciden casi todas las versiones, es que es bueno, cercano y muy de la tierra.',
        ],
      },
      {
        h2: 'Cuándo baja Olentzero y qué hace',
        list: [
          { label: 'Baja en Nochebuena', text: 'Según la tradición, la noche del 24 de diciembre baja del monte a los pueblos y ciudades del País Vasco y Navarra.' },
          { label: 'Trae regalos a los niños', text: 'En muchas casas deja los regalos esa misma noche, como Papá Noel; en otras convive con él o con los Reyes Magos, porque cada familia reparte las fiestas a su manera.' },
          { label: 'Se le recibe cantando', text: 'En muchos pueblos hay pasacalles y rondas en las que los niños cantan por las calles y piden aguinaldo. La canción más conocida es «Olentzero joan zaigu» («Olentzero se nos ha ido», en euskera), que se canta en euskera en ikastolas y plazas.' },
          { label: 'Deja carbón a quien no se ha portado bien', text: 'Como buen carbonero, según la tradición puede dejar un poco de carbón —hoy suele ser carbón dulce— a quien ha hecho alguna trastada.' },
        ],
      },
      {
        h2: 'Qué dejarle a Olentzero',
        list: [
          { label: 'Algo de comer y beber', text: 'Tras bajar del monte con frío, en muchas casas se le deja un poco de comida y bebida junto a la carta o junto a los regalos: pan, queso, un dulce o lo que haya en casa.' },
          { label: 'Su carta', text: 'Los niños le escriben su carta, en castellano o en euskera, y se la dejan preparada. Si le saludan con un «Eguberri on!» («¡Feliz Navidad!»), mejor que mejor.' },
          { label: 'Un sitio calentito', text: 'Hay quien le deja una manta o le prepara un rincón junto al árbol para que descanse un rato antes de seguir su camino.' },
        ],
      },
      {
        h2: 'Cómo contárselo a tu peque',
        paras: [
          'Contadlo como lo que es: una tradición muy querida en el País Vasco y Navarra, con su carbonero, su txapela y su canción. Si en vuestra casa también vienen Papá Noel o los Reyes, explicad que cada personaje tiene su noche y su camino, y que Olentzero viene del monte cercano.',
          'En Línea Mágica, Olentzero puede escribirle a tu peque por su nombre en un chat privado: los mensajes los escribe la familia desde su panel y pueden llevar su voz, en castellano o en euskera. Solo hace falta su nombre de pila.',
        ],
      },
    ],
    faq: [
      { q: '¿Quién es Olentzero?', a: 'El personaje navideño del País Vasco y Navarra: según la tradición, un carbonero bonachón, con txapela y pipa, que vive en el monte y baja en Nochebuena con regalos para los niños.' },
      { q: '¿Cuándo viene Olentzero?', a: 'La noche del 24 de diciembre, Nochebuena. En muchos pueblos se le recibe esa tarde o esa noche con pasacalles y canciones.' },
      { q: '¿Olentzero y Papá Noel son lo mismo?', a: 'No. Son personajes distintos de tradiciones distintas, aunque en muchas casas conviven: Olentzero baja del monte en Nochebuena y Papá Noel viene del Polo Norte. Cada familia reparte las fiestas como quiere.' },
      { q: '¿Qué se le deja a Olentzero?', a: 'Su carta y, según la costumbre de cada casa, un poco de comida y bebida para que reponga fuerzas tras bajar del monte.' },
      { q: '¿Puede Olentzero escribirle a mi peque por su nombre?', a: 'Sí: creas su portal con solo su nombre de pila, eliges a Olentzero y le das su enlace privado. Los mensajes los escribes tú desde tu panel y pueden llevar su voz. ' + FREE },
    ],
    links: [
      { href: '/chat-olentzero', label: 'Chat con Olentzero: que le escriba a tu peque por su nombre' },
      { href: '/carta-olentzero', label: 'Cartas de Olentzero para copiar' },
      { href: '/mensaje-olentzero-personalizado', label: 'Mensaje de Olentzero personalizado: guiones para copiar' },
      { href: '/eu/olentzero-txata', label: 'Olentzeroren txata euskaraz' },
    ],
  },
  'mensaje-olentzero-personalizado': {
    id: 'mensaje-olentzero-personalizado',
    path: '/mensaje-olentzero-personalizado',
    short: 'Mensaje de Olentzero personalizado',
    title: 'Mensaje de Olentzero personalizado con su nombre',
    description: 'Olentzero le escribe a tu peque por su nombre en un chat privado: guiones para la carta, la víspera y la mañana de Navidad. Gratis por ahora.',
    h1: 'Un mensaje de Olentzero con el nombre de tu peque',
    lead: 'Con Línea Mágica, Olentzero puede escribirle a tu peque por su nombre en un chat privado: le contesta a su carta, le avisa de que ya baja del monte y le saluda la mañana de Navidad. Los mensajes los escribe la familia desde su panel —en castellano o en euskera— y pueden llevar la voz de Olentzero.',
    characterId: 'olentzero',
    ctaLabel: 'Crear el portal de mi peque',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Cómo funciona el chat de Olentzero',
        list: [
          { label: '1. Crea su portal', text: 'Solo el nombre de pila de tu peque y elegir a Olentzero. No hace falta descargar nada ni crear cuentas.' },
          { label: '2. Dale su enlace privado', text: 'Se abre en el navegador del móvil o la tablet de casa, y Olentzero le saluda por su nombre.' },
          { label: '3. Escribe tú los mensajes', text: 'Desde tu panel escribes lo que dice Olentzero, eliges si va escrito o con su voz y si llega ahora o programado para Nochebuena. No es una llamada en directo ni nadie improvisa con tu hijo.' },
        ],
      },
      {
        h2: 'Guiones de Olentzero para copiar',
        list: [
          { label: 'Respuesta a su carta', text: '«Kaixo, [Nombre]! Soy Olentzero y te escribo desde mi txabola del monte. He leído tu carta junto al fuego y me ha gustado mucho tu dibujo. He apuntado tus deseos en mi libreta de carbonero.»' },
          { label: 'Saludo en euskera', text: '«Eguberri on, [Nombre]! («¡Feliz Navidad!») Ya huelo a invierno y a castañas asadas. Pronto bajaré del monte con el saco a la espalda.»' },
          { label: 'La víspera, bajando del monte', text: '«[Nombre], ya estoy bajando por el sendero con la txapela bien puesta. Esta noche paso por tu casa: déjame algo de cenar y a dormir pronto, que solo entro cuando los niños duermen.»' },
          { label: 'Si se ha portado regular', text: '«He oído que hoy ha habido una pequeña tormenta en casa, [Nombre]. Hasta en el monte hay días de lluvia. Mañana sale el sol y confío en ti.»' },
          { label: 'Mañana de Navidad', text: '«¡Buenos días, [Nombre]! Anoche pasé por tu casa mientras dormías. Gracias por la cena: me supo a gloria después del frío del monte. Eguberri on!»' },
        ],
      },
      {
        h2: 'En castellano, en euskera o mezclando',
        paras: [
          'Como el texto lo escribe la familia, el chat puede ser en castellano, en euskera o con la mezcla que habléis en casa: un «kaixo» («hola») para saludar, un «agur» («adiós») para despedirse y el resto en la lengua que tu peque entienda mejor. Es la forma más natural de que Olentzero suene a vuestra casa.',
          'El detalle que más convence no es el idioma, sino lo concreto: su nombre, algo bueno que ha hecho esta semana, el nombre de su hermano o de su mascota y una pista de su carta sin prometer ningún regalo.',
        ],
      },
    ],
    faq: [
      { q: '¿Cómo hago un mensaje personalizado de Olentzero?', a: 'Crea el portal de tu peque con solo su nombre de pila, elige a Olentzero y escribe los mensajes desde tu panel. Le llegan a su chat privado, escritos o con la voz del personaje, cuando tú decidas. ' + FREE },
      { q: '¿Olentzero puede escribir en euskera?', a: 'Sí: los mensajes los escribe la familia, así que pueden ser en euskera, en castellano o mezclando ambas lenguas como en casa. Arriba tienes guiones con saludos en euskera para copiar.' },
      { q: '¿Es una llamada en directo con Olentzero?', a: 'No. Es un chat privado con enlace: cada mensaje lo escribes o lo apruebas tú antes de que llegue. No hay videollamada ni nadie improvisando con tu hijo.' },
      { q: '¿Qué datos hay que dar?', a: 'Solo el nombre de pila. Nunca apellidos, dirección ni teléfono, y sin cuentas ni contraseñas.' },
      { q: '¿Cuánto cuesta el chat de Olentzero?', a: FREE },
    ],
    links: [
      { href: '/quien-es-olentzero', label: 'Quién es Olentzero: su historia y qué dejarle' },
      { href: '/chat-olentzero', label: 'Chat con Olentzero' },
      { href: '/carta-olentzero', label: 'Cartas de Olentzero para copiar' },
      { href: '/seres-magicos', label: 'Seres mágicos de cada región' },
    ],
  },
  'que-es-el-tio-de-nadal': {
    id: 'que-es-el-tio-de-nadal',
    path: '/que-es-el-tio-de-nadal',
    short: 'Qué es el Tió de Nadal',
    title: 'Qué es el Tió de Nadal y cómo funciona el Caga Tió',
    description: 'Qué es el Tió de Nadal: el tronco con barretina que se alimenta en diciembre y «caga» dulces en Nochebuena cantando «Caga Tió». Guía para familias.',
    h1: 'Qué es el Tió de Nadal: el tronco que «caga» dulces en Nochebuena',
    lead: 'El Tió de Nadal es una de las tradiciones navideñas más queridas de Cataluña: un tronco con cara sonriente y barretina al que los niños alimentan durante diciembre y que, la noche del 24, golpean cantando «Caga Tió» para que «cague» dulces y pequeños regalos bajo su manta.',
    characterId: 'tio_nadal',
    ctaLabel: 'Que el Tió le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Un tronco con cara, barretina y manta',
        paras: [
          'El Tió es, en origen, un tronco de leña. Hoy suele ser un tronco con patitas, una cara pintada y sonriente, una barretina —el gorro tradicional catalán— y una manta que le tapa el cuerpo. En catalán se le llama Tió de Nadal («tronco de Navidad») y la fiesta de golpearlo, fer cagar el Tió («hacer cagar al Tió»), que es de donde viene el nombre popular «Caga Tió».',
          'Según la tradición, el Tió llega a casa a principios de diciembre —en muchas familias, hacia el 8 de diciembre— y se queda en un rincón del comedor, bien tapado con su manta para que no pase frío.',
        ],
      },
      {
        h2: 'Cómo funciona, paso a paso',
        list: [
          { label: 'Se le alimenta cada día', text: 'Desde que llega, los niños le dan de comer: mandarinas, galletas, un poco de pan o lo que haya en casa. Cuanto mejor coma, más «cagará» en Nochebuena.' },
          { label: 'Se le tapa con la manta', text: 'La manta le abriga y, además, esconde la sorpresa: lo que aparezca debajo la noche del 24 es lo que el Tió ha «cagado».' },
          { label: 'La noche del 24 se le golpea cantando', text: 'En Nochebuena, los niños le dan golpecitos con un bastón o una cuchara de madera mientras cantan «Caga Tió» —la canción tradicional, en catalán— y le piden dulces y cosas buenas.' },
          { label: 'Bajo la manta aparecen los dulces', text: 'Al levantar la manta aparecen turrones, neulas, dulces y pequeños regalos. En muchas casas, lo último que «caga» el Tió es una cebolla o un ajo, señal de que ya se ha acabado.' },
        ],
      },
      {
        h2: 'Qué «caga» el Tió (y qué no)',
        list: [
          { label: 'Dulces de Navidad', text: 'Turrón, neulas, polvorones, mandarinas y golosinas: es lo más tradicional.' },
          { label: 'Pequeños regalos', text: 'Un cuento, unos colores, un juego pequeño. Los regalos grandes suelen ser cosa de los Reyes Magos, que en Cataluña tienen mucho peso.' },
          { label: 'La cebolla final', text: 'Según la costumbre de muchas casas, cuando ya no queda nada, el Tió «caga» una cebolla o un ajo y la fiesta se acaba entre risas.' },
        ],
      },
      {
        h2: 'Cómo vivirlo en casa, vengas de donde vengas',
        paras: [
          'El Tió es una tradición catalana muy familiar y muy divertida: combina cuidar a alguien durante semanas con una noche de canciones y risas. Si no es vuestra tradición, se puede adoptar con respeto, aprendiendo la canción y contando de dónde viene, igual que en muchas casas de Cataluña convive con Papá Noel y con los Reyes.',
          'En Línea Mágica, el Tió de Nadal puede escribirle a tu peque por su nombre en un chat privado: los mensajes los escribe la familia y pueden llevar su voz, en castellano o en catalán. Solo hace falta su nombre de pila.',
        ],
      },
    ],
    faq: [
      { q: '¿Qué es el Tió de Nadal?', a: 'Una tradición navideña de Cataluña: un tronco con cara y barretina al que los niños alimentan durante diciembre y que en Nochebuena, golpeándolo y cantando «Caga Tió», «caga» dulces y pequeños regalos bajo su manta.' },
      { q: '¿Cuándo llega el Tió a casa?', a: 'A principios de diciembre; en muchas familias, hacia el 8 de diciembre. Desde entonces se le da de comer cada día hasta Nochebuena.' },
      { q: '¿Cuándo se hace cagar al Tió?', a: 'La noche del 24 de diciembre, en Nochebuena, aunque algunas familias lo hacen el día de Navidad. Se le golpea suavemente cantando la canción tradicional en catalán.' },
      { q: '¿Qué «caga» el Tió?', a: 'Sobre todo dulces de Navidad —turrón, neulas, mandarinas— y pequeños regalos. En muchas casas, lo último es una cebolla o un ajo, que marca el final.' },
      { q: '¿Puede el Tió escribirle a mi peque por su nombre?', a: 'Sí: creas su portal con solo su nombre de pila, eliges al Tió de Nadal y le das su enlace privado. Los mensajes los escribes tú desde tu panel y pueden llevar su voz. ' + FREE },
    ],
    links: [
      { href: '/chat-tio-de-nadal', label: 'Chat con el Tió de Nadal: que le escriba a tu peque' },
      { href: '/carta-tio-de-nadal', label: 'Cartas del Tió de Nadal para copiar' },
      { href: '/ca/xat-tio-de-nadal', label: 'Xat amb el Tió de Nadal en català' },
      { href: '/seres-magicos', label: 'Seres mágicos de cada región' },
    ],
  },
  'mensaje-tio-de-nadal-personalizado': {
    id: 'mensaje-tio-de-nadal-personalizado',
    path: '/mensaje-tio-de-nadal-personalizado',
    short: 'Mensaje del Tió de Nadal personalizado',
    title: 'Mensaje del Tió de Nadal personalizado',
    description: 'El Tió de Nadal le escribe a tu peque por su nombre: llegada a casa, mientras se le alimenta y la víspera del Caga Tió. Gratis por ahora.',
    h1: 'Un mensaje del Tió de Nadal con el nombre de tu peque',
    lead: 'Con Línea Mágica, el Tió de Nadal puede escribirle a tu peque por su nombre en un chat privado: se presenta cuando llega a casa, le da las gracias por la comida de cada día y le avisa la víspera de que prepare el bastón y la canción. Los mensajes los escribe la familia —en castellano o en catalán— y pueden llevar su voz.',
    characterId: 'tio_nadal',
    ctaLabel: 'Crear el portal de mi peque',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Cómo funciona el chat del Tió',
        list: [
          { label: '1. Crea su portal', text: 'Solo el nombre de pila de tu peque y elegir al Tió de Nadal. Sin descargar nada y sin cuentas.' },
          { label: '2. Dale su enlace privado', text: 'Se abre en el navegador del móvil o la tablet de casa, y el Tió le saluda por su nombre.' },
          { label: '3. Escribe tú los mensajes', text: 'Desde tu panel decides qué dice el Tió, si va escrito o con voz y cuándo llega: al aparecer en casa, cada pocos días o la víspera del 24. No es una llamada en directo ni nadie improvisa con tu hijo.' },
        ],
      },
      {
        h2: 'Guiones del Tió de Nadal para copiar',
        list: [
          { label: 'Llegada a casa', text: '«Bon Nadal, [Nombre]! («¡Feliz Navidad!») Soy el Tió y acabo de llegar del bosque con mi barretina. Si me das de comer cada día y me tapas bien con la manta, en Nochebuena te cagaré cosas ricas.»' },
          { label: 'Mientras se le alimenta', text: '«[Nombre], la mandarina de hoy estaba buenísima. Ya noto la barriga llena de turrón y neulas… Sigue cuidándome así y verás qué sorpresa el día 24.»' },
          { label: 'Si un día se olvida de darle de comer', text: '«Ay, [Nombre], hoy tengo un poco de hambre. ¿Me traes una galleta? Con la barriga vacía no puedo cagar dulces.»' },
          { label: 'La víspera del Caga Tió', text: '«Mañana es el gran día, [Nombre]. Prepara el bastón, calienta la voz para cantar «Caga Tió» y no me des de comer antes: tengo la barriga a punto de estallar de dulces.»' },
          { label: 'Despedida tras Nochebuena', text: '«Gràcies, [Nombre]! («¡Gracias!») Me vuelvo al bosque a descansar hasta el año que viene. Cuida mucho los dulces… y a tu familia.»' },
        ],
      },
      {
        h2: 'En castellano, en catalán o mezclando',
        paras: [
          'Como los mensajes los escribe la familia, el Tió puede hablar en catalán, en castellano o con la mezcla de casa: un «Bon Nadal» para saludar, un «gràcies» («gracias») al despedirse y el resto en la lengua que tu peque entienda mejor. Si está aprendiendo catalán en el cole, es una forma preciosa de practicarlo jugando.',
          'El truco está en lo concreto: que el Tió recuerde qué le dio de comer ayer, que note la manta bien puesta o que pregunte si ya sabe la canción. Eso es lo que hace que el chat parezca de verdad.',
        ],
      },
    ],
    faq: [
      { q: '¿Cómo hago un mensaje personalizado del Tió de Nadal?', a: 'Crea el portal de tu peque con solo su nombre de pila, elige al Tió de Nadal y escribe los mensajes desde tu panel. Le llegan a su chat privado, escritos o con voz, cuando tú decidas. ' + FREE },
      { q: '¿El Tió puede escribir en catalán?', a: 'Sí: los mensajes los escribe la familia, así que pueden ser en catalán, en castellano o mezclando ambas lenguas. Arriba tienes guiones con saludos en catalán para copiar.' },
      { q: '¿Cuándo conviene abrir el portal del Tió?', a: 'Cuando el Tió «llega» a casa, a principios de diciembre. Así puede saludar el primer día, dar las gracias por la comida y avisar la víspera del 24.' },
      { q: '¿Es una llamada en directo?', a: 'No. Es un chat privado con enlace: cada mensaje lo escribes o lo apruebas tú antes de que llegue. No hay videollamada ni nadie improvisando con tu hijo.' },
      { q: '¿Cuánto cuesta el chat del Tió de Nadal?', a: FREE },
    ],
    links: [
      { href: '/que-es-el-tio-de-nadal', label: 'Qué es el Tió de Nadal y cómo funciona el Caga Tió' },
      { href: '/chat-tio-de-nadal', label: 'Chat con el Tió de Nadal' },
      { href: '/carta-tio-de-nadal', label: 'Cartas del Tió de Nadal para copiar' },
      { href: '/seres-magicos', label: 'Seres mágicos de cada región' },
    ],
  },
  'quien-es-el-apalpador': {
    id: 'quien-es-el-apalpador',
    path: '/quien-es-el-apalpador',
    short: 'Quién es el Apalpador',
    title: 'Quién es el Apalpador y cuándo viene en Navidad',
    description: 'Quién es el Apalpador, el gigante gallego que baja de las montañas en Navidad, toca la barriga de los niños y les deja castañas. Historia y tradición.',
    h1: 'Quién es el Apalpador: el gigante gallego que deja castañas',
    lead: 'El Apalpador es el personaje navideño de la tradición gallega: según se cuenta, un gigante bonachón que vive en las montañas de O Courel, en Lugo, baja en Navidad, toca con cariño la barriga de los niños para comprobar que han comido bien y les deja un puñado de castañas.',
    characterId: 'apalpador',
    ctaLabel: 'Que el Apalpador le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Un gigante de las montañas de O Courel',
        paras: [
          'Según la tradición recogida en Galicia, el Apalpador —también llamado Pandigueiro en algunas zonas— es un gigante de barba pelirroja, vestido con ropas viejas y remendadas, que vive en las montañas de la sierra de O Courel, en la provincia de Lugo, haciendo carbón como otros personajes del invierno. Fuma en pipa y baja a los pueblos cuando llega la Navidad.',
          'Es un personaje de la tradición oral gallega, transmitido de abuelos a nietos, y en los últimos años muchas familias y colegios de Galicia lo han recuperado con cariño, junto a Papá Noel y los Reyes Magos.',
        ],
      },
      {
        h2: 'Qué hace el Apalpador y cuándo viene',
        list: [
          { label: 'Baja en Navidad', text: 'Según la tradición, baja de la montaña en las noches de Navidad —en unas versiones la de Nochebuena y en otras la de Nochevieja—, así que cada familia elige la suya.' },
          { label: '«Apalpa» la barriga de los niños', text: 'Su nombre viene de apalpar, «tocar con las manos» en gallego: mientras los niños duermen, les toca suavemente la barriga para comprobar que han comido bien durante el año.' },
          { label: 'Deja castañas', text: 'Si la barriga está bien llena, deja un puñado de castañas —el fruto de las montañas gallegas en invierno— y, en las versiones modernas, también algún regalo pequeño.' },
          { label: 'Desea un buen año', text: 'Su visita es también un deseo de salud y de buen año para la casa. Un saludo en gallego para estas fechas es «Bo Nadal!» («¡Feliz Navidad!»).' },
        ],
      },
      {
        h2: 'Qué dejarle y cómo recibirlo',
        list: [
          { label: 'Un plato de comida', text: 'En muchas casas se le deja algo de cenar tras su bajada de la montaña: lo que haya en casa, con cariño.' },
          { label: 'Su carta o un dibujo', text: 'Los niños pueden dejarle una carta, en gallego o en castellano, contándole qué han comido y cómo se han portado.' },
          { label: 'La barriga bien cenada', text: 'La gracia de la tradición: cenar bien esa noche, porque el Apalpador va a comprobar que nadie se acuesta con hambre.' },
        ],
      },
      {
        h2: 'Cómo contárselo a tu peque',
        paras: [
          'Contadlo como lo que es: una tradición gallega muy tierna, en la que lo importante no es el regalo, sino que ningún niño se acueste sin cenar. Es un buen momento para hablar de compartir y de cuidar a los demás, además de para probar unas castañas asadas.',
          'En Línea Mágica, el Apalpador puede escribirle a tu peque por su nombre en un chat privado: los mensajes los escribe la familia y pueden llevar su voz, en castellano o en gallego. Solo hace falta su nombre de pila.',
        ],
      },
    ],
    faq: [
      { q: '¿Quién es el Apalpador?', a: 'El personaje navideño de la tradición gallega: según se cuenta, un gigante bonachón de las montañas de O Courel (Lugo) que baja en Navidad, toca la barriga de los niños para ver si han comido bien y les deja castañas. También se le llama Pandigueiro.' },
      { q: '¿Cuándo viene el Apalpador?', a: 'En las noches de Navidad: según la versión, la de Nochebuena o la de Nochevieja. Cada familia elige la suya.' },
      { q: '¿Por qué se llama Apalpador?', a: 'Porque «apalpa» —toca con las manos, en gallego— la barriga de los niños mientras duermen, para comprobar que han comido bien durante el año.' },
      { q: '¿Qué deja el Apalpador?', a: 'Un puñado de castañas y, en las versiones modernas, algún regalo pequeño. Su visita es también un deseo de salud y buen año.' },
      { q: '¿Puede el Apalpador escribirle a mi peque por su nombre?', a: 'Sí: creas su portal con solo su nombre de pila, eliges al Apalpador y le das su enlace privado. Los mensajes los escribes tú desde tu panel y pueden llevar su voz. ' + FREE },
    ],
    links: [
      { href: '/chat-apalpador', label: 'Chat con el Apalpador: que le escriba a tu peque' },
      { href: '/carta-apalpador', label: 'Cartas del Apalpador para copiar' },
      { href: '/mensaje-apalpador-personalizado', label: 'Mensaje del Apalpador personalizado: guiones' },
      { href: '/seres-magicos', label: 'Seres mágicos de cada región' },
    ],
  },
  'mensaje-apalpador-personalizado': {
    id: 'mensaje-apalpador-personalizado',
    path: '/mensaje-apalpador-personalizado',
    short: 'Mensaje del Apalpador personalizado',
    title: 'Mensaje del Apalpador personalizado con su nombre',
    description: 'El Apalpador le escribe a tu peque por su nombre en un chat privado: antes de bajar del monte, la noche de su visita y con las castañas. Gratis.',
    h1: 'Un mensaje del Apalpador con el nombre de tu peque',
    lead: 'Con Línea Mágica, el Apalpador puede escribirle a tu peque por su nombre en un chat privado: le avisa desde las montañas de O Courel, le recuerda que cene bien la noche de su visita y le saluda a la mañana siguiente, junto a las castañas. Los mensajes los escribe la familia —en castellano o en gallego— y pueden llevar su voz.',
    characterId: 'apalpador',
    ctaLabel: 'Crear el portal de mi peque',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Cómo funciona el chat del Apalpador',
        list: [
          { label: '1. Crea su portal', text: 'Solo el nombre de pila de tu peque y elegir al Apalpador. Sin descargar nada y sin cuentas.' },
          { label: '2. Dale su enlace privado', text: 'Se abre en el navegador del móvil o la tablet de casa, y el Apalpador le saluda por su nombre.' },
          { label: '3. Escribe tú los mensajes', text: 'Desde tu panel decides qué dice, si va escrito o con voz y cuándo llega: unos días antes, la noche de la visita o a la mañana siguiente. No es una llamada en directo ni nadie improvisa con tu hijo.' },
        ],
      },
      {
        h2: 'Guiones del Apalpador para copiar',
        list: [
          { label: 'Antes de bajar del monte', text: '«Bo Nadal, [Nombre]! («¡Feliz Navidad!») Soy el Apalpador y te escribo desde las montañas de O Courel. Ya estoy preparando mi saco de castañas para bajar a tu casa.»' },
          { label: 'Preguntando por la barriga', text: '«Cuéntame, [Nombre]: ¿has comido bien este año? ¿Te has acabado la verdura? Cuando pase por tu casa, te apalparé la barriga con mucho cariño para comprobarlo.»' },
          { label: 'La noche de la visita', text: '«Esta noche bajo del monte, [Nombre]. Cena bien, déjame un platito de lo que sobre y a dormir pronto: pasaré sin hacer ruido, como el viento entre los castaños.»' },
          { label: 'Si ese día ha comido regular', text: '«He oído que hoy la cena ha costado un poco, [Nombre]. No te preocupes: mañana es otro día y seguro que desayunas como un gigante. Como yo.»' },
          { label: 'La mañana siguiente, con las castañas', text: '«¡Buenos días, [Nombre]! Anoche te apalpé la barriga y estaba bien llena, así que te he dejado unas castañas de mi montaña. Que tengas un año de mucha salud.»' },
        ],
      },
      {
        h2: 'En castellano, en gallego o mezclando',
        paras: [
          'Como los mensajes los escribe la familia, el Apalpador puede hablar en gallego, en castellano o con la mezcla de casa: un «Bo Nadal» para saludar, un «grazas» («gracias») al despedirse y el resto en la lengua que tu peque entienda mejor.',
          'El detalle que convence es lo concreto: que recuerde su plato favorito, que pregunte por la verdura o que note que ha crecido. Y unas castañas de verdad junto a la cama, la mañana siguiente, hacen el resto.',
        ],
      },
    ],
    faq: [
      { q: '¿Cómo hago un mensaje personalizado del Apalpador?', a: 'Crea el portal de tu peque con solo su nombre de pila, elige al Apalpador y escribe los mensajes desde tu panel. Le llegan a su chat privado, escritos o con voz, cuando tú decidas. ' + FREE },
      { q: '¿El Apalpador puede escribir en gallego?', a: 'Sí: los mensajes los escribe la familia, así que pueden ser en gallego, en castellano o mezclando ambas lenguas. Arriba tienes guiones con saludos en gallego para copiar.' },
      { q: '¿Cuándo conviene que escriba el Apalpador?', a: 'Unos días antes de Navidad para presentarse, la noche de su visita —Nochebuena o Nochevieja, según vuestra costumbre— y a la mañana siguiente, junto a las castañas.' },
      { q: '¿Es una llamada en directo?', a: 'No. Es un chat privado con enlace: cada mensaje lo escribes o lo apruebas tú antes de que llegue. No hay videollamada ni nadie improvisando con tu hijo.' },
      { q: '¿Cuánto cuesta el chat del Apalpador?', a: FREE },
    ],
    links: [
      { href: '/quien-es-el-apalpador', label: 'Quién es el Apalpador y cuándo viene' },
      { href: '/chat-apalpador', label: 'Chat con el Apalpador' },
      { href: '/carta-apalpador', label: 'Cartas del Apalpador para copiar' },
      { href: '/seres-magicos', label: 'Seres mágicos de cada región' },
    ],
  },
  'quien-es-la-befana': {
    id: 'quien-es-la-befana',
    path: '/quien-es-la-befana',
    short: 'Quién es la Befana',
    title: 'Quién es la Befana: la bruja buena de Italia',
    description: 'Quién es la Befana, la bruja buena italiana que en la noche del 5 al 6 de enero llena el calcetín de dulces o de carbón. Historia contada para niños.',
    h1: 'Quién es la Befana: la bruja buena que viene en Reyes en Italia',
    lead: 'La Befana es una bruja buena de la tradición italiana que, según se cuenta, vuela en su escoba la noche del 5 al 6 de enero y llena el calcetín de los niños de dulces y pequeños regalos si se han portado bien, o de carbón si han hecho alguna trastada.',
    characterId: 'befana',
    ctaLabel: 'Que la Befana le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'Una bruja buena, con escoba y saco',
        paras: [
          'En Italia, la noche de Reyes tiene protagonista propia: la Befana, una anciana de nariz larga y pañuelo en la cabeza que vuela en escoba, con un saco a la espalda y los zapatos rotos de tanto viajar. Su nombre viene, según la tradición, de «Epifanía» —la fiesta del 6 de enero—, deformado con el paso de los siglos hasta convertirse en Befana.',
          'Se la representa como una bruja, pero es buena y generosa: barre la casa al marcharse, como símbolo de dejar atrás lo malo del año, y deja la casa limpia para el año nuevo.',
        ],
      },
      {
        h2: 'La leyenda de la Befana',
        paras: [
          'Según la leyenda más contada, los Reyes Magos, de camino a Belén, pararon en casa de una anciana y le pidieron que les acompañara a visitar al niño Jesús. Ella dijo que no, porque tenía mucho que hacer en casa. Después se arrepintió, preparó un saco de dulces y salió a buscarles, pero ya no les encontró.',
          'Desde entonces, según la tradición, cada noche del 5 al 6 de enero vuela de casa en casa dejando dulces a los niños, por si en alguna de ellas está el niño que buscaba. Es una historia tierna sobre las segundas oportunidades, muy contada en las familias italianas.',
        ],
      },
      {
        h2: 'El calcetín, los dulces y el carbón',
        list: [
          { label: 'Se cuelga un calcetín', text: 'La noche del 5 de enero, los niños italianos cuelgan un calcetín —la calza— junto a la chimenea o la ventana, y se acuestan pronto.' },
          { label: 'Dulces si se han portado bien', text: 'A la mañana siguiente, el calcetín aparece lleno de caramelos, chocolates, mandarinas y pequeños regalos.' },
          { label: 'Carbón si han hecho trastadas', text: 'Si se han portado regular, la Befana deja carbón —hoy, carbón dulce de azúcar, negro y comestible—, igual que en España se habla del carbón de Reyes.' },
          { label: 'Algo para ella', text: 'En algunas casas se le deja un vaso de vino o algo de comer, y la chimenea o la ventana entreabierta para que pueda entrar.' },
        ],
      },
      {
        h2: 'La Befana y los Reyes Magos, la misma noche',
        paras: [
          'La Befana viene la misma noche que los Reyes Magos en España, la del 5 al 6 de enero, y en Italia el 6 es fiesta grande, con mercados y cabalgatas de la Befana en muchas ciudades. Si tu familia es italiana o vive entre los dos países, pueden convivir sin problema: cada uno con su calcetín, sus zapatos y su noche.',
          'En Línea Mágica, la Befana puede escribirle a tu peque por su nombre en un chat privado: los mensajes los escribe la familia y pueden llevar su voz. Tienes también su página en italiano.',
        ],
      },
    ],
    faq: [
      { q: '¿Quién es la Befana?', a: 'Una bruja buena de la tradición italiana que, según se cuenta, vuela en escoba la noche del 5 al 6 de enero y llena el calcetín de los niños de dulces y pequeños regalos, o de carbón dulce si se han portado regular.' },
      { q: '¿Cuándo viene la Befana?', a: 'La noche del 5 al 6 de enero, la misma noche que los Reyes Magos en España. El 6 de enero, día de la Epifanía, es fiesta en Italia.' },
      { q: '¿Por qué se llama Befana?', a: 'Según la tradición, su nombre viene de «Epifanía», la fiesta del 6 de enero, deformado con los siglos hasta sonar Befana.' },
      { q: '¿Qué deja la Befana en el calcetín?', a: 'Dulces, caramelos, mandarinas y pequeños regalos si el niño se ha portado bien; carbón dulce si ha hecho alguna trastada.' },
      { q: '¿Puede la Befana escribirle a mi peque por su nombre?', a: 'Sí: creas su portal con solo su nombre de pila, eliges a la Befana y le das su enlace privado. Los mensajes los escribes tú desde tu panel y pueden llevar su voz. ' + FREE },
    ],
    links: [
      { href: '/it/befana', label: 'La Befana in italiano' },
      { href: '/cuando-vienen-los-reyes-magos', label: 'Cuándo vienen los Reyes Magos' },
      { href: '/carbon-de-reyes', label: 'El carbón de Reyes: qué es y qué significa' },
      { href: '/seres-magicos', label: 'Seres mágicos de cada región' },
    ],
  },
  'quien-es-san-nicolas': {
    id: 'quien-es-san-nicolas',
    path: '/quien-es-san-nicolas',
    short: 'Quién es San Nicolás',
    title: 'Quién es San Nicolás y cuándo viene: 6 de diciembre',
    description: 'Quién es San Nicolás, el obispo de Mira del siglo IV, cuándo se celebra su fiesta el 6 de diciembre y cómo dio origen a Papá Noel y Sinterklaas.',
    h1: 'Quién es San Nicolás: el obispo generoso del 6 de diciembre',
    lead: 'San Nicolás fue, según la tradición, un obispo de Mira —en la actual Turquía— del siglo IV, famoso por su generosidad con los niños y los pobres. Su fiesta es el 6 de diciembre y de su figura nacieron, con los siglos, Papá Noel y el Sinterklaas de los Países Bajos.',
    characterId: 'san_nicolas',
    ctaLabel: 'Que San Nicolás le escriba por su nombre',
    published: '2026-12-12',
    publishedLabel: '12 de diciembre de 2026',
    sections: [
      {
        h2: 'El obispo de Mira y sus leyendas',
        paras: [
          'Según la tradición cristiana, Nicolás fue obispo de Mira, una ciudad de la actual Turquía, en el siglo IV. Se cuentan de él muchas historias de generosidad: la más famosa dice que ayudó en secreto a una familia pobre dejando bolsas de oro por la ventana, para que las hijas pudieran casarse. De ahí viene, según se cuenta, la costumbre de dejar regalos en secreto y de noche.',
          'Como ocurre con las figuras de hace tantos siglos, se mezcla la historia con la leyenda. Lo que sí está claro es que su fama de protector de los niños se extendió por toda Europa y que su fiesta, el 6 de diciembre, se celebra desde hace siglos.',
        ],
      },
      {
        h2: 'Cómo San Nicolás se convirtió en Papá Noel',
        list: [
          { label: 'Sinterklaas en los Países Bajos', text: 'En los Países Bajos y Bélgica, Sinterklaas —San Nicolás en neerlandés— llega en barco a mediados de noviembre y deja regalos la noche del 5 de diciembre, víspera de su fiesta. Los niños dejan su zapato con una zanahoria para su caballo.' },
          { label: 'Saint Nicolas en Francia y Alemania', text: 'En zonas de Francia, Alemania y otros países centroeuropeos, San Nicolás visita a los niños el 6 de diciembre y les deja dulces, mandarinas y pequeños regalos en el zapato.' },
          { label: 'Santa Claus y Papá Noel', text: 'Los emigrantes neerlandeses llevaron a Sinterklaas a América, donde su nombre se transformó en Santa Claus. Con el tiempo, su figura se mezcló con otras tradiciones navideñas hasta dar el Papá Noel de traje rojo que conocemos hoy.' },
        ],
      },
      {
        h2: 'Qué dejarle a San Nicolás',
        list: [
          { label: 'El zapato junto a la puerta', text: 'La costumbre más extendida: la noche del 5 de diciembre se deja un zapato limpio junto a la puerta o la chimenea, y a la mañana siguiente aparece con dulces y pequeños regalos.' },
          { label: 'Una zanahoria o heno para su caballo', text: 'En la tradición neerlandesa, dentro del zapato se deja una zanahoria o un poco de heno para el caballo de Sinterklaas, y a veces un dibujo o una carta.' },
          { label: 'Una carta o un dibujo', text: 'Contándole cómo se ha portado y qué le haría ilusión, igual que se hace con Papá Noel o los Reyes.' },
        ],
      },
      {
        h2: 'San Nicolás en España',
        paras: [
          'En España, San Nicolás no es el protagonista de la Navidad —lo son los Reyes Magos y, cada vez más, Papá Noel—, pero su fiesta del 6 de diciembre marca en muchas casas el arranque de la temporada: se pone el árbol, se escriben las cartas y empieza la cuenta atrás. Conocer su historia ayuda a entender de dónde viene Papá Noel.',
          'En Línea Mágica, San Nicolás puede escribirle a tu peque por su nombre en un chat privado: los mensajes los escribe la familia y pueden llevar su voz. Solo hace falta su nombre de pila.',
        ],
      },
    ],
    faq: [
      { q: '¿Quién es San Nicolás?', a: 'Según la tradición, un obispo de Mira —en la actual Turquía— del siglo IV, famoso por su generosidad en secreto con los niños y los pobres. Es el origen de Papá Noel y del Sinterklaas neerlandés.' },
      { q: '¿Cuándo viene San Nicolás?', a: 'Su fiesta es el 6 de diciembre. En los Países Bajos, Sinterklaas deja los regalos la noche del 5, y en Francia y Alemania se le espera el propio día 6.' },
      { q: '¿San Nicolás y Papá Noel son lo mismo?', a: 'Papá Noel nace de San Nicolás: los emigrantes neerlandeses llevaron a Sinterklaas a América, donde se convirtió en Santa Claus y, con el tiempo, en el Papá Noel de traje rojo. Son la misma raíz, con tradiciones distintas.' },
      { q: '¿Qué se le deja a San Nicolás?', a: 'Un zapato limpio junto a la puerta la noche del 5 de diciembre, a veces con una zanahoria para su caballo y una carta o un dibujo. A la mañana siguiente aparecen dulces y pequeños regalos.' },
      { q: '¿Puede San Nicolás escribirle a mi peque por su nombre?', a: 'Sí: creas su portal con solo su nombre de pila, eliges a San Nicolás y le das su enlace privado. Los mensajes los escribes tú desde tu panel y pueden llevar su voz. ' + FREE },
    ],
    links: [
      { href: '/historia-de-papa-noel', label: 'La historia de Papá Noel' },
      { href: '/fr/saint-nicolas', label: 'Saint Nicolas en français' },
      { href: '/cuando-viene-papa-noel', label: 'Cuándo viene Papá Noel' },
      { href: '/seres-magicos', label: 'Seres mágicos de cada región' },
    ],
  },
};
