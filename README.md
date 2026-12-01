<div align="center">

# Sergio

**Una web de una sola página, hecha para abrirse desde un código QR.**

[![Ver web](https://img.shields.io/badge/Ver_la_web-ff3d6e?style=for-the-badge)](https://100584680-cell.github.io/Sergio/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-2ea44f?style=flat-square)

</div>

---

## Qué incluye

| Función | Descripción |
|---|---|
| **Portada** | Collage de fotos en movimiento con título grande |
| **Galería** | Cuadrícula de fotos con visor a pantalla completa |
| **Modo match** | Swipe de tarjetas, en móvil y en PC |
| **Minijuego** | Fútbol con tres modos (penaltis, muerte súbita, faltas con barrera), fuerza de disparo, portero que aprende y récord local |
| **Test de compatibilidad** | Porcentaje por nombre, solo de broma |
| **Preguntas frecuentes** | Desplegables |
| **Tema** | Modo claro y oscuro |
| **Responsive** | Pensada primero para móvil, optimizada para PC |

## Stack

- HTML, CSS y JavaScript puros en un único `index.html`: sin librerías, sin build.
- Fuente *Instrument Serif* de Google Fonts.
- Fotos en **WebP** con varios tamaños (`-400` portada, `-800` galería, `-1600` visor).

## Estructura

```text
├── index.html      toda la web: estilos, scripts y configuración
├── og.jpg          imagen de vista previa al compartir el enlace
├── fotos/          fotos en WebP (-400, -800, -1600)
├── viejo.html      versión anterior, sin uso
└── foto*.jpeg      fotos antiguas de la raíz, sin uso
```

Los enlaces, textos y pies de foto se editan en el bloque `CONFIG` de `index.html`.

## Ejecutar en local

```bash
python3 -m http.server 8000
```

Después, abre <http://localhost:8000>.

## Desplegar

1. **Settings → Pages**.
2. *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
3. Cada `push` a `main` se publica solo en 1-2 minutos.

## Añadir fotos

1. Genera las versiones WebP (`-400`, `-800`, `-1600`) y cópialas a `fotos/`.
2. Añade el nombre de la foto a la lista `FOTOS_BASE` de `index.html`.
3. Haz commit y push.

---

<div align="center">
<sub>Hecho por <a href="https://github.com/100584680-cell">Daniel</a></sub>
</div>
