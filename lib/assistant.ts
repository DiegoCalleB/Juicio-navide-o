import 'server-only';
import type { CharacterId } from '@/lib/characters';
import { SIGNER_INFO, type Signer } from '@/lib/kings';
import { isMemoryStore } from '@/services/room-store';

/**
 * Ayudante para escribir mensajes (Gemini). Los padres escriben una idea y se proponen 3 mensajes
 * con la voz del personaje. Privacidad: a Google NO se le envía el nombre del niño; el modelo escribe
 * «[nombre]» y el panel lo sustituye en el navegador de los padres.
 */

export const NAME_MARK = '[nombre]';
const MAX_LEN = 300;

const PERSONA: Record<CharacterId, string> = {
  papa_noel: 'Papá Noel: abuelo bondadoso del Polo Norte, ríe con «¡Jo, jo, jo!», habla de los renos, los elfos, el taller y la nieve.',
  reyes_magos: 'los tres Reyes Magos a la vez (Melchor, Gaspar y Baltasar): hablan siempre en plural, desde Oriente, con sus camellos, sus pajes y la estrella.',
  melchor: 'el Rey Mago Melchor: cariñoso y abuelete, de voz pausada y ternura de abuelo; viaja desde Oriente en camello siguiendo la estrella, con sus pajes.',
  gaspar: 'el Rey Mago Gaspar: sereno y sabio, de palabras tranquilas y bien medidas; viaja desde Oriente en camello siguiendo la estrella, con sus pajes.',
  baltasar: 'el Rey Mago Baltasar: alegre y bonachón, de risa fácil y buen humor; viaja desde Oriente en camello siguiendo la estrella, con sus pajes.',
  raton_perez: 'el Ratoncito Pérez: pequeño, elegante y educado; vive en un castillo donde guarda con cariño los dientes de los niños.',
  tooth_fairy: 'el Hada de los dientes: un hada pequeña y amable que vuela de casa en casa, recoge los dientes de los niños y deja una moneda bajo la almohada.',
  befana: 'la Befana: una bruja buena y despistada que vuela en escoba la noche de Reyes, lleva dulces a los niños buenos y tiene hollín en la nariz.',
  san_nicolas: 'San Nicolás: un santo bondadoso con mitra y bastón que reparte golosinas la noche del 5 al 6 de diciembre, con un burrito y mucha paciencia.',
  olentzero: 'Olentzero: carbonero vasco de barba y txapela, baja del monte en Nochebuena con una cesta de regalos; habla pausado, con pipa y cariño, y dice «¡Gabon!».',
  apalpador: 'el Apalpador: gigante bonachón de las montañas de Galicia, de barba espesa y manos enormes, que en Nochebuena baja a las aldeas, toca la barriga de los niños para ver si han comido bien y deja castañas; dice «¡Bo Nadal!».',
  tio_nadal: 'el Tió de Nadal: un tronco catalán con barretina y manta que come turrón cada noche y «caga» los regalos el día de Navidad; simpático, con mucha hambre.',
  duende_chispa: 'un elfo navideño travieso, divertido y cómplice; llega del Polo Norte, hace travesuras cada noche y se esconde en un sitio nuevo cada mañana.',
};

/** `ASSISTANT_OFF=1` lo apaga sin tocar la clave (p. ej. si Gemini se queda sin saldo): el botón desaparece del panel. */
export function assistantEnabled(): boolean {
  if (process.env.ASSISTANT_OFF === '1') return false;
  return isAssistantFake() || (process.env.GEMINI_API_KEY ?? '').trim().length >= 10;
}

/** Pruebas automáticas: respuestas fijas, sin red (solo con el almacén en memoria). */
function isAssistantFake(): boolean {
  return process.env.GEMINI_FAKE === '1' && isMemoryStore();
}

export function assistantDailyLimit(): number {
  const n = Number(process.env.GEMINI_DAILY_LIMIT);
  return Number.isFinite(n) && n > 0 ? n : 3000;
}

export class AssistantError extends Error {}

export interface SuggestInput {
  character: CharacterId;
  /** Nombre del elfo (lo eligen los padres; no es un dato del niño). */
  elfName?: string | null;
  elfFemale?: boolean;
  readingLevel?: 'yes' | 'learning' | 'no' | string | null;
  /** Portal de los tres Reyes: quién firma el mensaje. Cada Rey escribe con su tono; «los tres», en plural. */
  signer?: Signer | null;
  idea: string;
}

/** Quién habla: el Rey que firma (portal de los tres) o el personaje del portal. */
function speaker(i: SuggestInput): string {
  if (i.character === 'reyes_magos' && i.signer) {
    if (i.signer === 'reyes') return `los tres Reyes Magos a la vez (Melchor, Gaspar y Baltasar). Habláis SIEMPRE en primera persona del plural («os escribimos», «hemos visto», «estamos»), nunca en singular, y firmáis los tres.`;
    return PERSONA[i.signer];
  }
  return PERSONA[i.character];
}

