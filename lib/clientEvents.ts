/** Contadores propios desde el navegador (sin datos personales). Nunca rompe nada y cuenta una vez por pestaña. */
export function trackClient(ev: 'correo_ver' | 'comentarios_abrir'): void {
  try {
    const key = `lm_ev_${ev}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
    void fetch('/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev }) })
      .then((r) => r.text()) // se lee la respuesta entera para que la conexión se cierre
      .catch(() => undefined);
  } catch {
    /* sin almacenamiento: no se cuenta */
  }
}
