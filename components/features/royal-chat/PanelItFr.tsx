'use client';

import { useCallback, useRef, useState } from 'react';
import { compressToWebp, cropSquareWebp } from '@/lib/image';
import { removeRoom } from '@/lib/myRooms';
import { fillChild, type CharacterProfile } from '@/lib/characters';
import type { RoomMessageDTO } from '@/lib/royal';
import { PhotoPicker } from './PhotoPicker';
import { RoyalAvatar } from './RoyalAvatar';
import { useRoomEvents } from './useRoomEvents';
import type { ApiResult } from './mapping';

type Lang = 'it' | 'fr';

const MAX_TEXT = 300;
const BOX = 'rounded-2xl border border-white/15 bg-white/[.04] p-3.5 text-[13px] leading-relaxed';

interface Copy {
  locale: string;
  home: string;
  genericErr: string;
  failed: string;
  sentAs: (who: string) => string;
  scheduled: string;
  photoSent: (who: string) => string;
  videoSent: (who: string) => string;
  photoErr: string;
  updated: string;
  cancelledScheduled: string;
  deleted: string;
  saved: string;
  portalDeleted: string;
  avatarUpdated: string;
  avatarRemoved: string;
  panelTag: (child: string) => string;
  asWho: (who: string, child: string) => string;
  live: string;
  reconnecting: string;
  conversation: string;
  empty: (child: string) => string;
  photoAlt: string;
  voiceNote: string;
  scheduledTag: string;
  edit: string;
  remove: string;
  cancel: string;
  typing: (child: string) => string;
  ideasTitle: string;
  linkTitle: (child: string) => string;
  linkBody: (child: string) => string;
  copyLink: string;
  copied: string;
  waMsg: (child: string, link: string) => string;
  sendWa: string;
  profileTitle: string;
  profileBody: (child: string) => string;
  upload: string;
  change: string;
  removeBtn: string;
  chooseAvatar: string;
  editPortal: string;
  nameLabel: string;
  elfLabel: string;
  saveChanges: string;
  deleteTitle: string;
  deleteBody: string;
  confirmAria: string;
  confirm: (child: string) => string;
  yesDelete: string;
  no: string;
  deleteBtn: string;
  editMsgAria: string;
  editMsgTitle: string;
  save: string;
  send: string;
  whenAria: string;
  now: string;
  in2: string;
  in10: string;
  in30: string;
  later: string;
  deliveryAria: string;
  surprise: string;
  video: string;
  chooseVideo: string;
  attach: string;
  replyLabel: (who: string) => string;
  placeholder: (who: string) => string;
}

