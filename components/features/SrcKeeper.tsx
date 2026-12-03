'use client';

import { useEffect } from 'react';
import { keepSrc } from '@/lib/srcKeep';

/** No pinta nada: guarda el origen de la visita para atribuir el portal que se cree después. */
export function SrcKeeper({ src }: { src?: string | null }) {
  useEffect(() => keepSrc(src), [src]);
  return null;
}
