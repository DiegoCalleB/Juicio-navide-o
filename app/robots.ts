import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site';

/**
 * Solo se indexa el mundo mágico. La zona de mayores NO se bloquea aquí a propósito: robots.txt no
 * desindexa y, si el bot no puede rastrearla, tampoco puede leer su X-Robots-Tag: noindex (next.config),
 * que es la señal que la excluye del índice. De paso, su ruta no se anuncia en este archivo público.
 * Los portales de los niños (/r) usan enlaces secretos y sí se bloquean: no deben rastrearse.
 */
/** Rastreadores de buscadores con IA: se permiten de forma explícita (un grupo con nombre sustituye a «*», así que repite los bloqueos). */
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended'];
const DISALLOW = ['/r/', '/api/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: ['/', '/diario-de-chispa', '/polo-norte'], disallow: DISALLOW },
      { userAgent: AI_BOTS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
