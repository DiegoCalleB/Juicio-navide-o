import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site';

/**
 * Solo se indexa el mundo mágico. La zona de mayores no hace falta listarla aquí: sin la puerta redirige a
 * /mayores y responde con X-Robots-Tag: noindex. Los portales de los niños (/r) usan enlaces secretos.
 */
/** Rastreadores de buscadores con IA: se permiten de forma explícita (un grupo con nombre sustituye a «*», así que repite los bloqueos). */
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended'];
const DISALLOW = ['/r/', '/api/', '/mayores'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: ['/', '/diario-de-chispa', '/polo-norte'], disallow: DISALLOW },
      { userAgent: AI_BOTS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