const COPY: Record<Lang, Copy> = {
  it: {
    locale: 'it-IT',
    home: '/it',
    genericErr: 'Qualcosa è andato storto.',
    failed: 'Non è andata a buon fine. Riprovi.',
    sentAs: (w) => `Inviato come ${w}.`,
    scheduled: 'Programmato.',
    photoSent: (w) => `Foto inviata come ${w}.`,
    videoSent: (w) => `Video inviato come ${w}.`,
    photoErr: 'Non siamo riusciti a leggere quella foto. Ne provi un’altra.',
    updated: 'Messaggio aggiornato.',
    cancelledScheduled: 'Messaggio programmato annullato.',
    deleted: 'Messaggio eliminato.',
    saved: 'Salvato.',
    portalDeleted: 'Eliminato.',
    avatarUpdated: 'Foto del profilo aggiornata.',
    avatarRemoved: 'Foto del profilo rimossa.',
    panelTag: (c) => `Pannello dei genitori · ${c} non può vederlo`,
    asWho: (w, c) => `Lei risponde come ${w} a ${c}`,
    live: 'In linea',
    reconnecting: 'Riconnessione…',
    conversation: 'Conversazione',
    empty: (c) => `Ancora niente qui. Invii il primo saluto qui sotto, appena ${c} apre il suo link.`,
    photoAlt: 'Foto nella chat',
    voiceNote: 'Nota vocale',
    scheduledTag: 'programmato',
    edit: 'Modifica',
    remove: 'Elimina',
    cancel: 'Annulla',
    typing: (c) => `${c} sta scrivendo…`,
    ideasTitle: 'Idee su cosa scrivere',
    linkTitle: (c) => `Link per il telefono di ${c}`,
    linkBody: (c) => `Lo apra sul telefono o sul tablet che userà ${c}. Non condivida questa pagina del pannello: è il suo segreto.`,
    copyLink: 'Copia il link',
    copied: 'Copiato!',
    waMsg: (c, l) => `Apra questo link sul telefono o sul tablet di ${c}: ${l}`,
    sendWa: 'Invia su WhatsApp',
    profileTitle: 'Foto del profilo nella chat',
    profileBody: (c) => `Usi una foto del suo elfo (o di chi risponde). ${c} la vedrà nella chat.`,
    upload: 'Carica foto',
    change: 'Cambia foto',
    removeBtn: 'Rimuovi',
    chooseAvatar: 'Scegli una foto del profilo',
    editPortal: 'Modifica il portale',
    nameLabel: 'Il nome di suo figlio o di sua figlia',
    elfLabel: 'Il nome del suo elfo',
    saveChanges: 'Salva le modifiche',
    deleteTitle: 'Elimina il portale',
    deleteBody: 'Elimina tutti i messaggi, le foto e i file, su entrambi i telefoni. Non si può annullare.',
    confirmAria: 'Conferma l’eliminazione del portale',
    confirm: (c) => `Eliminare definitivamente il portale di ${c}?`,
    yesDelete: 'Sì, elimina',
    no: 'No',
    deleteBtn: 'Elimina questo portale',
    editMsgAria: 'Modifica il messaggio',
    editMsgTitle: 'Modifichi questo messaggio',
    save: 'Salva',
    send: 'Invia',
    whenAria: 'Quando inviare',
    now: 'subito',
    in2: 'tra 2 minuti',
    in10: 'tra 10 minuti',
    in30: 'tra 30 minuti',
    later: 'a un orario preciso…',
    deliveryAria: 'Orario di consegna',
    surprise: '🎁 Schermata a sorpresa',
    video: '🎬 Video',
    chooseVideo: 'Scegli un video',
    attach: 'Allega una foto',
    replyLabel: (w) => `Il suo messaggio come ${w}`,
    placeholder: (w) => `Scriva come ${w}…`,
  },
  fr: {
    locale: 'fr-FR',
    home: '/fr',
    genericErr: 'Une erreur est survenue.',
    failed: 'Cela n’a pas fonctionné. Veuillez réessayer.',
    sentAs: (w) => `Envoyé en tant que ${w}.`,
    scheduled: 'Programmé.',
    photoSent: (w) => `Photo envoyée en tant que ${w}.`,
    videoSent: (w) => `Vidéo envoyée en tant que ${w}.`,
    photoErr: 'Impossible de lire cette photo. Essayez-en une autre.',
    updated: 'Message mis à jour.',
    cancelledScheduled: 'Message programmé annulé.',
    deleted: 'Message supprimé.',
    saved: 'Enregistré.',
    portalDeleted: 'Supprimé.',
    avatarUpdated: 'Photo de profil mise à jour.',
    avatarRemoved: 'Photo de profil supprimée.',
    panelTag: (c) => `Espace parents · ${c} ne peut pas le voir`,
    asWho: (w, c) => `Vous répondez en tant que ${w} à ${c}`,
    live: 'En direct',
    reconnecting: 'Reconnexion…',
    conversation: 'Conversation',
    empty: (c) => `Rien ici pour l’instant. Envoyez le premier bonjour ci-dessous, dès que ${c} ouvre son lien.`,
    photoAlt: 'Photo dans la discussion',
    voiceNote: 'Note vocale',
    scheduledTag: 'programmé',
    edit: 'Modifier',
    remove: 'Supprimer',
    cancel: 'Annuler',
    typing: (c) => `${c} écrit…`,
    ideasTitle: 'Idées de messages',
    linkTitle: (c) => `Lien pour le téléphone de ${c}`,
    linkBody: (c) => `Ouvrez-le sur le téléphone ou la tablette que ${c} utilisera. Ne partagez pas cette page d’espace parents : c’est votre secret.`,
    copyLink: 'Copier le lien',
    copied: 'Copié !',
    waMsg: (c, l) => `Ouvrez ce lien sur le téléphone ou la tablette de ${c} : ${l}`,
    sendWa: 'Envoyer sur WhatsApp',
    profileTitle: 'Photo de profil dans la discussion',
    profileBody: (c) => `Utilisez une photo de votre lutin (ou de la personne qui répond). ${c} la verra dans la discussion.`,
    upload: 'Téléverser une photo',
    change: 'Changer la photo',
    removeBtn: 'Supprimer',
    chooseAvatar: 'Choisir une photo de profil',
    editPortal: 'Modifier le portail',
    nameLabel: 'Le prénom de votre enfant',
    elfLabel: 'Le nom de votre lutin',
    saveChanges: 'Enregistrer les modifications',
    deleteTitle: 'Supprimer le portail',
    deleteBody: 'Cela supprime tous les messages, photos et fichiers, sur les deux téléphones. Cette action est irréversible.',
    confirmAria: 'Confirmer la suppression du portail',
    confirm: (c) => `Supprimer définitivement le portail de ${c} ?`,
    yesDelete: 'Oui, supprimer',
    no: 'Non',
    deleteBtn: 'Supprimer ce portail',
    editMsgAria: 'Modifier le message',
    editMsgTitle: 'Modifiez ce message',
    save: 'Enregistrer',
    send: 'Envoyer',
    whenAria: 'Quand envoyer',
    now: 'maintenant',
    in2: 'dans 2 minutes',
    in10: 'dans 10 minutes',
    in30: 'dans 30 minutes',
    later: 'à une heure précise…',
    deliveryAria: 'Heure de livraison',
    surprise: '🎁 Écran surprise',
    video: '🎬 Vidéo',
    chooseVideo: 'Choisir une vidéo',
    attach: 'Joindre une photo',
    replyLabel: (w) => `Votre message en tant que ${w}`,
    placeholder: (w) => `Écrivez en tant que ${w}…`,
  },
};

