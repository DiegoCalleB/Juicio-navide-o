'use client';

import { useEffect, useRef, useState } from 'react';

import { trackClick } from '@/lib/clientEvents';

/**
 * Chat de ayuda para madres y padres en las superficies públicas (portada, guías,
 * /precios y /prueba). NO es un ser mágico ni improvisa: contesta con respuestas
 * cerradas y curadas de la casa. La coincidencia de la pregunta libre se resuelve
 * en el propio navegador por palabras clave; el texto del visitante no sale de su
 * navegador (solo se cuenta qué respuesta ha salido, sin el texto). Si nada casa,
 * lo dice con honestidad y ofrece el correo de la casa. Su trabajo: resolver la
 * duda y acercar el portal.
 */

export type AyudaSuperficie = 'portada' | 'landing' | 'precios' | 'prueba';
type CtaDestino = 'crear' | 'prueba' | 'precios' | 'prensa' | 'contacto';

interface Faq {
  id: string;
  chip: string;
  respuesta: string;
  /** Respuesta con el modelo del Pase anual (desde el 26-dic-2026); si falta, vale `respuesta`. */
  respuestaAnual?: string;
  cta?: { href: string; label: string; destino: CtaDestino };
  /** Palabras y frases (ya normalizadas: minúsculas y sin acentos) con su peso. */
  claves: readonly (readonly [string, number])[];
}

const CORREO = 'hola@lineamagica.es';

/** Retrato de la mascota de la casa: el mismo del chat y de la demo de voz (public/icons/characters). */
const MASCOTA_SRC = '/icons/characters/raton_perez-192.png';
const MASCOTA_ALT = 'Ratoncito Pérez, mascota de Línea Mágica';

