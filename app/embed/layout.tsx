import type { ReactNode } from 'react';

/**
 * Las rutas /embed/* viven dentro de iframes de webs externas: el fondo global de la web
 * (oscuro, puesto en globals.css sobre body) no debe pintar aquí, para que el widget se
 * integre en la página que lo acoge sea del color que sea. La tarjeta de la prueba de voz
 * lleva su propio fondo; el resto del lienzo queda transparente.
 */
export default function EmbedLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{'html, body { background: transparent !important; }'}</style>
      {children}
    </>
  );
}
