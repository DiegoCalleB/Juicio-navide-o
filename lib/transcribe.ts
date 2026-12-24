import 'server-only';
import { getElevenLabsKey } from '@/lib/env.server';

const TIMEOUT_MS = 25_000;

export type TranscribeFailure = 'quota' | 'unavailable';

export class TranscribeError extends Error {
  constructor(public readonly kind: TranscribeFailure, detail?: string) {
    super(detail ? `${kind}: ${detail}` : kind);
  }
}

/**
 * Transcribe un audio corto con ElevenLabs Scribe (mismo proveedor y clave que la voz de los
 * personajes). El audio se procesa al vuelo y NO se guarda en ningún sitio: ni en disco ni en
 * la base de datos; solo vuelve el texto.
 */
export async function transcribeSpeech(audio: Blob, filename: string): Promise<string> {
  const form = new FormData();
  form.set('file', audio, filename);
  form.set('model_id', 'scribe_v1');
  form.set('language_code', 'es');

  let res: Response;
  try {
    res = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
      method: 'POST',
      headers: { 'xi-api-key': getElevenLabsKey() },
      body: form,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: 'no-store',
    });
  } catch (err) {
    throw new TranscribeError('unavailable', err instanceof Error ? err.message : 'red');
  }
  if (!res.ok) {
    if (res.status === 401 || res.status === 402 || res.status === 429) throw new TranscribeError('quota', String(res.status));
    throw new TranscribeError('unavailable', String(res.status));
  }
  const data = (await res.json().catch(() => null)) as { text?: unknown } | null;
  const text = typeof data?.text === 'string' ? data.text : '';
  return text.replace(/\s+/g, ' ').trim();
}
