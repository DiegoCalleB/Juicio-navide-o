import type { Metadata, Viewport } from 'next';
import Link from 'next/link';

const TITLE = '9 trastadas del elfo que solo se pueden hacer con Línea Mágica';
const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const CTA_HREF = '/crear?personaje=duende_chispa';

// Zona de mayores: explica cómo se monta la magia. Nunca en redes, sin vista previa de enlace y fuera de los buscadores.
export const metadata: Metadata = {
  title: TITLE,
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#120822' };

interface Idea {
  id: string;
  emoji: string;
  title: string;
  vive: string;
  prepara: string;
  funcion: string;
  mensaje: string;
}

const IDEAS: Idea[] = [
  {
    id: 'foto-escena',
    emoji: '📸',
    title: 'La foto de la escena del crimen',
    vive: 'Se despierta con un mensaje de Chispa y una foto: «Perdón por lo de anoche…». Sale corriendo a buscar el sitio.',
    prepara: 'Por la noche, monta la trastada y haz una foto. Escribe el mensaje y prográmalo para la hora a la que se levanta.',
    funcion: 'Mensaje programado + foto',
    mensaje: 'Buenos días, {nombre}. Mira lo que ha pasado esta noche… Creo que me he pasado un poquito. ¿Me ayudas a recogerlo?',
  },
  {
    id: 'frio-caliente',
    emoji: '🔥',
    title: 'Frío, caliente',
    vive: 'Chispa se ha escondido y le va dando pistas por el chat mientras lo busca por casa.',
    prepara: 'Esconde al elfo, abre tu panel y ve contestando: «frío… templado… ¡caliente, caliente!». Cuando lo encuentre, mándale un aplauso.',
    funcion: 'Chat en directo desde el panel',
    mensaje: '¡Frío, frío! Estás en la cocina y yo estoy… más arriba. Muy arriba. 🤫',
  },
  {
    id: 'chispa-se-mueve',
    emoji: '🎬',
    title: '¡Chispa se mueve!',
    vive: 'Le llega un vídeo corto de Chispa caminando por la mesa de la cocina. Para su peque, es la prueba de que se mueve de verdad.',
    prepara: 'Haz una foto, mueve un poquito al elfo, otra foto… y así 20 veces. Con una app de stop motion sale un vídeo de 10 segundos que le mandas desde el panel.',
    funcion: 'Vídeo (MP4, MOV o WebM)',
    mensaje: '¡Shhh! Alguien me ha pillado dando un paseo. Que no se entere nadie.',
  },
  {
    id: 'rastro-harina',
    emoji: '👣',
    title: 'El rastro de harina',
    vive: 'Una foto de huellas diminutas y un mensaje: «Sígueme». Al final del rastro está Chispa.',
    prepara: 'Espolvorea un poco de harina, marca huellas con la yema de los dedos o con un lápiz, saca la foto y mándala.',
    funcion: 'Foto + mensaje programado',
    mensaje: 'He dejado un rastro. Si me sigues, encontrarás algo muy especial. No te lo digo más.',
  },
  {
    id: 'mision-polo-norte',
    emoji: '🎒',
    title: 'Misión del Polo Norte',
    vive: 'Chispa le pide ayuda: un dibujo para Papá Noel, ordenar los juguetes… y que le mande una foto de la misión cumplida.',
    prepara: 'Manda la misión. Cuando el peque conteste con su foto, la ves en el panel y le contestas dándole las gracias.',
    funcion: 'Fotos de ida y vuelta',
    mensaje: 'Tengo una misión secreta para ti. Necesito un dibujo del árbol para llevárselo a Papá Noel. ¿Me mandas una foto cuando lo termines?',
  },
  {
    id: 'chispa-se-disculpa',
    emoji: '🎙️',
    title: 'Chispa se disculpa',
    vive: 'Oye la voz de Chispa pidiendo perdón por la última trastada, con un tono que le da muchísima risa.',
    prepara: 'Escribe lo que quieres que diga y actívalo con la voz del personaje.',
    funcion: 'Mensaje con voz',
    mensaje: 'Lo del papel higiénico se me fue de las manos. Prometo recogerlo… cuando me despierte.',
  },
  {
    id: 'sorpresa-desayuno',
    emoji: '⏳',
    title: 'Sorpresa en el desayuno',
    vive: 'Una cuenta atrás en su móvil y una animación mágica: «¡Chispa tiene algo que decirte!».',
    prepara: 'Programa un mensaje especial con el modo sorpresa a la hora del desayuno. Si quieres, graba su reacción para guardarla.',
    funcion: 'Modo sorpresa + grabar reacción',
    mensaje: '¡Preparado! En unos segundos te cuento algo que no sabe nadie en el mundo.',
  },
  {
    id: 'se-me-olvido',
    emoji: '😴',
    title: 'Se me olvidó mover al elfo',
    vive: 'Chispa escribe por la mañana: «Anoche me quedé dormido mirando la nieve. Esta noche me esfuerzo».',
    prepara: 'Elige una de las trastadas exprés, copia el mensaje y mándalo en 10 segundos.',
    funcion: 'Trastadas exprés',
    mensaje: 'Perdona, {nombre}: me quedé dormido mirando la nieve. Mañana te prometo una trastada de las buenas.',
  },
  {
    id: 'despedida',
    emoji: '🎄',
    title: 'La despedida del 24',
    vive: 'La última noche, Chispa le da las gracias, le pide que se porte bien todo el año y se despide con su voz hasta el año que viene.',
    prepara: 'Programa un mensaje con cuenta atrás, con voz del personaje, para la hora de la cena.',
    funcion: 'Modo sorpresa + voz + programado',
    mensaje: 'Esta noche tengo que volver al Polo Norte. Gracias por cuidarme, {nombre}. Nos vemos el año que viene.',
  },
  {
    id: 'adivinanza',
    emoji: '🧩',
    title: 'La adivinanza de buenos días',
    vive: 'Cada mañana Chispa le deja una adivinanza por el chat. La respuesta es el sitio donde hoy está el elfo.',
    prepara: 'Esconde al elfo y escribe o programa la adivinanza. Si se atasca, dale una segunda pista en directo.',
    funcion: 'Mensaje programado + chat en directo',
    mensaje: 'Soy blanco, frío y hago ruido cuando me abres. Cerca de mí hay algo con ojos rojos y gorro. ¿Dónde estoy?',
  },
  {
    id: 'pistas-encadenadas',
    emoji: '🗺️',
    title: 'Pistas encadenadas',
    vive: 'Chispa le manda una pista, y cuando la resuelve le llega la siguiente, hasta llegar a una sorpresa final.',
    prepara: 'Prepara 3 o 4 pistas con antelación, deja un papelito en cada sitio y ve soltando la siguiente desde el panel cuando lo encuentre.',
    funcion: 'Mensajes + fotos + chat en directo',
    mensaje: '¡Muy bien! Has encontrado la primera. La segunda está donde nadie se atreve a mirar: debajo de lo que huele a pan.',
  },
  {
    id: 'carta-papa-noel',
    emoji: '✉️',
    title: 'Chispa le lleva su carta a Papá Noel',
    vive: 'Chispa le cuenta que ha entregado su carta y le manda una foto de la carta sobre la maleta, «lista para volar al Polo Norte».',
    prepara: 'Haz una foto de la carta de tu peque sobre la maleta del elfo y mándala a la hora de dormir.',
    funcion: 'Foto + mensaje',
    mensaje: 'Tu carta ya está en mi maleta. Mañana sale en el trineo con prioridad. ¡Qué bien escribes!',
  },
  {
    id: 'video-bienvenida',
    emoji: '🎥',
    title: 'El vídeo de bienvenida',
    vive: 'Le llega un vídeo corto: la cocina vacía y, de repente, Chispa aparece sentado en la mesa.',
    prepara: 'Graba 5 segundos de la mesa vacía, pon al elfo y graba otros 5. Une los dos trozos y mándalo desde el panel.',
    funcion: 'Vídeo',
    mensaje: '¡Sorpresa! Acabo de llegar. ¿A que no me has visto aparecer?',
  },
  {
    id: 'cuento-capitulos',
    emoji: '📖',
    title: 'El cuento por capítulos',
    vive: 'Cada noche, un vídeo corto con un capítulo nuevo de las aventuras de Chispa. Quiere saber qué pasa mañana.',
    prepara: 'Piensa una historia de 5 capítulos y graba o fotografía una escena sencilla cada noche. Prográmalos para la hora de dormir.',
    funcion: 'Vídeo o foto + mensaje programado',
    mensaje: 'Capítulo 2: Chispa descubre una puerta secreta detrás del árbol. ¿Quieres saber qué hay dentro? Mañana te lo cuento.',
  },
  {
    id: 'amigo-del-polo',
    emoji: '🧸',
    title: 'Chispa presenta a un amigo',
    vive: 'Un peluche de casa aparece junto al elfo y Chispa cuenta que viene del Polo Norte a pasar unos días.',
    prepara: 'Elige un peluche, colócalo junto a Chispa y haz una foto. Escribe quién es y de dónde viene.',
    funcion: 'Foto + mensaje',
    mensaje: 'Te presento a mi amigo, que ha venido conmigo en el trineo. Dice que le encantan las galletas, así que cuidado con las tuyas.',
  },
  {
    id: 'reto-semana',
    emoji: '🏅',
    title: 'El reto de la semana',
    vive: 'Cada día, Chispa le da una misión pequeña (ayudar a poner la mesa, ordenar los zapatos) y le pide una foto como prueba.',
    prepara: 'Manda la misión por la mañana. Cuando el peque envíe la foto, contesta con el agradecimiento de Chispa.',
    funcion: 'Mensajes + fotos de ida y vuelta',
    mensaje: 'Misión de hoy: ayudar a poner la mesa. Cuando lo termines, mándame una foto. ¡Papá Noel apunta todo!',
  },
  {
    id: 'ruidos-del-polo',
    emoji: '🔔',
    title: 'Mensaje con ruidos del Polo Norte',
    vive: 'Un audio de Chispa con cascabeles y viento de fondo, como si estuviera en el taller.',
    prepara: 'Escribe lo que dice y envíalo con la voz del personaje. Los ruidos de fondo, si los quieres, los pones tú en un vídeo con sonido.',
    funcion: 'Voz del personaje',
    mensaje: 'Desde el taller de Papá Noel te mando un saludo. ¡Se oyen los martillos y los cascabeles!',
  },
  {
    id: 'desde-otro-pais',
    emoji: '🌍',
    title: 'Chispa desde otro país',
    vive: 'Una foto de un sitio con nieve y el mensaje «me he perdido en el viaje de vuelta».',
    prepara: 'Busca una foto de nieve o un cartel de tu viaje, mándala y di dónde dice Chispa que está.',
    funcion: 'Foto + mensaje',
    mensaje: 'Me he perdido en el viaje de vuelta y he acabado en un sitio con mucha nieve. ¿Sabes dónde estoy?',
  },
];

export default function ConLaAppPage() {
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#120822] text-[#fff6dc]">
      <div aria-hidden className="royal-sky pointer-events-none fixed inset-0" />
      <article className="relative mx-auto w-full max-w-3xl px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 sm:px-6">
        <nav aria-label="Navegación" className="mb-6 flex items-center justify-between text-[13px]">
          <Link href="/ideas-elfo" className="font-semibold text-[#f6d77a]">← Las 24 trastadas</Link>
          <Link href="/" className="font-serif text-[16px] text-[#f6d77a]">Línea Mágica</Link>
        </nav>

        <header>
          <p className="text-[11px] font-bold uppercase tracking-[.25em] text-[#f6d77a]">Ideas para ti</p>
          <h1 className="mt-2 font-serif text-[32px] leading-[1.1] sm:text-[40px]">18 trastadas que solo se pueden hacer con Línea Mágica</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#fff6dc]/80">
            Un elfo que solo cambia de sitio es genial. Pero si además le escribe, le habla, le manda fotos y vídeos y le da pistas, es
            mucho más. Estas ideas usan el móvil y tu panel para que la magia dure todo el día.
          </p>
        </header>

        <ol className="mt-8 grid gap-3.5 sm:grid-cols-2" aria-label="Ideas con Línea Mágica">
          {IDEAS.map((idea, i) => (
            <li key={idea.id} id={idea.id} className="scroll-mt-4 rounded-2xl border border-[#f6d77a]/25 bg-[#1d0b3a]/70 p-4">
              <p className="text-[11.5px] font-bold uppercase tracking-widest text-[#f6d77a]">{idea.emoji} Idea {i + 1} de {IDEAS.length}</p>
              <h2 className="mt-1.5 font-serif text-[21px] leading-tight">{idea.title}</h2>
              <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/85"><strong className="text-[#7ee2a8]">Lo que vive tu peque:</strong> {idea.vive}</p>
              <p className="mt-2 text-[14.5px] leading-snug text-[#fff6dc]/85"><strong className="text-[#f6d77a]">Lo que haces tú:</strong> {idea.prepara}</p>
              <p className="mt-2 text-[12.5px] font-semibold uppercase tracking-wide text-[#fff6dc]/55">En la app: {idea.funcion}</p>
              <p className="mt-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-[#fff6dc]/50">Mensaje de ejemplo</p>
              <blockquote className="mt-1 rounded-xl bg-[#fbf5e6] px-3 py-2 text-[14.5px] leading-snug text-[#3a2208]">{idea.mensaje}</blockquote>
            </li>
          ))}
        </ol>

        <section className="mt-8 rounded-2xl border border-white/10 bg-white/[.04] p-5">
          <h2 className="font-serif text-2xl text-[#f6d77a]">Un par de trucos</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[#fff6dc]/80">
            <li>Prepara los mensajes la noche anterior y prográmalos: por la mañana llegan solos.</li>
            <li>Si tu peque contesta, tómate tu tiempo. Que Chispa «tarde un poquito» también es de magia.</li>
            <li>Combina dos o tres funciones en una misma trastada: foto, voz y cuenta atrás hacen una mañana inolvidable.</li>
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-[#f6d77a]/30 bg-[#1d0b3a]/70 p-5">
          <h2 className="font-serif text-2xl text-[#f6d77a]">¿Se te ha ocurrido otra?</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#fff6dc]/80">
            Seguro que a ti se te ocurren trastadas que a nosotros no. Cuéntanos cómo has usado el móvil y Línea Mágica para sorprender a tu
            peque y la próxima vez que salga la lista, puede que aparezca la tuya.
          </p>
          {CONTACT ? (
            <a
              href={`mailto:${CONTACT}?subject=${encodeURIComponent('Mi idea de trastada')}`}
              className="mt-4 inline-flex min-h-11 items-center rounded-2xl border border-[#f6d77a]/50 px-5 font-bold text-[#f6d77a] active:scale-[0.98]"
            >
              Mandar mi idea
            </a>
          ) : null}
        </section>

        <section className="mt-8 rounded-3xl border-2 border-[#f6d77a]/60 bg-gradient-to-b from-[#f6d77a]/[.13] to-transparent p-6 text-center">
          <p className="font-serif text-2xl">Pruébalo esta noche</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-[#fff6dc]/75">Abre el portal de tu peque en un minuto y manda el primer mensaje de Chispa.</p>
          <Link href={CTA_HREF} className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 font-bold text-[#2a0f4a]">Crear el portal</Link>
        </section>
      </article>
    </div>
  );
}
