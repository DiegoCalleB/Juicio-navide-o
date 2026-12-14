/**
 * Portales de pruebas (decisión del dueño, 11-dic): si el nombre del peque o el del personaje (alias del elfo) es «test», «prueba»…,
 * no se cuenta nunca en las métricas (portales creados, familias nuevas, topes de pase). El portal se crea igual.
 */
const TEST = /(^|[^a-z0-9])(test|tests|testing|tester|prueba|pruebas|probando|asdf|qwerty)([^a-z0-9]|$)/;

export function isTestName(name: string | null | undefined): boolean {
  if (!name) return false;
  const n = name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  return TEST.test(n);
}
