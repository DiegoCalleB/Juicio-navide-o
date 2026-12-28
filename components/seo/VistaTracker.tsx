'use client';

import { useEffect } from 'react';
import { trackClient } from '@/lib/clientEvents';
import { origenEntradaCliente, paginaSegura } from '@/lib/vistaSeo';

/**
 * Apunta la visita de una superficie SEO al montar la página, una vez por
 * pestaña (como las demás vistas de cliente): qué página se ha visto
 * (`landing_vista` o `guia_vista`, con la página como detalle) y de dónde
 * venía la visita (`seo_origen`, agregado de landings y guías, con el mismo
 * vocabulario de orígenes que entrySource en el servidor). Son dos eventos
 * porque el apunte solo tiene un campo: en un solo evento no caben la página
 * y el origen a la vez. No pinta nada.
 */
export function VistaTracker({ tipo, pagina }: { tipo: 'landing' | 'guia'; pagina: string }) {
  useEffect(() => {
    trackClient(tipo === 'landing' ? 'landing_vista' : 'guia_vista', paginaSegura(pagina));
    trackClient('seo_origen', origenEntradaCliente(window.location.search, document.referrer, navigator.userAgent, window.location.hostname));
  }, [tipo, pagina]);
  return null;
}
