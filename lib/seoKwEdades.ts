import type { Guide } from '@/lib/seoGuides';

/**
 * Guías por intención de búsqueda y por edades (13-dic-2026): llamada de Papá Noel,
 * Papá Noel personalizado con nombre, mensajes de Papá Noel y de los Reyes Magos por
 * edades e ideas del elfo travieso por edades.
 *
 * Archivo propio a propósito, para no pisar las PR #18-#23 que están abiertas sobre
 * seoGuides.ts y los archivos de landings. Cuando esas PR se mergeen, hay que integrar
 * estas cinco guías en el sitemap y en llms.txt (y valorar si se fusionan en seoGuides.ts);
 * hasta entonces viven aquí y cada página importa su guía desde este archivo.
 *
 * Honestidad en todo el texto: gratis por ahora, la familia escribe y controla los
 * mensajes, solo se pide el nombre de pila y no hay cuentas ni descargas. En la FAQ de
 * precio, '__FREE__' es el marcador que la plantilla sustituye por el texto de precio
 * vigente, igual que en seoGuides.ts.
 */
export const KW_EDADES: Record<string, Guide> = {
  'llamada-papa-noel': {
    id: 'llamada-papa-noel',
    path: '/llamada-papa-noel',
    short: 'Llamada de Papá Noel: la alternativa honesta',
    title: 'Llamada de Papá Noel: qué hay y qué no hay',
    description:
      'En Línea Mágica no hay llamada ni videollamada en directo con Papá Noel: hay un chat privado y audios con su voz que escribe y controla la familia. Gratis por ahora.',
    h1: 'Llamada de Papá Noel: la alternativa que controlas tú',
    lead: 'Si buscas una llamada de Papá Noel, conviene que lo sepas desde el principio: en Línea Mágica no hay llamada ni videollamada en directo, ni una IA improvisando una conversación con tu peque. Lo que hay es un chat privado donde Papá Noel le escribe por su nombre y le manda audios con su voz, y cada mensaje lo escribes y lo controlas tú desde tu panel. Solo se pide su nombre de pila, sin cuentas ni descargas, y por ahora es gratis.',
    characterId: 'papa_noel',
    ctaLabel: 'Que Papá Noel le escriba por su nombre',
    published: '2026-12-13',
    publishedLabel: '13 de diciembre de 2026',
    sections: [
      {
        h2: 'Lo que no es: ni llamada en directo ni IA improvisando',
        paras: [
          'Hay servicios que ofrecen una llamada o una videollamada con Papá Noel en la que una inteligencia artificial escucha a tu peque y le contesta al momento. Eso puede sonar espectacular, pero también significa que nadie de la familia sabe exactamente qué se va a decir, que la conversación puede irse por donde no quieres y que tu peque habla con un sistema que no conoces.',
          'En Línea Mágica hemos elegido lo contrario: nada de directo y nada improvisado. Papá Noel no llama por teléfono ni aparece en vídeo. Le escribe a tu peque en un chat privado, como si le escribiera desde el Polo Norte, y puede mandarle audios con su voz. Detrás de cada mensaje estás tú: tú decides qué dice, cuándo llega y qué temas se tocan y cuáles no.',
        ],
      },
      {
        h2: 'Comparativa: llamada con IA, videollamada grabada y chat privado',
        list: [
          {
            label: 'Llamada con IA en directo',
            text: 'Tu peque habla y una IA responde al instante. Es lo más parecido a una llamada real, pero no controlas las respuestas, suele pedir más datos y, si la IA se equivoca de nombre o dice algo raro, la magia se rompe en directo y sin red.',
          },
          {
            label: 'Videollamada grabada o vídeo personalizado',
            text: 'Un vídeo ya grabado en el que se inserta el nombre o la foto de tu peque. Se ve una cara, pero es siempre el mismo guion para todos, no responde a lo que tu peque cuenta y, en cuanto lo ve dos veces, nota que es una grabación.',
          },
          {
            label: 'Chat privado con audio, escrito por la familia',
            text: 'Papá Noel le escribe por su nombre, recuerda lo que le contó ayer y le manda un audio con su voz cuando tú quieres. No hay cara ni directo, pero cada palabra la has escrito tú, así que nunca dirá nada que no encaje con tu familia.',
          },
        ],
        paras: [
          'Ninguna opción es «la buena» para todo el mundo. Si lo que buscas es ver una cara en pantalla, un vídeo te servirá mejor. Si lo que buscas es que Papá Noel conozca a tu peque de verdad —su nombre, su mascota, lo que ha aprendido este año— y que nada se salga de lo que tú decides, el chat privado gana por goleada.',
        ],
      },
      {
        h2: 'Cómo funciona la alternativa, paso a paso',
        list: [
          {
            label: '1. Creas su portal en un minuto',
            text: 'Eliges a Papá Noel y escribes solo el nombre de pila de tu peque. Sin cuentas, sin descargas y sin tarjeta: por ahora es gratis.',
          },
          {
            label: '2. Le das su enlace privado',
            text: 'Tu peque abre su enlace y ve su chat con Papá Noel, sin registros ni contraseñas que recordar. El enlace es solo vuestro: no aparece en ningún buscador.',
          },
          {
            label: '3. Escribes tú desde tu panel',
            text: 'Cuando tu peque escribe, tú lo lees en tu panel y contestas como Papá Noel, a tu ritmo. Puedes dejar mensajes preparados para que lleguen por la mañana o justo antes de dormir.',
          },
          {
            label: '4. Añades audios con su voz',
            text: 'Si quieres oírle, escribes el texto y llega a su chat como un audio con la voz de Papá Noel, diciendo su nombre y lo que tú hayas escrito. Nada se genera sin que tú lo apruebes antes.',
          },
        ],
      },
      {
        h2: '¿Y si tu peque esperaba una llamada de verdad?',
        paras: [
          'La mayoría de los peques no echan de menos una llamada si lo que reciben es mejor: mensajes que llegan cada día, que recuerdan lo que contaron y que les llaman por su nombre. Una llamada dura tres minutos y se acaba; un chat dura todas las Navidades y crece con la conversación.',
          'Si en casa ya habéis hablado de «la llamada de Papá Noel», puedes presentarlo sin mentir a nadie: Papá Noel está muy ocupado en el taller y este año escribe mensajes y manda audios desde el Polo Norte. Es, además, la explicación que mejor encaja con lo que tu peque va a ver en su pantalla.',
        ],
        list: [
          {
            label: 'Encaja si…',
            text: 'quieres controlar cada palabra, te importa que solo se pida el nombre de pila y prefieres una conversación de varios días a un momento único.',
          },
          {
            label: 'No encaja si…',
            text: 'buscas sí o sí una cara en vídeo o una conversación hablada en directo. En ese caso, mejor saberlo ahora que descubrirlo con tu peque delante.',
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Es una llamada de Papá Noel de verdad?',
        a: 'No. En Línea Mágica no hay llamada ni videollamada en directo: hay un chat privado donde Papá Noel escribe a tu peque por su nombre y le manda audios con su voz. Los mensajes los escribes y los controlas tú desde tu panel.',
      },
      {
        q: '¿Puede Papá Noel hablar en directo con mi peque?',
        a: 'No, y es a propósito: ninguna IA improvisa una conversación con tu peque. Todo lo que Papá Noel dice lo has escrito tú antes, así que nunca dirá nada que no encaje con tu familia.',
      },
      {
        q: '¿Qué datos hay que dar?',
        a: 'Solo el nombre de pila de tu peque, para que Papá Noel le escriba por su nombre. Sin cuentas, sin descargas y sin apellidos ni fotos.',
      },
      {
        q: '¿Cómo oye mi peque la voz de Papá Noel?',
        a: 'Escribes el texto desde tu panel y llega a su chat privado como un audio con la voz de Papá Noel, cuando tú decidas. Tú apruebas cada audio antes de que llegue.',
      },
      { q: '¿Cuánto cuesta la llamada de Papá Noel en Línea Mágica?', a: '__FREE__' },
    ],
    links: [
      { href: '/alternativa-videollamada-papa-noel', label: 'Alternativa a la videollamada de Papá Noel, explicada sin humo' },
      { href: '/audio-papa-noel-personalizado', label: 'Audio de Papá Noel personalizado con el nombre de tu peque' },
      { href: '/chat-papa-noel', label: 'Chat con Papá Noel: que le escriba a tu peque por su nombre' },
      { href: '/papa-noel-personalizado-con-nombre', label: 'Papá Noel personalizado con nombre: ejemplos para copiar' },
      { href: '/mensaje-papa-noel-por-edades', label: 'Mensaje de Papá Noel por edades: qué decir a los 3, 5, 7 y 8 años' },
    ],
  },
  'papa-noel-personalizado-con-nombre': {
    id: 'papa-noel-personalizado-con-nombre',
    path: '/papa-noel-personalizado-con-nombre',
    short: 'Papá Noel personalizado con nombre',
    title: 'Papá Noel personalizado con nombre: ejemplos',
    description:
      'Qué hace personalizado un mensaje de Papá Noel, ejemplos para copiar con el nombre de tu peque y cómo crearlo en un minuto. Solo nombre de pila y gratis por ahora.',
    h1: 'Papá Noel personalizado con nombre: ejemplos que funcionan',
    lead: 'Un mensaje de Papá Noel es personalizado de verdad cuando, además del nombre de tu peque, menciona algo que solo vuestra familia sabe: su mascota, lo que ha aprendido este año o el dibujo que pegó en la nevera. Aquí tienes ejemplos para copiar y adaptar, y cómo crear su chat privado en un minuto: solo se pide su nombre de pila, sin cuentas ni descargas, y por ahora es gratis. Los mensajes los escribes y los controlas tú.',
    characterId: 'papa_noel',
    ctaLabel: 'Crear su Papá Noel personalizado',
    published: '2026-12-13',
    publishedLabel: '13 de diciembre de 2026',
    sections: [
      {
        h2: 'Qué hace personalizado un mensaje (y qué no)',
        paras: [
          'Poner el nombre al principio ayuda, pero no basta: «Hola, [nombre], soy Papá Noel» lo puede decir cualquier vídeo grabado para miles de niños. Lo que de verdad hace que tu peque abra los ojos como platos es el detalle que nadie más podría saber.',
        ],
        list: [
          {
            label: 'El nombre, bien usado',
            text: 'Su nombre de pila al saludar y de vez en cuando en mitad del mensaje, como haría alguien que le conoce. Sin apellidos: no hacen falta para nada.',
          },
          {
            label: 'Un detalle solo vuestro',
            text: 'El nombre de su mascota, su peluche favorito, la canción que canta en el coche o lo que ha aprendido este curso. Un detalle concreto vale más que diez frases bonitas.',
          },
          {
            label: 'El momento justo',
            text: 'Un mensaje que llega la mañana después de poner el árbol, o la noche en que se le ha caído un diente, parece magia de verdad porque responde a su vida real.',
          },
          {
            label: 'Continuidad',
            text: 'Que Papá Noel recuerde lo que tu peque le contó ayer. Esa memoria es lo que convierte un mensaje suelto en una relación, y solo la tienes tú, que eres quien escribe.',
          },
        ],
      },
      {
        h2: 'Ejemplos para copiar y adaptar',
        paras: [
          'Copia la estructura y cambia el detalle entre corchetes por uno de vuestra casa. Son mensajes cortos a propósito: en un chat, dos o tres frases llegan más que un discurso.',
        ],
        list: [
          {
            label: 'El primer mensaje',
            text: '«¡Hola, [nombre]! Soy Papá Noel. Los renos me han dicho que este año has aprendido a [montar en bici sin ruedines] y quería felicitarte en persona. Bueno, casi en persona: desde el Polo Norte hace mucho frío para salir.»',
          },
          {
            label: 'Cuando ha hecho algo bien',
            text: '«[nombre], me ha llegado una noticia preciosa: has ayudado a [tu hermana pequeña] a recoger los juguetes sin que nadie te lo pidiera. Eso, en mi taller, se apunta en letras doradas.»',
          },
          {
            label: 'Respuesta a su carta',
            text: '«He leído tu carta dos veces, [nombre]. Lo de [el tren de madera] me ha gustado mucho; los elfos del taller ya están mirando si tenemos piezas. Y gracias por el dibujo: lo he colgado junto a la chimenea.»',
          },
          {
            label: 'La noche antes',
            text: '«[nombre], mañana es el gran día. Deja las zapatillas cerca del árbol y duerme pronto, que el trineo hace poco ruido pero los renos a veces estornudan. Nos vemos en tus sueños.»',
          },
          {
            label: 'Si ha tenido un día regular',
            text: '«Me han contado que hoy ha sido un día un poco torcido, [nombre]. A mí también se me cae alguna caja de juguetes de vez en cuando. Mañana será otro día, y yo seguiré pensando en ti.»',
          },
        ],
      },
      {
        h2: 'Cómo se crea en un minuto',
        list: [
          {
            label: '1. Elige a Papá Noel y escribe su nombre de pila',
            text: 'Solo eso. Sin cuentas, sin descargas y sin tarjeta: por ahora es gratis, así que no hay nada que pagar ni que cancelar.',
          },
          {
            label: '2. Dale su enlace privado',
            text: 'Tu peque abre el enlace y ve su chat con Papá Noel. No necesita registrarse ni recordar contraseñas, y el enlace no lo conoce nadie más.',
          },
          {
            label: '3. Escribe el primer mensaje desde tu panel',
            text: 'Usa uno de los ejemplos de arriba con un detalle vuestro. Puedes dejarlo preparado para que llegue a la hora que quieras, y añadir un audio con la voz de Papá Noel si te apetece.',
          },
          {
            label: '4. Contesta a su ritmo',
            text: 'Cuando tu peque escriba, lo lees en tu panel y respondes tú. La familia escribe y controla cada mensaje: Papá Noel nunca dirá nada que tú no hayas aprobado.',
          },
        ],
      },
      {
        h2: 'Errores que rompen la magia',
        list: [
          {
            label: 'Amenazar con el carbón o con no traer nada',
            text: 'Papá Noel no es un policía. Un mensaje que asusta puede conseguir obediencia un día y estropear la ilusión todo el mes. Mejor reconocer lo bueno y animar con lo que cuesta.',
          },
          {
            label: 'Prometer el regalo concreto',
            text: 'Si Papá Noel promete «el coche teledirigido rojo» y en casa llega otra cosa, el disgusto es doble. Habla de ilusión y de sorpresas, no de modelos exactos.',
          },
          {
            label: 'Saber demasiado',
            text: 'Un detalle entrañable emociona; una lista de todo lo que ha hecho esta semana suena a vigilancia. Un detalle por mensaje, elegido con cariño, es la medida justa.',
          },
          {
            label: 'Escribir como un adulto con prisa',
            text: 'Frases muy largas, palabras difíciles o un tono de circular del cole delatan al mensajero. Frases cortas, humor suave y alguna referencia a los renos o al taller.',
          },
          {
            label: 'Olvidar lo que contó ayer',
            text: 'Si tu peque le contó que su pez se llama Burbujas y al día siguiente Papá Noel pregunta «¿tienes mascota?», la magia se pincha. Apunta dos o tres datos y úsalos.',
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Qué significa «Papá Noel personalizado con nombre» en Línea Mágica?',
        a: 'Que Papá Noel escribe a tu peque por su nombre de pila en un chat privado, con los detalles que tú añadas de vuestra familia. No es un vídeo grabado igual para todos: cada mensaje lo escribes tú.',
      },
      {
        q: '¿Quién escribe los mensajes de Papá Noel?',
        a: 'La familia. Tú lees lo que escribe tu peque en tu panel y contestas como Papá Noel, cuando quieras. También puedes mandar audios con su voz escribiendo tú el texto.',
      },
      {
        q: '¿Qué datos hay que dar para personalizarlo?',
        a: 'Solo el nombre de pila de tu peque. Sin cuentas, sin descargas, sin apellidos ni fotos: los detalles bonitos los añades tú en los mensajes, no un formulario.',
      },
      {
        q: '¿Puedo tener un Papá Noel personalizado para cada peque?',
        a: 'Sí: cada peque tiene su propio portal con su enlace privado y su conversación. Así Papá Noel le habla a cada uno de lo suyo, sin mezclar hermanos.',
      },
      { q: '¿Cuánto cuesta un Papá Noel personalizado con nombre?', a: '__FREE__' },
    ],
    links: [
      { href: '/chat-papa-noel', label: 'Chat con Papá Noel: que le escriba a tu peque por su nombre' },
      { href: '/mensaje-papa-noel-por-edades', label: 'Mensaje de Papá Noel por edades: qué decir a los 3, 5, 7 y 8 años' },
      { href: '/llamada-papa-noel', label: '¿Buscabas una llamada de Papá Noel? Esto es lo que hay, sin humo' },
      { href: '/audio-papa-noel-personalizado', label: 'Audio de Papá Noel personalizado con su nombre' },
      { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar' },
    ],
  },
  'mensaje-papa-noel-por-edades': {
    id: 'mensaje-papa-noel-por-edades',
    path: '/mensaje-papa-noel-por-edades',
    short: 'Mensaje de Papá Noel por edades',
    title: 'Mensaje de Papá Noel por edades: 3 a 8+ años',
    description:
      'Qué decir en un mensaje de Papá Noel según la edad: ejemplos para 3 años, 4-5, 6-7 y 8 o más, con la clave de cada etapa. Gratis por ahora y controlado por la familia.',
    h1: 'Mensaje de Papá Noel por edades: qué decir a los 3, 5, 7 y 8 años',
    lead: 'El mensaje de Papá Noel que emociona a un peque de 3 años aburre a uno de 7, y el que encanta a los 7 puede abrumar a los 3. La clave es ajustar tres cosas a la edad: la longitud, el vocabulario y cuánto «sabe» Papá Noel de su vida. Aquí tienes la clave y un ejemplo listo para adaptar en cada etapa. En Línea Mágica los mensajes los escribe y los controla la familia, solo se pide el nombre de pila, sin cuentas ni descargas, y por ahora es gratis.',
    characterId: 'papa_noel',
    ctaLabel: 'Que Papá Noel le escriba a su edad',
    published: '2026-12-13',
    publishedLabel: '13 de diciembre de 2026',
    sections: [
      {
        h2: 'A los 3 años: corto, sonoro y para escuchar',
        paras: [
          'A los 3 años tu peque aún no lee: el mensaje se lo leerás tú en voz alta o lo escuchará como audio con la voz de Papá Noel. Por eso funciona lo breve y lo que suena bien: su nombre repetido, sonidos («jo, jo, jo», el cascabel de los renos) y una sola idea por mensaje. Nada de listas de comportamiento ni de explicaciones largas sobre el taller.',
          'La clave de esta edad: que el mensaje quepa en un abrazo. Si al terminar de leerlo tu peque sonríe y pide «otra vez», es perfecto.',
        ],
        list: [
          {
            label: 'Ejemplo para copiar',
            text: '«¡Hola, [nombre]! Jo, jo, jo. Soy Papá Noel. Rudolph me ha dicho que te gusta mucho [cantar]. Pronto iré a tu casa con una sorpresa. ¡Un beso de nieve!»',
          },
          {
            label: 'Qué evitar',
            text: 'Frases con «si te portas mal…», preguntas que exigen respuesta escrita y cualquier referencia a fechas («faltan 12 días») que aún no entiende.',
          },
        ],
      },
      {
        h2: 'De 4 a 5 años: el detalle que solo él sabe',
        paras: [
          'Entre los 4 y los 5 años la imaginación está en su mejor momento y tu peque ya sigue una mini historia. Es la edad de oro del detalle personal: Papá Noel sabe el nombre de su peluche, lo que ha aprendido en el cole o la canción que canta en el baño. Ese detalle, más que cualquier frase bonita, es lo que le hace decir «¡me conoce!».',
          'La clave de esta edad: dos o tres frases, un detalle vuestro y una pregunta fácil al final para que quiera contestar, aunque te dicte la respuesta a ti.',
        ],
        list: [
          {
            label: 'Ejemplo para copiar',
            text: '«Hola, [nombre]. Hoy en el taller hemos envuelto un paquete pensando en ti, porque me han contado que ya sabes [escribir tu nombre]. ¿Y sabes qué? [Tu peluche] también está en mi lista de los que se portan genial. ¿Qué quieres contarme hoy?»',
          },
          {
            label: 'Qué evitar',
            text: 'Prometer el regalo exacto de su carta y usar a Papá Noel como amenaza para cenar, dormir o recoger. La ilusión funciona mejor que el miedo, y dura más.',
          },
        ],
      },
      {
        h2: 'De 6 a 7 años: conversación de verdad',
        paras: [
          'A los 6 y 7 años tu peque ya lee y escribe mensajes cortos, hace preguntas con trampa («¿cómo entras si no tenemos chimenea?») y compara lo que le cuenta Papá Noel con lo que dicen en el patio. Aquí el mensaje puede ser más largo, con humor y con respuestas pensadas: la coherencia es lo que sostiene la magia.',
          'La clave de esta edad: responder a lo que pregunta, recordar lo que contó ayer y no pasarse de listo. Si pregunta algo difícil, una respuesta mágica y breve («la magia de la Nochebuena abre las puertas que hace falta») vale más que una explicación enrevesada.',
        ],
        list: [
          {
            label: 'Ejemplo para copiar',
            text: '«[nombre], he estado mirando el mapa de tu barrio con los renos y ya sé por dónde bajar sin hacer ruido. Por cierto, ¿cómo va [el diente que se te movía]? En el taller apostamos a que se cae antes de Nochebuena. Cuéntame y salimos de dudas.»',
          },
          {
            label: 'Qué evitar',
            text: 'Contradecirte entre mensajes (apunta los datos que uses), saber demasiado de su día a día y escribir párrafos de adulto: sigue siendo un chat, no una carta oficial.',
          },
        ],
      },
      {
        h2: 'Con 8 años o más: respeto, complicidad y nada de infantilizar',
        paras: [
          'A partir de los 8 años muchos peques empiezan a sospechar, y eso no es un problema: es una etapa. El mensaje que funciona ya no es el de «Papá Noel lo sabe todo», sino el que le trata con respeto, le reconoce lo que ha crecido y le deja espacio. Algunos seguirán escribiendo encantados; otros disfrutarán más ayudando a preparar la magia para un hermano pequeño.',
          'La clave de esta edad: tono cómplice, cero amenazas y cero condescendencia. Si tu peque pregunta directamente si eres tú quien escribe, esa conversación es vuestra y ningún mensaje debería forzarla ni negarla con mentiras elaboradas.',
        ],
        list: [
          {
            label: 'Ejemplo para copiar',
            text: '«Hola, [nombre]. Este año te escribo de otra manera, porque ya eres de los mayores de la casa. Gracias por cómo cuidas de [tu hermana] y por lo bien que te ha ido en [el equipo / el conservatorio]. La magia, cuando uno crece, se comparte: cuento contigo.»',
          },
          {
            label: 'Qué evitar',
            text: 'Infantilizar («mi pequeñín»), insistir en que «si no crees, no hay regalos» y alargar la conversación si notas que ya no le apetece. Que la puerta quede abierta, sin empujar.',
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Desde qué edad tiene sentido un mensaje de Papá Noel?',
        a: 'Desde los 3 años suele funcionar muy bien, con mensajes cortos para escuchar como audio o leídos en voz alta. Antes, la ilusión es más de los adultos que del peque, y también está bien.',
      },
      {
        q: '¿Y si mi peque aún no sabe leer?',
        a: 'No pasa nada: puedes leerle tú los mensajes o mandarle audios con la voz de Papá Noel escribiendo tú el texto. Y para contestar, te lo dicta y lo escribes tú desde tu panel.',
      },
      {
        q: '¿Quién escribe los mensajes en Línea Mágica?',
        a: 'La familia. Tú lees lo que escribe tu peque y contestas como Papá Noel desde tu panel, con el tono y los detalles adecuados a su edad. Solo se pide su nombre de pila, sin cuentas ni descargas.',
      },
      {
        q: '¿Qué hago si a los 8 años empieza a dudar?',
        a: 'No fuerces nada. Baja el tono infantil, sube la complicidad y, si pregunta directamente, habla con él o ella con cariño. Muchos peques pasan de recibir la magia a ayudar a crearla para otros, y ese paso también es bonito.',
      },
      { q: '¿Cuánto cuesta mandar mensajes de Papá Noel por edades?', a: '__FREE__' },
    ],
    links: [
      { href: '/papa-noel-personalizado-con-nombre', label: 'Papá Noel personalizado con nombre: ejemplos para copiar' },
      { href: '/chat-papa-noel', label: 'Chat con Papá Noel: que le escriba a tu peque por su nombre' },
      { href: '/mensaje-reyes-magos-por-edades', label: 'Mensaje de los Reyes Magos por edades: la noche del 5 y la mañana del 6' },
      { href: '/llamada-papa-noel', label: '¿Buscabas una llamada de Papá Noel? Esto es lo que hay, sin humo' },
      { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar' },
    ],
  },
  'mensaje-reyes-magos-por-edades': {
    id: 'mensaje-reyes-magos-por-edades',
    path: '/mensaje-reyes-magos-por-edades',
    short: 'Mensaje de los Reyes Magos por edades',
    title: 'Mensaje de los Reyes Magos por edades: 3 a 8+',
    description:
      'Qué decir en un mensaje de los Reyes Magos según la edad: ejemplos para 3 años, 4-5, 6-7 y 8 o más, de la cabalgata a la mañana del 6. Gratis por ahora.',
    h1: 'Mensaje de los Reyes Magos por edades: de la cabalgata a los zapatos',
    lead: 'Un buen mensaje de los Reyes Magos cambia mucho según la edad: a los 3 años basta un saludo corto de Melchor, Gaspar y Baltasar; a los 6, tu peque querrá saber si los camellos han comido y si su carta llegó bien. Aquí tienes la clave y un ejemplo para cada etapa, pensando en la cabalgata, la noche del 5 y la mañana del 6. En Línea Mágica los mensajes los escribe y los controla la familia, solo se pide el nombre de pila, sin cuentas ni descargas, y por ahora es gratis.',
    characterId: 'reyes_magos',
    ctaLabel: 'Que los Reyes le escriban a su edad',
    published: '2026-12-13',
    publishedLabel: '13 de diciembre de 2026',
    sections: [
      {
        h2: 'A los 3 años: tres nombres, un saludo y a dormir',
        paras: [
          'A los 3 años tu peque no lee y la noche del 5 ya es bastante emocionante sin añadir discursos. El mensaje ideal es cortísimo, nombra a los tres Reyes (le encanta repetir «Melchor, Gaspar y Baltasar») y le da una tarea sencilla y mágica: dejar los zapatos y algo de agua para los camellos. Se lo lees tú o lo escucha como audio.',
          'La clave de esta edad: una idea por mensaje y mucha repetición bonita. Si lo pide «otra vez», has acertado.',
        ],
        list: [
          {
            label: 'Ejemplo para copiar',
            text: '«¡Hola, [nombre]! Somos Melchor, Gaspar y Baltasar. Venimos en camello, clip, clop, clip, clop. Deja tus zapatos cerca del árbol y duerme prontito. ¡Hasta mañana!»',
          },
          {
            label: 'Qué evitar',
            text: 'Hablar de carbón, de «si no duermes no venimos» y de listas de regalos. A esta edad, la espera ya es el regalo.',
          },
        ],
      },
      {
        h2: 'De 4 a 5 años: la carta, los camellos y el detalle vuestro',
        paras: [
          'Entre los 4 y los 5 años tu peque vive la cabalgata como un acontecimiento enorme y se pregunta si los Reyes habrán leído su carta. Es el momento del detalle personal: que los Reyes mencionen lo que pidió, lo que ha aprendido este año o el dibujo que les dejó. Eso convierte un saludo genérico en «¡me conocen!».',
          'La clave de esta edad: dos o tres frases, un detalle de vuestra casa y una pregunta fácil para que conteste dictándote la respuesta.',
        ],
        list: [
          {
            label: 'Ejemplo para copiar',
            text: '«Querido [nombre]: soy Gaspar. Hemos leído tu carta en el camino y nos ha gustado mucho lo de [el cuento de dinosaurios]. Los camellos están descansando y mañana, después de la cabalgata, pasaremos por tu casa. ¿Nos dejas un poco de agua? Viajan con mucha sed.»',
          },
          {
            label: 'Qué evitar',
            text: 'Prometer que traerán exactamente todo lo de la carta. Los Reyes «harán lo posible» y dejan sorpresas: así la mañana del 6 nunca decepciona por una promesa nuestra.',
          },
        ],
      },
      {
        h2: 'De 6 a 7 años: preguntas con trampa y respuestas con calma',
        paras: [
          'A los 6 y 7 años tu peque lee, escribe y pregunta lo importante: cómo entran si la puerta está cerrada, por qué en casa de su primo dejaron otra cosa o si el paje de la cabalgata era de verdad. El mensaje puede alargarse un poco, con humor y con memoria: que los Reyes recuerden lo que les contó ayer sostiene la magia mejor que cualquier efecto especial.',
          'La clave de esta edad: coherencia y brevedad en lo difícil. Una respuesta mágica y corta («la noche del 5, las puertas se abren con la llave de la ilusión») funciona mejor que una explicación que se enreda.',
        ],
        list: [
          {
            label: 'Ejemplo para copiar',
            text: '«[nombre], soy Baltasar. Anoche, en la cabalgata, te vimos saludar con [la bufanda roja] y los camellos se pusieron contentísimos. Esta noche dejaremos algo junto a tus zapatos; tú deja el agua y, si quieres, una notita para el camello más pequeño, que es un poco tímido.»',
          },
          {
            label: 'Qué evitar',
            text: 'Contradecir lo que dijisteis en Navidad, saber demasiado de su día a día y convertir a los Reyes en jueces de su comportamiento. Reconocer lo bueno, sí; amenazar con carbón, no.',
          },
        ],
      },
      {
        h2: 'Con 8 años o más: complicidad y el relevo de la magia',
        paras: [
          'A partir de los 8 años muchos peques empiezan a sospechar, y la noche de Reyes es a menudo donde más se nota: comparan, preguntan y a veces fingen por los pequeños. El mensaje que funciona es el que les trata como mayores, les agradece cómo cuidan de los demás y les invita, si quieren, a ayudar a preparar la magia de casa.',
          'La clave de esta edad: respeto y puerta abierta. Si pregunta directamente quién escribe, esa conversación es de la familia; ningún mensaje debería forzarla ni sostener una mentira elaborada.',
        ],
        list: [
          {
            label: 'Ejemplo para copiar',
            text: '«Hola, [nombre]. Somos los Reyes, y este año te escribimos como a los mayores: gracias por cómo has acompañado a [tu hermano] en la cabalgata y por lo bien que te ha ido en [el cole / el deporte]. La mañana del 6 seguirá teniendo algo para ti. La magia crece cuando se comparte.»',
          },
          {
            label: 'Qué evitar',
            text: 'Infantilizar, decir «si no crees, no hay regalos» y alargar la conversación si ya no le apetece. Que pueda quedarse, sin obligación de fingir.',
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Escriben los tres Reyes o solo uno?',
        a: 'Como prefieras: en Línea Mágica puedes elegir a los Reyes Magos y que escriban entre los tres, o dar protagonismo a Melchor, Gaspar o Baltasar según el favorito de tu peque. Los mensajes los escribe la familia desde su panel.',
      },
      {
        q: '¿Cuándo es mejor mandar el mensaje: antes o después de la cabalgata?',
        a: 'Los dos momentos funcionan. Antes de la cabalgata, un mensaje corto crea expectación («esta tarde te buscamos entre la gente»). La noche del 5, otro breve junto a los zapatos ayuda a cerrar el día y a dormir con ilusión. Y la mañana del 6, un gracias redondea la historia.',
      },
      {
        q: '¿Y si mi peque aún no sabe leer?',
        a: 'Puedes leerle tú los mensajes o mandarle audios con la voz de los Reyes escribiendo tú el texto. Para contestar, te dicta la respuesta y la escribes tú.',
      },
      {
        q: '¿Qué datos hay que dar?',
        a: 'Solo el nombre de pila de tu peque, para que los Reyes le escriban por su nombre. Sin cuentas, sin descargas y sin apellidos ni fotos.',
      },
      { q: '¿Cuánto cuesta mandar mensajes de los Reyes Magos por edades?', a: '__FREE__' },
    ],
    links: [
      { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos: que le escriban a tu peque por su nombre' },
      { href: '/mensaje-reyes-magos-personalizado', label: 'Mensaje de los Reyes Magos personalizado con su nombre' },
      { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' },
      { href: '/mensaje-papa-noel-por-edades', label: 'Mensaje de Papá Noel por edades: qué decir a los 3, 5, 7 y 8 años' },
    ],
  },
  'ideas-elfo-travieso-por-edades': {
    id: 'ideas-elfo-travieso-por-edades',
    path: '/ideas-elfo-travieso-por-edades',
    short: 'Ideas del elfo travieso por edades',
    title: 'Ideas del elfo travieso por edades: 3 a 7 años',
    description:
      'Trastadas del elfo travieso según la edad: ideas suaves para 3 años, con historia para 4-5 y con reto para 6-7, y lo que no funciona a ninguna edad. Gratis por ahora.',
    h1: 'Ideas del elfo travieso por edades: trastadas que sí funcionan',
    lead: 'La trastada del elfo travieso que hace reír a un peque de 6 años puede asustar a uno de 3, y la que encanta a los 3 aburre a los 7. La regla es sencilla: a los 3, el elfo aparece y hace algo tierno; de 4 a 5, cuenta una mini historia; de 6 a 7, plantea un reto o una búsqueda. Aquí tienes ideas para cada edad y lo que no funciona a ninguna. Y si quieres, el elfo travieso también puede escribirle por chat: los mensajes los escribe y los controla la familia, solo se pide el nombre de pila, sin cuentas ni descargas, y por ahora es gratis.',
    characterId: 'duende_chispa',
    ctaLabel: 'Que el elfo travieso le escriba por su nombre',
    published: '2026-12-13',
    publishedLabel: '13 de diciembre de 2026',
    sections: [
      {
        h2: 'A los 3 años: aparece, sonríe y no rompe nada',
        paras: [
          'A los 3 años el elfo travieso no necesita hacer trastadas: necesita aparecer en sitios inesperados y hacer cosas tiernas. Tu peque aún está decidiendo si ese muñeco que se mueve por la noche es amigo o da un poco de respeto, así que todo lo que haga debe ser suave, visible y fácil de entender sin explicación.',
          'La clave de esta edad: que la escena se entienda de un vistazo y no haya nada que recoger, limpiar o lamentar. Dos minutos de preparación por la noche y una sonrisa por la mañana.',
        ],
        list: [
          { label: 'Desayunando con sus peluches', text: 'El elfo travieso sentado a la mesa con dos peluches y una taza vacía delante de cada uno. Sin comida de verdad: nada que limpiar.' },
          { label: 'Leyendo su cuento favorito', text: 'Apoyado en el cuento que leéis cada noche, abierto por su página preferida. Le dice, sin palabras, que el elfo le conoce.' },
          { label: 'Con su gorro puesto', text: 'El elfo travieso con el gorro o la bufanda de tu peque, como si tuviera frío. Simple, gracioso y sin tocar nada delicado.' },
          { label: 'Dejando una notita con un dibujo', text: 'Un corazón o una estrella dibujados en un papelito junto al elfo. A los 3 años, un dibujo vale más que tres frases.' },
        ],
      },
      {
        h2: 'De 4 a 5 años: mini historias que se cuentan solas',
        paras: [
          'Entre los 4 y los 5 años tu peque ya sigue una historia y le encanta contarla después en el cole. Es la edad de oro del elfo travieso: escenas con principio y final, un pelín de desorden controlado y una nota corta que puedas leerle en voz alta. Si la escena se puede contar en una frase («¡el elfo ha hecho un tren con los zapatos!»), es perfecta.',
          'La clave de esta edad: desorden de mentira, reversible en un minuto. Papel, peluches y objetos de casa que no se estropeen; nada de comida desperdiciada ni de cosas pegadas que luego cueste quitar.',
        ],
        list: [
          { label: 'El tren de zapatos', text: 'Todos los zapatos de la familia en fila, como vagones, con el elfo travieso de maquinista en el primero. Se recoge en un minuto y la foto queda genial.' },
          { label: 'La fiesta de peluches', text: 'Los peluches en corro con gorritos de papel y el elfo en el centro, como si hubiera organizado una fiesta mientras dormíais.' },
          { label: 'El elfo artista', text: 'Un dibujo del elfo travieso pegado en la nevera, firmado con una huella o una estrella, junto a los dibujos de tu peque.' },
          { label: 'Escondido a la vista', text: 'El elfo asomando de una maceta, de la cesta de la fruta o del bolsillo de un abrigo. Buscarlo cada mañana es mitad de la diversión.' },
        ],
      },
      {
        h2: 'De 6 a 7 años: retos, pistas y un poco de ingenio',
        paras: [
          'A los 6 y 7 años tu peque lee, razona y empieza a fijarse en los detalles: si el elfo travieso hace siempre lo mismo, lo nota. Aquí funcionan las trastadas con reto: pistas que llevan de un sitio a otro, notas con una adivinanza sencilla y escenas que le hacen pensar «¿cómo ha hecho esto?». También es la edad en la que más disfruta contestándole por chat y proponiéndole planes.',
          'La clave de esta edad: que participe. Una búsqueda de tres pistas por la casa, con el elfo esperando al final junto a una nota, vale más que diez escenas espectaculares que solo mira.',
        ],
        list: [
          { label: 'La búsqueda del tesoro', text: 'Tres notitas con pistas fáciles («donde guardas los cuentos», «donde desayunas») y el elfo travieso al final con una pegatina o una tarjeta navideña.' },
          { label: 'La adivinanza del día', text: 'El elfo con una nota: «Tengo agujas y no coso, tengo números y no sumo. ¿Qué soy?» (el reloj). Al día siguiente, la respuesta y otra adivinanza.' },
          { label: 'El elfo ingeniero', text: 'Una torre de libros o de cajas con el elfo en lo alto y una banderita de papel. Impresiona, no rompe nada y se desmonta jugando.' },
          { label: 'Intercambio de notas', text: 'Tu peque deja una pregunta por la noche y el elfo travieso contesta por la mañana, en papel o por chat, donde tú escribes y controlas cada respuesta.' },
        ],
      },
      {
        h2: 'Lo que no funciona a ninguna edad',
        paras: [
          'Hay trastadas que se ven mucho en redes y que en casa salen mal a cualquier edad. El elfo travieso está para crear ilusión, no para dar trabajo, sustos ni disgustos. Si una idea necesita que tu peque llore, se enfade o se sienta vigilado para «funcionar», no es una buena idea.',
        ],
        list: [
          { label: 'Asustar', text: 'El elfo escondido para dar un susto, con cara pintada de miedo o en la oscuridad del pasillo. El miedo no es magia y puede estropear el sueño varias noches.' },
          { label: 'Romper o estropear cosas suyas', text: 'Dibujos rotos, juguetes «estropeados» por el elfo o su comida tocada. Lo que para un adulto es una broma, para un peque es una pérdida de verdad.' },
          { label: 'Vigilar y amenazar', text: '«El elfo se lo cuenta todo a Papá Noel» convierte un amigo en un espía. El elfo travieso acompaña y hace reír; no es un policía de la Navidad.' },
          { label: 'Desorden que cuesta limpiar', text: 'Harina por la cocina, purpurina imposible o comida desperdiciada. Si tardas más en limpiar que tu peque en reírse, la trastada era para la foto, no para tu casa.' },
          { label: 'Escenas que no se entienden', text: 'Referencias de adultos o chistes que solo pillan los padres. Si tienes que explicar la trastada, para tu peque no ha pasado nada.' },
        ],
      },
    ],
    faq: [
      {
        q: '¿Desde qué edad funciona el elfo travieso?',
        a: 'Desde los 3 años, con apariciones suaves y tiernas. De 4 a 5 años disfrutan las mini historias y de 6 a 7, los retos y las pistas. Antes de los 3, la ilusión es más de los adultos.',
      },
      {
        q: '¿Tiene que moverse el elfo travieso cada noche?',
        a: 'No hace falta. Tres o cuatro apariciones por semana, bien pensadas para su edad, ilusionan más que una trastada diaria hecha con prisa. Y si una noche se te olvida, el elfo «estaba cansado»: también vale.',
      },
      {
        q: '¿Qué pasa si mi peque toca al elfo travieso?',
        a: 'Lo que tú decidas en casa: no hay una regla oficial. Muchas familias dicen que tocarlo le quita un poco de magia y que se recupera con un abrazo o dejándolo descansar un día. Lo importante es que no se convierta en un disgusto.',
      },
      {
        q: '¿Y con 8 años o más?',
        a: 'Suele funcionar mejor la complicidad que la trastada: que ayude a preparar la escena para un hermano pequeño o que intercambie notas con humor. Si ya no le apetece, se guarda el elfo travieso sin drama y queda el recuerdo.',
      },
      { q: '¿Cuánto cuesta que el elfo travieso le escriba por chat?', a: '__FREE__' },
    ],
    links: [
      { href: '/ideas-elfo', label: 'Las 24 trastadas del elfo travieso, una por noche' },
      { href: '/mensajes-elfo-travieso', label: 'Mensajes del elfo travieso para copiar' },
      { href: '/chat-elfo-navidad', label: 'Chat con el elfo travieso: que le escriba a tu peque cada mañana' },
      { href: '/nombres-elfo-travieso', label: 'Nombres para el elfo travieso: 60 ideas' },
      { href: '/mensaje-papa-noel-por-edades', label: 'Mensaje de Papá Noel por edades: qué decir a los 3, 5, 7 y 8 años' },
    ],
  },
};
