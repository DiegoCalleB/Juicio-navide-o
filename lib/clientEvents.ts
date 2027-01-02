/** Contadores propios desde el navegador (sin datos personales). Nunca rompen nada. */

/** Eventos de «vista» que se cuentan una vez por pestaña. */
export function trackClient(ev: 'correo_ver' | 'comentarios_abrir' | 'extra_pase_tarjeta_vista' | 'segundo_ser_tarjeta_vista' | 'compartir_nochebuena_vista' | 'compartir_reyes_vista' | 'ratoncito_tarjeta_vista' | 'landing_vista' | 'guia_vista' | 'seo_origen' | 'demo_doble_vista' | 'insta_seguir_vista' | 'flujo_paso_mensaje' | 'flujo_paso_previa' | 'flujo_paso_enlaces' | 'flujo_paso_entrega', detail?: string): void {
  try {
    const key = `lm_ev_${ev}${detail ? `_${detail}` : ''}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
    send(ev, detail);
  } catch {
    /* sin almacenamiento: no se cuenta */
  }
}

export type ClickEvent = 'cta_crear' | 'red_clic' | 'compartir_red' | 'compartir_click' | 'compartir_vista' | 'enlace_guardar' | 'instalar' | 'idioma_cambio' | 'contacto_clic' | 'extra_pase_clic' | 'prensa_clic' | 'portfolio_clic' | 'prueba_voz' | 'prueba_voz_embed' | 'prueba_voz_muestra' | 'prueba_voz_dictado' | 'panel_dictado' | 'panel_frase' | 'extra_pase_tarjeta_clic' | 'segundo_ser_tarjeta_clic' | 'trustpilot_clic' | 'compartir_nochebuena_click' | 'compartir_reyes_click' | 'compartir_portada_click' | 'invitar_clic' | 'ayuda_abrir' | 'ayuda_pregunta' | 'ayuda_cta' | 'ratoncito_tarjeta_clic' | 'prueba_voz_compartir' | 'prueba_voz_micro_bloqueado' | 'demo_doble_inicio' | 'demo_doble_ciclo' | 'insta_seguir_clic' | 'flujo_rescate' | 'flujo_mensaje' | 'flujo_correo' | 'flujo_sin_correo' | 'flujo_fin';

/** Pulsaciones de botones: cada pulsación cuenta. `detail` dice cuál (posición, red, canal…); el servidor solo acepta valores de su lista. */
export function trackClick(ev: ClickEvent, detail?: string): void {
  send(ev, detail);
}

function send(ev: string, detail?: string): void {
  try {
    const body = JSON.stringify({ ev, ...(detail ? { d: detail } : {}) });
    // sendBeacon sobrevive a un cambio de página (enlaces que salen de la web) y no deja la conexión abierta.
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function' && navigator.sendBeacon('/api/evento', new Blob([body], { type: 'application/json' }))) return;
    void fetch('/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }).then((r) => r.text()).catch(() => undefined);
  } catch {
    /* nunca rompe */
  }
}
