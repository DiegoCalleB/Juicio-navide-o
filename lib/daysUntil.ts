/** Días que faltan (calendario de Madrid) hasta el próximo «mes/día». 0 = hoy. Se repite cada año. */
export function daysUntil(month: number, day: number, now = new Date()): number {
  const p: Record<string, string> = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now).map((x) => [x.type, x.value]));
  const y = Number(p.year), m = Number(p.month), d = Number(p.day);
  const today = Date.UTC(y, m - 1, d);
  let target = Date.UTC(y, month - 1, day);
  if (target < today) target = Date.UTC(y + 1, month - 1, day);
  return Math.round((target - today) / 86400000);
}

/** Fecha de llegada de cada personaje en el portal del peque (los que no tienen, como el Ratoncito, no salen). */
export const ARRIVAL: Partial<Record<string, { month: number; day: number; es: string; en: string }>> = {
  papa_noel: { month: 12, day: 24, es: 'Nochebuena', en: 'Christmas Eve' },
  duende_chispa: { month: 12, day: 24, es: 'Nochebuena', en: 'Christmas Eve' },
  olentzero: { month: 12, day: 24, es: 'Nochebuena', en: 'Christmas Eve' },
  apalpador: { month: 12, day: 24, es: 'Nochebuena', en: 'Christmas Eve' },
  tio_nadal: { month: 12, day: 25, es: 'Navidad', en: 'Christmas' },
  melchor: { month: 1, day: 5, es: 'la noche de Reyes', en: 'the night of the Three Kings' },
  gaspar: { month: 1, day: 5, es: 'la noche de Reyes', en: 'the night of the Three Kings' },
  baltasar: { month: 1, day: 5, es: 'la noche de Reyes', en: 'the night of the Three Kings' },
  reyes_magos: { month: 1, day: 5, es: 'la noche de Reyes', en: 'the night of the Three Kings' },
};

/** Ventana en la que se enseña: solo si faltan 60 días o menos. */
export const COUNTDOWN_WINDOW = 60;

/** Personajes que llegan el 25 de diciembre (hoy solo el Tió de Nadal): se marcan «En temporada» en el selector. */
export const isChristmasDayArrival = (id: string): boolean => {
  const a = ARRIVAL[id];
  return !!a && a.month === 12 && a.day === 25;
};
