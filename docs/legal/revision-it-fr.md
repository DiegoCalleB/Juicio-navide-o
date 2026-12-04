# Revisión jurídica de los textos legales IT/FR (para un abogado)

Esto **no es asesoramiento legal**: es el material para que un jurista (idealmente con experiencia en RGPD y consumo en Italia y Francia) revise los borradores antes de abrir esos mercados al público.

## Qué hay que revisar
| Documento | Ruta | Fichero |
|---|---|---|
| Privacidad IT | `/it/privacy` | `app/it/privacy` |
| Condiciones IT | `/it/termini` | `app/it/termini` |
| Privacidad FR | `/fr/confidentialite` | `app/fr/confidentialite` |
| Condiciones FR | `/fr/conditions` | `app/fr/conditions` |
Base: los textos en español (`/privacidad`, `/terminos`), traducidos y adaptados. Todo se publica como borrador.

## Hechos del servicio (para el abogado)
- Web/PWA. Los adultos (padres) crean un «portal» con **solo el nombre de pila del menor**; el acceso es por enlace privado (token), sin registro.
- Sin cookies de terceros; métricas propias sin IP, sin edad y sin datos de menores. Una cookie firmada solo para el dueño.
- Los portales se borran solos tras un plazo (ver `/privacidad`).
- Correo opcional para guardar el enlace; novedades con casilla aparte, sin marcar y con versión de consentimiento (`CONSENT_VERSION`).
- Encargados/proveedores: Supabase (base de datos), Railway (alojamiento), ElevenLabs (voz, en versión ES; IT/FR son solo texto), Resend (correo), Stripe (pagos, hoy apagados; «apoyo voluntario» apagado).
- Pagos apagados (`PAYMENTS_OFF=1`): hoy todo es gratis.
- Responsable del tratamiento: el titular del servicio (completar razón social, NIF/VAT, dirección, contacto).

## Lista de comprobación
1. **Responsable e identificación**: datos del titular y contacto; representante en la UE si procede; obligaciones de identificación del prestador (Italia: D.Lgs. 70/2003; Francia: LCEN, mentions légales — **¿falta una página «Mentions légales»?**).
2. **Menores y consentimiento (art. 8 RGPD)**: edad digital de consentimiento (Italia 14, Francia 15). El servicio lo contrata un adulto, pero trata el nombre de un menor: confirmar base jurídica y la redacción de «el adulto declara ser titular de la patria potestad».
3. **Base jurídica y finalidades** por tratamiento: portal, correo de recuperación, novedades (consentimiento), métricas, comentarios.
4. **Derechos y autoridades**: Garante per la protezione dei dati personali (IT) y CNIL (FR); texto de derechos, plazos y vía de reclamación correctos en cada idioma.
5. **Transferencias fuera del EEE** (proveedores de EE. UU.): garantías (cláusulas tipo / Data Privacy Framework) y su mención.
6. **Conservación**: plazos reales de borrado coherentes con el producto y con el texto.
7. **Consumo**: derecho de desistimiento y contenido digital (Italia: Codice del Consumo; Francia: Code de la consommation), información precontractual, precios con IVA, mediación (Francia: obligación de indicar un médiateur de la consommation; Italia: plataforma ODR/ADR). Hoy gratis; revisar antes de reactivar cobros.
8. **Cookies/trazadores**: confirmar que no hace falta banner (solo contadores propios sin cookies); en Francia, criterios de la CNIL para audiencia exenta de consentimiento.
9. **Donaciones/«apoyo voluntario»** (si se activan): tratamiento fiscal y normas de Stripe.
10. **Tono**: contratos de consumo en italiano/francés claros y completos; revisar traducción jurídica y registro formal (Lei / vous).
11. **Fantasía y publicidad**: confirmar que las promesas comerciales (p. ej. «gratis», «privado») son ciertas y no inducen a error.
12. **Propiedad intelectual**: uso de imágenes y personajes (Befana, Saint Nicolas, etc.) y de los textos.

## Antes de publicar
- Sustituir los marcadores de borrador por los datos reales del titular.
- Guardar fecha y versión de cada texto aprobado y, si cambia, subir `CONSENT_VERSION`.
- Mantener el aviso de «borrador» hasta recibir el visto bueno del abogado.
