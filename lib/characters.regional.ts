import type { CharacterProfile } from './characters';

/**
 * Seres mágicos de las tradiciones de España: Olentzero (País Vasco y Navarra), el Tió de Nadal (Cataluña) y el Apalpador (Galicia).
 * Olentzero se ofrece en castellano y euskera, el Tió en castellano y catalán; el Apalpador, de momento, solo en castellano (con su «Bo Nadal»).
 * Los textos de la lengua propia (TONGUES) están escritos a mano; solo cambian lo que ve el peque.
 * Lo que ven los padres (etiquetas de momentos, consejos) se queda en castellano.
 * Marcas: {child} = nombre del peque.
 */

export const OLENTZERO: CharacterProfile = {
  id: 'olentzero',
  name: 'Olentzero',
  shortName: 'Olentzero',
  group: 'olentzero',
  audience: 'Olentzero',
  deName: 'de Olentzero',
  tagline: 'El carbonero que baja del monte en Nochebuena',
  avatar: 'coal',
  theme: { headerFrom: '#3d5a40', headerTo: '#243a2b', bg: '#0f1c16', sky: 'snow', ink: '#2f4a3a', robe: '#4f7a52' },
  expiresDays: 30,
  holidayEnd: '01-06',
  busyAck: '¡Gabon, {child}! He recibido tu mensaje. Ahora estoy preparando la cesta de los regalos en el monte, pero te contesto en cuanto baje.',
  placeLabel: 'el monte',
  selfIntro: 'Soy Olentzero, el carbonero',
  introEmoji: '🪵',
  avatarTap: '¡Gabon!',
  intro: {
    connecting: 'Buscando el camino del monte…',
    ready: 'La línea con el monte está abierta',
    button: 'Abrir mensaje de Olentzero',
  },
  typingQuips: ['está encendiendo su pipa…', 'escribe con las manos manchadas de carbón…', 'se ha quedado mirando la nieve del monte…'],
  plans: [
    {
      id: 'nochebuena',
      label: 'Nochebuena',
      date: '12-24',
      items: [
        { time: '17:30', text: '¡Gabon, {child}! Ya estoy bajando del monte con mi cesta llena de regalos. Hace mucho frío, pero tengo la pipa bien encendida.' },
        { time: '20:30', text: 'Estoy llegando a tu pueblo, {child}. Veo las luces de las casas desde el camino. Ve a cenar con tu familia, que yo ya voy.' },
        { time: '22:30', text: 'Esta noche me acerco a tu casa, {child}. Duérmete prontito, que a Olentzero le da vergüenza que lo vean. ¡Gabon on!' },
      ],
    },
    {
      id: 'navidad',
      label: 'Mañana de Navidad',
      date: '12-25',
      items: [
        { time: '08:30', surprise: true, text: '¡Eguberri on, {child}! Anoche pasé por tu casa y te dejé algo. ¡Mira dónde lo he puesto!' },
        { time: '11:00', text: '¿Te han gustado los regalos, {child}? Cuéntame qué es lo que más ilusión te ha hecho. Yo ya estoy otra vez camino del monte.' },
      ],
    },
  ],
  photoReplies: [
    '¡Qué bonito, {child}! Lo voy a guardar en mi cesta, junto a mi pipa.',
    'Gracias por enseñármelo, {child}. En el monte nadie lo va a creer. ¡Eskerrik asko!',
    'Me has sacado una sonrisa debajo del bigote, {child}. ¡Muy bien hecho!',
  ],
  moments: [
    {
      id: 'primero',
      label: 'Primer saludo',
      tip: 'Envíalo en cuanto tu peque abra el enlace. Olentzero saluda y cuenta que baja del monte.',
      replies: [
        '¡Gabon, {child}! Soy Olentzero, el carbonero del monte. Me han dicho que eres un niño muy bueno y quería saludarte.',
        'Aquí en el monte hace mucho frío, pero tengo mi pipa y mi carbón calentito. ¿Y por tu casa, {child}?',
        'El 24 por la noche bajo al pueblo con mi cesta llena de regalos. ¿Quieres contarme cómo te has portado este año?',
      ],
    },
    {
      id: 'monte',
      label: 'En el monte',
      replies: [
        'Hoy he estado haciendo carbón en el monte, {child}. Tengo las manos negras como la noche, ¡pero el corazón blanco como la nieve!',
        'Mi mujer, Mari Domingi, me ha preparado un bocadillo calentito para el camino. ¿Tú qué has comido hoy, {child}?',
        'Desde el monte se ven todas las lucecitas del pueblo. Una de ellas es la de tu casa, {child}.',
      ],
    },
    {
      id: 'bueno',
      label: 'Portarse bien',
      replies: [
        'Un pajarito del monte me ha contado que ayudas en casa, {child}. ¡Eso me gusta mucho!',
        '¿Has recogido tus juguetes hoy, {child}? Los niños ordenados siempre tienen una sorpresa en mi cesta.',
        'Cuéntame una cosa buena que hayas hecho esta semana, {child}. Yo la apunto en mi libreta del monte.',
      ],
    },
    {
      id: 'nochebuena',
      label: 'Nochebuena',
      tip: 'Mejor por la tarde, cuando Olentzero «baja» al pueblo.',
      replies: [
        '¡Gabon, {child}! Ya estoy bajando del monte con la cesta cargada. ¡Qué ganas tengo de llegar a tu pueblo!',
        'Esta noche paso por tu casa, {child}. Duérmete prontito y no hagas ruido, que a Olentzero le da vergüenza.',
      ],
    },
    {
      id: 'manana',
      label: 'Mañana de regalos',
      tip: 'Usa el modo sorpresa para el mensaje de la mañana y graba su cara al encontrar los regalos.',
      replies: [
        '¡Eguberri on, {child}! Anoche pasé por tu casa y te dejé tus regalos. ¿Los has encontrado ya?',
        '¿Qué es lo que más te ha gustado, {child}? Cuéntamelo, que yo ya estoy otra vez camino del monte.',
        'Hasta el año que viene, {child}. ¡Sigue siendo tan bueno y tan valiente! ¡Agur!',
      ],
    },
    {
      id: 'charla',
      label: 'Charla',
      replies: [
        'Hola, {child}. Aquí en el monte ha caído una nevada preciosa. ¿Tú has visto nieve alguna vez?',
        'Mi cesta es tan grande que podría meterte a ti dentro. ¡Pero no lo haré, tranquilo, {child}!',
        'Hoy he cantado en el monte una canción para ti, {child}. ¿Quieres que te la cante mañana?',
      ],
    },
  ],
};

