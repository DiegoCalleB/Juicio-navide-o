/**
 * Dibujos (SVG, viewBox 48×48) de los seres mágicos de las tradiciones de España que aún no tienen retrato de fieltro:
 * Olentzero (carbonero con txapela y pipa) y el Tió de Nadal (tronco con barretina y manta). Sin datos ni nada externo.
 */
export const AVATAR_SVG: Record<'coal' | 'log', string> = {
  coal: `
    <path d="M12 38c0-7 5-11 12-11s12 4 12 11z" fill="#3f6b49"/>
    <ellipse cx="24" cy="29" rx="10" ry="9" fill="#e9e4d8"/>
    <circle cx="24" cy="23" r="8.2" fill="#e8b98a"/>
    <path d="M16 26c1 7 4.5 11 8 11s7-4 8-11c-2 3-5 4.5-8 4.5S18 29 16 26z" fill="#f4f1e8"/>
    <path d="M13 20c0-6.5 5-9 11-9s11 2.5 11 9c-3.5-1.8-7-2.5-11-2.5S16.5 18.2 13 20z" fill="#1d1d22"/>
    <circle cx="24" cy="10.6" r="1.4" fill="#1d1d22"/>
    <circle cx="20.8" cy="23" r="1.1" fill="#2a2018"/>
    <circle cx="27.2" cy="23" r="1.1" fill="#2a2018"/>
    <path d="M18.5 27c2-1.6 3.8-1.4 5.5-.2 1.7-1.2 3.5-1.4 5.5.2-2.2 2-3.8 1.8-5.5.8-1.7 1-3.3 1.2-5.5-.8z" fill="#f4f1e8"/>
    <path d="M29 31l7 4" stroke="#6b4423" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M35 33.4h3.2v4.4H35z" fill="#6b4423"/>
    <circle cx="37.4" cy="31.6" r="1" fill="#f6b042"/>
  `,
  log: `
    <rect x="13" y="12" width="22" height="26" rx="9" fill="#8a5a33" stroke="#4f2f16" stroke-width="1"/>
    <path d="M15.5 17v4M15.5 25v3M32.5 18v3M32.5 25v4" stroke="#5c3a1f" stroke-width="1.1" fill="none" stroke-linecap="round"/>
    <path d="M14 15c0-6 4-9 10-9s10 3 10 9c-3-1.6-6.5-2-10-2s-7 .4-10 2z" fill="#d6262c"/>
    <path d="M30 8c3 0 5 2 6 5-1.4-.8-3-1.2-4.4-1.4z" fill="#b01e23"/>
    <circle cx="20.5" cy="21" r="1.6" fill="#fff"/><circle cx="27.5" cy="21" r="1.6" fill="#fff"/>
    <circle cx="20.8" cy="21.2" r=".8" fill="#2a1a0e"/><circle cx="27.8" cy="21.2" r=".8" fill="#2a1a0e"/>
    <circle cx="18.2" cy="25" r="1.6" fill="#e9877e" opacity=".8"/><circle cx="29.8" cy="25" r="1.6" fill="#e9877e" opacity=".8"/>
    <path d="M21 26c1.6 2.2 4.4 2.2 6 0" stroke="#2a1a0e" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M12 31l24-1 1 9H11z" fill="#c8343b" stroke="#8d1f26" stroke-width=".8"/>
    <path d="M14 33l3 5M21 32l3 6M28 32l3 6" stroke="#f2c94c" stroke-width="1.2" stroke-linecap="round"/>
  `,
};
