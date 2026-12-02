import { z } from 'zod';

/** Comentarios de los padres: tipos y validación, compartidos entre el formulario y el servidor. */
export const FEEDBACK_KINDS = ['problema', 'idea', 'duda', 'otro'] as const;
export type FeedbackKindId = (typeof FEEDBACK_KINDS)[number];

export const FEEDBACK_LABELS: Record<FeedbackKindId, { label: string; hint: string }> = {
  problema: { label: 'Algo no funciona', hint: 'Cuéntanos qué pasó y en qué pantalla.' },
  idea: { label: 'Tengo una idea', hint: 'Lo que echas de menos o lo que mejorarías.' },
  duda: { label: 'Una duda', hint: 'Pregunta lo que quieras.' },
  otro: { label: 'Otra cosa', hint: 'Lo que no encaje en lo anterior.' },
};

export const FEEDBACK_MIN = 5;
export const FEEDBACK_MAX = 2000;

const optionalEmail = z
  .union([z.literal(''), z.string().trim().toLowerCase().max(120).email('Revisa el correo.')])
  .optional()
  .transform((v) => (v ? v : undefined));

export const feedbackSchema = z.object({
  kind: z.enum(FEEDBACK_KINDS),
  message: z.string().trim().min(FEEDBACK_MIN, 'Cuéntanos un poco más.').max(FEEDBACK_MAX, 'Es muy largo: resúmelo un poco.'),
  email: optionalEmail,
  /** Página desde la que escribe (ruta, sin parámetros). */
  path: z.string().trim().max(120).optional(),
  /** Token del panel o de la familia, solo para saber de qué familia viene (nunca se guarda). */
  token: z.string().regex(/^[A-Za-z0-9_-]{43}$/).optional(),
  /** Campo trampa para bots. */
  website: z.string().max(200).optional(),
});
export type FeedbackInput = z.infer<typeof feedbackSchema>;
