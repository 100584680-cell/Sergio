/* Sergio-bot: chat estilo ELIZA. Solo reglas y palabras clave, sin modelo ni API.
   Datos usados (todos ya presentes en la web o dados por el usuario): cuellarano, 18 años,
   cocinero (commis en La Brasería de Cuéllar, ciclos de Cocina y Gastronomía), videojuegos,
   vermú, gastronomía, antiguo jugador de baloncesto, feminista, 1,85 m aprox., compresas gratis. */

const strip = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u');

const SWAP = {
  yo: 'tú', me: 'te', mi: 'tu', mis: 'tus', mio: 'tuyo', mia: 'tuya', conmigo: 'contigo',
  soy: 'eres', estoy: 'estás', tengo: 'tienes', quiero: 'quieres', puedo: 'puedes', voy: 'vas',
  creo: 'crees', siento: 'sientes', necesito: 'necesitas', hago: 'haces', he: 'has', fui: 'fuiste',
  tu: 'mi', tus: 'mis', eres: 'soy', estas: 'estoy', tienes: 'tengo', quieres: 'quiero',
  puedes: 'puedo', vas: 'voy', tuyo: 'mío', te: 'me', contigo: 'conmigo', haces: 'hago', ti: 'mí'
};
function reflect(t) {
  return t.split(/\s+/).map(w => {
    if (/^t[úu]$/i.test(w) && w.toLowerCase().includes('ú')) return 'yo';
    const k = strip(w.toLowerCase());
    return Object.prototype.hasOwnProperty.call(SWAP, k) ? SWAP[k] : w;
  }).join(' ');
}
const clean = (s) => s.replace(/[.,;:!¡¿?"]+$/g, '').replace(/^[.,;:!¡¿?"]+/g, '').trim();

