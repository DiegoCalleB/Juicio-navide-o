# Marca y entidad: Línea Mágica España frente a servicios de nombre parecido

Objetivo: que en España la búsqueda «Línea Mágica» y las respuestas de IA resuelvan
siempre a **Línea Mágica España (lineamagica.es)** y no a servicios de nombre parecido
de otros países (lineamagica.app / lineamagica.mx). Sin atacar a nadie: se gana con
entidad clara, consistencia y autoridad externa.

## Definición canónica (usar literal en todos los perfiles)

> Línea Mágica (lineamagica.es) es un servicio web de España: un chat privado donde
> Papá Noel, los Reyes Magos, el elfo travieso Chispa o el Ratoncito Pérez escriben a
> un niño por su nombre; los mensajes los escribe y controla su familia, sin descargas
> ni cuentas.

Diferenciación veraz: España; chat en el navegador sin app ni cuentas; la familia
escribe y controla los mensajes (ninguna IA improvisa con el niño); voz opcional del
personaje; solo nombre de pila; borrado a 45 días; gratis por ahora sin tarjeta;
personajes regionales Olentzero, Tió de Nadal y Apalpador.

## Ya hecho en el sitio

- Schema `Organization`/`WebSite`/`WebApplication` canónicos en `lib/seo.ts`
  (`organizationLd`, `webSiteLd`) con `alternateName` «Línea Mágica España» y
  «lineamagica.es», `areaServed` España, `sameAs` con los perfiles oficiales y
  `disambiguatingDescription` explícita. Presentes en home, `/guia` y todas las
  guías (`GuidePage`), no solo en la portada.
- `/sobre-linea-magica`: H1 «Qué es Línea Mágica España», sección «no es una app de
  llamadas con IA» y FAQ de marca (¿es de España?, ¿es lo mismo que lineamagica.app?).
- Home: bloque «¿Qué es Línea Mágica España?», enlaces destacados por temporada y
  pie con Guía / Sobre / chats (estructura para sitelinks de marca).
- `llms.txt`: título y definición canónica, desambiguación frente a
  lineamagica.app/.mx y perfiles oficiales.

## Perfiles y directorios a reclamar (mismo nombre y descripción)

Usar siempre nombre «Línea Mágica España» o «Línea Mágica» + enlace a lineamagica.es
y la definición canónica. Marcar fecha al completar:

- [ ] Instagram @lineamagica.es — bio con «España» y enlace (ya existe).
- [ ] TikTok @lnea.mgica — valorar cambiar a un handle con «es» si queda libre.
- [ ] YouTube — nombre del canal «Línea Mágica España», descripción canónica.
- [ ] Facebook — página con descripción canónica y enlace.
- [ ] Pinterest — tableros por trastada/idea enlazando a /ideas-elfo/N.
- [ ] Product Hunt (versión en inglés) y directorios de productos familiares.
- [ ] Google Business Profile solo si aplica como servicio con área de servicio.
- [ ] Wikidata: crear ítem solo cuando haya referencias independientes suficientes.

## Autoridad externa (outreach, sin spam)

- Blogs de crianza y Navidad en España: ofrecer el recurso gratuito concreto
  (24 trastadas del elfo, cartas para copiar, cuenta atrás de Reyes) con enlace a
  la página correspondiente, no a la home.
- Prensa local y revistas de planes con niños en diciembre y enero: ángulo
  «alternativa sin IA improvisando: la familia escribe los mensajes».
- Comunidades de padres (foros/grupos) participando con ayuda real, sin autopromo
  repetida.
- Datos propios en enero (portales creados, personajes favoritos) como nota
  publicable con cifras agregadas y anónimas.

## Checklist Search Console / Bing (marca)

- [ ] Verificar lineamagica.es en Search Console y Bing Webmaster; enviar sitemap.
- [ ] Inspeccionar y pedir indexación: `/`, `/guia`, `/sobre-linea-magica` y las
      landings de temporada.
- [ ] Revisar consultas de marca por separado y solo país España: «linea magica»
      (sin tilde, la que hoy puede perder frente al competidor según
      ubicación/personalización), «línea mágica» y «lineamagica». Anotar posición,
      impresiones, CTR y qué URL posiciona (la home debe ser el resultado de marca
      principal; /guia como sitelink/apoyo). Ajustar title/meta si hay impresiones
      sin clic.
- [ ] Verificar la SERP de «linea magica» en incógnito y con ubicación España,
      distinguiendo anuncios y listados de app de los resultados orgánicos: el
      objetivo es ganar el orgánico en ES, no competir con un anuncio.
- [ ] Señales externas que faltan para ganar la query exacta: perfiles con el
      nombre exacto, menciones en medios/blogs de España y enlaces con anchor de
      marca («Línea Mágica» / «linea magica») hacia la home.
- [ ] Comprobar sitelinks de marca y que apuntan a Guía, chats y Sobre.
- [ ] Medición GEO mensual con el set fijo de prompts, incluyendo «¿qué es Línea
      Mágica?» y «¿Línea Mágica es una app de llamadas?»; registrar si cita
      lineamagica.es y con qué descripción.