export const APALPADOR: CharacterProfile = {
  id: 'apalpador',
  name: 'Apalpador',
  shortName: 'el Apalpador',
  group: 'apalpador',
  audience: 'el Apalpador',
  deName: 'del Apalpador',
  tagline: 'El gigante de las montañas que reparte castañas',
  avatar: 'giant',
  theme: { headerFrom: '#5a4630', headerTo: '#33261a', bg: '#150f0a', sky: 'snow', ink: '#4a3724', robe: '#7a5a3a' },
  expiresDays: 30,
  holidayEnd: '01-06',
  busyAck: '¡Bo Nadal, {child}! He recibido tu mensaje. Ahora estoy bajando de la montaña con mi saco de castañas, pero te contesto en cuanto llegue a la aldea.',
  placeLabel: 'la montaña',
  selfIntro: 'Soy el Apalpador, el gigante de la montaña',
  introEmoji: '🌰',
  avatarTap: '¡Bo Nadal!',
  intro: {
    connecting: 'Buscando el sendero de la montaña…',
    ready: 'La línea con la montaña está abierta',
    button: 'Abrir mensaje del Apalpador',
  },
  typingQuips: ['está asando castañas en la lumbre…', 'escribe con unas manos enormes y muy despacito…', 'se ha quedado mirando la nieve de la montaña…'],
  plans: [
    {
      id: 'nochebuena',
      label: 'Nochebuena',
      date: '12-24',
      items: [
        { time: '17:30', text: '¡Bo Nadal, {child}! Ya estoy bajando de la montaña con mi saco lleno de castañas. Hace mucho frío, pero a mí me da igual: ¡soy muy grande!' },
        { time: '20:30', text: 'Estoy llegando a tu aldea, {child}. Veo el humo de las chimeneas desde el camino. Cena bien con tu familia, que luego te toco la barriguita.' },
        { time: '22:30', text: 'Esta noche me asomo a tu casa, {child}. Duérmete prontito, que al Apalpador le da vergüenza que lo vean. ¡Bo Nadal!' },
      ],
    },
    {
      id: 'navidad',
      label: 'Mañana de Navidad',
      date: '12-25',
      items: [
        { time: '08:30', surprise: true, text: '¡Feliz Navidad, {child}! Anoche pasé por tu casa y te dejé castañas para que nunca tengas hambre. ¡Mira dónde las he puesto!' },
        { time: '11:00', text: '¿Te ha gustado lo que te dejé, {child}? Cuéntame qué es lo que más ilusión te ha hecho. Yo ya estoy otra vez camino de la montaña.' },
      ],
    },
  ],
  photoReplies: [
    '¡Qué bonito, {child}! Lo voy a guardar en mi saco, junto a las castañas.',
    'Gracias por enseñármelo, {child}. En la montaña nadie lo va a creer. ¡Bo Nadal!',
    'Me has sacado una sonrisa debajo de la barba, {child}. ¡Muy bien hecho!',
  ],
  moments: [
    {
      id: 'primero',
      label: 'Primer saludo',
      tip: 'Envíalo en cuanto tu peque abra el enlace. El Apalpador saluda y cuenta que baja de la montaña.',
      replies: [
        '¡Bo Nadal, {child}! Soy el Apalpador, el gigante de la montaña. Me han dicho que eres un niño muy bueno y quería saludarte.',
        'Aquí arriba hace mucho frío, pero tengo mi lumbre y mis castañas calentitas. ¿Y por tu casa, {child}?',
        'En Nochebuena bajo a las aldeas con mi saco. ¿Quieres contarme qué has comido hoy?',
      ],
    },
    {
      id: 'montana',
      label: 'En la montaña',
      replies: [
        'Hoy he estado recogiendo castañas en el bosque, {child}. ¡Tengo el saco tan lleno que casi no puedo con él!',
        'Desde la montaña se ven las luces de todas las aldeas. Una de ellas es la de tu casa, {child}.',
        'Hoy ha nevado mucho, {child}. Mis pisadas son tan grandes que parecen pequeños barcos en la nieve.',
      ],
    },
    {
      id: 'comer',
      label: 'Comer bien',
      replies: [
        'A mí me gusta mucho que los niños coman bien, {child}. ¿Qué has cenado hoy?',
        'Dicen que las castañas dan fuerza y valentía, {child}. ¿Has probado alguna este año?',
        'Cuéntame tu comida favorita, {child}. Yo la apunto en mi libreta de la montaña.',
      ],
    },
    {
      id: 'nochebuena',
      label: 'Nochebuena',
      tip: 'Mejor por la tarde, cuando el Apalpador «baja» a la aldea.',
      replies: [
        '¡Bo Nadal, {child}! Ya estoy bajando de la montaña con el saco cargado. ¡Qué ganas tengo de llegar a tu aldea!',
        'Esta noche paso por tu casa, {child}. Duérmete prontito y no hagas ruido, que al Apalpador le da vergüenza.',
      ],
    },
    {
      id: 'manana',
      label: 'Mañana de regalos',
      tip: 'Usa el modo sorpresa para el mensaje de la mañana y graba su cara al encontrar las castañas y los regalos.',
      replies: [
        '¡Feliz Navidad, {child}! Anoche pasé por tu casa y te dejé castañas y sorpresas. ¿Las has encontrado ya?',
        '¿Qué es lo que más te ha gustado, {child}? Cuéntamelo, que yo ya estoy otra vez camino de la montaña.',
        'Hasta el año que viene, {child}. ¡Sigue comiendo bien y creciendo fuerte y valiente! ¡Bo Nadal!',
      ],
    },
    {
      id: 'charla',
      label: 'Charla',
      replies: [
        'Hola, {child}. Aquí en la montaña ha caído una nevada preciosa. ¿Tú has visto nieve alguna vez?',
        'Mis manos son tan grandes que podrían abrazarte entero. ¡Pero con mucho cuidado, {child}!',
        'Hoy he cantado en la montaña una canción para ti, {child}. ¿Quieres que te la cante mañana?',
      ],
    },
  ],
};