/**
 * Panel de los padres en italiano o francés (versión compacta, copia de PanelEn con sus propios textos): ver la conversación,
 * contestar como el personaje con texto, fotos o vídeo, ideas de mensajes, enlace del peque, foto de perfil, editar y borrar.
 * Sin voces. Pendiente en estos idiomas: bloqueo con PIN, programar mensajes con antelación e ideas de travesuras.
 */
export function PanelItFr({ lang, token, childLink, character, childName, characterAlias = null }: { lang: Lang; token: string; childLink: string; character: CharacterProfile; childName: string; characterAlias?: string | null }) {
  const T = COPY[lang];
  const fmt = (iso: string) => new Date(iso).toLocaleTimeString(T.locale, { hour: '2-digit', minute: '2-digit' });
  const [messages, setMessages] = useState<RoomMessageDTO[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const [childTyping, setChildTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [momentId, setMomentId] = useState(character.moments[0]?.id ?? '');
  const [delay, setDelay] = useState<0 | 2 | 10 | 30>(0);
  const [when, setWhen] = useState('');
  const [surprise, setSurprise] = useState(false);
  const [editing, setEditing] = useState<{ id: string; text: string } | null>(null);
  const [name, setName] = useState(childName);
  const [alias, setAlias] = useState(characterAlias ?? '');
  const [askDelete, setAskDelete] = useState(false);
  const videoRef = useRef<HTMLInputElement>(null);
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
      if (!json.ok) throw new Error(json.error?.message ?? T.genericErr);
      setNote({ tone: 'ok', text: okText });
      await refresh();
      return true;
    } catch {
      setNote({ tone: 'error', text: T.failed });
      return false;
    } finally {
      setSending(false);
    }
  };

  const sendText = async () => {
    const text = draft.trim();
    if (!text || sending) return;
    const ok = await post(`/api/rooms/${token}/reply`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: text.slice(0, MAX_TEXT), mode: 'text', delayMinutes: when ? 0 : delay, ...(when ? { scheduledAt: new Date(when).toISOString() } : {}), ...(surprise ? { surprise: true } : {}) }) }, when || delay ? T.scheduled : T.sentAs(character.shortName));
    if (ok) {
      setDraft('');
      setWhen('');
      setDelay(0);
      setSurprise(false);
    }
  };

  const sendPhoto = async (file: File) => {
    try {
      const blob = await compressToWebp(file);
      const form = new FormData();
      form.set('image', blob, 'photo.webp');
      if (draft.trim()) form.set('caption', draft.trim().slice(0, 200));
      const ok = await post(`/api/rooms/${token}/photo`, { method: 'POST', body: form }, T.photoSent(character.shortName));
      if (ok) setDraft('');
    } catch {
      setNote({ tone: 'error', text: T.photoErr });
    }
  };

  const sendVideo = async (file: File) => {
    const form = new FormData();
    form.set('video', file, file.name || 'video.mp4');
    if (draft.trim()) form.set('caption', draft.trim().slice(0, 200));
    if (delay && !when) form.set('delayMinutes', String(delay));
    if (when) form.set('scheduledAt', new Date(when).toISOString());
    const ok = await post(`/api/rooms/${token}/video`, { method: 'POST', body: form }, T.videoSent(character.shortName));
    if (ok) {
      setDraft('');
      setWhen('');
      setDelay(0);
    }
  };

  const saveEdit = async () => {
    if (!editing) return;
    if (await post(`/api/rooms/${token}/message/${editing.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: editing.text }) }, T.updated)) setEditing(null);
  };
  const deleteMessage = (m: RoomMessageDTO) =>
    post(`/api/rooms/${token}/${m.pending ? 'pending' : 'erase'}/${m.id}`, { method: 'DELETE' }, m.pending ? T.cancelledScheduled : T.deleted);

  const saveSettings = async () => {
    const body: Record<string, string> = {};
    if (name.trim() && name.trim() !== childName) body.childName = name.trim();
    if (character.group === 'duende' && alias.trim() !== (characterAlias ?? '') && alias.trim()) body.characterAlias = alias.trim();
    if (Object.keys(body).length === 0) return;
    if (await post(`/api/rooms/${token}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }, T.saved)) window.location.reload();
  };
  const erasePortal = async () => {
    if (await post(`/api/rooms/${token}`, { method: 'DELETE' }, T.portalDeleted)) {
      removeRoom(`/paje/${token}`);
      window.location.href = T.home;
    }
  };

  const uploadAvatar = async (file: File | undefined) => {
    if (!file) return;
    try {
      const blob = await cropSquareWebp(file);
      const form = new FormData();
      form.set('image', blob, 'avatar.webp');
      if (await post(`/api/rooms/${token}/avatar`, { method: 'POST', body: form }, T.avatarUpdated)) window.location.reload();
    } catch {
      setNote({ tone: 'error', text: T.photoErr });
    }
  };

  const removeAvatar = async () => {
    if (await post(`/api/rooms/${token}/avatar`, { method: 'DELETE' }, T.avatarRemoved)) window.location.reload();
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
    <div lang={lang} className="fixed inset-0 z-40 flex justify-center bg-black lg:items-center lg:bg-[radial-gradient(ellipse_at_top,#12203a,#04070d)]">
      <div className="relative flex h-dvh w-full max-w-md flex-col bg-[#0a1220] text-[#e8f1ff] lg:h-[min(calc(100dvh-3rem),58rem)] lg:max-w-2xl lg:overflow-hidden lg:rounded-3xl lg:border lg:border-white/10">
        <header className="flex items-center gap-3 border-b border-[#5eead4]/20 bg-[#121d33] px-4 pb-2.5 pt-[max(0.7rem,env(safe-area-inset-top))]">
          <RoyalAvatar character={character} size={40} />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#5eead4]">{T.panelTag(childName)}</p>
            <p className="truncate text-[15px] font-semibold">{T.asWho(character.shortName, childName)}</p>
          </div>
          <span title={connected ? T.live : T.reconnecting} role="status" aria-label={connected ? T.live : T.reconnecting} className={`size-2.5 shrink-0 rounded-full ${connected ? 'bg-[#7ee2a8]' : 'animate-pulse bg-[#5eead4]'}`} />
        </header>

        <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
          <div role="log" aria-label={T.conversation} className="space-y-2">
            {messages.length === 0 && <p className="py-6 text-center text-[13.5px] opacity-60">{T.empty(childName)}</p>}
            {messages.map((m) => {
              const mine = m.from === 'king';
              return (
                <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-[14px] ${mine ? 'bg-[#1d3a5c]' : 'bg-white/10'}`}>
                    {m.kind === 'photo' && m.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={m.imageUrl} alt={T.photoAlt} className="mb-1 max-h-60 rounded-xl" />
                    )}
                    {m.kind === 'video' && m.videoUrl && <video src={m.videoUrl} controls playsInline className="mb-1 max-h-60 rounded-xl" />}
                    {m.kind === 'voice' && <p className="italic opacity-70">{T.voiceNote}</p>}
                    {m.text && <p>{m.text}</p>}
                    <p className="mt-0.5 text-right text-[10.5px] opacity-50">{m.pending ? T.scheduledTag : fmt(m.at)}</p>
                    {mine && (
                      <div className="mt-1 flex justify-end gap-3 text-[11.5px] opacity-70">
                        {m.kind !== 'voice' && !m.pending && <button type="button" onClick={() => setEditing({ id: m.id, text: m.text ?? '' })} className="underline underline-offset-2">{T.edit}</button>}
                        <button type="button" onClick={() => void deleteMessage(m)} className="underline underline-offset-2">{m.pending ? T.cancel : T.remove}</button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {childTyping && <p className="text-[12.5px] italic opacity-60">{T.typing(childName)}</p>}
          </div>

          <section aria-label={T.ideasTitle} className={BOX}>
            <p className="font-semibold text-[#5eead4]">{T.ideasTitle}</p>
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

          <section aria-label={T.linkTitle(childName)} className={BOX}>
            <p className="font-semibold text-[#5eead4]">{T.linkTitle(childName)}</p>
            <p className="mt-1 opacity-70">{T.linkBody(childName)}</p>
            <div className="mt-2.5 flex gap-2">
              <button type="button" onClick={copyLink} className="min-h-10 flex-1 rounded-xl bg-[#5eead4] px-3 font-bold text-[#04302b] active:scale-[0.98]">{copied ? T.copied : T.copyLink}</button>
              <a href={`https://wa.me/?text=${encodeURIComponent(T.waMsg(childName, childLink))}`} target="_blank" rel="noopener noreferrer" className="grid min-h-10 flex-1 place-items-center rounded-xl border border-[#5eead4]/40 px-3 font-bold text-[#5eead4] active:scale-[0.98]">{T.sendWa}</a>
            </div>
          </section>

          <section aria-label={T.profileTitle} className={BOX}>
            <div className="flex items-center gap-3">
              <RoyalAvatar character={character} size={56} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#e8f1ff]">{T.profileTitle}</p>
                <p className="opacity-65">{T.profileBody(childName)}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={sending} className="rounded-full bg-[#5eead4] px-3 py-1.5 text-[12.5px] font-bold text-[#04302b] disabled:opacity-40">{character.photoUrl ? T.change : T.upload}</button>
                  {character.photoUrl && <button type="button" onClick={removeAvatar} disabled={sending} className="rounded-full border border-white/20 px-3 py-1.5 text-[12.5px] font-semibold disabled:opacity-40">{T.removeBtn}</button>}
                </div>
                <input ref={fileRef} type="file" accept="image/*" aria-label={T.chooseAvatar} className="sr-only" onChange={(e) => { void uploadAvatar(e.target.files?.[0]); e.target.value = ''; }} />
              </div>
            </div>
          </section>

          <section aria-label={T.editPortal} className={BOX}>
            <p className="font-semibold text-[#e8f1ff]">{T.editPortal}</p>
            <label className="mt-2 block">
              <span className="text-[12px] opacity-70">{T.nameLabel}</span>
              <input value={name} maxLength={30} onChange={(e) => setName(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-white/15 bg-[#0a1220] px-3 text-[15px] focus:border-[#5eead4] focus:outline-none" />
            </label>
            {character.group === 'duende' && (
              <label className="mt-2 block">
                <span className="text-[12px] opacity-70">{T.elfLabel}</span>
                <input value={alias} maxLength={20} placeholder="Chispa" onChange={(e) => setAlias(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-white/15 bg-[#0a1220] px-3 text-[15px] focus:border-[#5eead4] focus:outline-none" />
              </label>
            )}
            <button type="button" onClick={saveSettings} disabled={sending || !name.trim()} className="mt-2.5 min-h-11 w-full rounded-xl bg-[#5eead4] font-bold text-[#04302b] disabled:opacity-40">{T.saveChanges}</button>
          </section>

          <section aria-label={T.deleteTitle} className={BOX}>
            <p className="font-semibold text-[#ff8a8c]">{T.deleteTitle}</p>
            <p className="mt-1 opacity-70">{T.deleteBody}</p>
            {askDelete ? (
              <div role="alertdialog" aria-label={T.confirmAria} className="mt-2 flex flex-wrap items-center gap-2 rounded-xl bg-[#ff8a8c]/10 p-2.5">
                <span className="flex-1 font-semibold text-[#ff8a8c]">{T.confirm(childName)}</span>
                <button type="button" onClick={erasePortal} disabled={sending} className="rounded-lg bg-[#ff8a8c] px-3 py-1.5 font-bold text-[#2a0a0c] disabled:opacity-50">{T.yesDelete}</button>
                <button type="button" onClick={() => setAskDelete(false)} className="rounded-lg border border-white/20 px-3 py-1.5 font-semibold">{T.no}</button>
              </div>
            ) : (
              <button type="button" onClick={() => setAskDelete(true)} className="mt-2 min-h-11 w-full rounded-xl border border-[#ff8a8c]/50 font-bold text-[#ff8a8c]">{T.deleteBtn}</button>
            )}
          </section>
        </div>

        {editing && (
          <div role="dialog" aria-modal="true" aria-label={T.editMsgAria} className="absolute inset-0 z-40 flex items-end bg-black/70">
            <div className="w-full rounded-t-3xl border-t border-white/15 bg-[#121d33] p-4">
              <p className="font-semibold">{T.editMsgTitle}</p>
              <textarea value={editing.text} maxLength={MAX_TEXT} rows={4} onChange={(e) => setEditing({ ...editing, text: e.target.value })} className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-[#0a1220] px-3 py-2 text-[15px] focus:border-[#5eead4] focus:outline-none" />
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={saveEdit} disabled={sending} className="min-h-11 flex-1 rounded-xl bg-[#5eead4] font-bold text-[#04302b] disabled:opacity-40">{T.save}</button>
                <button type="button" onClick={() => setEditing(null)} className="min-h-11 rounded-xl border border-white/20 px-4 font-semibold">{T.cancel}</button>
              </div>
            </div>
          </div>
        )}

        {note && <p role={note.tone === 'error' ? 'alert' : 'status'} className={`mx-3 mb-1 rounded-xl px-3 py-1.5 text-center text-[12.5px] ${note.tone === 'error' ? 'bg-[#ff8a8c]/15 text-[#ff8a8c]' : 'bg-[#5eead4]/15 text-[#5eead4]'}`}>{note.text}</p>}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/10 bg-[#121d33] px-3 pt-2 text-[12px]">
          <label className="flex items-center gap-1.5">
            <span className="opacity-70">{T.send}</span>
            <select aria-label={T.whenAria} value={when ? 'later' : String(delay)} onChange={(e) => { if (e.target.value === 'later') { setDelay(0); setWhen(when || new Date(Date.now() + 3_600_000 - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 16)); } else { setWhen(''); setDelay(Number(e.target.value) as 0 | 2 | 10 | 30); } }} className="rounded-lg border border-white/15 bg-[#0a1220] px-2 py-1 text-[12.5px]">
              <option value="0">{T.now}</option>
              <option value="2">{T.in2}</option>
              <option value="10">{T.in10}</option>
              <option value="30">{T.in30}</option>
              <option value="later">{T.later}</option>
            </select>
          </label>
          {when && <input type="datetime-local" aria-label={T.deliveryAria} value={when} onChange={(e) => setWhen(e.target.value)} className="rounded-lg border border-white/15 bg-[#0a1220] px-2 py-1 text-[12.5px] [color-scheme:dark]" />}
          <label className="flex cursor-pointer items-center gap-1.5">
            <input type="checkbox" checked={surprise} onChange={(e) => setSurprise(e.target.checked)} className="size-4 accent-[#5eead4]" />
            <span>{T.surprise}</span>
          </label>
          <button type="button" onClick={() => videoRef.current?.click()} disabled={sending} className="rounded-lg border border-white/15 px-2.5 py-1 font-semibold disabled:opacity-40">{T.video}</button>
          <input ref={videoRef} type="file" accept="video/mp4,video/quicktime,video/webm" aria-label={T.chooseVideo} className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) void sendVideo(f); e.target.value = ''; }} />
        </div>
        <form onSubmit={(e) => { e.preventDefault(); void sendText(); }} className="flex items-end gap-2 bg-[#121d33] px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))] pt-2">
          <PhotoPicker onPick={(f) => void sendPhoto(f)} disabled={sending} label={T.attach} className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-[#e8f1ff] disabled:opacity-50" />
          <label htmlFor={`reply-${lang}`} className="sr-only">{T.replyLabel(character.shortName)}</label>
          <textarea id={`reply-${lang}`} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={MAX_TEXT} rows={2} placeholder={T.placeholder(character.shortName)} className="min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-white/15 bg-[#0a1220] px-3 py-2 text-[15px] focus:border-[#5eead4] focus:outline-none" />
          <button type="submit" disabled={sending || !draft.trim()} className="min-h-11 rounded-xl bg-[#5eead4] px-4 font-bold text-[#04302b] disabled:opacity-40">{T.send}</button>
        </form>
      </div>
    </div>
  );
}
