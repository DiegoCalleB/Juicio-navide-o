/** Seres mágicos con sus páginas públicas (hub /seres-magicos). `pages` son rutas que existen hoy en el sitemap. */
export interface SerMagico { name: string; region: string; pages: { href: string; label: string }[]; note?: string }

export const SERES: SerMagico[] = [
  { name: 'Papá Noel', region: 'Navidad (España y resto del mundo)', pages: [
    { href: '/chat-papa-noel', label: 'Chat con Papá Noel' }, { href: '/carta-papa-noel', label: 'Cartas de Papá Noel para copiar' }, { href: '/como-escribir-carta-papa-noel', label: 'Cómo escribir la carta a Papá Noel' }, { href: '/renos-de-papa-noel', label: 'Los renos de Papá Noel' }, { href: '/audio-papa-noel-personalizado', label: 'Audio de Papá Noel personalizado' }, { href: '/alternativa-videollamada-papa-noel', label: 'Alternativa a la videollamada con Papá Noel' }] },
  { name: 'Los Reyes Magos', region: 'España, 5 y 6 de enero', pages: [
    { href: '/chat-reyes-magos', label: 'Chat con los Reyes Magos' }, { href: '/carta-reyes-magos', label: 'Cartas de los Reyes Magos para copiar' }, { href: '/como-escribir-carta-reyes-magos', label: 'Cómo escribir la carta a los Reyes' }, { href: '/cuenta-atras-reyes-magos', label: 'Cuántos días faltan para los Reyes Magos' }, { href: '/historia-reyes-magos', label: 'Historia de los Reyes Magos' }, { href: '/mensaje-reyes-magos-personalizado', label: 'Mensaje de los Reyes Magos personalizado' }] },
  { name: 'Rey Melchor', region: 'Reyes Magos', pages: [{ href: '/chat-rey-melchor', label: 'Chat con el Rey Melchor' }] },
  { name: 'Rey Gaspar', region: 'Reyes Magos', pages: [{ href: '/chat-rey-gaspar', label: 'Chat con el Rey Gaspar' }] },
  { name: 'Rey Baltasar', region: 'Reyes Magos', pages: [{ href: '/chat-rey-baltasar', label: 'Chat con el Rey Baltasar' }] },
  { name: 'Ratoncito Pérez', region: 'España, dientes de leche', pages: [
    { href: '/chat-ratoncito-perez', label: 'Chat con el Ratoncito Pérez' }, { href: '/carta-ratoncito-perez', label: 'Cartas del Ratoncito Pérez para copiar' }, { href: '/cuanto-deja-el-ratoncito-perez', label: 'Cuánto deja el Ratoncito Pérez' }, { href: '/cuento-ratoncito-perez', label: 'El cuento del Ratoncito Pérez' }] },
  { name: 'Elfo travieso (Chispa)', region: 'Navidad, desde el 1 de diciembre', pages: [
    { href: '/chat-elfo-navidad', label: 'Chat con el elfo travieso' }, { href: '/carta-elfo-travieso', label: 'Cartas del elfo travieso' }, { href: '/ideas-elfo', label: 'Ideas de travesuras del elfo' }, { href: '/nombres-elfo-travieso', label: 'Nombres para el elfo travieso' }, { href: '/diario-de-chispa', label: 'Diario del elfo Chispa' }, { href: '/mensajes-elfo-travieso', label: 'Mensajes del elfo travieso para copiar' }] },
  { name: 'Olentzero', region: 'País Vasco y Navarra, Nochebuena', pages: [{ href: '/chat-olentzero', label: 'Chat con Olentzero' }, { href: '/carta-olentzero', label: 'Cartas de Olentzero' }, { href: '/eu/olentzero-txata', label: 'Olentzero (euskera)' }] },
  { name: 'Tió de Nadal', region: 'Cataluña, Navidad', pages: [{ href: '/chat-tio-de-nadal', label: 'Chat con el Tió de Nadal' }, { href: '/carta-tio-de-nadal', label: 'Cartas del Tió de Nadal' }, { href: '/ca/xat-tio-de-nadal', label: 'Tió de Nadal (català)' }] },
  { name: 'Apalpador', region: 'Galicia, Nochevieja y Navidad', pages: [{ href: '/chat-apalpador', label: 'Chat con el Apalpador' }, { href: '/carta-apalpador', label: 'Cartas del Apalpador' }], note: 'Página en castellano.' },
  { name: 'Befana', region: 'Italia, 6 de enero', pages: [{ href: '/it/befana', label: 'La Befana (italiano)' }] },
  { name: 'Babbo Natale y el elfo', region: 'Italia', pages: [{ href: '/it/babbo-natale', label: 'Babbo Natale (italiano)' }, { href: '/it/elfo', label: 'Elfo (italiano)' }] },
  { name: 'Santa Claus y el elf', region: 'Inglés', pages: [{ href: '/en/santa-claus', label: 'Santa Claus (English)' }, { href: '/en/elf', label: 'Elf (English)' }, { href: '/en/tooth-fairy', label: 'Tooth Fairy (English)' }] },
  { name: 'Père Noël y le lutin', region: 'Francia', pages: [{ href: '/fr/pere-noel', label: 'Père Noël (français)' }, { href: '/fr/lutin', label: 'Lutin (français)' }, { href: '/fr/saint-nicolas', label: 'Saint-Nicolas (français)' }] },
  { name: 'Hada de los dientes', region: 'Inglés', pages: [{ href: '/en/tooth-fairy', label: 'Tooth Fairy (English)' }], note: 'Página en inglés. Su equivalente en castellano es el Ratoncito Pérez.' },
];