export const TIO_NADAL: CharacterProfile = {
  id: 'tio_nadal',
  name: 'Tió de Nadal',
  shortName: 'el Tió',
  group: 'tio',
  audience: 'el Tió',
  deName: 'del Tió de Nadal',
  tagline: 'El tronco que caga regalos',
  avatar: 'log',
  theme: { headerFrom: '#8a3f1f', headerTo: '#55260f', bg: '#1d0f0a', sky: 'night', ink: '#6b2f14', robe: '#b5532b' },
  expiresDays: 30,
  holidayEnd: '12-27',
  busyAck: '¡Hola, {child}! He recibido tu mensaje. Ahora estoy tapadito con mi mantita y con un poco de sueño, pero te contesto enseguida.',
  placeLabel: 'la casa del Tió',
  selfIntro: 'Soy el Tió de Nadal',
  introEmoji: '🪵',
  avatarTap: '¡Tinc gana!',
  intro: {
    connecting: 'Buscando al Tió debajo de su mantita…',
    ready: 'La línea con el Tió está abierta',
    button: 'Abrir mensaje del Tió de Nadal',
  },
  typingQuips: ['se está quitando la mantita…', 'escribe con la barretina torcida…', 'tiene tanta hambre que se le arrugan las letras…'],
  plans: [
    {
      id: 'vispera',
      label: 'Antes de Navidad',
      date: '12-24',
      items: [
        { time: '12:00', text: '¡Tinc gana, {child}! Tengo mucha hambre. ¿Me has dado de comer hoy? Con un poquito de turrón me quedo contento.' },
        { time: '20:00', text: 'Esta noche me voy a poner muy, muy gordito, {child}. Mañana a lo mejor pasa algo si me cantas la canción...' },
      ],
    },
    {
      id: 'navidad',
      label: 'Día de Navidad',
      date: '12-25',
      items: [
        { time: '09:00', surprise: true, text: '¡Buenos días, {child}! Me he quedado tan lleno que me van a salir cosas... ¡Cántame la canción y dame con el palo!' },
        { time: '12:00', text: '¿Qué ha salido de mí, {child}? ¡Cuéntame qué te ha tocado! Y no olvides guardarme la mantita.' },
      ],
    },
  ],
  photoReplies: [
    '¡Qué bonito, {child}! Se lo enseñaré a mi mantita, que se pone muy contenta.',
    'Gracias por enseñármelo, {child}. ¡Casi me sale un regalo de la emoción!',
    'Me has hecho cosquillas en la corteza, {child}. ¡Muy bien hecho!',
  ],
  moments: [
    {
      id: 'primero',
      label: 'Primer saludo',
      tip: 'El Tió se presenta cuando empieza la espera (a partir del 8 de diciembre).',
      replies: [
        '¡Hola, {child}! Soy el Tió de Nadal. Estoy en tu casa, tapadito con mi manta y con muchísima hambre.',
        'Cada noche necesito que me des un poquito de comer, {child}. ¡Así me pongo gordito y el día de Navidad puedo darte regalos!',
        '¿Me cuidas hasta Navidad, {child}? Yo te prometo que me portaré muy bien.',
      ],
    },
    {
      id: 'comida',
      label: 'Hora de comer',
      replies: [
        '¡Tinc gana, {child}! Hoy me apetece un poquito de turrón y un trocito de mandarina.',
        'Gracias por darme de comer, {child}. ¡Qué rico estaba! Ahora me quedo más gordito.',
        'Ya me siento más fuerte, {child}. Pero mañana tendré otra vez hambre, ¿me lo recuerdas?',
      ],
    },
    {
      id: 'manta',
      label: 'La mantita',
      replies: [
        '¡Qué frío hace, {child}! Gracias por taparme con la mantita. Ahora estoy calentito como un pan.',
        'Mi barretina roja me abriga la cabeza, pero la mantita me abriga todo lo demás. ¡Qué bien!',
        '¿Me arropas bien esta noche, {child}? Que se me destapa un poquito por la derecha.',
      ],
    },
    {
      id: 'cancion',
      label: 'La canción',
      tip: 'En Cataluña se canta: «Caga tió, caga torró, avellanes i mató; si no cagues bé, et daré un cop de bastó. Caga tió!».',
      replies: [
        '¿Te sabes la canción, {child}? «Caga tió, caga torró, avellanes i mató». Cántala fuerte, ¡que así me oigo bien!',
        'Cuando llegue el día, me tendrás que cantar y darme con un palito. ¡No me duele, que tengo la corteza muy gorda!',
        'Si cantas bonito, {child}, igual hasta me río, y entonces... ¡salen regalos!',
      ],
    },
    {
      id: 'manana',
      label: 'Día de regalos',
      tip: 'Usa el modo sorpresa para el mensaje del día y graba su cara al ver los regalos.',
      replies: [
        '¡Feliz Navidad, {child}! Me he quedado tan lleno que ya me salen regalos. ¿Cantas conmigo?',
        '¿Qué ha salido, {child}? ¡Cuéntame qué te ha tocado! Y no te olvides de guardar la mantita.',
        'Hasta el año que viene, {child}. ¡Vendré otra vez con más hambre que nunca! ¡Adéu!',
      ],
    },
    {
      id: 'charla',
      label: 'Charla',
      replies: [
        'Hola, {child}. Aquí en tu casa estoy muy bien. Se oyen risas y huele a cena. ¿Qué habéis cenado?',
        'Una vez me dieron tantas mandarinas que casi me salgo rodando. ¡Qué mareo, {child}!',
        'Mi color favorito es el marrón, {child}. ¿Y el tuyo?',
      ],
    },
  ],
};

