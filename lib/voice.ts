import 'server-only';
import type { CharacterId } from '@/lib/characters';
import { getElevenLabsKey } from '@/lib/env.server';
import { recordVoiceSpend, type SpendKind } from '@/lib/spend';

/**
 * Voces de la biblioteca de ElevenLabs. Se pueden cambiar SIN tocar código con
 * ELEVENLABS_VOICE_PAPA_NOEL, ELEVENLABS_VOICE_MELCHOR, ELEVENLABS_VOICE_GASPAR,
 * ELEVENLABS_VOICE_BALTASAR, ELEVENLABS_VOICE_RATON_PEREZ, ELEVENLABS_VOICE_DUENDE_CHISPA y
 * ELEVENLABS_VOICE_TOOTH_FAIRY (el valor es el voice_id).
 */
/**
 * REGLA DEL PROYECTO: solo voces en castellano de España. Nunca acento latinoamericano.
 * (El Abuelo Charlie y Lulu se descartaron por eso.)
 * Excepción: la Tooth Fairy habla en inglés, que es su idioma (ver VOICE_LANGUAGE).
 */
const DEFAULT_VOICE_IDS: Record<CharacterId, string> = {
  papa_noel: 'EGuq18jUC3ilTnuBn2wj', // Ezequiel – castellano, sabio y mágico, con ronquera suave (elegido el 15-nov)
  melchor: 'QtPMrakdgePQIUwOX7Ut', // Arconte – castellano, grave y elegante (elegido el 15-nov)
  gaspar: 'DDpfIxnPLRqm8Yhvf5Ou', // «Linea Magica - Rey Gaspar»: diseñada a medida, cálida y bondadosa (15-nov)
  reyes_magos: 'QtPMrakdgePQIUwOX7Ut', // provisional (voz de Melchor): una sola voz para los tres; hay que decidir si se mezclan
  baltasar: 'LdvLRu0MKMGFvQ4uNHdR', // «Linea Magica - Rey Baltasar»: diseñada a medida, muy grave y aterciopelada (15-nov)
  duende_chispa: 'GaI7phBFmsSUxElvPx8l', // «Linea Magica - Elfo Chispa»: diseñada a medida, muy aguda y traviesa (15-nov)
  olentzero: 'auDDPsWoxtRXJEZQubmO', // «Linea Magica - Olentzero»: diseñada a medida, abuelo carbonero grave y pausado (2-dic); solo suena en castellano
  tio_nadal: 'zzjcgdrd0P9BntWHmnjl', // «Linea Magica - Tió de Nadal»: su voz propia en catalán (elegida el 24-dic); solo suena en castellano
  apalpador: 'bMo6WuDxu4D3fT4cjxqr', // «Linea Magica - Apalpador»: voz gallega grave (elegida el 24-dic); solo suena en castellano
  raton_perez: '2iFA85v46XiGllPaN1zF', // «Linea Magica - Ratoncito Pérez»: voz aguda diseñada a medida (elegida el 24-dic)
  befana: 'EGuq18jUC3ilTnuBn2wj', // provisional (voz de Papá Noel): sin mensajes de voz en italiano; hay que elegir una propia
  tooth_fairy: 'XoCXkGhESdrCEEK4uJOV', // Laura – Scottish Children's Storyteller: cuentacuentos infantil en inglés (elegida el 2-ene)
  san_nicolas: 'EGuq18jUC3ilTnuBn2wj', // provisional (voz de Papá Noel): sin mensajes de voz en francés; hay que elegir una propia
};

/**
 * Idioma de síntesis por personaje. Por defecto, castellano ('es'); la Tooth Fairy
 * habla en inglés ('en'): es su idioma y su voz (Laura) es una voz inglesa.
 * Los demás personajes quedan exactamente como estaban.
 */
const VOICE_LANGUAGE: Partial<Record<CharacterId, string>> = {
  tooth_fairy: 'en',
};

export function voiceLanguageFor(character: CharacterId): string {
  return VOICE_LANGUAGE[character] ?? 'es';
}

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

export function voiceIdFor(character: CharacterId, gender?: string | null): string {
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

async function requestOnce(voiceId: string, text: string, languageCode: string): Promise<Response> {
  const model = voiceModel();
  // eleven_v3 solo admite estabilidad 0 / 0,5 / 1 y no usa style ni speaker_boost: se dejan sus valores por defecto.
  const settings = model.startsWith('eleven_v3') ? undefined : { stability: 0.5, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true };
  return fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': getElevenLabsKey(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: model, language_code: languageCode, ...(settings ? { voice_settings: settings } : {}) }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: 'no-store',
  });
}

/** Sintetiza la voz del personaje. Un reintento ante errores transitorios. */
export async function synthesizeKingVoice(
  character: CharacterId,
  rawText: string,
  /** Texto propio con etiquetas de emoción ([risas], [susurra]…): no se limpia. Solo para frases internas, nunca texto de usuarios. */
  opts?: { trusted?: boolean; gender?: string | null; /** Portal al que se apunta el gasto. */ roomId?: string; kind?: SpendKind },
): Promise<{ audio: Buffer; seconds: number; spokenChars: number }> {
  const text = opts?.trusted ? rawText.trim() : prepareSpeechText(rawText);
  if (!text) throw new VoiceError('unavailable', 'texto vacío tras limpiar');

  let res: Response | undefined;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      res = await requestOnce(voiceIdFor(character, opts?.gender), text, voiceLanguageFor(character));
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
 * Quita las etiquetas ID3 de un MP3 (la v2 al principio, con su tamaño en el
 * encabezado; la v1, 128 bytes al final) y deja solo los marcos de audio.
 */
function stripId3(buf: Buffer): Buffer {
  let out = buf;
  if (out.length > 10 && out.subarray(0, 3).toString('latin1') === 'ID3') {
    const size = (((out[6] ?? 0) & 0x7f) << 21) | (((out[7] ?? 0) & 0x7f) << 14) | (((out[8] ?? 0) & 0x7f) << 7) | ((out[9] ?? 0) & 0x7f);
    const footer = ((out[5] ?? 0) & 0x10) !== 0 ? 10 : 0;
    out = out.subarray(Math.min(out.length, 10 + size + footer));
  }
  if (out.length > 128 && out.subarray(out.length - 128, out.length - 125).toString('latin1') === 'TAG') {
    out = out.subarray(0, out.length - 128);
  }
  return out;
}

/**
 * Une varios MP3 de la misma codificación (los de ElevenLabs son CBR a
 * 44,1 kHz/64 kbps: cada marco es independiente) en un solo audio, en orden.
 * Sirve para coser las frases de varias voces en UNA nota (las respuestas a
 * tres voces de la demo): sin etiquetas ID3 en mitad del audio, los
 * reproductores lo leen como un único MP3 seguido. La duración total es la
 * suma de las duraciones, como calcula el llamante.
 */
export function joinMp3Segments(segments: readonly Buffer[]): Buffer {
  return Buffer.concat(segments.map(stripId3));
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
  if (character === 'tooth_fairy') return `Hello, ${name}!`;
  return `¡Hola, ${name}!`;
}
