/**
 * Plantillas de correo. Van a la persona adulta que cuida de la cuenta: sin nombres de niños, sin explicar la magia
 * y sin nada que un peque pueda leer por encima del hombro en una notificación (asunto neutro).
 */
import { annualPassActive } from '@/lib/billing';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const shell = (title: string, body: string, footer: string) =>
  `<!doctype html><html lang="es"><body style="margin:0;background:#0a1220;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e8f1ff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" style="max-width:520px;background:#111c33;border-radius:16px;padding:24px">
<tr><td><p style="margin:0 0 12px;font-size:20px;font-weight:800;color:#f6d77a">${esc(title)}</p>${body}
<p style="margin:20px 0 0;font-size:12px;line-height:1.5;color:#9fb0cf">${footer}</p></td></tr></table></td></tr></table></body></html>`;

const button = (href: string, label: string) =>
  `<p style="margin:16px 0"><a href="${esc(href)}" style="display:inline-block;background:#5eead4;color:#04302b;font-weight:800;text-decoration:none;padding:12px 20px;border-radius:12px">${esc(label)}</a></p>
<p style="margin:0;font-size:12px;word-break:break-all;color:#9fb0cf">${esc(href)}</p>`;

function footer(unsubscribeUrl?: string): { html: string; text: string } {
  if (!unsubscribeUrl) return { html: 'Te escribimos porque has pedido que te enviemos este enlace. No volveremos a escribirte por este motivo.', text: 'Te escribimos porque has pedido que te enviemos este enlace. No volveremos a escribirte por este motivo.' };
  return {
    html: `Recibirás novedades y ofertas de Línea Mágica porque lo has aceptado. <a href="${esc(unsubscribeUrl)}" style="color:#9fb0cf">Darme de baja</a>.`,
    text: `Recibirás novedades y ofertas de Línea Mágica porque lo has aceptado. Darme de baja: ${unsubscribeUrl}`,
  };
}

/** Un enlace del correo de guardado: qué es y adónde lleva. Sin nombres de niños, como todo el correo de la casa. */
export interface EnlaceGuardado {
  label: string;
  url: string;
}

/**
 * Los enlaces guardados que la persona ha pedido recibir (desde el 1-ene-2027 van TODOS los
 * del portal: el panel de padres y la pantalla del peque; desde el enlace de familia, además
 * el de familia y los de cada portal). Son la llave de la casa: sin cuentas ni contraseñas,
 * este correo es la única copia que queda fuera del móvil de la familia.
 */
export function savedLinkMail(links: EnlaceGuardado[], unsubscribeUrl?: string) {
  const f = footer(unsubscribeUrl);
  const uno = links.length === 1;
  const intro = uno
    ? 'Aquí tienes tu enlace. Guárdalo: quien lo tenga puede entrar, así que no lo compartas con quien no quieras que entre. Si pusiste un PIN, te lo pedirá al entrar.'
    : 'Aquí tienes tus enlaces. Guárdalos: quien los tenga puede entrar, así que no los compartas con quien no quieras que entre. Si pusiste un PIN, te lo pedirá al entrar.';
  const bloques = links
    .map((l) => `<p style="margin:18px 0 0;font-size:13px;font-weight:700;color:#9fb0cf">${esc(l.label)}</p>${button(l.url, uno ? 'Entrar' : l.label)}`)
    .join('');
  const texto = links.map((l) => `${l.label}:\n${l.url}`).join('\n\n');
  return {
    subject: 'Tu enlace de Línea Mágica',
    html: shell(
      uno ? 'Tu enlace guardado' : 'Tus enlaces guardados',
      `<p style="margin:0;font-size:15px;line-height:1.5">${intro}</p>${bloques}`,
      f.html,
    ),
    text: `${uno ? 'Tu enlace guardado' : 'Tus enlaces guardados'} de Línea Mágica:\n\n${texto}\n\nGuárdalos: quien los tenga puede entrar. Si pusiste un PIN, te lo pedirá al entrar.\n\n${f.text}`,
  };
}

/** Tras pagar: el enlace del pase. El nombre sigue el modelo en vigor (anual desde el 26-dic-2026). */
export function passMail(passLink: string) {
  const nombre = annualPassActive() ? 'Pase anual' : 'Pase de Navidad';
  return {
    subject: `Tu ${nombre} está activo`,
    html: shell(
      `Tu ${nombre} está activo`,
      `<p style="margin:0;font-size:15px;line-height:1.5">Gracias. Este es tu pase: guárdalo por si lo necesitas en otro móvil.</p>${button(passLink, 'Mi pase')}`,
      'Es un pago único, no una suscripción: no hay nada que cancelar. Si algo no funciona, responde a este correo.',
    ),
    text: `Gracias. Tu ${nombre} está activo.\n\nTu pase: ${passLink}\n\nEs un pago único, no una suscripción: no hay nada que cancelar. Si algo no funciona, responde a este correo.`,
  };
}

/** Aviso al dueño: ha llegado un comentario nuevo. El texto lo escribe una persona: siempre escapado. */
export function feedbackMail(f: { kind: string; kindLabel: string; message: string; email?: string | null; path?: string | null; adminUrl: string }) {
  const meta = [`Tipo: ${f.kindLabel}`, `Respuesta: ${f.email ? f.email : 'no ha dejado correo'}`, f.path ? `Desde: ${f.path}` : null].filter(Boolean) as string[];
  return {
    subject: `Comentario nuevo · ${f.kindLabel}`,
    html: shell(
      'Comentario nuevo',
      `<p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#9fb0cf">${meta.map(esc).join('<br>')}</p>
<p style="margin:0;padding:14px;border-radius:12px;background:#0a1220;font-size:15px;line-height:1.55;white-space:pre-wrap">${esc(f.message)}</p>${button(f.adminUrl, 'Ver todos los comentarios')}`,
      f.email ? 'Pulsa «Responder» para contestarle directamente.' : 'No ha dejado correo: no se le puede contestar.',
    ),
    text: `Comentario nuevo\n\n${meta.join('\n')}\n\n${f.message}\n\nVer todos: ${f.adminUrl}`,
  };
}
