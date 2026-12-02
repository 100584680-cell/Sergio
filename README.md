<div align="center">

# Sergio

**Una web estática pensada para abrirse desde un código QR.**

[![Ver web](https://img.shields.io/badge/Ver_la_web-ff3d6e?style=for-the-badge)](https://100584680-cell.github.io/Sergio/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![Sin build](https://img.shields.io/badge/build-ninguno-2ea44f?style=flat-square)

</div>

---

## Qué incluye

| Función | Descripción |
|---|---|
| **Portada** | Collage de fotos en movimiento con título grande |
| **Galería** | Cuadrícula de fotos con visor a pantalla completa |
| **Modo match** | Swipe de tarjetas, en móvil y en PC |
| **Fútbol** | Tres modos (penaltis, muerte súbita, faltas con barrera), fuerza de disparo, portero que aprende y récord local |
| **Tres en raya** | Minijuego imposible contra Sergio (algoritmo minimax perfecto) |
| **Ajedrez** | Partida contra Sergio usando Stockfish en Web Worker y `chess.js` |
| **Sergio-bot** | Chat conversacional estilo ELIZA 100% por reglas, sin IA ni API externa |
| **Test de compatibilidad** | Porcentaje por nombre, solo de broma |
| **Preguntas frecuentes** | Desplegables |
| **Tema** | Modo claro y oscuro con persistencia en `localStorage` |
| **Responsive** | Pensada primero para móvil, optimizada para PC |

## Stack

- HTML, CSS y JavaScript nativos (ES Modules), sin frameworks ni paso de *build*.
- Hoja de estilos compartida (`styles.css`) entre la portada (`index.html`) y los minijuegos (`juegos.html`).
- Fuentes *Instrument Serif*, *Syne* y *Plus Jakarta Sans* de Google Fonts.
- Fotos en **WebP** con varios tamaños (`-400` portada, `-800` galería, `-1600` visor).
- Ajedrez impulsado por Stockfish (GPL-3.0) en `/stockfish`, `chess.js` (BSD-2) en `/vendor` y piezas `cburnett` (GPLv2+) en `/piezas`.

## Estructura

```text
├── index.html          página principal (portada, galería, match, test y FAQ)
├── juegos.html         página de minijuegos (fútbol, tres en raya, ajedrez y chat)
├── styles.css          estilos compartidos por ambas páginas
├── juegos-extra.js     lógica de tres en raya, ajedrez y UI del chat
├── eliza.js            fachada del bot (reexporta motor + guion)
├── motor.js            motor: pipeline de etapas, candidatos con puntuación y memoria
├── entender.js         funciones puras: cláusulas, negación, referencias, erratas, recetas
├── guion.js            índice de datos del bot (guion-base.js, texto.js, eliza-temas*.js)
├── eliza-temas*.js     reglas, respuestas y seguimientos temáticos del bot
├── eliza-comprende.js  capa de comprensión (tipos de frase, reflejo y plantillas)
├── eliza-persona.js    respuestas en personaje con datos confirmados de Sergio
├── eliza-doble.js      detecta dos temas en un mensaje y responde por ambos
├── eliza-entidades.js  cuadrícula tema x entidades (jugadores, juegos, platos...) y memoria de la pregunta pendiente; se carga al abrir el chat
├── tests/              banco de pruebas (node tests/run.mjs compare; node tests/esperado.mjs)
├── fotos/              fotos en WebP (-400, -800, -1600)
├── piezas/             piezas de ajedrez en SVG
├── stockfish/          motor de ajedrez (Web Worker)
├── vendor/             chess.js
└── og.jpg              imagen de vista previa al compartir el enlace
```

Para añadir un tema o regla al bot basta con editar los datos (`eliza-temas6.js` o `guion-base.js`), sin tocar `motor.js`. Antes de subir cambios: `node tests/run.mjs compare` y `node tests/esperado.mjs`.

### Banco de ejemplos (búsqueda por parecido)

`banco-ejemplos.js` (datos) y `banco.js` (motor TF-IDF con trigramas de caracteres) se cargan bajo demanda al abrir el chat. Cada bloque es una intención: `# id | gancho`, líneas `? frase de ejemplo` y líneas `= respuesta`. Para ampliar basta con añadir bloques; no hay que tocar el motor. El banco compite con las reglas: solo responde si el parecido supera un umbral que sube con la fuerza de la mejor regla específica (las reglas fuertes, Imanol, seguridad, dirección, amigos y minijuegos mandan). Medir: `node tests/banco.mjs [-v] [--validacion]`. Sin banco: `SIN_BANCO=1 node tests/run.mjs compare`.

**Clasificador de intención.** Dentro de `banco.js`, un Naive Bayes multinomial se entrena al cargar con las propias formulaciones del banco (mismas señales: palabras y trigramas; sin datos nuevos, sin red, ~1 ms). Da una probabilidad por intención y se fusiona con el parecido: si el clasificador y el vecino más parecido coinciden, la confianza sube (`PESO_CLASIF`); el orden final sale de esa suma. Se atenúa cuando la frase tiene poco contenido conocido (`MIN_PAL`, cobertura de palabras), no actúa en frases de 3 palabras o menos ni en seguimientos (`y…`, `pero…`) ni en la etapa temprana `banco_alto`, y las reglas fuertes siguen ganando. Medir con `node tests/banco.mjs [--validacion|--ciega]`.

**Memoria de corto plazo.** `motor.js` guarda en memoria del navegador (solo esa pestaña, nada va a ningún servidor) los últimos 3 mensajes del usuario y las respuestas del bot (`hist`). La etapa `contexto` va después de las reglas fijas, el modo triste, los minijuegos y las referencias, y solo actúa con frases cortas de seguimiento: "vuelve a lo primero", "cuál prefieres / cuál de los dos" entre dos cosas de las que se acaba de hablar (sin inventar gustos de Sergio), "y tú / y a ti" tras un gusto del usuario, "otro / otra" (repite la pregunta anterior para otra variante), "y qué hace" sobre Sergio mientras se hablaba de Sergio. Más allá de 3 mensajes el bot no recuerda el hilo (el nombre y los gustos del usuario van aparte). Casos en `tests/esperado.mjs` y cadenas en `tests/corpus.mjs`.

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

**Ajuste del clasificador (2 dic).** `PESO_CLASIF` sube a 0,9 y `P_MIN` baja a 0,35 (el clasificador pesa más cuando coincide con el vecino más parecido); en `motor.js`, si una regla específica ya cubre la frase (cobertura 0,4 o más), el clasificador solo puede sumar 0,2 al parecido. Se amplió el banco con más formulaciones para las intenciones más flojas (despedidas, aburrimiento, cansancio y sueño, vermú, creador, cómo funciona, etc.). Hay series de validación nuevas (`--nueva`, `--nueva2`) y más negativos. Se probaron y se descartaron bigramas de palabras y reducción de sufijos: no mejoraron.

**Plantillas ricas (2 dic).** El banco pasa de 2 respuestas por intención en la mayoría de los casos a 3 o 4 (unas 190 respuestas nuevas, más variedad de tono, sin datos nuevos de Sergio: solo lo confirmado, y siempre en tono afectuoso). En `eliza-comprende.js`, las frases tipo "me da rabia / vergüenza / pena / pereza / asco" y "estoy de los nervios" usan plantillas propias por ánimo en lugar de la genérica. Las reglas fijas no cambian. Medir: `node tests/run.mjs compare`, `node tests/esperado.mjs`, `node tests/banco.mjs [--validacion|--nueva|--nueva2]`.

**Palabras clave (2 dic).** `banco-claves.js` añade unas 1.200 palabras clave sueltas y unos 1.700 duos (dos o más palabras en cualquier orden) por intención, en dos niveles de peso. Se suman al parecido del banco como un bonus de hasta 0,3 que va por índice palabra a intención (la búsqueda sigue en torno a 0,5 ms). Las palabras muy comunes solo valen dentro de un duo, una palabra suelta tiene tope, el bonus baja si la frase trae muchas palabras que el banco no conoce, y no se impone a una regla con cobertura de 0,5 o más. Un tercer nivel de claves se probó y no mejoró nada, así que se quitó. Medir: `KB=0|1|2 node tests/banco.mjs` y `KB=0|1|2 node tests/ciega3.run.mjs [--c4]` (sets ciegos de esa noche, `tests/ciega3.mjs`).
