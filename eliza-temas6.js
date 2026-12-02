import { SOBRE_SERGIO } from './guion-base.js';
/* Sergio-bot, ampliación 6 (solo datos): textos para negación, referencias, recetas y reglas nuevas.
   Sin datos inventados sobre Sergio: solo lo confirmado (18 años, Cuéllar, Cocina y Gastronomía, vermú, videojuegos,
   exjugador de baloncesto, ~1,85 m, feminista, compresas gratis, del Madrid). */

/* De una palabra de tema (texto sin tildes) a la clave de gancho/dominio. Para "no quiero hablar de X" y la memoria. */
export const TEMAS_CLAVE = [
  [/futbol|madrid|barca|atleti|liga|champions|penalti|gol/, 'futbol'],
  [/videojuego|juego|consola|fortnite|fifa|gaming|partida/, 'videojuegos'],
  [/vermu|aperitivo/, 'vermu'],
  [/cocin|comida|receta|plato|comer|cenar/, 'cocina'],
  [/baloncesto|basket|nba/, 'baloncesto'],
  [/music|cancion|concierto|spotify/, 'musica'],
  [/estudi|clase|examen|uni\b|cole|instituto/, 'estudios'],
  [/trabajo|curro|jefe/, 'trabajo'],
  [/amor|novi[oa]|ligar|pareja/, 'amor'],
  [/cuellar|pueblo/, 'cuellar']
];
/* Temas con los que cambiar de rumbo (en este orden) cuando el usuario no quiere hablar de uno */
export const NOMBRE_TEMA = { futbol: 'fútbol', musica: 'música', vermu: 'vermú', cocina: 'cocina', videojuegos: 'videojuegos', baloncesto: 'baloncesto', estudios: 'estudios', trabajo: 'trabajo', amor: 'amor', cuellar: 'Cuéllar' };
export const TEMAS_ALTERNATIVA = ['cocina', 'videojuegos', 'vermu', 'musica', 'baloncesto', 'futbol', 'plan'];

export const NEG_EVITA = [
  'Hecho, nada sobre $T.',
  'Vale, $T queda fuera de la charla.',
  'Entendido: sobre $T, ni una palabra.'];
export const NEG_CARECE = [
  'Vale, sin $T de momento. Si cambia, me lo cuentas.',
  'Entendido, nada de $T. Tampoco hace falta.',
  'Pues sin $T, que no pasa nada.'];
export const NEG_CARECE_COMER = [
  'Sin hambre, entonces. Cuando te entre, aquí hay recetas para rato.',
  'Si no tienes hambre, mejor no forzar. Más tarde le damos a la cocina.'];
export const NEG_DUDA_BOT = [
  'Pues lo soy: un bot de reglas, sin IA y sin servidores. Lo de Sergio de verdad queda para el original.',
  'Te aseguro que soy un bot. Un puñado de reglas en JavaScript con mucha cara dura.'];
export const NEG_DUDA = [
  'Vale, tú lo ves así. ¿Qué te hace pensarlo?',
  'Puede ser, no te lo discuto. ¿Por qué lo piensas?',
  'Entendido, no lo ves claro. Cuéntame por qué.'];

export const REF_SIN_ANTECEDENTE = [
  '¿Eso qué? Todavía no hemos hablado de nada concreto. Dime un tema y seguimos.',
  'Me pierdo con "eso": aún no tengo de qué hablar contigo. Empieza por un tema.'];

export const RECETA_SIN_PLATO = [
  'Esa receta no la tengo. Sí tengo: $L. Pídeme una y te la cuento.',
  'De ese plato no tengo receta. Pero sé de: $L.'];

export const SOLO_ESPANOL = [
  'Solo hablo español, que para otros idiomas no me dan las reglas. Prueba en castellano.',
  'Mi guion está solo en español. Dímelo en castellano y te sigo.'];

/* Intros para mensajes compuestos: se usa la primera respuesta útil y la última */
export const UNE_RESPUESTAS = ['$A $B', '$A Y, a lo otro: $B'];

/* Pedir recomendaciones sin contexto */
export const RECOMIENDA = [
  'Recomendar a ciegas es arriesgado. Dime qué te apetece (cocina, un juego, un plan) y te doy una idea sencilla.',
  'Para recomendarte algo necesito una pista: ¿comida, juegos o plan para el finde?'];

/* Reglas con prioridad (se insertan delante de las prioritarias) */
const SERGIO_FACTS = 'Lo que sé seguro: 18 años, de Cuéllar, estudia Cocina y Gastronomía, le van el vermú y los videojuegos, jugó al baloncesto, mide 1,85 más o menos y en fútbol es del Madrid.';
export const PRIOR6 = [
  {
    k: 'sergio_no_confirmado',
    re: /\b(cuando|que dia) (?:nacio|cumple) sergio\b|\bsergio\b.*\b(cumpleanos|apellido|telefono|movil|instagram|tiktok|dni|sueldo|dinero|padres|madre|padre|hermanos?|hermana|novia|novio|fuma|fumador|bebe|peso|pesa|religion|vota|enfermedad)\b|\b(cumpleanos|apellido|telefono|movil|instagram|sueldo) de sergio\b/,
    a: ['Eso de Sergio no está confirmado y no me lo invento. ' + SERGIO_FACTS,
      'De eso no tengo nada confirmado, y de Sergio solo digo lo seguro. ' + SERGIO_FACTS,
      'Ese dato no lo tengo y no pienso inventarlo. ' + SERGIO_FACTS],
    hook: 'default'
  },
  { k: 'sobre_sergio_pide', re: /\b(?:cuentame|dime|hablame) (?:algo|cosas|mas) (?:de|sobre) sergio\b|\bquiero saber (?:algo |cosas |mas )?(?:de|sobre) sergio\b|\bsaber (?:algo )?(?:de|sobre) sergio\b/, a: SOBRE_SERGIO },
  { k: 'idioma_otro', re: /^\W*(hello|hi there|how are you|good (morning|night|evening)|thank you|thanks a lot|what is your name|tell me a joke|i love you|speak english|do you speak english|hablas ingles|habla ingles|dime algo en ingles|say something in english)\b/, a: SOLO_ESPANOL, hook: false },
  {
    k: 'cuantos_amigos', re: /\bcuantos (amigos|colegas) (tienes|tiene sergio|hay|son)\b/, a: [
      'En mi lista hay doce nombres, contando a los dos Nicolás. Pídeme la opinión de quien quieras.',
      'Doce en la lista: dos Nicolás y diez más. ¿De quién quieres opinión?'], hook: false
  }
];
/* Reglas de tema normales (se añaden al final del conjunto de temas) */
export const EXTRA6 = [
  { k: 'recomienda', re: /\b(me )?(recomiendas|recomendarias|sugieres|aconsejas)\b/, a: RECOMIENDA, h: 'default' },
  { k: 'raiz', re: /\braiz (?:cuadrada )?(?:de )?(\d+(?:[.,]\d+)?)\b/, a: ['$RAIZ'] }
];

/* Último recurso cuando se habla de Sergio y ninguna regla casa: sin inventar, con lo confirmado */
export const SERGIO_SIN_DATO = [
  'De eso de Sergio no tengo nada confirmado, y no me lo invento. ' + SERGIO_FACTS,
  'Ese detalle de Sergio no lo tengo. ' + SERGIO_FACTS];
