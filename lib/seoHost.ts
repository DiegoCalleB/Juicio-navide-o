/**
 * Protección de entornos: ¿esta petición llega por un host que NO debe indexarse?
 * Función pura (sin imports) para poder probarla sola. Reglas, de más a menos fuerte:
 *  1. SEO_NOINDEX=1 → siempre noindex (interruptor manual).
 *  2. ROOMS_STORE=memory → es el entorno de pruebas (datos en memoria): noindex. SEO_NOINDEX=0 desactiva solo esta regla (lo usan las pruebas e2e).
 *  3. Hosts de pruebas (localhost, *.railway.app) distintos del dominio público del sitio → noindex.
 *  Un dominio propio (cualquier otro que no sea de pruebas) NUNCA se bloquea, para no apagar la web por un error de configuración.
 */
const STAGING = /(^|\.)railway\.app$|^localhost$|^127\.0\.0\.1$/;
const norm = (h: string) => h.trim().toLowerCase().replace(/:\d+$/, '').replace(/^www\./, '');

export function shouldNoindexHost(host: string, siteHost: string, env: { SEO_NOINDEX?: string; ROOMS_STORE?: string }): boolean {
  if (env.SEO_NOINDEX === '1') return true;
  if (env.ROOMS_STORE === 'memory' && env.SEO_NOINDEX !== '0') return true;
  const h = norm(host.split(',')[0] ?? '');
  if (!h || !STAGING.test(h)) return false;
  return h !== norm(siteHost);
}