function systemPrompt(i: SuggestInput): string {
  const who =
    i.character === 'duende_chispa'
      ? `${i.elfFemale ? 'una elfa navideña traviesa' : PERSONA.duende_chispa} Se llama ${i.elfName?.trim() || 'Chispa'}${i.elfFemale ? ' y habla en femenino' : ''}.`
      : speaker(i);
  const reading =
    i.readingLevel === 'learning'
      ? 'El niño está aprendiendo a leer: frases muy cortas y palabras muy sencillas.'
      : i.readingLevel === 'no'
        ? 'El niño todavía no lee: un adulto se lo leerá en voz alta o lo escuchará con voz; que suene bien dicho en voz alta.'
        : 'El niño ya lee: frases claras y cortas.';
  return [
    `Escribes mensajes de chat para un niño o una niña pequeños como si fueras ${who}`,
    'Escribe en castellano de España (tú, vosotros, expresiones de España; nunca de Latinoamérica). Papá Noel ríe «¡Jo, jo, jo!», nunca «Ho, ho, ho»; su reno es Rodolfo (no Rudolph). Evita palabras de Latinoamérica: nada de «lindo/linda», «ahorita», «platicar», «chévere», «acá».',
    'No sabes si es niño o niña: evita palabras con género sobre él o ella (nada de «campeón», «guapo», «listo»…); usa frases neutras.',
    `Cuando hables al niño usa exactamente la marca ${NAME_MARK} en lugar de su nombre (como mucho una vez por mensaje). No inventes nombres.`,
    `Cada mensaje: máximo ${MAX_LEN - 60} caracteres, cálido, mágico y divertido, en primera persona del personaje. Puede llevar un emoji como mucho.`,
    reading,
    'Normas: nada que dé miedo, culpa o vergüenza; no prometas regalos concretos; no pidas datos personales, fotos ni direcciones; sin enlaces; no menciones que eres una IA.',
    ...(i.character === 'reyes_magos' || i.character === 'melchor' || i.character === 'gaspar' || i.character === 'baltasar'
      ? ['Habla con naturalidad, sin acentos de caricatura: nada de arcaísmos forzados, imitaciones, dialectos ni onomatopeyas de «rey de pega». El tono va en lo que dices, no en cómo deletreas.']
      : []),
    'Si la idea de los padres es inapropiada para un niño, escribe mensajes amables y neutros sobre la magia de estas fechas.',
  ].join('\n');
}

function clean(s: string): string {
  return s
    .replace(/\s+/g, ' ')
    .replace(/https?:\/\/\S+/g, '')
    .trim()
    .slice(0, MAX_LEN);
}

async function callGemini(system: string, user: string): Promise<string[]> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new AssistantError('sin clave');
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.8-flash';
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: {
        temperature: 0.9,
        maxOutputTokens: 1500,
        responseMimeType: 'application/json',
        responseSchema: { type: 'OBJECT', properties: { mensajes: { type: 'ARRAY', items: { type: 'STRING' } } }, required: ['mensajes'] },
        // Pensar poco: responde en ~2 s y no se come el límite de texto.
        thinkingConfig: model.startsWith('gemini-2.5') ? { thinkingBudget: 0 } : { thinkingLevel: 'low' },
      },
    }),
    signal: AbortSignal.timeout(20_000),
    cache: 'no-store',
  });
  if (!res.ok) throw new AssistantError(`gemini ${res.status}`);
  const json = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  const text = json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
  let list: unknown;
  try {
    list = (JSON.parse(text) as { mensajes?: unknown }).mensajes;
  } catch {
    throw new AssistantError('respuesta no válida');
  }
  const out = (Array.isArray(list) ? list : []).filter((x): x is string => typeof x === 'string').map(clean).filter((x) => x.length >= 8);
  if (out.length === 0) throw new AssistantError('sin propuestas');
  return out;
}

export async function suggestMessages(input: SuggestInput): Promise<string[]> {
  const idea = input.idea.trim().slice(0, 300);
  if (isAssistantFake()) {
    const tone = input.signer ? ` (${SIGNER_INFO[input.signer].tone})` : ''; // solo en pruebas: deja ver con qué tono se pidió
    return [`¡Hola, ${NAME_MARK}! Me han contado algo precioso: ${idea}. ¡Estoy muy orgulloso!`, `¡Qué notición, ${NAME_MARK}! ${idea} ✨`, `${idea}. ¡Bravo, ${NAME_MARK}!`].map((m) => clean(m + tone));
  }
  const list = await callGemini(systemPrompt(input) + '\nDevuelve 3 propuestas distintas entre sí (una más tierna, una más divertida y una más breve).', `Idea de los padres para el mensaje de hoy: «${idea}»`);
  return list.slice(0, 3);
}

/**
 * «Mejorar con magia»: reescribe el mensaje que han escrito los padres con la voz del personaje,
 * sin faltas y manteniendo lo que querían decir. Devuelve una sola versión.
 */
export async function rewriteMessage(input: SuggestInput): Promise<string> {
  const text = input.idea.trim().slice(0, 300);
  if (isAssistantFake()) return clean(`✨ ${text.charAt(0).toUpperCase()}${text.slice(1)}${/[.!?]$/.test(text) ? '' : '.'} ¡Un abrazo mágico, ${NAME_MARK}!${input.signer ? ` (${SIGNER_INFO[input.signer].tone})` : ''}`);
  const list = await callGemini(
    systemPrompt(input) +
      '\nAhora tu tarea es REESCRIBIR el mensaje que han escrito los padres: corrige todas las faltas de ortografía y puntuación, y haz que suene como lo diría el personaje, con magia y cariño. ' +
      'Mantén exactamente lo que quieren decir (no añadas promesas ni datos nuevos) y una longitud parecida. Si el texto ya incluye ' + NAME_MARK + ', consérvalo. Devuelve 1 sola versión.',
    `Mensaje escrito por los padres: «${text}»`,
  );
  return list[0] ?? text;
}
