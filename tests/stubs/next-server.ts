// Sustituto de 'next/server': `after` no se usa en las funciones puras bajo prueba.
export function after(_fn: unknown): void {
  /* sin efectos en los tests */
}