const FAQS: readonly Faq[] = [
  {
    id: 'como_funciona',
    chip: '¿Cómo funciona?',
    respuesta:
      'Es un chat privado para tu peque: tú escribes los mensajes desde tu panel de padres y a tu peque le llegan como si los escribiera su ser mágico, por su nombre y, si quieres, con su voz. Sin cuentas, sin descargas y sin app: todo funciona desde el navegador, con un enlace privado solo para tu familia.',
    cta: { href: '/crear', label: 'Crear el portal de tu peque', destino: 'crear' },
    claves: [
      ['como funciona', 3],
      ['en que consiste', 3],
      ['que es linea magica', 3],
      ['como va esto', 3],
      ['funciona', 1],
      ['funcionamiento', 1],
      ['consiste', 1],
    ],
  },
  {
    id: 'es_gratis',
    chip: '¿Es gratis?',
    respuesta:
      'Empezar, sí: los dos primeros seres mágicos de cada peque son gratis y no piden tarjeta. Si quieres que le escriban todos los seres, hay un Pase de Navidad de pago único (3,99 €), sin suscripción. Y lo que ya hayas creado se queda como está: tuyo y gratis.',
    respuestaAnual:
      'Empezar, sí: los dos primeros seres mágicos de cada peque son gratis y no piden tarjeta. El portal del Ratoncito Pérez y todos los demás seres se abren con el Pase anual (4,99 €, pago único, sin suscripción), que dura 12 meses. Y lo que ya hayas creado se queda como está: tuyo y gratis.',
    cta: { href: '/crear', label: 'Empezar gratis', destino: 'crear' },
    claves: [
      ['es gratis', 3],
      ['cuanto cuesta', 3],
      ['cuanto vale', 3],
      ['hay que pagar', 3],
      ['es de pago', 3],
      ['gratis', 1],
      ['cuesta', 1],
      ['precio', 1],
      ['precios', 1],
      ['pagar', 1],
      ['sin tarjeta', 2],
    ],
  },
  {
    id: 'seguridad',
    chip: '¿Es seguro? ¿Habla una IA con mi peque?',
    respuesta:
      'Aquí no improvisa ninguna IA con tu peque: los mensajes los escribes tú, y el personaje solo los dice con su voz. Solo pedimos el nombre de pila (nunca apellidos, dirección ni teléfono), no hay cuentas ni perfiles, y el portal se abre con un enlace privado que solo tiene quien tú elijas. La conversación se borra sola a los 45 días, o antes si tú quieres.',
    cta: { href: '/prueba', label: 'Cómo funciona y por qué es privado', destino: 'prueba' },
    claves: [
      ['es seguro', 3],
      ['habla una ia', 3],
      ['habla con mi hijo', 3],
      ['habla con mi peque', 3],
      ['inteligencia artificial', 3],
      ['un desconocido', 3],
      ['seguro', 1],
      ['seguridad', 1],
      ['privado', 1],
      ['privacidad', 1],
      ['ia', 1],
      ['desconocido', 1],
      ['peligro', 1],
      ['borrar', 3],
      ['borro', 3],
      ['eliminar', 3],
      ['datos', 1],
    ],
  },
  {
    id: 'seres',
    chip: '¿Qué seres hay?',
    respuesta:
      'Papá Noel, los Reyes Magos (Melchor, Gaspar y Baltasar, juntos o por separado), el elfo travieso Chispa y el Ratoncito Pérez, que trabaja todo el año. Y los de cada tierra: el Olentzero, el Tió de Nadal y el Apalpador.',
    cta: { href: '/crear', label: 'Crear el portal de tu peque', destino: 'crear' },
    claves: [
      ['que seres', 3],
      ['hablar con', 2],
      ['que personajes', 3],
      ['quien puede escribir', 3],
      ['seres', 1],
      ['personajes', 1],
      ['reyes', 1],
      ['papa noel', 1],
      ['ratoncito', 1],
      ['elfo', 1],
      ['olentzero', 1],
      ['apalpador', 1],
      ['tio', 1],
    ],
  },
  {
    id: 'crear_portal',
    chip: '¿Cómo creo el portal?',
    respuesta:
      'Tardas un minuto: entras en «Crear el portal», pones solo el nombre de pila de tu peque, eliges quién le escribe y te queda un enlace privado. Ese enlace es la puerta de tu peque; desde tu panel escribes los mensajes y decides cuándo llegan.',
    cta: { href: '/crear', label: 'Crear el portal de tu peque', destino: 'crear' },
    claves: [
      ['como creo', 3],
      ['como se crea', 3],
      ['como empiezo', 3],
      ['crear el portal', 3],
      ['abrir el portal', 3],
      ['crear', 1],
      ['portal', 1],
      ['empezar', 1],
      ['registrarme', 1],
      ['una cuenta', 2],
    ],
  },
  {
    id: 'voz_no_funciona',
    chip: 'No me funciona la voz o el dictado',
    respuesta:
      'Prueba esto, en orden: sube el volumen y recarga la página; si es el dictado, mira que el navegador tenga permiso para usar el micrófono (suele pedirlo la primera vez; si dijiste que no, actívalo en los ajustes del sitio); y si estás en un navegador raro, prueba en Chrome. Si sigue sin ir, escríbeme y lo miramos juntos.',
    cta: { href: `mailto:${CORREO}`, label: `Escribir a ${CORREO}`, destino: 'contacto' },
    claves: [
      ['no me funciona', 3],
      ['no se escucha', 3],
      ['no oigo', 3],
      ['no suena', 3],
      ['falla la voz', 3],
      ['sin sonido', 3],
      ['dictado', 2],
      ['dictado no', 2],
      ['microfono', 2],
      ['voz', 1],
      ['audio', 1],
      ['sonido', 1],
    ],
  },
  {
    id: 'coles_ampas',
    chip: '¿Vale para coles o AMPAs?',
    respuesta:
      'Línea Mágica está pensada para las familias en casa: cada peque tiene su portal privado y lo lleva su familia. Si sois un cole o un AMPA y queréis darle una vuelta para vuestras familias, escribidme y lo hablamos con calma.',
    cta: { href: `mailto:${CORREO}`, label: `Escribir a ${CORREO}`, destino: 'contacto' },
    claves: [
      ['ampa', 3],
      ['para coles', 3],
      ['para un colegio', 3],
      ['para el cole', 3],
      ['para una escuela', 3],
      ['cole', 1],
      ['colegio', 1],
      ['escuela', 1],
      ['clase', 1],
    ],
  },
  {
    id: 'pase',
    chip: '¿Qué es el Pase? ¿Dónde se compra?',
    respuesta:
      'El Pase de Navidad (3,99 €, un solo pago, sin suscripción) abre todos los seres mágicos para todos tus peques hasta el 20 de enero. No se compra en la parte pública: se ofrece dentro del panel de padres, que es la zona solo vuestra. Empezar con dos seres por peque sigue siendo gratis, sin tarjeta.',
    respuestaAnual:
      'El Pase anual (4,99 €, un solo pago, sin suscripción) abre todos los seres mágicos para todos tus peques durante 12 meses, el Ratoncito Pérez todo el año incluido. No se compra en la parte pública: se ofrece dentro del panel de padres, que es la zona solo vuestra. Empezar con dos seres por peque sigue siendo gratis, sin tarjeta.',
    cta: { href: '/precios', label: 'Ver precios', destino: 'precios' },
    claves: [
      ['que es el pase', 3],
      ['donde se compra', 3],
      ['comprar el pase', 3],
      ['pase de navidad', 3],
      ['pase', 2],
      ['comprar', 1],
      ['tarjeta', 1],
      ['suscripcion', 3],
    ],
  },
];