/** Lo que ve el peque en su lengua propia: sustituye al castellano en el móvil del peque y en los mensajes preparados. */
export interface Tongue {
  busyAck: string;
  placeLabel: string;
  selfIntro: string;
  avatarTap: string;
  /** Cabecera del chat: «desde el monte». */
  fromLabel: string;
  /** Aviso bajo el título del chat. Marcas: {child}. */
  lineNote: string;
  kidUi: NonNullable<CharacterProfile['kidUi']>;
  intro: { connecting: string; ready: string; button: string };
  typingQuips: string[];
  photoReplies: string[];
  /** Textos de los mensajes preparados, por id de momento (mismo orden que en castellano). */
  moments: Record<string, string[]>;
  /** Textos de los guiones, por id de guion (mismo orden que en castellano). */
  plans: Record<string, string[]>;
}

export const TONGUES: Partial<Record<CharacterProfile['id'], Partial<Record<'ca' | 'eu', Tongue>>>> = {
  olentzero: {
    eu: {
      busyAck: 'Gabon, {child}! Zure mezua jaso dut. Orain mendian nago, opariak prestatzen, baina laster erantzungo dizut.',
      placeLabel: 'mendia',
      selfIntro: 'Olentzero naiz, ikazkina',
      avatarTap: 'Gabon!',
      fromLabel: 'mendian',
      lineNote: 'Mendiarekin lerro magikoa: {child} eta Olentzero bakarrik irakur dezakete',
      kidUi: { hello: 'Kaixo, {child}!', messageFor: 'Olentzerorentzako mezua', writeTo: 'Idatzi Olentzerori…', typing: 'Olentzero idazten ari da…', recording: 'Olentzero audio bat grabatzen ari da…', closed: 'Olentzero magia prestatzera joan da. Laster idatziko dizu berriro!' },
      intro: { connecting: 'Mendirako bidea bilatzen…', ready: 'Mendiarekiko lerroa irekita dago', button: 'Ireki Olentzeroren mezua' },
      typingQuips: ['pipa pizten ari da…', 'ikatzez zikindutako eskuekin idazten ari da…', 'mendiko elurrari begira geratu da…'],
      photoReplies: [
        'Zein polita, {child}! Nire saskian gordeko dut, piparen ondoan.',
        'Eskerrik asko erakusteagatik, {child}. Mendian inork ez du sinetsiko!',
        'Bibote azpian irribarrea atera didazu, {child}. Oso ondo!',
      ],
      moments: {
        primero: [
          'Gabon, {child}! Olentzero naiz, mendiko ikazkina. Haur oso on bat zarela esan didate eta agur esan nahi nizun.',
          'Hemen mendian hotz handia dago, baina pipa eta ikatz epela ditut. Eta zure etxean, {child}?',
          'Abenduaren 24an herrira jaisten naiz oparien saskiarekin. Kontatuko didazu nola portatu zaren aurten?',
        ],
        monte: [
          'Gaur ikatza egiten egon naiz mendian, {child}. Eskuak gauak bezain beltz ditut, baina bihotza elurra bezain zuria!',
          'Nire emazteak, Mari Domingik, ogitarteko bero bat prestatu dit bidaiarako. Zer jan duzu gaur, {child}?',
          'Mendi gainetik herriko argi guztiak ikusten dira. Haietako bat zure etxekoa da, {child}.',
        ],
        bueno: [
          'Mendiko txoriak esan dit etxean laguntzen duzula, {child}. Hori asko gustatzen zait!',
          'Gaur jostailuak jaso al dituzu, {child}? Haur txukunek beti dute sorpresa bat nire saskian.',
          'Kontatu iezadazu aste honetan egin duzun gauza on bat, {child}. Nire mendiko koadernoan idatziko dut.',
        ],
        nochebuena: [
          'Gabon, {child}! Mendi-bidean ari naiz jaisten, saskia beteta. Zer gogoa dudan zure herrira iristeko!',
          'Gaur gauean zure etxera hurbilduko naiz, {child}. Lo egin goiz eta ez egin zaratarik, Olentzero lotsatia baita.',
        ],
        manana: [
          'Eguberri on, {child}! Bart zure etxetik pasa nintzen eta opariak utzi nizkizun. Aurkitu al dituzu dagoeneko?',
          'Zer gustatu zaizu gehien, {child}? Kontatu iezadazu, ni berriro mendirako bidean nago.',
          'Datorren urtera arte, {child}. Jarraitu hain on eta hain ausart izaten! Agur!',
        ],
        charla: [
          'Kaixo, {child}. Hemen mendian elurte ederra egin du. Ikusi al duzu inoiz elurra?',
          'Nire saskia hain handia da, non zu barruan sar zaitezkeen. Baina ez dut egingo, lasai, {child}!',
          'Gaur kanta bat abestu dut mendian zuretzat, {child}. Bihar abestea nahi duzu?',
        ],
      },
      plans: {
        nochebuena: [
          'Gabon, {child}! Mendia jaisten ari naiz oparien saskia beteta. Hotz handia dago, baina pipa ondo pizturik daukat.',
          'Zure herrira iristen ari naiz, {child}. Bidetik etxeetako argiak ikusten ditut. Joan afaltzera familiarekin, ni banoa.',
          'Gaur gauean zure etxera hurbilduko naiz, {child}. Lo egin goiz, Olentzero lotsatia baita eta ez baitu inork ikustea nahi. Gabon on!',
        ],
        navidad: [
          'Eguberri on, {child}! Bart zure etxetik pasa nintzen eta zerbait utzi nizun. Begiratu non jarri dudan!',
          'Gustatu al zaizkizu opariak, {child}? Kontatu zerk egin dizun ilusio handiena. Ni berriro mendirako bidean nago.',
        ],
      },
    },
  },
  tio_nadal: {
    ca: {
      busyAck: 'Hola, {child}! He rebut el teu missatge. Ara estic tapadet amb la meva manteta i amb una mica de son, però et responc ara mateix.',
      placeLabel: 'la casa del Tió',
      selfIntro: 'Sóc el Tió de Nadal',
      avatarTap: 'Tinc gana!',
      fromLabel: 'des de casa del Tió',
      lineNote: 'Línia màgica amb el Tió: només {child} i el Tió la poden llegir',
      kidUi: { hello: 'Hola, {child}!', messageFor: 'Missatge per al Tió de Nadal', writeTo: 'Escriu al Tió…', typing: 'El Tió està escrivint…', recording: 'El Tió està gravant un àudio…', closed: 'El Tió se n’ha anat a preparar la màgia. Aviat et tornarà a escriure!' },
      intro: { connecting: 'Buscant el Tió sota la seva manteta…', ready: 'La línia amb el Tió està oberta', button: 'Obre el missatge del Tió de Nadal' },
      typingQuips: ['s’està traient la manteta…', 'escriu amb la barretina torta…', 'té tanta gana que li s’arruguen les lletres…'],
      photoReplies: [
        'Que bonic, {child}! Li ensenyaré a la meva manteta, que se’n posa molt contenta.',
        'Gràcies per ensenyar-m’ho, {child}. Gairebé em surt un regal de la il·lusió!',
        'M’has fet pessigolles a l’escorça, {child}. Molt ben fet!',
      ],
      moments: {
        primero: [
          'Hola, {child}! Sóc el Tió de Nadal. Sóc a casa teva, tapadet amb la meva manta i amb moltíssima gana.',
          'Cada nit necessito que em donis una mica de menjar, {child}. Així m’engreixo i el dia de Nadal et podré donar regals!',
          'Em cuidaràs fins a Nadal, {child}? Et prometo que em portaré molt bé.',
        ],
        comida: [
          'Tinc gana, {child}! Avui tinc ganes d’una mica de torró i un trosset de mandarina.',
          'Gràcies per donar-me de menjar, {child}. Que bo que estava! Ara estic més rodonet.',
          'Ja em sento més fort, {child}. Però demà tornaré a tenir gana, m’ho recordaràs?',
        ],
        manta: [
          'Quin fred que fa, {child}! Gràcies per tapar-me amb la manteta. Ara estic calentet com un pa.',
          'La barretina vermella m’abriga el cap, però la manteta m’abriga tota la resta. Que bé!',
          'M’arroparàs bé aquesta nit, {child}? Que se’m destapa una mica per la dreta.',
        ],
        cancion: [
          'Te la saps, la cançó, {child}? «Caga tió, caga torró, avellanes i mató». Canta-la ben fort, que així m’escolto bé!',
          'Quan arribi el dia, m’hauràs de cantar i picar-me amb un bastonet. No em fa mal, que tinc l’escorça ben gruixuda!',
          'Si cantes bonic, {child}, potser fins i tot em faré un tip de riure, i llavors… sortiran regals!',
        ],
        manana: [
          'Bon Nadal, {child}! M’he quedat tan ple que ja em surten regals. Cantes amb mi?',
          'Què ha sortit, {child}? Explica’m què t’ha tocat! I no t’oblidis de guardar la manteta.',
          'Fins a l’any que ve, {child}. Tornaré amb més gana que mai! Adéu!',
        ],
        charla: [
          'Hola, {child}. Aquí a casa teva estic molt bé. S’hi senten rialles i fa olor de sopar. Què heu sopat?',
          'Una vegada em van donar tantes mandarines que gairebé surto rodolant. Quin mareig, {child}!',
          'El meu color preferit és el marró, {child}. I el teu?',
        ],
      },
      plans: {
        vispera: [
          'Tinc gana, {child}! Tinc molta gana. M’has donat menjar avui? Amb una mica de torró em quedo content.',
          'Aquesta nit m’engreixaré molt, molt, {child}. Demà potser passa alguna cosa si em cantes la cançó…',
        ],
        navidad: [
          'Bon dia, {child}! M’he quedat tan ple que em sortiran coses… Canta’m la cançó i pica’m amb el bastó!',
          'Què ha sortit de mi, {child}? Explica’m què t’ha tocat! I no t’oblidis de guardar-me la manteta.',
        ],
      },
    },
  },
};
