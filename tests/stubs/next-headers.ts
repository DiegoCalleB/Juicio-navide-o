// Sustituto de 'next/headers': sin petición real, las cabeceras vienen vacías
// y no hay cookies. Las funciones puras bajo prueba no dependen de ellas.
export async function headers(): Promise<Headers> {
  return new Headers();
}
export async function cookies(): Promise<{ get: (name: string) => { value: string } | undefined }> {
  return { get: () => undefined };
}
