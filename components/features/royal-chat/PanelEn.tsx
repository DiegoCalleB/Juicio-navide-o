'use client';

import { useCallback, useRef, useState } from 'react';
import { compressToWebp, cropSquareWebp } from '@/lib/image';
import { fillChild, type CharacterProfile } from '@/lib/characters';
import type { RoomMessageDTO } from '@/lib/royal';
import { PhotoPicker } from './PhotoPicker';
import { RoyalAvatar } from './RoyalAvatar';
import { useRoomEvents } from './useRoomEvents';
import type { ApiResult } from './mapping';

const MAX_TEXT = 300;
const BOX = 'rounded-2xl border border-white/15 bg-white/[.04] p-3.5 text-[13px] leading-relaxed';

const fmt = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

/**
 * Panel de los padres en inglés (versión compacta): ver la conversación, contestar como el personaje con texto o fotos,
 * ideas de mensajes, foto de perfil del personaje y enlace del peque. Sin voces generadas con IA.
 */
export function PanelEn({ token, childLink, character, childName }: { token: string; childLink: string; character: CharacterProfile; childName: string }) {
  const [messages, setMessages] = useState<RoomMessageDTO[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const [childTyping, setChildTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [momentId, setMomentId] = useState(character.moments[0]?.id ?? '');
  const versionRef = useRef('');
  const typingTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    const res = await fetch(`/api/rooms/${token}/messages${versionRef.current ? `?v=${versionRef.current}` : ''}`, { cache: 'no-store' });
    const json = (await res.json()) as ApiResult<{ version: string; unchanged?: boolean; messages?: RoomMessageDTO[] }>;
    if (!json.ok || !json.data) return;
    versionRef.current = json.data.version;
    if (!json.data.unchanged && json.data.messages) setMessages(json.data.messages);
  }, [token]);

  const { connected } = useRoomEvents(token, {
    onRefresh: refresh,
    onTyping: () => {
      setChildTyping(true);
      clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => setChildTyping(false), 4000);
    },
  });

  const post = async (url: string, init: RequestInit, okText: string) => {
    setSending(true);
    setNote(null);
    try {
      const res = await fetch(url, init);
      const json = (await res.json()) as ApiResult<unknown>;
      if (!json.ok) throw new Error(json.error?.message ?? 'Something went wrong.');
      setNote({ tone: 'ok', text: okText });
      await refresh();
      return true;
    } catch {
      setNote({ tone: 'error', text: "That didn't go through. Please try again." });
      return false;
    } finally {
      setSending(false);
    }
  };

  const sendText = async () => {
    const text = draft.trim();
    if (!text || sending) return;
    const ok = await post(`/api/rooms/${token}/reply`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text.slice(0, MAX_TEXT), mode: 'text', delayMinutes: 0 }) }, `Sent as ${character.shortName}.`);
    if (ok) setDraft('');
  };

  const sendPhoto = async (file: File) => {
    try {
      const blob = await compressToWebp(file);
      const form = new FormData();
      form.set('image', blob, 'photo.webp');
      if (draft.trim()) form.set('caption', draft.trim().slice(0, 200));
      const ok = await post(`/api/rooms/${token}/photo`, { method: 'POST', body: form }, `Photo sent as ${character.shortName}.`);
      if (ok) setDraft('');
    } catch {
      setNote({ tone: 'error', text: "We couldn't read that photo. Please try another one." });
    }
  };

  const uploadAvatar = async (file: File | undefined) => {
    if (!file) return;
    try {
      const blob = await cropSquareWebp(file);
      const form = new FormData();
      form.set('image', blob, 'avatar.webp');
      if (await post(`/api/rooms/${token}/avatar`, { method: 'POST', body: form }, 'Profile photo updated.')) window.location.reload();
    } catch {
      setNote({ tone: 'error', text: "We couldn't read that photo. Please try another one." });
    }
  };

  const removeAvatar = async () => {
    if (await post(`/api/rooms/${token}/avatar`, { method: 'DELETE' }, 'Profile photo removed.')) window.location.reload();
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(childLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin permisos */
    }
  };

  const moment = character.moments.find((m) => m.id === momentId) ?? character.moments[0];

  return (
    <div className="fixed inset-0 z-40 flex justify-center bg-black lg:items-center lg:bg-[radial-gradient(ellipse_at_top,#12203a,#04070d)]">
      <div className="relative flex h-dvh w-full max-w-md flex-col bg-[#0a1220] text-[#e8f1ff] lg:h-[min(calc(100dvh-3rem),58rem)] lg:max-w-2xl lg:overflow-hidden lg:rounded-3xl lg:border lg:border-white/10">
        <header className="flex items-center gap-3 border-b border-[#5eead4]/20 bg-[#121d33] px-4 pb-2.5 pt-[max(0.7rem,env(safe-area-inset-top))]">
          <RoyalAvatar character={character} size={40} />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#5eead4]">Parents' panel · {childName} can't see this</p>
            <p className="truncate text-[15px] font-semibold">You reply as {character.shortName} to {childName}</p>
          </div>
          <span title={connected ? 'Live' : 'Reconnecting…'} role="status" aria-label={connected ? 'Live' : 'Reconnecting'} className={`size-2.5 shrink-0 rounded-full ${connected ? 'bg-[#7ee2a8]' : 'animate-pulse bg-[#5eead4]'}`} />
        </header>

        <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
          <div role="log" aria-label="Conversation" className="space-y-2">
            {messages.length === 0 && <p className="py-6 text-center text-[13.5px] opacity-60">Nothing here yet. Send the first hello below, as soon as {childName} opens their link.</p>}
            {messages.map((m) => {
              const mine = m.from === 'king';
              return (
                <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-[14px] ${mine ? 'bg-[#1d3a5c]' : 'bg-white/10'}`}>
                    {m.kind === 'photo' && m.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={m.imageUrl} alt="Photo in the chat" className="mb-1 max-h-60 rounded-xl" />
                    )}
                    {m.kind === 'video' && m.videoUrl && <video src={m.videoUrl} controls playsInline className="mb-1 max-h-60 rounded-xl" />}
                    {m.kind === 'voice' && <p className="italic opacity-70">Voice note</p>}
                    {m.text && <p>{m.text}</p>}
                    <p className="mt-0.5 text-right text-[10.5px] opacity-50">{m.pending ? 'scheduled' : fmt(m.at)}</p>
                  </div>
                </div>
              );
            })}
            {childTyping && <p className="text-[12.5px] italic opacity-60">{childName} is typing…</p>}
          </div>

          <section aria-label="Message ideas" className={BOX}>
            <p className="font-semibold text-[#5eead4]">Ideas for what to say</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {character.moments.map((m) => (
                <button key={m.id} type="button" onClick={() => setMomentId(m.id)} aria-pressed={momentId === m.id} className={`rounded-full px-3 py-1.5 text-[12.5px] font-bold ${momentId === m.id ? 'bg-[#5eead4] text-[#04302b]' : 'bg-white/10'}`}>
                  {m.label}
                </button>
              ))}
            </div>
            {moment?.tip && <p className="mt-2 text-[12px] opacity-65">{moment.tip}</p>}
            <ul className="mt-2 space-y-1.5">
              {moment?.replies.map((r) => (
                <li key={r}>
                  <button type="button" onClick={() => setDraft(fillChild(r, childName).slice(0, MAX_TEXT))} className="w-full rounded-xl bg-white/[.07] px-3 py-2 text-left text-[13px] active:scale-[0.99]">{fillChild(r, childName)}</button>
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="Link for your child" className={BOX}>
            <p className="font-semibold text-[#5eead4]">Link for {childName}'s phone</p>
            <p className="mt-1 opacity-70">Open it on the phone or tablet {childName} will use. Don't share this panel page: it's your secret.</p>
            <div className="mt-2.5 flex gap-2">
              <button type="button" onClick={copyLink} className="min-h-10 flex-1 rounded-xl bg-[#5eead4] px-3 font-bold text-[#04302b] active:scale-[0.98]">{copied ? 'Copied!' : 'Copy link'}</button>
              <a href={`https://wa.me/?text=${encodeURIComponent(`Open this link on ${childName}'s phone or tablet: ${childLink}`)}`} target="_blank" rel="noopener noreferrer" className="grid min-h-10 flex-1 place-items-center rounded-xl border border-[#5eead4]/40 px-3 font-bold text-[#5eead4] active:scale-[0.98]">Send on WhatsApp</a>
            </div>
          </section>

          <section aria-label="Profile photo" className={BOX}>
            <div className="flex items-center gap-3">
              <RoyalAvatar character={character} size={56} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#e8f1ff]">Profile photo in the chat</p>
                <p className="opacity-65">Use a photo of your own elf (or of whoever replies). {childName} will see it in the chat.</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={sending} className="rounded-full bg-[#5eead4] px-3 py-1.5 text-[12.5px] font-bold text-[#04302b] disabled:opacity-40">{character.photoUrl ? 'Change photo' : 'Upload photo'}</button>
                  {character.photoUrl && <button type="button" onClick={removeAvatar} disabled={sending} className="rounded-full border border-white/20 px-3 py-1.5 text-[12.5px] font-semibold disabled:opacity-40">Remove</button>}
                </div>
                <input ref={fileRef} type="file" accept="image/*" aria-label="Choose a profile photo" className="sr-only" onChange={(e) => { void uploadAvatar(e.target.files?.[0]); e.target.value = ''; }} />
              </div>
            </div>
          </section>
        </div>

        {note && <p role={note.tone === 'error' ? 'alert' : 'status'} className={`mx-3 mb-1 rounded-xl px-3 py-1.5 text-center text-[12.5px] ${note.tone === 'error' ? 'bg-[#ff8a8c]/15 text-[#ff8a8c]' : 'bg-[#5eead4]/15 text-[#5eead4]'}`}>{note.text}</p>}
        <form onSubmit={(e) => { e.preventDefault(); void sendText(); }} className="flex items-end gap-2 border-t border-white/10 bg-[#121d33] px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))] pt-2.5">
          <PhotoPicker onPick={(f) => void sendPhoto(f)} disabled={sending} label="Attach a photo" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-[#e8f1ff] disabled:opacity-50" />
          <label htmlFor="reply-en" className="sr-only">Your message as {character.shortName}</label>
          <textarea id="reply-en" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={MAX_TEXT} rows={2} placeholder={`Write as ${character.shortName}…`} className="min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-white/15 bg-[#0a1220] px-3 py-2 text-[15px] focus:border-[#5eead4] focus:outline-none" />
          <button type="submit" disabled={sending || !draft.trim()} className="min-h-11 rounded-xl bg-[#5eead4] px-4 font-bold text-[#04302b] disabled:opacity-40">Send</button>
        </form>
      </div>
    </div>
  );
}
