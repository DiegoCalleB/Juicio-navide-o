import type { CharacterProfile } from '@/lib/characters';
import type { Signer } from '@/lib/kings';

export type Sender = 'king' | 'child' | 'system';
export type Character = CharacterProfile;

interface BaseMessage {
  id: string;
  from: Sender;
  /** Quién firma (portales de Reyes). */
  signer?: Signer;
  time: string;
}

export type ChatMessage =
  | (BaseMessage & { kind: 'text'; text: string; effect?: 'surprise' })
  | (BaseMessage & { kind: 'voice'; duration: number; seed: number; src?: string })
  | (BaseMessage & { kind: 'photo'; caption: string; /** URL real; sin ella se muestra la ilustración de la demo. */ src?: string })
  | (BaseMessage & { kind: 'video'; caption: string; src: string });
