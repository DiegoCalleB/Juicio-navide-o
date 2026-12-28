'use client';

import { useEffect, useState } from 'react';
import { trackClick } from '@/lib/clientEvents';

interface Props {
  path: string;
  text: string;
  title: string;
  compact?: boolean;
  /** Imagen vertical (ruta) para Pinterest, Instagram y TikTok. */
  image?: string;
  /** Etiquetas para redes (#ElfoTravieso…). */
  hashtags?: string;
  /** 'single': un solo botón secundario (el héroe de la portada): menú nativo si lo hay y, si no, copiar el enlace. La URL va tal cual, con su ?src= y sin utm añadidos. */
  variant?: 'bar' | 'single';
  /** Texto del botón en variant 'single'. */
  label?: string;
  /** En variant 'single', el clic se cuenta como compartir de la portada (heroe_nativo / heroe_copiar) en vez de por red. */
  portada?: boolean;
}

/**
 * Compartir en un toque: menú nativo del móvil (con la imagen, para Instagram/TikTok), WhatsApp, Pinterest,
 * Facebook, X, Telegram, copiar enlace y guardar la imagen.
 * Los enlaces compartidos llevan utm_source para poder medir de dónde llegan las visitas.
 */
export function ShareBar({ path, text, title, compact = false, image, hashtags, variant = 'bar', label, portada = false }: Props) {
  const [origin, setOrigin] = useState('');
  const [canNative, setCanNative] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
    setCanNative(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const url = `${origin}${path}`;
  const tagged = (source: string) => `${url}${url.includes('?') ? '&' : '?'}utm_source=${source}&utm_medium=share`;
  const withTags = hashtags ? `${text} ${hashtags}` : text;
  const imageUrl = image ? `${origin}${image}` : '';
  const enc = encodeURIComponent;

  const share = async () => {
    trackClick('compartir_red', 'nativo');
    try {
      // Con imagen: en el móvil se puede publicar directamente en Instagram, TikTok o estados.
      if (image && typeof navigator.canShare === 'function') {
        const blob = await (await fetch(image)).blob();
        const file = new File([blob], 'trastada-del-elfo.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title, text: `${withTags} ${tagged('native')}` });
          return;
        }
      }
      await navigator.share({ title, text: withTags, url: tagged('native') });
    } catch {
      /* la persona cerró el menú */
    }
  };
  const copy = async () => {
    trackClick('compartir_red', 'copiar');
    try {
      await navigator.clipboard.writeText(tagged('copy'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin permisos */
    }
  };

  /** variant 'single': la URL se comparte tal cual (su ?src= ya mide el origen; sin utm encima). */
  const shareSingle = async () => {
    if (portada) trackClick('compartir_portada_click', 'heroe_nativo');
    else trackClick('compartir_red', 'nativo');
    try {
      await navigator.share({ title, text, url });
    } catch {
      /* la persona cerró el menú */
    }
  };
  const copySingle = async () => {
    if (portada) trackClick('compartir_portada_click', 'heroe_copiar');
    else trackClick('compartir_red', 'copiar');
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin permisos */
    }
  };

  if (variant === 'single') {
    const cls = 'flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-[14.5px] font-semibold text-[#fff6dc] transition hover:bg-white/5 active:scale-[0.99]';
    const icon = (
      <svg aria-hidden width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
        <path d="M12 15V4" />
        <path d="m7 8 5-5 5 5" />
        <path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6" />
      </svg>
    );
    return canNative ? (
      <button type="button" onClick={shareSingle} className={cls}>
        {icon}
        {label}
      </button>
    ) : (
      <button type="button" onClick={copySingle} className={cls}>
        {icon}
        {copied ? '¡Enlace copiado!' : label}
      </button>
    );
  }

  const base = compact ? 'min-h-9 px-3 text-[12.5px]' : 'min-h-11 px-4 text-[14px]';
  const ghost = `grid place-items-center rounded-xl border border-white/25 font-semibold text-[#fff6dc] hover:bg-white/5 active:scale-95 ${base}`;
  const links: { name: string; href: string; cls: string; full?: boolean }[] = [
    { name: 'WhatsApp', href: `https://wa.me/?text=${enc(`${text} ${tagged('whatsapp')}`)}`, cls: 'bg-[#25d366] text-[#062b14]' },
    ...(image ? [{ name: 'Pinterest', href: `https://www.pinterest.com/pin/create/button/?url=${enc(tagged('pinterest'))}&media=${enc(imageUrl)}&description=${enc(withTags)}`, cls: 'bg-[#e60023] text-white' }] : []),
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(tagged('facebook'))}`, cls: 'bg-[#1877f2] text-white', full: true },
    { name: 'X', href: `https://twitter.com/intent/tweet?text=${enc(withTags)}&url=${enc(tagged('x'))}`, cls: 'bg-black text-white border border-white/25', full: true },
    { name: 'Telegram', href: `https://t.me/share/url?url=${enc(tagged('telegram'))}&text=${enc(text)}`, cls: 'bg-[#229ed9] text-white', full: true },
  ];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Compartir">
      {canNative && (
        <button type="button" onClick={share} className={`rounded-xl bg-[#f6d77a] font-bold text-[#2a0f4a] active:scale-95 ${base}`}>
          {image && !compact ? 'Compartir (Instagram, TikTok…)' : 'Compartir'}
        </button>
      )}
      {links
        .filter((l) => !compact || !l.full)
        .map((l) => (
          <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('compartir_red', l.name.toLowerCase())} className={`grid place-items-center rounded-xl font-bold active:scale-95 ${l.cls} ${base}`}>
            {l.name}
          </a>
        ))}
      <button type="button" onClick={copy} className={ghost}>
        {copied ? '¡Enlace copiado!' : 'Copiar enlace'}
      </button>
      {image && !compact && (
        <a href={`${image}?descargar=1`} download onClick={() => trackClick('compartir_red', 'imagen')} className={ghost}>
          Guardar imagen
        </a>
      )}
    </div>
  );
}
