import 'server-only';
import type { CharacterId } from '@/lib/characters';
import type { KingSigner } from '@/lib/kings';
import { getElevenLabsKey } from '@/lib/env.server';
import { recordVoiceSpend, type SpendKind } from '@/lib/spend';
import { isMemoryStore } from '@/services/room-store';

/**
 * Voces de la biblioteca de ElevenLabs. Se pueden cambiar SIN tocar código con
 * ELEVENLABS_VOICE_PAPA_NOEL, ELEVENLABS_VOICE_MELCHOR, ELEVENLABS_VOICE_GASPAR,
 * ELEVENLABS_VOICE_BALTASAR, ELEVENLABS_VOICE_RATON_PEREZ y ELEVENLABS_VOICE_DUENDE_CHISPA (el valor es el voice_id).
 */
/**
 * REGLA DEL PROYECTO: solo voces en castellano de España. Nunca acento latinoamericano.
 * (El Abuelo Charlie y Lulu se descartaron por eso.)
 */
/**
 * Voz de cada Rey Mago (mapa fijo en código; ElevenLabs voice_id). Los tres a la vez no tienen voz propia:
 * solo texto. Cada voz se puede sustituir con ELEVENLABS_VOICE_<REY> sin tocar código.
 * Todas en castellano de España, sin acento de caricatura.
 */
export const VOICES: Record<KingSigner, string> = {
  melchor: 'QtPMrakdgePQIUwOX7Ut', // Arconte – castellano, grave y elegante (elegido el 15-nov)
  gaspar: 'DDpfIxnPLRqm8Yhvf5Ou', // «Linea Magica - Rey Gaspar»: diseñada a medida, cálida y bondadosa (15-nov)
  baltasar: 'LdvLRu0MKMGFvQ4uNHdR', // «Linea Magica - Rey Baltasar»: diseñada a medida, muy grave y aterciopelada (15-nov)
};

const DEFAULT_VOICE_IDS: Record<CharacterId, string> = {
  papa_noel: 'EGuq18jUC3ilTnuBn2wj', // Ezequiel – castellano, sabio y mágico, con ronquera suave (elegido el 15-nov)
  melchor: VOICES.melchor,
  gaspar: VOICES.gaspar,
  reyes_magos: VOICES.melchor, // solo el saludo con el nombre; los mensajes de los tres van sin voz (ver VOICES)
  baltasar: VOICES.baltasar,
  duende_chispa: 'GaI7phBFmsSUxElvPx8l', // «Linea Magica - Elfo Chispa»: diseñada a medida, muy aguda y traviesa (15-nov)
  olentzero: 'U11kvSHXxYZt6Ot3EOzC', // «Linea Magica - Olentzero»: diseñada a medida, abuelo carbonero grave y pausado (2-dic); solo suena en castellano
  tio_nadal: 'GaI7phBFmsSUxElvPx8l', // provisional (voz aguda y traviesa de Chispa): hay que elegir una propia; solo suena en castellano
  apalpador: 'U11kvSHXxYZt6Ot3EOzC', // provisional (voz grave de Olentzero, abuelo de monte): hay que elegir una propia; solo suena en castellano
  raton_perez: 'gD1IexrzCvsXPHUuT0s3', // Sara Martín – castellana, joven (elegida el 15-nov)
  befana: 'EGuq18jUC3ilTnuBn2wj', // provisional (voz de Papá Noel): sin mensajes de voz en italiano; hay que elegir una propia
  tooth_fairy: 'gD1IexrzCvsXPHUuT0s3', // provisional (voz del Ratoncito): solo inglés, sin mensajes de voz; hay que elegir una propia
  san_nicolas: 'EGuq18jUC3ilTnuBn2wj', // provisional (voz de Papá Noel): sin mensajes de voz en francés; hay que elegir una propia
};

const BITRATE = 64_000;
const TIMEOUT_MS = 25_000;

export type VoiceFailure = 'quota' | 'unavailable';

export class VoiceError extends Error {
  constructor(public readonly kind: VoiceFailure, detail?: string) {
    super(detail ? `${kind}: ${detail}` : kind);
  }
}

/** La elfa (cuando los padres eligen chica) tiene su propia voz. */
const ELFA_VOICE_ID = 'anxpogu2yu4T91ajAsSp'; // Lía – castellana, joven, dulce y aguda (elegida el 15-nov)

export function voiceIdFor(character: CharacterId, gender?: string | null, signer?: KingSigner | null): string {
  if (signer) return process.env[`ELEVENLABS_VOICE_${signer.toUpperCase()}`]?.trim() || VOICES[signer];
  if (character === 'duende_chispa' && gender === 'f') return process.env.ELEVENLABS_VOICE_DUENDE_CHISPA_F?.trim() || ELFA_VOICE_ID;
  const override = process.env[`ELEVENLABS_VOICE_${character.toUpperCase()}`]?.trim();
  return override || DEFAULT_VOICE_IDS[character];
}

