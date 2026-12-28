/**
 * Concordancia en plural para los personajes que hablan como grupo.
 * Hoy solo «Los tres Reyes» (reyes_magos): su shortName es plural («Los tres Reyes»)
 * y los verbos que le cuelgan en el panel de padres deben ir en plural
 * («Los tres Reyes ya han contestado», no «ya ha contestado»).
 */
export function esPersonajePlural(characterId: string): boolean {
  return characterId === 'reyes_magos';
}

/** Elige la forma verbal según el personaje: enPlural(id, 'ha', 'han') → 'han' para los tres Reyes. */
export function enPlural(characterId: string, singular: string, plural: string): string {
  return esPersonajePlural(characterId) ? plural : singular;
}
