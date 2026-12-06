import { getSiteUrl } from '@/lib/site';

export const revalidate = 86400;

/** security.txt (RFC 9116): a quién avisar si alguien encuentra un fallo de seguridad. Sin datos personales: solo el formulario de contacto. */
export function GET() {
  const site = getSiteUrl();
  const expires = new Date(Date.now() + 330 * 86_400_000).toISOString();
  const body = [`Contact: ${site}/contacto`, `Expires: ${expires}`, 'Preferred-Languages: es, en', `Canonical: ${site}/.well-known/security.txt`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
}
