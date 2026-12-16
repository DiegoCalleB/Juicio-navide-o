import { SOCIAL, type SocialId } from '@/lib/social';

export const BRAND: Record<SocialId, string> = {
  instagram: 'bg-gradient-to-tr from-[#f9a03f] via-[#e1306c] to-[#6a3de8] text-white',
  facebook: 'bg-[#1877f2] text-white',
  tiktok: 'bg-black text-white ring-1 ring-white/30',
  youtube: 'bg-[#ff0033] text-white',
  pinterest: 'bg-[#e60023] text-white',
};

export function Icon({ id }: { id: SocialId }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', 'aria-hidden': true as const, fill: 'none' };
  if (id === 'instagram')
    return (
      <svg {...common} stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  if (id === 'facebook')
    return (
      <svg {...common} fill="currentColor">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" />
      </svg>
    );
  if (id === 'youtube')
    return (
      <svg {...common} fill="currentColor">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />
      </svg>
    );
  if (id === 'pinterest')
    return (
      <svg {...common} fill="currentColor">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
      </svg>
    );
  return (
    <svg {...common} fill="currentColor">
      <path d="M16.6 3c.3 2.3 1.6 3.7 3.9 3.9v2.8c-1.4.1-2.7-.3-3.9-1.1v6.2c0 5.3-5.8 7-8.8 3.6-2-2.3-1.4-6.6 2.3-7.5.6-.2 1.3-.2 1.9-.1v3c-1.1-.3-2.4.2-2.6 1.5-.2 1.8 1.8 2.8 3 1.7.4-.4.6-.9.6-1.5V3z" />
    </svg>
  );
}

/**
 * Invitación a seguirnos y a comentar en redes. Solo en la zona de los padres.
 * Pide opiniones y sugerencias, y deja claro que no hace falta (ni conviene) publicar fotos de los peques.
 */
export function SocialInvite({ className = '' }: { className?: string }) {
  const links = SOCIAL.filter((s) => s.url);
  if (links.length === 0) return null;
  return (
    <section aria-label="Seguirnos en redes" className={`rounded-2xl border border-[#f6d77a]/35 bg-[#f6d77a]/[.07] p-3.5 text-[13px] leading-relaxed ${className}`}>
      <p className="font-semibold text-[#f6d77a]">💬 Ayúdanos a crecer y a mejorar</p>
      <p className="mt-0.5 opacity-80">Si te está gustando, cuéntanos qué tal en redes: un comentario, una idea o un «me gusta» nos ayuda un montón. Y si algo falla o se puede mejorar, ¡dínoslo!</p>
      <ul className="mt-3 flex flex-wrap gap-2.5" aria-label="Nuestras redes">
        {links.map((s) => (
          <li key={s.id}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Línea Mágica en ${s.name}`}
              title={s.name}
              className={`grid size-11 place-items-center rounded-full shadow-md active:scale-95 ${BRAND[s.id]}`}
            >
              <Icon id={s.id} />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2.5 text-[11.5px] opacity-60">Por favor, no publiquéis fotos ni nombres de vuestros peques.</p>
    </section>
  );
}
