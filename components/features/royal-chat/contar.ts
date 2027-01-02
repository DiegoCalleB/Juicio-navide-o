/**
 * Contador propio de pulsaciones sociales (POST a /api/video): «seguir» (el icono de
 * Instagram del pie) y «wa» (compartir por WhatsApp en la portada). Sin datos
 * personales y sin terceros; nunca rompe nada.
 */
export function contar(ev: 'seguir' | 'wa') {
  try { void fetch('/api/video', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev }) }); } catch { /* nunca rompe */ }
}
