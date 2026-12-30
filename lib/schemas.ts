import { z } from 'zod';
import { sanitizeLetterText, sanitizeText } from '@/lib/sanitize';
import { CHARACTER_IDS } from '@/lib/characters';
import { REPLY_DELAYS } from '@/lib/royal';

const text = (min: number, max: number) =>
  z
    .string({ error: 'Obligatorio' })
    .max(max * 3, 'Demasiado largo') // corte duro previo a sanear
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(min, `Mínimo ${min} caracteres`)
        .max(max, `Máximo ${max} caracteres`),
    );

/** Igual que text pero conservando los saltos de línea (la carta). */
const textMultiline = (min: number, max: number) =>
  z
    .string({ error: 'Obligatorio' })
    .max(max * 3, 'Demasiado largo') // corte duro previo a sanear
    .transform(sanitizeLetterText)
    .pipe(
      z
        .string()
        .min(min, `Mínimo ${min} caracteres`)
        .max(max, `Máximo ${max} caracteres`),
    );



/** Honeypot: los humanos lo dejan vacío. */
const honeypot = z.string().max(0).optional();

export const createRoomSchema = z.object({
  childName: text(1, 30),
  characterId: z.enum(CHARACTER_IDS),
  /** Solo el elfo: nombre que le pone la familia y si es chico o chica. */
  characterAlias: text(1, 20).optional(),
  characterGender: z.enum(['m', 'f']).optional(),
  /** ¿Ya lee? Ajusta mayúsculas y consejos para los padres. */
  readingLevel: z.enum(['yes', 'learning', 'no']).optional(),
  /** Enlace de familia guardado en este móvil (para añadir este portal a la misma familia). */
  familyToken: z.string().regex(/^[A-Za-z0-9_-]{43}$/).optional(),
  /** Apodo de la familia (opcional, se ve dentro de la página de familia). */
  familyName: text(1, 30).optional(),
  /** De dónde llegó la familia (instagram, tiktok…): solo una palabra corta para el contador; nunca un dato personal. */
  src: z.string().regex(/^[a-z0-9_]{1,20}$/).optional(),
  /** Variante de idioma elegida (o detectada) al crear el portal. */
  locale: z.enum(['es', 'es-419', 'en', 'ca', 'eu', 'it', 'fr']).optional(),
  /** Enlace de pase guardado en este móvil (propio o regalado). */
  passToken: z.string().regex(/^[A-Za-z0-9_-]{43}$/).optional(),
  consent: z.literal(true, { error: 'Necesitamos tu consentimiento' }),
  website: honeypot,
});

/** Los padres cambian el nombre y/o el personaje del portal. */
export const roomEditSchema = z
  .object({
    childName: text(1, 30).optional(),
    characterId: z.enum(CHARACTER_IDS).optional(),
    characterAlias: text(1, 20).optional(),
    characterGender: z.enum(['m', 'f']).optional(),
    readingLevel: z.enum(['yes', 'learning', 'no']).optional(),
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), 'Nada que cambiar.');

/** Texto nuevo de un mensaje del personaje (vacío solo vale para un pie de foto). */
export const messageEditSchema = z.object({ text: z.string().max(300).transform((s) => s.trim()) });

export const childTextSchema = z.object({ text: text(1, 300) });

/**
 * La carta a los Reyes del peque: mismo canal que su texto, pero con la
 * marca de carta y el tope de la base de datos (600), no el del chat (300).
 * Conserva los saltos de línea de la plantilla (saludo, cuerpo y firma en
 * líneas propias), que el saneado normal aplanaría a un solo párrafo.
 * La composición y los topes por campo viven en lib/carta.ts.
 */
export const childLetterSchema = z.object({ text: textMultiline(1, 600), letter: z.literal(true) });

export const scheduledAtSchema = z
  .string()
  .datetime()
  .refine((v) => {
    const t = Date.parse(v) - Date.now();
    return t >= 60_000 && t <= 90 * 24 * 3_600_000;
  }, 'La fecha debe estar entre 1 minuto y 90 días a partir de ahora.');

export const kingReplySchema = z.object({
  text: text(1, 300),
  mode: z.enum(['voice', 'text']).default('text'),
  surprise: z.boolean().optional(),
  /** Entrega programada: entre 1 minuto y 90 días desde ahora. */
  scheduledAt: scheduledAtSchema.optional(),
  delayMinutes: z.union([z.literal(REPLY_DELAYS[0]), z.literal(REPLY_DELAYS[1]), z.literal(REPLY_DELAYS[2]), z.literal(REPLY_DELAYS[3])]),
});

export type CreateRoomInput = z.infer<typeof createRoomSchema>;
export type KingReplyInput = z.infer<typeof kingReplySchema>;
