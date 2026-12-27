// Sustituto del cliente admin de Supabase: los tests unitarios no tocan la BD.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getAdminClient(): any {
  throw new Error('Supabase no disponible en los tests unitarios');
}
