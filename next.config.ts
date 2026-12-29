import type { NextConfig } from 'next';

const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').origin;
  } catch {
    return '';
  }
})();

const isDev = process.env.NODE_ENV !== 'production';

// YouTube solo aparece en el bloque estacional de la inocentada (portada, fase 'reyes'):
// i.ytimg.com sirve la miniatura de la fachada y el embed (youtube-nocookie/youtube.com)
// carga al pulsar; sin estos dos huecos la CSP dejaba el vídeo bloqueado en silencio.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabaseHost} https://i.ytimg.com`,
  `connect-src 'self' ${supabaseHost}${isDev ? ' ws:' : ''}`,
  `media-src 'self' blob: ${supabaseHost}`,
  "font-src 'self'",
  // 'self' en frame-src: la portada incrusta su propia demo doble (/embed/demo/*).
  // Quien puede incrustar esas vistas lo sigue decidiendo SU frame-ancestors, no este.
  "frame-src 'self' https://www.instagram.com https://www.youtube-nocookie.com https://www.youtube.com",
  "frame-ancestors https://diegodelacalle.vercel.app",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

// El único iframe ajeno autorizado para el resto de la web es el portfolio de Diego
// (diegodelacalle.vercel.app), que incrusta las demos en vivo de sus proyectos. La prueba
// de voz embebible (/embed/voz) sigue abierta a cualquier iframe: la misma CSP que el resto
// de la web, pero con frame-ancestors abierto (ver headers()).
const cspEmbed = csp.replace('frame-ancestors https://diegodelacalle.vercel.app', 'frame-ancestors *');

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
        // El dominio raíz también vive en Railway: lo que entre sin www salta al www conservando ruta y query.
        source: '/:path*',
        has: [{ type: 'host' as const, value: 'lineamagica.es' }],
        destination: 'https://www.lineamagica.es/:path*',
        permanent: true,
      },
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
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=()' },
        ],
      },
      {
        // El widget embebible (/embed/voz): puede cargarse en iframes de otros dominios y no se indexa.
        // Al ir después de la regla global, su CSP (con frame-ancestors abierto) sustituye a la general en estas rutas.
        source: '/embed/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: cspEmbed },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          // El dictado por voz necesita micrófono dentro del iframe: se abre solo en esta ruta
          // (la delegación final la hace el atributo allow="microphone" de la web que incrusta).
          { key: 'Permissions-Policy', value: 'camera=(), microphone=*, geolocation=()' },
        ],
      },
      {
        // Imágenes, vídeo y audio estáticos: 7 días + revalidación en segundo plano (los archivos no llevan hash, así que no se marcan inmutables).
        // Solo ficheros: /guia es también una página y no debe heredar esta caché.
        source: '/:dir(elfo|video|brand|og|icons|voces)/:file(.+\\.(?:webp|jpg|jpeg|png|svg|mp4|webm|mp3))',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        source: '/guia/:file(.+\\.(?:webp|jpg|jpeg|png))',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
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
        // Zona de mayores: nunca se indexa, esté o no activa la puerta (REGLA DE ORO).
        // /ideas-elfo (desde el 4-dic) y /guia (desde el 6-dic) NO están aquí: son indexables y van en el sitemap.
        source: '/:section(crear|precios|prueba|familia|paje|pase|privacidad|terminos|demo|mayores|contacto)/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        // Las fichas de imagen para compartir (PNG) no se indexan; las páginas de las ideas sí.
        source: '/ideas-elfo/:noche/imagen',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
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
