# Sergio Magdaleno · Las pruebas gráficas

Web de una sola página (HTML + CSS + JS, sin dependencias ni build) a la que se entra por QR.
Publicada con GitHub Pages: https://100584680-cell.github.io/Sergio/

## Estructura

- `index.html`: toda la web. Lo editable (Instagram, correo, captions) está en el bloque `CONFIGURACIÓN`.
- `fotos/`: las fotos que carga la web, en WebP (`-800` para tarjetas y galería, `-1600` para el visor).
- `originales/`: fotos originales sin tocar (`sin_usar/` guarda las que no están en la web).
- `og.jpg`: imagen de la vista previa al compartir el enlace (WhatsApp, Instagram, etc.).
- `herramientas/optimizar_fotos.py`: prepara las fotos y actualiza la lista de `index.html`.

## Añadir fotos

1. Copia la foto nueva a `originales/` (por ejemplo `foto42.jpg`).
2. `pip install pillow` (una vez) y `python3 herramientas/optimizar_fotos.py`.
3. Sube los cambios. Si quieres pie de foto, añádelo en `CONFIG.captions` de `index.html`.

## Probar en local

    python3 -m http.server 8000

y abre http://localhost:8000