const SIN_RESPUESTA =
  'Esa no la tengo entre mis respuestas preparadas, y no quiero inventarme nada. Escríbeme y te contesto yo en persona; de paso, la añado aquí para la próxima familia. Y si tu duda era por dónde empezar: el portal se crea en un minuto.';

const SALUDO =
  '¡Hola! Soy el Ratoncito Pérez, la mascota de Línea Mágica. A los peques les dejo sorpresas bajo la almohada; a las familias os resuelvo las dudas de siempre con respuestas preparadas: cómo funciona, precios, seguridad… Toca una pregunta o escríbeme la tuya.';

/** Día de hoy en España como número AAAAMMDD (mismo enfoque que lib/brand.ts). */
function madridToday(): number {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
  return (p[0] ?? 0) * 10000 + (p[1] ?? 0) * 100 + (p[2] ?? 0);
}

/** El modelo del Pase anual entra el 26-dic-2026 (hora de Madrid): las respuestas sobre precios lo siguen. */
const esModeloAnual = () => madridToday() >= 20261226;

function normalizar(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Busca la FAQ que mejor casa con el texto libre. Sin coincidencias claras, null (respuesta honesta). */
function buscarFaq(texto: string): Faq | null {
  const t = ` ${normalizar(texto)} `;
  let mejor: Faq | null = null;
  let puntos = 0;
  for (const f of FAQS) {
    let p = 0;
    for (const [clave, peso] of f.claves) {
      if (clave.includes(' ') ? t.includes(clave) : t.includes(` ${clave} `)) p += peso;
    }
    if (p > puntos) {
      puntos = p;
      mejor = f;
    }
  }
  return puntos >= 3 ? mejor : null;
}

interface Mensaje {
  de: 'casa' | 'visita';
  texto: string;
  cta?: Faq['cta'];
}

export function AyudaChat({ superficie, sobreCompartir = false }: { superficie: AyudaSuperficie; sobreCompartir?: boolean }) {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [texto, setTexto] = useState('');
  // Tras la primera pregunta, los chips se pliegan a una fila: la conversación manda.
  const haPreguntado = mensajes.length > 1;
  const listaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = listaRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [mensajes, abierto]);

  useEffect(() => {
    if (abierto) inputRef.current?.focus();
  }, [abierto]);

  const abrir = () => {
    trackClick('ayuda_abrir', superficie);
    setMensajes((m) => (m.length ? m : [{ de: 'casa', texto: SALUDO }]));
    setAbierto(true);
  };

  const responder = (faq: Faq | null) => {
    trackClick('ayuda_pregunta', faq ? faq.id : 'sin_respuesta');
    setMensajes((m) => [
      ...m,
      faq
        ? { de: 'casa', texto: esModeloAnual() && faq.respuestaAnual ? faq.respuestaAnual : faq.respuesta, cta: faq.cta }
        : { de: 'casa', texto: SIN_RESPUESTA, cta: { href: `mailto:${CORREO}`, label: `Escribir a ${CORREO}`, destino: 'contacto' } },
    ]);
  };

  const pulsarChip = (faq: Faq) => {
    setMensajes((m) => [...m, { de: 'visita', texto: faq.chip }]);
    responder(faq);
  };

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const t = texto.trim();
    if (!t) return;
    setTexto('');
    setMensajes((m) => [...m, { de: 'visita', texto: t }]);
    responder(buscarFaq(t));
  };

  const fondo = sobreCompartir
    ? 'bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.5rem)]'
    : 'bottom-[max(1rem,env(safe-area-inset-bottom))]';

  return (
    <div className={`fixed right-4 z-50 flex flex-col items-end gap-3 ${fondo}`}>
      {abierto && (
        <section
          role="dialog"
          aria-label="Ayuda de Línea Mágica"
          className="flex h-[min(88dvh,640px)] w-[min(92vw,22rem)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#1d0b3a] shadow-[0_18px_50px_rgba(0,0,0,.55)]"
          onKeyDown={(e) => {
            if (e.key === 'Escape') setAbierto(false);
          }}
        >
          <header className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={MASCOTA_SRC}
                width={40}
                height={40}
                alt={MASCOTA_ALT}
                decoding="async"
                className="size-10 shrink-0 rounded-full border-2 border-[#f2c94c] bg-[#1a0830] object-cover shadow-[0_2px_10px_rgba(0,0,0,.45)]"
              />
              <div className="min-w-0">
                <p className="font-serif text-[16px] leading-tight text-[#f6d77a]">Ratoncito Pérez</p>
                <p className="text-[12px] leading-tight text-[#fff6dc]/70">Ayuda de Línea Mágica</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar la ayuda"
              className="grid min-h-10 min-w-10 place-items-center rounded-full border border-white/20 text-[16px] text-[#fff6dc] active:scale-95"
            >
              ✕
            </button>
          </header>

          <div ref={listaRef} className="min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3.5 py-3" aria-live="polite">
            {mensajes.map((m, i) => (
              <div key={i} className={m.de === 'casa' ? 'mr-4' : 'ml-4'}>
                <div
                  className={
                    m.de === 'casa'
                      ? 'rounded-2xl rounded-bl-md border border-white/10 bg-white/[.06] px-3.5 py-2.5 text-[14px] leading-snug text-[#fff6dc]/90'
                      : 'rounded-2xl rounded-br-md bg-[#f6d77a]/90 px-3.5 py-2.5 text-[14px] font-semibold leading-snug text-[#2a0f4a]'
                  }
                >
                  <p>{m.texto}</p>
                  {m.cta && (
                    <a
                      href={m.cta.href}
                      onClick={() => trackClick('ayuda_cta', m.cta!.destino)}
                      className="mt-2.5 flex min-h-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-3 text-center text-[14px] font-extrabold text-[#2a0f4a] active:scale-[0.98]"
                    >
                      {m.cta.label}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="shrink-0 border-t border-white/10 px-3.5 pb-3 pt-2.5">
            <div className={haPreguntado ? undefined : 'max-h-[26dvh] overflow-y-auto'}>
              <ul
                aria-label="Preguntas frecuentes"
                className={haPreguntado ? 'flex flex-nowrap gap-1.5 overflow-x-auto pb-1' : 'flex flex-wrap gap-1.5'}
              >
                {FAQS.map((f) => (
                  <li key={f.id} className={haPreguntado ? 'shrink-0' : undefined}>
                    <button
                      type="button"
                      onClick={() => pulsarChip(f)}
                      className={`min-h-10 rounded-full border border-[#f6d77a]/40 bg-[#f6d77a]/[.07] px-3 text-[12.5px] font-semibold text-[#fff6dc] active:scale-95 ${
                        haPreguntado ? 'whitespace-nowrap' : ''
                      }`}
                    >
                      {f.chip}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <form onSubmit={enviar} className="mt-2.5 flex gap-2">
              <label className="sr-only" htmlFor={`ayuda-texto-${superficie}`}>
                Escribe tu duda
              </label>
              <input
                ref={inputRef}
                id={`ayuda-texto-${superficie}`}
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escribe tu duda…"
                autoComplete="off"
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/20 bg-white/[.06] px-3 text-[14px] text-[#fff6dc] placeholder:text-[#fff6dc]/40 focus:border-[#f6d77a]/60 focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-11 shrink-0 rounded-xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-4 text-[14px] font-extrabold text-[#2a0f4a] active:scale-[0.98]"
              >
                Enviar
              </button>
            </form>
          </div>
        </section>
      )}

      {!abierto && (
        <button
          type="button"
          onClick={abrir}
          aria-expanded={abierto}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#f6d77a]/60 bg-[#2a0f4a]/95 py-1.5 pl-2 pr-5 text-[15px] font-bold text-[#f6d77a] shadow-[0_10px_30px_rgba(0,0,0,.5)] backdrop-blur transition hover:bg-[#2a0f4a] active:scale-[0.99]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOTA_SRC}
            width={36}
            height={36}
            alt={MASCOTA_ALT}
            decoding="async"
            className="size-9 shrink-0 rounded-full border-2 border-[#f2c94c] bg-[#1a0830] object-cover"
          />
          ¿Dudas? Te ayudo
        </button>
      )}
    </div>
  );
}
