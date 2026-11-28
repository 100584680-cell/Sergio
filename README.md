# Sergio

Web de una sola página (broma entre amigos), pensada para abrirse desde un código QR. Estática: HTML, CSS y JavaScript en un único `index.html`, sin dependencias ni paso de compilación.

Publicada con GitHub Pages: https://100584680-cell.github.io/Sergio/

## Qué incluye

- Portada con collage de fotos en movimiento.
- Galería de fotos con visor.
- Modo "match" (swipe) y un minijuego de fútbol.
- Modo claro/oscuro.

## Stack

- HTML5, CSS3 y JavaScript sin librerías.
- Fuente Instrument Serif (Google Fonts); el resto, fuentes del sistema o incluidas en la página.
- Fotos en WebP (dos tamaños por foto: `-400`, `-800` y `-1600` según el uso).

## Estructura

```
index.html      toda la web (estilos, scripts y configuración)
og.jpg          imagen de vista previa al compartir el enlace
fotos/          fotos en WebP (-400 hero, -800 galería, -1600 visor)
viejo.html      versión anterior, ya sin uso
foto*.jpeg/jpg  fotos originales antiguas en la raíz, ya sin uso
```

Lo editable (enlaces, textos y pies de foto) está en el bloque `CONFIG` de `index.html`.

## Ejecutar en local

```
python3 -m http.server 8000
```

y abrir http://localhost:8000

## Desplegar

Settings > Pages > "Deploy from a branch" > rama `main`, carpeta `/ (root)`. Cada push a `main` se publica solo en 1-2 minutos.

## Añadir fotos

1. Generar las versiones WebP (`-400`, `-800`, `-1600`) y copiarlas a `fotos/`.
2. Añadir el nombre de la foto a la lista `FOTOS_BASE` en `index.html`.
3. Hacer commit y push.
