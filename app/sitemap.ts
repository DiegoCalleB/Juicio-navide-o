import type { MetadataRoute } from 'next';
import { diaryAll } from '@/lib/elfDiary';
import { siteNow } from '@/lib/clock';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  // Fecha real de la última noche contada en el diario (no «ahora»: Google ignora fechas que mienten). Sin entradas, se omite.
  const now = siteNow();
  const { past } = diaryAll(now);
  const lastDay = past.reduce((m, e) => Math.max(m, e.day), 0);
  const diaryDate = lastDay ? new Date(Date.UTC(now.getFullYear(), 11, lastDay)) : undefined;
  // Solo el mundo mágico (REGLA DE ORO): la zona de mayores no se indexa.
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/diario-de-chispa`, ...(diaryDate ? { lastModified: diaryDate } : {}), changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/polo-norte`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/chat-papa-noel`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/chat-reyes-magos`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/chat-ratoncito-perez`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/chat-elfo-navidad`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/chat-rey-melchor`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-rey-gaspar`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-rey-baltasar`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-olentzero`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-tio-de-nadal`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-apalpador`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/it/befana`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/fr/saint-nicolas`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/en`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/it`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/fr`, changeFrequency: 'weekly', priority: 0.7 },
  ];
}
