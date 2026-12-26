'use client';

import { useEffect, useRef, useState } from 'react';

import { trackClick } from '@/lib/clientEvents';

/**
 * Compartir la portada a un clic: menú nativo del sistema cuando existe y,
 * si no, WhatsApp o copiar el enlace. El destino es siempre la web pública
 * con los UTM ya probados del panel (utm_source=app).
 */
const SHARE_URL = 'https://www.lineamagica.es/?utm_source=app&utm_medium=compartir&utm_campaign=familias';

type Canal = 'nativo' | 'whatsapp' | 'copiar';
type Posicion = 'heroe' | 'flotante';

function HomeShareButton({ text, label, posicion, className }: { text: string; label: string; posicion: Posicion; className: string }) {
  const [canNative, setCanNative] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    setCanNative(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const contar = (canal: Canal) => trackClick('compartir_portada_click', `${posicion}:${canal}`);

  const compartir = async () => {
    if (!canNative) {
      setAbierto((v) => !v);
      return;
    }
    contar('nativo');
    try {
      await navigator.share({ title: 'Línea Mágica', text, url: SHARE_URL });
    } catch {
      /* la persona cerró el menú */
    }
  };

  const copiar = async () => {
    contar('copiar');
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopiado(true);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = SHARE_URL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopiado(true);
      } catch {
        /* sin permiso de portapapeles */
      }
      ta.remove();
    }
    window.setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <div className="w-full">
      <button type="button" onClick={compartir} aria-expanded={!canNative ? abierto : undefined} className={className}>
        {label}
      </button>
      {!canNative && abierto && (
        <div role="group" aria-label="Otras formas de compartir" className={posicion === 'flotante' ? 'mt-2 rounded-2xl border border-white/15 bg-[#1d0b3a] p-2 shadow-[0_10px_30px_rgba(0,0,0,.45)]' : 'mt-2'}>
          <div className="flex gap-2">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${text} ${SHARE_URL}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => contar('whatsapp')}
              className="grid min-h-11 flex-1 place-items-center rounded-xl bg-[#25d366] px-3 text-[14px] font-bold text-[#062b14] active:scale-[0.98]"
            >
              WhatsApp
            </a>
            <button type="button" onClick={copiar} className="min-h-11 flex-1 rounded-xl border border-white/25 px-3 text-[14px] font-semibold text-[#fff6dc] active:scale-[0.98]">
              {copiado ? '¡Enlace copiado!' : 'Copiar enlace'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function HomeShareHero({ text, label, className }: { text: string; label: string; className: string }) {
  return <HomeShareButton text={text} label={label} posicion="heroe" className={className} />;
}

/** Pastilla inferior: aparece solo cuando la persona ya ha bajado más allá del héroe. */
export function HomeShareFloating({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let scroller: HTMLElement | null = null;
    let el = ref.current?.parentElement ?? null;
    while (el) {
      const oy = window.getComputedStyle(el).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight) {
        scroller = el;
        break;
      }
      el = el.parentElement;
    }
    const target: HTMLElement | Window = scroller ?? window;
    const update = () => {
      const top = scroller ? scroller.scrollTop : window.scrollY;
      const alto = scroller ? scroller.clientHeight : window.innerHeight;
      setVisible(top > Math.max(560, alto * 0.85));
    };
    update();
    target.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      target.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div ref={ref}>
      {visible && (
        <div className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 mx-auto w-auto max-w-sm">
          <HomeShareButton
            text={text}
            label="Compartir"
            posicion="flotante"
            className="flex min-h-12 w-full items-center justify-center rounded-full border border-[#f6d77a]/60 bg-[#2a0f4a]/95 px-5 text-center text-[15px] font-bold leading-tight text-[#f6d77a] shadow-[0_10px_30px_rgba(0,0,0,.5)] backdrop-blur transition hover:bg-[#2a0f4a] active:scale-[0.99]"
          />
        </div>
      )}
    </div>
  );
}