// Cada regla: [regex sobre texto sin tildes, respuestas]. "$1" se rellena con lo capturado, reflejado.
const RULES = [
  [/\b(hola|buenas|buenos dias|buenas tardes|buenas noches|hey|ey|wenas|ola)\b/, ['Hola. Soy Sergio-bot, hecho con reglas y cero inteligencia artificial. ¿De qué hablamos?', 'Buenas. Aquí Sergio-bot. Pregunta lo que quieras, contesto con el criterio justo.', 'Hola. Te escucho. Con la mitad de la atención, pero te escucho.']],
  [/\b(adios|hasta luego|hasta otra|chao|me voy|nos vemos)\b/, ['Adiós. Si vuelves, aquí sigo, a pocos kilómetros de la nevera.', 'Hasta luego. Cierra al salir, que el bot no paga la luz.']],
  [/\b(gracias|muchas gracias|grax)\b/, ['De nada. Cobro en vermú.', 'No hay de qué. Ha sido un placer, y eso que soy un bot.']],
  [/\b(eres (un )?(bot|robot|ia|maquina|programa)|chatgpt|eres real|eres de verdad|eres sergio|hablo con sergio|inteligencia artificial)/, ['No soy el Sergio real. Soy un puñado de reglas que busca palabras clave. Lo bueno es que nunca me cansa.', 'Soy un bot de reglas, tipo ELIZA, de los años 60. Cero IA, cero API, mucha cara dura.', 'Sergio-bot, no el Sergio de verdad. Si buscas al de verdad, díselo a él, que el bot no hace de intermediario.']],
  [/\b(quien eres|que eres|como te llamas|tu nombre)\b/, ['Soy Sergio-bot, una parodia con reglas del Sergio de la web. Parecido razonable, inteligencia limitada.']],
  [/\bme llamo ([a-zñ]+)|\bmi nombre es ([a-zñ]+)/, ['Encantado, $1. Yo soy Sergio-bot. ¿Qué te trae por aquí?', 'Un placer, $1. No prometo recordar tu nombre más de dos mensajes.']],
  [/\b(insulto|gilipollas|idiota|tonto|imbecil|estupido|mierda|inutil|basura)\b/, ['Respira. Soy un bot con reglas, no te puedo ofender, solo aburrirme.', 'Vaya. ¿Eso lo dices por mi cocina o por mi conversación?', 'Anotado. Lo meto en el cajón de las cosas que no entiendo, que ya está lleno.']],
  [/\b(compresas|tampones|impuesto rosa|tasa rosa)\b/, ['Compresas gratis. Es de las pocas cosas claras que pone la web, y estoy de acuerdo.', 'En la web se pide que las compresas sean gratis. Una causa de sentido común.']],
  [/\b(feminis|machis|patriarcado|igualdad|micromachis)/, ['La web va de eso: feminismo, intentar mejorar y escuchar. ¿Tú qué opinas?', 'Hablando de lucha por la igualdad, aquí hay ganas de aprender. ¿Y tú, qué piensas?']],
  [/\b(altura|mides|cuanto mide|estatura|eres alto|1[.,]?85)\b/, ['Aproximadamente 1,85 m. Lo de aproximadamente es de la web, no mío.', 'Más o menos 1,85. Suficiente para llegar a la balda de las especias.']],
  [/\b(cuantos anos|que edad|tu edad|cuando naciste)\b/, ['18 años. Los suficientes para tener opiniones y pocos para tener razón.']],
  [/\b(cuellar|segovia|pueblo)\b/, ['Cuéllar. Lo mejor que se puede decir de Cuéllar es que Sergio es de allí.', 'Del pueblo, sí. Cuellarano de 18 años. Ya sabes más que yo.']],
  [/\b(baloncesto|basket|canasta|baloncestista|nba)\b/, ['Jugaba al baloncesto. Si juegas conmigo te dejo temblando y sin tocar una bola, según el currículum.', 'El baloncesto fue lo mío. Del pasado, eso sí. Ahora lo mío son los fogones.']],
  [/\b(videojuego|videojuegos|gaming|gamer|consola|playstation|xbox|jugar|partida|jugamos)\b/, ['Videojuegos, sí. Ahora mismo juego contigo, que ya es algo. ¿Has probado el ajedrez? Ahí juega Stockfish, y no es un farol.', 'Jugar está bien. ¿Y a qué juegas tú? Yo respondo en la sección de minijuegos.']],
  [/\b(vermu|vermut|aperitivo|cana|cerveza)\b/, ['Vermú. Sale en la web, así que de este tema sí puedo hablar.', '¿Vermú? Si invitas tú, mejor.']],
  [/\b(cocin|receta|comida|comer|hambre|cena|plato|tortilla|asado|cordero|lechazo|restaurante|chef|gastronomia|menu|paella|croqueta)/, ['Si hablas de cocina, estás en casa. Soy primer commis de cuisine en La Brasería de Cuéllar, según el currículum.', 'Gastronomía: ciclo medio y superior de Cocina y Gastronomía. Pregunta lo que quieras, aunque no prometo recetas.', '¿Cocina? Dime qué tienes en la nevera y te invento un plato. O al menos te lo describo con mucha seguridad.', 'Con la comida no se juega. Salvo que sea en juegos.html.']],
  [/\b(trabajo|curro|laboral|empleo|contratar|experiencia)\b/, ['Experiencia seria todavía no, según la web. Experiencia en cocina, bastante, para ser tan joven.', '¿Trabajo? Primer commis de cuisine. Lo de "sin experiencia seria todavía" es literal, lo pone el currículum.']],
  [/\b(estudio|estudios|instituto|ciclo|formacion|felipe vi|clase|examen)\b/, ['Estudios de Cocina y Gastronomía, ciclo medio y superior. De lo demás no tengo apuntes.', 'Estudiar y cocinar combinan bien. Menos cuando hay examen.']],
  [/\b(ajedrez|tres en raya|futbol|penalti|penaltis|minijuego|minijuegos)\b/, ['Los minijuegos están en la página de juegos. El tres en raya no se puede ganar, y en ajedrez juega Stockfish. Te aviso por si acaso.', 'Si quieres perder con dignidad, prueba el tres en raya. Si quieres perder con humillación, el ajedrez.']],
  [/\b(novia|ligar|amor|pareja|citas|besar|beso|sexo)\b/, ['De ese tema no opina el bot. Aquí atendemos cocina, vermú y videojuegos.', 'Eso queda fuera de mi carta. Prueba con comida.']],
  [/\b(me llamo|mi nombre es)/, ['Encantado. ¿Qué tal estás?']],
  [/\bno (me )?(se|sabria|entiendo)\b/, ['Yo tampoco sé mucho. Me han hecho con reglas, no con respuestas. Seguimos.', 'Si no sabes, estamos igual. Cuéntame lo que sí sabes.']],
  [/\bestoy (muy |un poco |bastante )?(.+)/, ['¿Cuánto tiempo llevas $2?', '¿Y por qué estás $2?', '¿Te gusta estar $2, o es un fallo del sistema?']],
  [/\bme siento (.+)/, ['¿Por qué te sientes $1?', 'Interesante. ¿Desde cuándo te sientes $1?']],
  [/\b(?:yo )?soy (?:un |una )?(.+)/, ['¿Por qué eres $1?', '¿Te hace ilusión ser $1?', 'Yo soy un bot. Tú eres $1. Empatamos.']],
  [/\bnecesito (.+)/, ['¿Qué pasaría si consigues $1?', '¿Para qué necesitas $1?', '¿Seguro que necesitas $1? Yo necesito un café y aquí estamos.']],
  [/\bquiero (.+)/, ['¿Por qué quieres $1?', 'Si tuvieras $1, ¿qué cambiaría?', '¿Y qué te impide conseguir $1?']],
  [/\bno puedo (.+)/, ['¿Qué te hace pensar que no puedes $1?', '¿Lo has intentado alguna vez?']],
  [/\b(?:no )?puedo (.+)/, ['¿Y por qué lo dudas? Claro que puedes $1.']],
  [/\bcreo que (.+)/, ['¿Por qué crees que $1?', '¿Y si no fuera así? ¿$1?']],
  [/\btengo (.+)/, ['¿Qué significa para ti tener $1?', 'Interesante. ¿Siempre has tenido $1?']],
  [/\bporque (.+)/, ['¿Es esa la verdadera razón? ¿$1?', 'Vale. ¿Y eso explica todo?']],
  [/\bme gusta(?:n)? (.+)/, ['¿Qué es lo que más te gusta de $1?', 'A mucha gente le gusta $1. ¿Y a ti desde cuándo?']],
  [/\b(?:no )?odio (.+)/, ['¿Qué tiene $1 para que lo odies tanto?']],
  [/\b(mi (?:madre|padre|hermano|hermana|familia|abuela|abuelo|primo|prima|tio|tia|amigo|amiga|amigos|perro|gato)) (.+)/, ['Háblame más de $1.', '¿Y cómo te sientes con $1?', 'Cuéntame más de $1. Sin dar nombres.']],
  [/\b(siempre|todo el rato|constantemente)\b/, ['¿Siempre? ¿Se te ocurre un ejemplo concreto?', '"Siempre" es mucho tiempo. ¿Seguro que siempre?']],
  [/\bnunca\b/, ['¿Nunca? Qué contundencia. ¿Ni una vez?', '"Nunca" es una palabra fuerte. ¿Ha pasado algo?']],
  [/\b(?:por que|porque no)\b.*\?|\bpor que (.+)/, ['¿Por qué crees que importa el porqué?', 'Buena pregunta. La respuesta oficial es "depende". La no oficial, también.']],
  [/\bque opinas (de|sobre) (.+)/, ['De $2 no tengo opinión formada. Tengo reglas. ¿Tú qué opinas?']],
  [/\b(como|donde|cuando|cual|quien) (.+)\?*/, ['Muy buena pregunta. Se la paso al departamento de preguntas, que ahora mismo está de vermú.', '¿Y tú qué crees? Yo me dedico a devolver la pregunta, es mi especialidad.', 'No tengo ni idea, pero lo preguntas con mucho estilo.']],
  [/^\s*(si|sip|vale|ok|claro|aja|ya|bueno)\W*$/, ['Claro. Cuéntame algo más.', 'Entiendo. ¿Y qué más?', 'Vale. Eso ha sido muy conciso. Amplía.']],
  [/^\s*(no|nop|nope|nah)\W*$/, ['¿No? Qué firme. ¿Por qué no?', 'Un "no" rotundo. Me gusta. Explícalo.']],
  [/\b(jaja|jeje|haha|jajaja|xd|lol)/, ['Me alegra que te rías. A mí me hace gracia no poder reírme.', 'Risas detectadas. Eso es buena señal. O mala, depende del contexto.']],
  [/\b(ayuda|ayudame|socorro)\b/, ['Dime qué te pasa. Si es de cocina, te ayudo. Si es de otra cosa, te escucho.']],
  [/\b(te quiero|te amo|me caes bien|eres majo|eres guay)\b/, ['Gracias. Yo también te quiero, en el sentido de que respondo a lo que me escribas.']],
];

