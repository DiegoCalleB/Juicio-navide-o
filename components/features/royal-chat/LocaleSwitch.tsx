'use client';

import { useRouter } from 'next/navigation';
import { useLocale } from '@/components/LocaleProvider';
import { LOCALE_COOKIE, LOCALES, type Locale } from '@/lib/i18n';
import { trackClick } from '@/lib/clientEvents';

const SHORT: Record<Locale, string> = { es: 'ES', 'es-419': 'LATAM', en: 'EN', ca: 'ES', eu: 'ES', it: 'IT', fr: 'FR' };

/**
 * Selector de idioma, a mano en la parte de arriba. El español (España o Latinoamérica) guarda su preferencia en una
 * cookie funcional de 1 año; el inglés, el italiano y el francés tienen su propia portada (/en, /it, /fr), así que elegirlos lleva allí.
 */
export function LocaleSwitch({ className = '' }: { className?: string }) {
  const current = useLocale();
  const router = useRouter();

  const choose = (id: Locale) => {
    if (id === current) return;
    // Navegación completa (no «en blando»): el idioma y el `lang` del <html> los fija el layout raíz, que en una navegación en blando no se repinta
    // y dejaba marcada la bandera del idioma anterior.
    if (id === 'en' || id === 'it' || id === 'fr') {
      window.location.assign(`/${id}`);
      return;
    }
    try {
      document.cookie = `${LOCALE_COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      /* sin cookies: se queda el idioma detectado */
    }
    if (current === 'en' || current === 'it' || current === 'fr') window.location.assign('/');
    else router.refresh();
  };

  return (
    <div role="radiogroup" aria-label="Language / Idioma" className={`flex w-fit shrink-0 gap-0.5 whitespace-nowrap rounded-full border border-white/15 bg-black/25 p-0.5 text-[11.5px] ${className}`}>
      {LOCALES.map((l) => (
        <button
          key={l.id}
          type="button"
          role="radio"
          aria-checked={current === l.id}
          aria-label={l.label}
          title={l.label}
          onClick={() => { trackClick('idioma_cambio', l.id.replace('-', '_')); choose(l.id); }}
          className={`inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded-full px-1.5 font-bold transition-colors ${current === l.id ? 'bg-[#f6d77a] text-[#2a0f4a]' : 'text-[#fff6dc]/75'}`}
        >
          <span aria-hidden>{l.flag}</span> {SHORT[l.id]}
        </button>
      ))}
    </div>
  );
}