/** Límites de coste (configurables). */
export function voiceLimits(): { dailyChars: number; roomDailyReplies: number } {
  const num = (v: string | undefined, d: number) => (v && Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : d);
  return {
    dailyChars: num(process.env.VOICE_DAILY_CHAR_LIMIT, 20_000), // ~210.000 créditos al mes en el plan Creator: que un día de mucho uso no gaste el mes
    roomDailyReplies: num(process.env.VOICE_ROOM_DAILY_LIMIT, 40),
  };
}

/** Quita lo que un sintetizador lee mal (emojis, símbolos de formato) y normaliza espacios. */
export function prepareSpeechText(input: string): string {
  return input
    .replace(/[\p{Extended_Pictographic}‍️]/gu, ' ')
    .replace(/[*_~`#<>[\]{}|\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Modelo: eleven_v3 (el más expresivo: risas, susurros, emoción). Se puede cambiar con ELEVENLABS_MODEL. */
export function voiceModel(): string {
  return process.env.ELEVENLABS_MODEL?.trim() || 'eleven_v3';
}

async function requestOnce(voiceId: string, text: string): Promise<Response> {
  const model = voiceModel();
  // eleven_v3 solo admite estabilidad 0 / 0,5 / 1 y no usa style ni speaker_boost: se dejan sus valores por defecto.
  const settings = model.startsWith('eleven_v3') ? undefined : { stability: 0.5, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true };
  return fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': getElevenLabsKey(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: model, language_code: 'es', ...(settings ? { voice_settings: settings } : {}) }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: 'no-store',
  });
}

/** Pruebas automáticas: audio de mentira y sin red (solo con el almacén en memoria). Apunta qué voz se pidió. */
const isVoiceFake = () => process.env.VOICE_FAKE === '1' && isMemoryStore();
export interface FakeVoiceCall { voiceId: string; chars: number }
export const fakeVoiceLog = (): FakeVoiceCall[] => {
  const g = globalThis as unknown as { __fakeVoiceLog?: FakeVoiceCall[] };
  return (g.__fakeVoiceLog ??= []);
};

/** Sintetiza la voz del personaje. Un reintento ante errores transitorios. */
export async function synthesizeKingVoice(
  character: CharacterId,
  rawText: string,
  /** Texto propio con etiquetas de emoción ([risas], [susurra]…): no se limpia. Solo para frases internas, nunca texto de usuarios. */
  opts?: { trusted?: boolean; gender?: string | null; /** Rey que firma: habla con su voz (portal de los tres). */ signer?: KingSigner | null; /** Portal al que se apunta el gasto. */ roomId?: string; kind?: SpendKind },
): Promise<{ audio: Buffer; seconds: number; spokenChars: number }> {
  const text = opts?.trusted ? rawText.trim() : prepareSpeechText(rawText);
  if (!text) throw new VoiceError('unavailable', 'texto vacío tras limpiar');

  if (isVoiceFake()) {
    fakeVoiceLog().push({ voiceId: voiceIdFor(character, opts?.gender, opts?.signer), chars: text.length });
    if (opts?.roomId) void recordVoiceSpend(opts.roomId, opts.kind ?? 'reply', text.length, voiceModel());
    return { audio: Buffer.alloc(2000, 0xff), seconds: 4, spokenChars: text.length };
  }

  let res: Response | undefined;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      res = await requestOnce(voiceIdFor(character, opts?.gender, opts?.signer), text);
    } catch (err) {
      if (attempt === 1) throw new VoiceError('unavailable', err instanceof Error ? err.message : 'red');
      continue;
    }
    if (res.ok) break;
    if (res.status === 401 || res.status === 402 || res.status === 429) throw new VoiceError('quota', String(res.status));
    if (res.status < 500 || attempt === 1) throw new VoiceError('unavailable', String(res.status));
    await new Promise((r) => setTimeout(r, 600));
  }
  if (!res?.ok) throw new VoiceError('unavailable');

  const audio = Buffer.from(await res.arrayBuffer());
  if (audio.length < 200) throw new VoiceError('unavailable', 'audio vacío');
  if (opts?.roomId) void recordVoiceSpend(opts.roomId, opts.kind ?? 'reply', text.length, voiceModel());
  return { audio, seconds: Math.max(1, Math.round(((audio.length * 8) / BITRATE) * 10) / 10), spokenChars: text.length };
}

/**
 * Primera frase del saludo con el nombre del niño ("¡Hola, Lucía!"). El resto del saludo está grabado
 * una sola vez por personaje en /public/voces/saludo/. El nombre se limpia: solo letras, espacios y guiones.
 */
export function greetingNameLine(character: CharacterId, childName: string): string | null {
  const name = childName.normalize('NFC').replace(/[^\p{L}\p{M}' -]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  if (!name) return null;
  if (character === 'papa_noel') return `[risas] ¡Jo, jo, jo! ¡Hola, ${name}!`;
  if (character === 'duende_chispa') return `[susurra] ¡Psss! ¡Hola, ${name}!`;
  return `¡Hola, ${name}!`;
}
