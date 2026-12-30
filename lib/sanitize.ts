/** Normaliza texto de usuario: sin control chars, sin <>`, espacios colapsados. */
export function sanitizeText(input: string): string {
  return input
    .normalize('NFC')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F-\u009F​-‏‪-‮⁦-⁩]/g, ' ')
    .replace(/[<>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Como sanitizeText pero conservando los saltos de línea: la carta a los
 * Reyes es un texto con forma (saludo, cuerpo y firma en líneas propias) y
 * su gracia se pierde si se aplana a un solo párrafo. Colapsa los espacios
 * horizontales y deja como mucho una línea en blanco seguida.
 */
export function sanitizeLetterText(input: string): string {
  return input
    .normalize('NFC')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, ' ')
    .replace(/[<>`]/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
