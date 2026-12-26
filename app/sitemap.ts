import type { MetadataRoute } from 'next';
import { diaryAll } from '@/lib/elfDiary';
import { siteNow } from '@/lib/clock';
import { elfNights } from '@/lib/elfIdeas';
import { elfArt } from '@/lib/elfArt';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  // Fecha real de la última noche contada en el diario (no «ahora»: Google ignora fechas que mienten). Sin entradas, se omite.
  const now = siteNow();
  const { past } = diaryAll(now);
  const lastDay = past.reduce((m, e) => Math.max(m, e.day), 0);
  const diaryDate = lastDay ? new Date(Date.UTC(now.getFullYear(), 11, lastDay)) : undefined;
  // Última vez que cambió de verdad el contenido de las landings (historias, Reyes, Apalpador) y de la portada. Subir esta fecha solo cuando cambie el texto.
  const edited = new Date('2026-12-05T00:00:00Z');
  // Páginas publicadas el 6-dic (cartas, guías, recursos): su fecha real de creación.
  const nuevo = new Date('2026-12-06T00:00:00Z');
  // Páginas creadas el 12-dic (briefs 02 y 03).
  const hoy = new Date('2026-12-12T00:00:00Z');
  // Páginas de intención y entidad publicadas el 12-dic (audio, alternativa videollamada, sobre, mensaje Reyes, mensajes elfo).
  const dic12 = new Date('2026-12-12T00:00:00Z');
  // Páginas tocadas el 25-dic: prensa (pasada de la auditoría) y precios (entra en el sitemap).
  const dic25 = new Date('2026-12-25T00:00:00Z');
  // Páginas de intención de Reyes publicadas el 26-dic: «hablar con los Reyes Magos» y la alternativa a la videollamada.
  const dic26 = new Date('2026-12-26T00:00:00Z');
  // Solo el mundo mágico (REGLA DE ORO): la zona de mayores no se indexa.
  return [
    { url: `${base}/`, lastModified: edited, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/diario-de-chispa`, ...(diaryDate ? { lastModified: diaryDate } : {}), changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/polo-norte`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ideas-elfo`, lastModified: edited, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/ideas-elfo/sin-tiempo`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    // Las 24 noches del elfo: páginas con una idea cada una (Google ya las indexa por los enlaces; así también Bing y con fecha real).
    // Con la ilustración de cada noche: ayuda a aparecer en Google Imágenes («ideas elfo travieso»).
    ...elfNights().map((n) => { const art = elfArt(n.day); return { url: `${base}/ideas-elfo/${n.day}`, lastModified: edited, changeFrequency: 'monthly' as const, priority: 0.6, ...(art ? { images: [`${base}${art.src}`] } : {}) }; }),
    { url: `${base}/recursos`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/audio-papa-noel-personalizado`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/alternativa-videollamada-papa-noel`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/sobre-linea-magica`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/prensa`, lastModified: dic25, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/precios`, lastModified: dic25, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/mensaje-reyes-magos-personalizado`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/hablar-con-los-reyes-magos`, lastModified: dic26, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/alternativa-videollamada-reyes-magos`, lastModified: dic26, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/mensajes-elfo-travieso`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/llamada-papa-noel`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/papa-noel-personalizado-con-nombre`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/mensaje-papa-noel-por-edades`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/mensaje-reyes-magos-por-edades`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/ideas-elfo-travieso-por-edades`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    // Páginas de intención publicadas el 12-dic que faltaban en el sitemap (detectado el 13-dic: 80 URLs en vez de 106).
    { url: `${base}/audio-reyes-magos-personalizado`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/mensaje-papa-noel-personalizado`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/cuando-viene-papa-noel`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/cuando-vienen-los-reyes-magos`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/mensaje-rey-melchor`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/mensaje-rey-gaspar`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/mensaje-rey-baltasar`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/mensaje-ratoncito-perez-personalizado`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/cuando-llega-el-elfo-travieso`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/frases-papa-noel-para-ninos`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/frases-reyes-magos-para-ninos`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/historia-de-papa-noel`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/carbon-de-reyes`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/reglas-del-elfo-travieso`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/elfo-travieso-para-ninos-pequenos`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/cuando-viene-el-ratoncito-perez`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/primer-diente-que-hacer`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/mensaje-olentzero-personalizado`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/mensaje-tio-de-nadal-personalizado`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/mensaje-apalpador-personalizado`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/quien-es-olentzero`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/que-es-el-tio-de-nadal`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/quien-es-el-apalpador`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/quien-es-la-befana`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/quien-es-san-nicolas`, lastModified: dic12, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/guia`, lastModified: nuevo, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/chat-papa-noel`, lastModified: edited, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/chat-reyes-magos`, lastModified: edited, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/chat-ratoncito-perez`, lastModified: edited, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/chat-elfo-navidad`, lastModified: edited, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/carta-elfo-travieso`, lastModified: nuevo, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/carta-ratoncito-perez`, lastModified: nuevo, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/cuanto-deja-el-ratoncito-perez`, lastModified: hoy, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/cuenta-atras-reyes-magos`, lastModified: hoy, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/carta-papa-noel`, lastModified: nuevo, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/carta-reyes-magos`, lastModified: nuevo, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/nombres-elfo-travieso`, lastModified: nuevo, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/renos-de-papa-noel`, lastModified: nuevo, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/cuento-ratoncito-perez`, lastModified: nuevo, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/historia-reyes-magos`, lastModified: nuevo, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/como-escribir-carta-reyes-magos`, lastModified: nuevo, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/como-escribir-carta-papa-noel`, lastModified: nuevo, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/carta-olentzero`, lastModified: nuevo, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/carta-tio-de-nadal`, lastModified: nuevo, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/carta-apalpador`, lastModified: nuevo, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/chat-rey-melchor`, lastModified: edited, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-rey-gaspar`, lastModified: edited, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-rey-baltasar`, lastModified: edited, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-olentzero`, lastModified: edited, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-tio-de-nadal`, lastModified: edited, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/chat-apalpador`, lastModified: edited, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/it/befana`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/fr/saint-nicolas`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/en/santa-claus`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/en/elf`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/en/tooth-fairy`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/en/personalized-santa-message`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/en/personalized-santa-audio`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/en/elf-messages`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/en/tooth-fairy-message`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/en/santa-video-call-alternative`, lastModified: dic12, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/it/babbo-natale`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/it/elfo`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/fr/pere-noel`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/ca/xat-tio-de-nadal`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/eu/olentzero-txata`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/fr/lutin`, lastModified: edited, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/seres-magicos`, lastModified: hoy, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/en`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/it`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/fr`, changeFrequency: 'weekly', priority: 0.7 },
  ];
}
