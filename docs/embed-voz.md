# Prueba de voz embebible

La prueba de voz de la portada («escribe un mensaje cortito y escúchalo con la voz del
personaje») también vive en una página pensada para incrustarla en webs externas, por
ejemplo en los artículos de los medios colaboradores:

**https://www.lineamagica.es/embed/voz**

Es la misma demo y el mismo endpoint (`POST /api/voice-demo`), con las mismas guardas:
máximo 140 caracteres, filtro de contenido, 5 generaciones por minuto e IP y un tope
diario global (`VOICE_DEMO_DAILY_LIMIT`, 200 al día por defecto) que protege el coste
de ElevenLabs aunque un medio grande la incruste. Las escuchas hechas desde el widget
se cuentan aparte en las métricas como `prueba_voz_embed`.

## Cómo incrustarla

Pega este código donde quieras que aparezca. El ancho se adapta al hueco y el alto
recomendado es 780 px:

```html
<iframe
  src="https://www.lineamagica.es/embed/voz"
  title="Prueba de voz de Línea Mágica"
  width="100%"
  height="780"
  style="border: 0; border-radius: 16px; max-width: 480px;"
  loading="lazy"
  allow="microphone; autoplay"
></iframe>
```

El alto de 780 cubre la demo completa incluso en columnas estrechas (a 320 px de ancho el contenido mide 764 px).

El permiso `microphone` del atributo `allow` es imprescindible: sin él el navegador bloquea el micrófono dentro del iframe y el botón de dictar no funciona (escribir y escuchar sí).

Si el código se pega sin ese permiso, quien pulse el botón de dictar no se encuentra un error genérico: el propio widget le avisa de que la página tiene el micrófono bloqueado y de cómo se arregla (`allow="microphone"` en el iframe). El aviso hace así el trabajo de avisar al socio que lo pegó mal, y cada vez que salta queda contado en las métricas como `prueba_voz_micro_bloqueado`.

No hay que añadir nada más: el propio widget lleva una línea de atribución
(«Hecho con Línea Mágica») que enlaza a la portada, y el enlace «Abre el portal de
tu peque» que aparece tras escuchar una voz lleva a Línea Mágica en la ventana
principal.
