import Image from 'next/image';

/** Retrato del personaje (el mismo del chat) con aro dorado, para las tarjetas «quién escribe» de las portadas de otros idiomas. */
export function Retrato({ id, size = 96 }: { id: 'papa_noel' | 'duende_chispa' | 'befana' | 'san_nicolas' | 'reyes_magos' | 'raton_perez' | 'olentzero' | 'tio_nadal' | 'apalpador' | 'tooth_fairy'; size?: number }) {
  return (
    // Decorativo a propósito: el nombre del personaje va siempre en texto junto al retrato,
    // así que un alt descriptivo lo duplicaría (y en el idioma equivocado en /en, /it y /fr).
    <Image
      src={`/icons/characters/${id}-${size > 96 ? 512 : 192}.png`}
      width={size}
      height={size}
      alt=""
      aria-hidden
      sizes={`${size}px`}
      className="mx-auto rounded-full border-[3px] border-[#f6d77a]/70 bg-[#1a0830] object-cover shadow-[0_4px_18px_rgba(246,215,122,.2)]"
    />
  );
}
