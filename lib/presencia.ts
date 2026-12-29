/**
 * Los estados de la presencia del peque que distingue el panel de los padres
 * (V10 del plan de mejora del panel): no es lo mismo «no ha llegado a su portal»
 * que «llegó y aún no ha abierto su mensaje» que «ya lo abrió». La señal llega de
 * services/realtime: `visitedAt` (entró en su portal por primera vez) y `openedAt`
 * (abrió el mensaje de entrada). Función pura para poder probarla sin montar el panel.
 */
export type EstadoPresencia = 'abierto' | 'dentro-sin-abrir' | 'entro-sin-abrir' | 'sin-llegar';

export function estadoPresencia(p: { online: boolean; openedAt?: string; visitedAt?: string }): EstadoPresencia {
  if (p.openedAt) return 'abierto';
  if (p.online) return 'dentro-sin-abrir';
  if (p.visitedAt) return 'entro-sin-abrir';
  return 'sin-llegar';
}
