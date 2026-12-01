import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site';

/**
 * Solo se indexa el mundo mágico. La zona de mayores no hace falta listarla aquí: sin la puerta redirige a
 * /mayores y responde con X-Robots-Tag: noindex. Los portales de los niños (/r) usan enlaces secretos.
 */
/** Rastreadores de IA y extractores masivos: bloqueados en todo el sitio (reserva de derechos TDM). */
const BOTS_BLOQUEADOS = [
  'GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-Web', 'anthropic-ai', 'CCBot', 'Google-Extended',
  'PerplexityBot', 'Perplexity-User', 'Bytespider', 'Amazonbot', 'Applebot-Extended', 'meta-externalagent',
  'FacebookBot', 'cohere-ai', 'Diffbot', 'ImagesiftBot', 'Omgilibot', 'Timpibot', 'YouBot', 'AI2Bot', 'Scrapy',
  'HTTrack', 'WebCopier', 'SiteSucker',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: BOTS_BLOQUEADOS, disallow: '/' }, { userAgent: '*', allow: ['/', '/diario-de-chispa', '/polo-norte'], disallow: ['/r/', '/api/', '/mayores'] }],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