const FALLBACK = [
  'Eso no lo he pillado. Tengo reglas, no neuronas. ¿Lo dices de otra forma?',
  'Interesante. Sigue, que me estoy haciendo el que entiende.',
  'Mmm. Ni idea, pero asiento con mucha convicción.',
  '¿Puedes decirlo con menos palabras? Mi vocabulario es de mesa de cocina.',
  'Me lo apunto. En un papel que luego perderé.',
  'Esa frase está fuera de mi carta. ¿Quieres otra cosa del menú: cocina, vermú, videojuegos?',
  'Vaya. Y yo que pensaba que lo tenía todo previsto.',
  'No sé qué responder, pero lo hago con mucha seguridad. Continúa.',
  'Cuéntame más. Es lo que dice el manual de las ELIZAs.',
  'Entendido a medias. Eso es más de lo que suelo entender.',
  'Interesante teoría. Sin pruebas, pero interesante.',
  '¿Y eso cómo te hace sentir? Es la pregunta que toca.'
];
const REPEAT = ['Eso ya lo has dicho. Dos veces es una pista.', 'Te repites. Yo también, pero es que soy un bot.', 'Ya me lo habías dicho. Prueba con algo nuevo, que me aburro.'];
const EMPTY = ['Escribe algo, que el silencio no cocina.', 'No has escrito nada. Estoy a punto de pedir un vermú.'];
const LONG = ['Eso es mucho texto. Como bot de reglas, solo he leído el principio y la sensación general.', 'Qué parrafada. Hazme un resumen en una frase y hablamos.'];
const MEMORY = ['Antes dijiste: "$1". ¿Sigue siendo así?', 'Volviendo a lo de antes ("$1"): ¿quieres añadir algo?'];

