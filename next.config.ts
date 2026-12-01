import type { NextConfig } from 'next';

const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').origin;
  } catch {
    return '';
  }
})();

const isDev = process.env.NODE_ENV !== 'production';

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabaseHost}`,
  `connect-src 'self' ${supabaseHost}${isDev ? ' ws:' : ''}`,
  `media-src 'self' blob: ${supabaseHost}`,
  "font-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

// Con dominio fijo, el redirect a HTTPS va siempre a él (nunca a lo que diga la cabecera Host).
const siteOrigin = (() => {
  try {
    const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? '';
    return raw ? new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).origin.replace(/^http:/, 'https:') : '';
  } catch {
    return '';
  }
})();

const config: NextConfig = {
  // Grabaciones de vídeo y capturas: sin el indicador de desarrollo de Next (NEXT_DEV_INDICATORS=0).
  ...(process.env.NEXT_DEV_INDICATORS === "0" ? { devIndicators: false as const } : {}),
  // Las pruebas E2E compilan en su propia carpeta para no mezclarse con el build de producción.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async redirects() {
    // Railway termina el TLS y avisa con x-forwarded-proto: todo lo que llegue por http se manda a https.
    if (isDev) return [];
    return [
      {
        source: '/:path*',
        has: [
          { type: 'header' as const, key: 'x-forwarded-proto', value: 'http' },
          ...(siteOrigin ? [] : [{ type: 'header' as const, key: 'host', value: '(?<host>.+)' }]),
        ],
        destination: siteOrigin ? `${siteOrigin}/:path*` : 'https://:host/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=()' },
          // Reserva de derechos frente a la minería de datos y el entrenamiento de IA (no afecta al buscador).
          { key: 'tdm-reservation', value: '1' },
          { key: 'X-Robots-Tag', value: 'noai, noimageai' },
        ],
      },
      {
        // Rutas con enlace secreto: sin Referer ni caché, para que el token no se filtre ni se guarde.
        source: '/:section(r|paje|familia)/:path*',
        headers: [
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      },
      {
        // La puerta de mayores puede llevar un enlace secreto en ?next=: tampoco se filtra ni se guarda.
        source: '/mayores',
        headers: [
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      },
    ];
  },
};
export default config;
