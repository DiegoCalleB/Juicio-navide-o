import Link from 'next/link';
import { Retrato } from './RetratoTarjeta';

/** Los personajes de la portada con su retrato (el mismo del chat). Fila deslizable en móvil y rejilla en ordenador. Cada uno lleva a su página. Con `reyesPrimero` (la portada en fase 'reyes'), la ficha conjunta de los Reyes Magos abre la fila. Con `soloReyes` (la portada en fase 'reyes'; decisión del dueño, 25-dic) esa ficha es la ÚNICA de la fila: protagonismo máximo de los Reyes y el elfo aparcado hasta el año que viene. */
const QUIENES = [
  ['papa_noel', 'Papá Noel', '/chat-papa-noel'],
  ['reyes_magos', 'Los Reyes Magos', '/chat-reyes-magos'],
  ['duende_chispa', 'El elfo', '/chat-elfo-navidad'],
  ['raton_perez', 'Ratoncito Pérez', '/chat-ratoncito-perez'],
  ['olentzero', 'Olentzero', '/chat-olentzero'],
  ['tio_nadal', 'Tió de Nadal', '/chat-tio-de-nadal'],
  ['apalpador', 'Apalpador', '/chat-apalpador'],
] as const;

export function QuienEscribe({ reyesPrimero = false, soloReyes = false }: { reyesPrimero?: boolean; soloReyes?: boolean }) {
  // En fase de Reyes, la ficha conjunta de los Reyes Magos abre la fila; el resto no se mueve.
  // Con `soloReyes`, esa ficha es la única de la fila durante toda la fase.
  const quienes = soloReyes
    ? QUIENES.filter(([id]) => id === 'reyes_magos')
    : reyesPrimero
      ? [...QUIENES.filter(([id]) => id === 'reyes_magos'), ...QUIENES.filter(([id]) => id !== 'reyes_magos')]
      : QUIENES;
  return (
    <section aria-labelledby="quienes-title" className="mb-6">
      <h2 id="quienes-title" className="sr-only">Quién le escribe</h2>
      <ul className={`-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 lg:mx-auto lg:max-w-4xl lg:justify-center lg:overflow-visible ${soloReyes ? 'justify-center' : ''}`}>
        {quienes.map(([id, name, href]) => (
          <li key={id} className="w-[76px] shrink-0 snap-start text-center">
            <Link href={href} className="block active:scale-[0.97]">
              <Retrato id={id} size={60} />
              <span className="mt-1.5 block text-[12px] font-semibold leading-tight text-[#fff6dc]/85">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