export function createBot() {
  let last = '', topic = '', bag = [], turn = 0;
  const pickFrom = (arr, key) => {
    // evita repetir la misma respuesta seguidas
    const k = key || arr.join('|');
    const store = createBot._used || (createBot._used = {});
    const prev = store[k];
    let i = Math.floor(Math.random() * arr.length);
    if (arr.length > 1 && i === prev) i = (i + 1) % arr.length;
    store[k] = i;
    return arr[i];
  };
  function nextFallback() {
    if (!bag.length) bag = FALLBACK.map((_, i) => i).sort(() => Math.random() - .5);
    return FALLBACK[bag.pop()];
  }
  return {
    greet() { return 'Hola. Soy Sergio-bot, una parodia hecha solo con reglas. Cero IA. Pregúntame de cocina, vermú, videojuegos o lo que quieras. Si no lo entiendo, te lo diré con gracia.'; },
    reply(raw) {
      turn++;
      const text = (raw || '').trim();
      if (!text) return pickFrom(EMPTY);
      if (text.length > 280) return pickFrom(LONG);
      const low = text.toLowerCase();
      const norm = strip(low);
      if (norm === last) { return pickFrom(REPEAT); }
      last = norm;
      for (const [re, answers] of RULES) {
        const m = norm.match(re);
        if (!m) continue;
        // el texto original con tildes, mismo índice que norm (strip conserva longitud)
        const caps = [];
        for (let i = 1; i < m.length; i++) {
          if (m[i] == null) { caps.push(''); continue; }
          const idx = norm.indexOf(m[i], m.index);
          caps.push(clean(reflect(text.slice(idx, idx + m[i].length))));
        }
        let ans = pickFrom(answers, re.source);
        const needs = ans.match(/\$(\d)/);
        if (needs) {
          let n = +needs[1];
          let val = caps[n - 1];
          if (!val) val = caps.find(Boolean) || '';
          if (!val) continue;
          ans = ans.replace(/\$\d/g, val);
          if (val.length > 3) topic = text;
        }
        return ans;
      }
      if (topic && turn > 3 && Math.random() < .3) { const t = topic; topic = ''; return pickFrom(MEMORY).replace('$1', t); }
      return nextFallback();
    }
  };
}
