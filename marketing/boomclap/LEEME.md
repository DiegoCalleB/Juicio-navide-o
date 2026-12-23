# Boom Clap Challenge · Melchor y Chispa

- `boomclap_v5.mp4`: versión animada con cuatro caras y tres posturas de Melchor (1080 × 1920, 13 s, sin música: solo estallidos y papel).
- Primer estallido en 3,0 s (adelantado, es el gag). Segundo, el dorado, en 9,0 s: ahí debe caer el segundo «boom» al añadir la canción en la app.
- `boomclap_fotograma_inicial.png`: imagen aprobada. Referencias: Melchor en foto real (`main`, 19-dic) y Chispa de fieltro.
- `lamina.png` (caras), `respingo.png` y `manos.png`: imágenes generadas el 23-dic a partir del fotograma aprobado.
- Para rehacerlo, copiar la carpeta a un directorio temporal y ejecutar `python3 capas.py; python3 suelo.py; python3 caras.py; python3 poses.py; python3 audio3.py; bash render.sh` (`audio3.py` deja `foley.wav` y da un error al final, sin importancia; necesita `opencv-python-headless`, `numpy` y `ffmpeg`).
- Al publicar, marcar «Contenido generado por IA». Sin logo, web ni precios.
