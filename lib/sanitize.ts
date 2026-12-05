/** Normaliza texto de usuario: sin control chars, sin <>`, espacios colapsados. */
export function sanitizeText(input: string): string {
  return input
    .normalize('NFC')
     
    .replace(/[\u0000-\u001F\u007F-\u009F​-‏‪-‮⁦-⁩]/g, ' ')
    .replace(/[<>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
