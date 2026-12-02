/**
 * Piezas de estilo compartidas, para que botones y títulos se vean igual en toda la web.
 * Principal: una sola por pantalla, dorada, en una línea. Secundaria: con borde. Título de sección: serif dorado.
 */
export const BTN_PRIMARY =
  'flex min-h-14 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#f6d77a] to-[#d9a23a] px-6 text-center text-[17px] font-extrabold leading-tight text-[#2a0f4a] shadow-[0_6px_22px_rgba(217,162,58,.28)] transition hover:brightness-105 active:scale-[0.99]';
export const BTN_SECONDARY =
  'flex min-h-12 w-full items-center justify-center rounded-2xl border border-[#f6d77a]/50 px-5 text-center text-[15px] font-semibold leading-tight text-[#f6d77a] transition hover:bg-[#f6d77a]/10 active:scale-[0.99]';
export const SECTION_TITLE = 'mb-4 text-center font-serif text-[24px] leading-tight text-[#f6d77a]';
export const CARD = 'rounded-2xl border border-white/10 bg-white/[.05]';
