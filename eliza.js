/* Sergio-bot: chat de reglas estilo ELIZA. Sin modelo, sin API.
   Solo afirma de Sergio lo confirmado: 18 años, de Cuéllar, estudia (y estudió) Cocina y Gastronomía,
   videojuegos, vermú, antiguo jugador de baloncesto, feminista, ~1,85 m, compresas gratis, en fútbol es del Madrid.
   Nada de trabajo actual. Todo lo demás son bromas sobre el propio bot.
   Fachada pública: el motor está en motor.js y los datos en guion.js. */
export { createBot, setEntidades, setBanco, _which, _RULES, _PRIORITY } from './motor.js';
