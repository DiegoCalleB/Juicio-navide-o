import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { CharacterProfile } from '@/lib/characters';
import { AVATAR_SVG } from '@/lib/avatarSvg';

const GOLD = (
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#fff1b8" />
    <stop offset="55%" stopColor="#f2c94c" />
    <stop offset="100%" stopColor="#b8862b" />
  </linearGradient>
);

const PORTRAITS = new Set(['papa_noel', 'melchor', 'gaspar', 'baltasar', 'reyes_magos', 'raton_perez', 'duende_chispa', 'olentzero', 'tio_nadal', 'apalpador', 'befana', 'san_nicolas', 'tooth_fairy']);

/**
 * Retrato de cada ser mágico (fieltro, public/icons/characters). Aro dorado y un brillo suave, más grande y cuidado
 * cuanto más grande se pinta. Si algún personaje no tuviera retrato, se dibuja el vector de siempre.
 */
export function RoyalAvatar({ character, size = 40 }: { character: CharacterProfile; size?: number }) {
  if (!character.photoUrl && !PORTRAITS.has(character.id)) return <RoyalAvatarVector character={character} size={size} />;
  const big = size >= 64;
  const ring = size >= 100 ? 4 : size >= 64 ? 3 : 2;
  const style: CSSProperties = {
    width: size,
    height: size,
    border: `${ring}px solid #f2c94c`,
    boxShadow: size >= 100 ? '0 0 0 3px rgba(246,215,122,.25), 0 8px 28px rgba(0,0,0,.5), 0 0 34px rgba(246,215,122,.35)' : '0 1px 6px rgba(0,0,0,.45), 0 0 0 1px rgba(255,241,184,.35) inset',
  };
  // La foto personalizada que sube la familia se sirve tal cual, como hasta ahora.
  if (character.photoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={character.photoUrl}
        width={size}
        height={size}
        alt={`Avatar de ${character.name}`}
        decoding="async"
        className="shrink-0 rounded-full bg-[#1a0830] object-cover"
        style={style}
      />
    );
  }
  // El retrato oficial pasa por el optimizador de Next: se transfiere un WebP
  // redimensionado al tamaño real de presentación en vez del PNG entero (192/512).
  // Los retratos grandes de cabecera (≥100) conservan prioridad de carga.
  return (
    <Image
      src={`/icons/characters/${character.id}-${big ? 512 : 192}.png`}
      width={size}
      height={size}
      alt={`Avatar de ${character.name}`}
      sizes={`${size}px`}
      priority={size >= 100}
      className="shrink-0 rounded-full bg-[#1a0830] object-cover"
      style={style}
    />
  );
}

/** Avatares propios en SVG (respaldo) (sin assets externos): corona para los Reyes, gorro y barba para Papá Noel. */
function RoyalAvatarVector({ character, size = 40 }: { character: CharacterProfile; size?: number }) {
  const gid = `bg-${character.id}`;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label={`Avatar de ${character.name}`} className="shrink-0">
      <defs>
        <radialGradient id={gid} cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor={character.theme.robe} />
          <stop offset="100%" stopColor="#1a0830" stopOpacity={character.avatar === 'santa' ? 0.55 : character.avatar === 'mouse' || character.avatar === 'elf' ? 0.7 : 1} />
        </radialGradient>
        {GOLD}
      </defs>
      <circle cx="24" cy="24" r="23" fill={`url(#${gid})`} stroke="url(#gold)" strokeWidth="2" />
      {character.avatar === 'coal' || character.avatar === 'log' || character.avatar === 'giant' ? <g dangerouslySetInnerHTML={{ __html: AVATAR_SVG[character.avatar] }} /> : character.avatar === 'crown' ? <Crown /> : character.avatar === 'mouse' ? <Mouse /> : character.avatar === 'elf' ? <Elf /> : character.avatar === 'witch' ? <Witch /> : character.avatar === 'bishop' ? <Bishop /> : <Santa />}
    </svg>
  );
}

function Crown() {
  return (
    <>
      <path d="M12 30l-1.5-12 6.5 5.5L24 12l7 11.5 6.5-5.5L36 30z" fill="url(#gold)" stroke="#8a6214" strokeWidth=".8" strokeLinejoin="round" />
      <rect x="12" y="30" width="24" height="4.5" rx="1.5" fill="url(#gold)" stroke="#8a6214" strokeWidth=".8" />
      <circle cx="24" cy="21.5" r="2" fill="#e5383b" />
      <circle cx="16.5" cy="25" r="1.4" fill="#4fb3ff" />
      <circle cx="31.5" cy="25" r="1.4" fill="#3ddc84" />
      <circle cx="24" cy="12" r="1.6" fill="#fff1b8" />
    </>
  );
}

function Santa() {
  return (
    <g clipPath="url(#santa-clip)">
      <defs>
        <clipPath id="santa-clip"><circle cx="24" cy="24" r="22.2" /></clipPath>
        <linearGradient id="santa-hat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ef4a4a" />
          <stop offset="100%" stopColor="#a81620" />
        </linearGradient>
        <linearGradient id="santa-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd9bd" />
          <stop offset="100%" stopColor="#f2b793" />
        </linearGradient>
        <linearGradient id="santa-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e4e9f2" />
        </linearGradient>
      </defs>
      {/* fondo de noche nevada */}
      <rect width="48" height="48" fill="#1c2d4f" fillOpacity=".0" />
      {/* hombros del abrigo */}
      <path d="M2 50c2-9 10-12 22-12s20 3 22 12z" fill="url(#santa-hat)" />
      <g transform="translate(0 2.6)">
      {/* barba grande */}
      <path d="M9 21c-1.5 10 3 22 15 24 12-2 16.5-14 15-24-3 3-8 4.5-15 4.5S12 24 9 21z" fill="url(#santa-fur)" />
      <path d="M14 33c3 4 6 5.5 10 5.5M34 33c-3 4-6 5.5-10 5.5M19 40c2 1.5 8 1.5 10 0" fill="none" stroke="#c9d2e3" strokeWidth=".9" strokeLinecap="round" />
      {/* cara */}
      <ellipse cx="24" cy="20.5" rx="9.4" ry="8.6" fill="url(#santa-skin)" />
      {/* mofletes */}
      <circle cx="17.2" cy="23" r="2.5" fill="#ff8f93" fillOpacity=".55" />
      <circle cx="30.8" cy="23" r="2.5" fill="#ff8f93" fillOpacity=".55" />
      {/* ojos sonrientes */}
      <path d="M17.6 19.6c1.2-1.6 3.4-1.6 4.6 0" fill="none" stroke="#2b1b0e" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M25.8 19.6c1.2-1.6 3.4-1.6 4.6 0" fill="none" stroke="#2b1b0e" strokeWidth="1.5" strokeLinecap="round" />
      {/* cejas pobladas */}
      <path d="M16.5 17c1.7-1.8 4.2-1.9 6-.6M25.5 16.4c1.8-1.3 4.3-1.2 6 .6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      {/* nariz */}
      <ellipse cx="24" cy="23" rx="2.5" ry="2.1" fill="#f08a7e" />
      <ellipse cx="23.3" cy="22.3" rx=".8" ry=".55" fill="#fff" fillOpacity=".7" />
      {/* bigote */}
      <path d="M24 24.4c-2.2-1.4-6.2-1.8-8.6.2-1.6 1.4-1 4 1.2 4.1 2.2.1 5-.8 7.4-2.5 2.4 1.7 5.2 2.6 7.4 2.5 2.2-.1 2.8-2.7 1.2-4.1-2.4-2-6.4-1.6-8.6-.2z" fill="url(#santa-fur)" stroke="#d4dbe8" strokeWidth=".5" />
      {/* sonrisa */}
      <path d="M21.6 29.4c1.5 1.5 3.3 1.5 4.8 0" fill="none" stroke="#b04a4a" strokeWidth="1.1" strokeLinecap="round" />
      </g>
      <g transform="translate(0 -1.6)">
      {/* gorro */}
      <path d="M11.5 16.5C10 8 16 3.2 23.5 3.4c6.5.2 11 3.6 14.2 9.2l-1 4z" fill="url(#santa-hat)" />
      <circle cx="38.6" cy="13.2" r="3.7" fill="url(#santa-fur)" stroke="#d4dbe8" strokeWidth=".5" />
      {/* ribete de piel */}
      <rect x="10.3" y="14.6" width="27.4" height="5.6" rx="2.8" fill="url(#santa-fur)" stroke="#d4dbe8" strokeWidth=".5" />
      <path d="M15 17.4h.1M20 17.7h.1M25 17.4h.1M30 17.7h.1" stroke="#cfd7e6" strokeWidth="1.2" strokeLinecap="round" />
      {/* brillo del gorro */}
      <path d="M16 11c1.5-3 4.5-4.5 7.5-4.3" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Mouse() {
  return (
    <g clipPath="url(#mouse-clip)">
      <defs>
        <clipPath id="mouse-clip"><circle cx="24" cy="24" r="22.2" /></clipPath>
        <linearGradient id="mouse-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9dce8" />
          <stop offset="100%" stopColor="#a9aec6" />
        </linearGradient>
      </defs>
      {/* orejas */}
      <circle cx="11.5" cy="12.5" r="8" fill="url(#mouse-fur)" />
      <circle cx="11.5" cy="12.5" r="4.9" fill="#ffb3c7" />
      <circle cx="36.5" cy="12.5" r="8" fill="url(#mouse-fur)" />
      <circle cx="36.5" cy="12.5" r="4.9" fill="#ffb3c7" />
      {/* cabeza */}
      <ellipse cx="24" cy="26" rx="14.5" ry="13.5" fill="url(#mouse-fur)" />
      <ellipse cx="24" cy="30.5" rx="9.5" ry="7.5" fill="#eef0f7" />
      {/* mofletes */}
      <circle cx="14.6" cy="28.5" r="2.7" fill="#ff9db8" fillOpacity=".6" />
      <circle cx="33.4" cy="28.5" r="2.7" fill="#ff9db8" fillOpacity=".6" />
      {/* gafitas */}
      <circle cx="18.2" cy="23" r="4.6" fill="#fff" fillOpacity=".35" stroke="#d4a437" strokeWidth="1.1" />
      <circle cx="29.8" cy="23" r="4.6" fill="#fff" fillOpacity=".35" stroke="#d4a437" strokeWidth="1.1" />
      <path d="M22.8 23h2.4" stroke="#d4a437" strokeWidth="1.1" strokeLinecap="round" />
      {/* ojos */}
      <circle cx="18.4" cy="23.2" r="2" fill="#241a3a" />
      <circle cx="29.6" cy="23.2" r="2" fill="#241a3a" />
      <circle cx="19" cy="22.5" r=".7" fill="#fff" />
      <circle cx="30.2" cy="22.5" r=".7" fill="#fff" />
      {/* nariz y bigotes */}
      <ellipse cx="24" cy="28.2" rx="2.1" ry="1.6" fill="#ff7fa3" />
      <path d="M10 27l-6-1.6M10 30l-6 1.2M38 27l6-1.6M38 30l6 1.2" stroke="#8a8fa8" strokeWidth=".9" strokeLinecap="round" />
      {/* sonrisa y dientes */}
      <path d="M20.8 31.2c1.8 1.8 4.6 1.8 6.4 0" fill="none" stroke="#7a5668" strokeWidth="1" strokeLinecap="round" />
      <rect x="22.2" y="31.4" width="1.7" height="3.1" rx=".6" fill="#fff" stroke="#c9ccdb" strokeWidth=".4" />
      <rect x="24.1" y="31.4" width="1.7" height="3.1" rx=".6" fill="#fff" stroke="#c9ccdb" strokeWidth=".4" />
      {/* lacito */}
      <path d="M24 40l-3.6-2.4v4.8zM24 40l3.6-2.4v4.8z" fill="#e5383b" />
      <circle cx="24" cy="40" r="1.4" fill="#b32428" />
    </g>
  );
}

/** La Befana: sombrero negro de punta con hebilla, pelo gris y mejillas rosadas. Dibujo propio, sin imágenes de terceros. */
function Witch() {
  return (
    <g>
      <path d="M12 27c0-8 4-13 12-13s12 5 12 13v7H12z" fill="#e9e4f0" />
      <ellipse cx="24" cy="28" rx="8.5" ry="9.5" fill="#f5c9a6" />
      <path d="M9 19h30c-1-1.2-3-2.2-15-2.2S10 17.8 9 19z" fill="#2b2140" />
      <path d="M17 19c1-8 3-14 7-16.5 3 4 5 10 6 16.5z" fill="#2b2140" />
      <rect x="17" y="16" width="14" height="3" rx="1" fill="#f2c94c" />
      <rect x="22.5" y="15.6" width="3" height="3.8" rx=".6" fill="#b8862b" />
      <circle cx="20.5" cy="27.5" r="1.2" fill="#2b2140" />
      <circle cx="27.5" cy="27.5" r="1.2" fill="#2b2140" />
      <circle cx="18.5" cy="31" r="1.6" fill="#f08a8a" opacity=".6" />
      <circle cx="29.5" cy="31" r="1.6" fill="#f08a8a" opacity=".6" />
      <path d="M21 33.2q3 2 6 0" stroke="#7a2e2e" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M24 29l-1 2.4h2" stroke="#d99a74" strokeWidth="1" fill="none" />
      <circle cx="26.2" cy="33.2" r=".6" fill="#2b2140" />
    </g>
  );
}

/** San Nicolás: mitra blanca con banda dorada y cruz, barba blanca. Dibujo propio. */
function Bishop() {
  return (
    <g>
      <path d="M15.5 28c0 9 3.8 14 8.5 14s8.5-5 8.5-14c-2 4-5 5-8.5 5s-6.5-1-8.5-5z" fill="#f4f1ea" />
      <ellipse cx="24" cy="27" rx="8" ry="9" fill="#f5c9a6" />
      <path d="M24 3l-7 13.5h14z" fill="#fff8e7" stroke="#f2c94c" strokeWidth="1" strokeLinejoin="round" />
      <rect x="15.5" y="15" width="17" height="3.2" rx="1" fill="url(#gold)" />
      <path d="M24 6v5M22 8h4" stroke="#f2c94c" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="20.8" cy="26.5" r="1.1" fill="#2b2140" />
      <circle cx="27.2" cy="26.5" r="1.1" fill="#2b2140" />
      <circle cx="19" cy="30" r="1.5" fill="#f08a8a" opacity=".55" />
      <circle cx="29" cy="30" r="1.5" fill="#f08a8a" opacity=".55" />
      <path d="M21.5 31.2q2.5 2 5 0" stroke="#7a2e2e" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Elf() {
  return (
    <g clipPath="url(#elf-clip)">
      <defs>
        <clipPath id="elf-clip"><circle cx="24" cy="24" r="22.2" /></clipPath>
        <linearGradient id="elf-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffdcc0" />
          <stop offset="100%" stopColor="#f4b996" />
        </linearGradient>
        <linearGradient id="elf-hat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3fcf7a" />
          <stop offset="100%" stopColor="#168a49" />
        </linearGradient>
      </defs>
      {/* cuerpo */}
      <path d="M6 50c1-8 8-11 18-11s17 3 18 11z" fill="#d93a3d" />
      <path d="M17 40l7 5 7-5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* orejas puntiagudas */}
      <path d="M12.5 24.5L4 19.5l1.8 8.2 7.2-1.2z" fill="url(#elf-skin)" stroke="#e8a984" strokeWidth=".6" strokeLinejoin="round" />
      <path d="M35.5 24.5L44 19.5l-1.8 8.2-7.2-1.2z" fill="url(#elf-skin)" stroke="#e8a984" strokeWidth=".6" strokeLinejoin="round" />
      {/* cara */}
      <ellipse cx="24" cy="26.5" rx="11.5" ry="11" fill="url(#elf-skin)" />
      <circle cx="16.4" cy="29.2" r="2.6" fill="#ff8a8f" fillOpacity=".6" />
      <circle cx="31.6" cy="29.2" r="2.6" fill="#ff8a8f" fillOpacity=".6" />
      {/* ojos traviesos: uno guiña, una ceja levantada */}
      <ellipse cx="19.2" cy="25.2" rx="1.9" ry="2.3" fill="#241a3a" />
      <circle cx="19.8" cy="24.4" r=".7" fill="#fff" />
      <path d="M26.6 25.4c1.2-1.5 3.4-1.5 4.6 0" fill="none" stroke="#241a3a" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16.4 21.2c1.6-1.4 3.8-1.5 5.4-.4" fill="none" stroke="#7a4a1f" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M26.8 20.2c1.8-1.7 4-1.8 5.6-.2" fill="none" stroke="#7a4a1f" strokeWidth="1.5" strokeLinecap="round" />
      {/* nariz y sonrisa de pillo */}
      <circle cx="24" cy="28.2" r="1.5" fill="#f08a7e" />
      <path d="M17.5 32.5c2 3.6 10.5 3.6 13 -.4" fill="#fff" stroke="#b04a4a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      {/* gorro con cascabel */}
      <path d="M12.5 19.5c.4-8 6-14 13-15.5 4-.8 7.2.6 9.4 3.4-2.6-.4-4.6.6-5.8 2.6 4 1.4 6.4 5.2 6.9 9.5z" fill="url(#elf-hat)" />
      <rect x="11.5" y="17.6" width="26.5" height="4.6" rx="2.3" fill="#fff" stroke="#e1e6ee" strokeWidth=".5" />
      <path d="M29 4.2c3.8-1.6 8-.6 9.6 3" fill="none" stroke="#168a49" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="38.6" cy="9" r="3.1" fill="#ffd25a" stroke="#c9961a" strokeWidth=".8" />
      <path d="M36.8 9.4h3.6" stroke="#c9961a" strokeWidth=".7" />
      <path d="M17 12c1.4-2.6 3.8-4 6.6-4.2" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}
