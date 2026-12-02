/* Capa de comprensión de Sergio-bot (sin IA, sin modelo): reglas al estilo ELIZA.
   Detecta el tipo de frase (por qué, qué harías si, prefieres A o B, crees que..., cómo, cuándo, quién, sí/no, emociones,
   afirmaciones), recoge lo que dijo el usuario, lo refleja (yo/tú) y devuelve una respuesta bien formada que cita el tema.
   Nunca afirma nada de Sergio que no esté confirmado. */

const strip = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u');

/* Palabras "vacías" para sacar la palabra clave de una frase */
const STOP = new Set(('que como cual cuales cuando donde quien quienes cuanto cuantos cuantas porque pero aunque entonces tambien tampoco ' +
  'esto esta este estos estas eso esa ese esos esas aquel aquella algo alguien nada nadie todo todos todas toda cada otro otra otros otras ' +
  'mucho mucha muchos muchas poco poca pocos pocas mismo misma tanto tanta muy mas menos bastante demasiado siempre nunca jamas ahora luego ' +
  'despues antes ayer hoy manana tengo tienes tiene tenemos tienen estoy estas estamos estan eres somos puedo puedes puede podria podrias ' +
  'quiero quieres quiere hacer hace haces hacen hago dime dices digo dijo cosa cosas vez veces dias dia tiempo hace desde hasta sobre entre ' +
  'para pues sino solo sola solos mejor peor bien mal vale vamos vais voy vas tipo bueno buena buenos buenas hola ' +
  'harias haria seria serias existe existen hay habia podemos puedan sabes saber sabe creo crees piensas pienso opinas ' +
  'parece parecen gustaria gusta gustan prefieres elegir eliges escoger fuera fuese fuera haber habria tendria tendrias ' +
  'siento sientes dicen decir tuyo mio nuestro suyo suya tuya mia ' +
  'unos unas unos una uno los las del con sin por mis tus sus nos les ' +
  'quizas igual quiza alguna alguno algunas algunos ninguno ninguna ').split(/\s+/));

/* Reflexión extra para condicionales y subjuntivos dirigidos al bot (la base ya está en eliza.js) */
const EXTRA_SWAP = {
  harias: 'haría', haces: 'hago', serias: 'sería', tendrias: 'tendría', podrias: 'podría', dirias: 'diría', irias: 'iría',
  estarias: 'estaría', vivirias: 'vivirías', querrias: 'querría', sabrias: 'sabría', pensarias: 'pensaría', elegirias: 'elegiría',
  comerias: 'comería', beberias: 'bebería', jugarias: 'jugaría', tardarias: 'tardaría', ganarias: 'ganaría', perderias: 'perdería',
  tocara: 'tocara', fueras: 'fuera', estuvieras: 'estuviera', tuvieras: 'tuviera', pudieras: 'pudiera', quisieras: 'quisiera',
  sabes: 'sé', eras: 'era', has: 'he', hayas: 'haya', vives: 'vivo', comes: 'como', bebes: 'bebo', juegas: 'juego',
  duermes: 'duermo', vas: 'voy', ves: 'veo', oyes: 'oigo', crees: 'creo', piensas: 'pienso', opinas: 'opino', cocinas: 'cocino',
  puedes: 'puedo', tienes: 'tengo', eres: 'soy', estas: 'estoy', quieres: 'quiero', tu: 'mi', tuyo: 'mío', tuya: 'mía'
};
const SWAP_MAP = {
  yo: 'tú', me: 'te', mi: 'tu', mis: 'tus', mio: 'tuyo', mia: 'tuya', conmigo: 'contigo',
  soy: 'eres', estoy: 'estás', estuve: 'estuviste', tengo: 'tienes', quiero: 'quieres', puedo: 'puedes', voy: 'vas',
  creo: 'crees', siento: 'sientes', necesito: 'necesitas', hago: 'haces', he: 'has', fui: 'fuiste',
  digo: 'dices', vivo: 'vives', trabajo: 'trabajas', estudio: 'estudias', juego: 'juegas', cocino: 'cocinas',
  conozco: 'conoces', pienso: 'piensas', busco: 'buscas', prefiero: 'prefieres', sabia: 'sabías', hice: 'hiciste',
  veo: 'ves', como: 'como', llamo: 'llamas', duermo: 'duermes', traigo: 'traes', doy: 'das', sigo: 'sigues', consigo: 'consigues', parezco: 'pareces', cojo: 'coges', abro: 'abres', escribo: 'escribes', leo: 'lees', bebo: 'bebes', compro: 'compras', vendo: 'vendes', pago: 'pagas', paso: 'pasas', llevo: 'llevas', dejo: 'dejas', espero: 'esperas', intento: 'intentas', miro: 'miras', encuentro: 'encuentras', empiezo: 'empiezas', acabo: 'acabas', termino: 'terminas', cambio: 'cambias', ayudo: 'ayudas', uso: 'usas', hablo: 'hablas', entiendo: 'entiendes', recuerdo: 'recuerdas', olvido: 'olvidas', pierdo: 'pierdes', gano: 'ganas', corro: 'corres', camino: 'caminas', viajo: 'viajas', llego: 'llegas', entro: 'entras', vi: 'viste', dije: 'dijiste', tuve: 'tuviste', hice: 'hiciste', estuve: 'estuviste', supe: 'supiste', pude: 'pudiste', quise: 'quisiste', puse: 'pusiste', vine: 'viniste', fue: 'fue', ire: 'irás', 'soy': 'eres', tenia: 'tenías', estaba: 'estabas', queria: 'querías', pensaba: 'pensabas', iba: 'ibas', hacia: 'hacías', podia: 'podías', sabia: 'sabías', duermo: 'duermes', salgo: 'sales', vengo: 'vienes', pongo: 'pones', sé: 'sabes',
  tu: 'mi', tus: 'mis', eres: 'soy', estas: 'estoy', estuviste: 'estuve', tienes: 'tengo', quieres: 'quiero',
  puedes: 'puedo', vas: 'voy', tuyo: 'mío', tuya: 'mía', te: 'me', contigo: 'conmigo', haces: 'hago', ti: 'mí'
};

const PRET_EXC = new Set(['aqui', 'alli', 'alla', 'asi', 'cafe', 'bebe', 'jose', 'mama', 'papa', 'pues', 'que', 'porque', 'sofa', 'canape', 'menu', 'bambu', 'pure', 'iran', 'hindu', 'israeli', 'jersey', 'rubi', 'esqui', 'colibri', 'maniqui', 'tipi', 'bikini', 'mini', 'taxi', 'whisky', 'ceni', 'beni']);
/* mode 'user': lo dicho por el usuario, devuelto en 2ª persona. mode 'bot': preguntas dirigidas al bot, devueltas en 1ª persona. */
const _unused_fixMi = (t) => t.replace(/\b(para|por|a|de|con|sin|hacia|entre|contra|ante)\s+mi(?=\s*(?:[?!.,;]|$|\s(?:y|o|e|u)\b))/gi, '$1 ti').replace(/\bmi(?=\s*[?!.,;]*$)/i, 'ti');
function reflectUser(t) {
  const toks = t.split(/\s+/);
  return toks.map((w, i) => {
    const core = w.replace(/^[¿¡("]+|[?!.,;:)"]+$/g, '');
    const pre = w.slice(0, w.indexOf(core) >= 0 ? w.indexOf(core) : 0), post = w.slice(pre.length + core.length);
    if (!core) return w;
    if (/^tú$/i.test(core)) return pre + 'yo' + post;
    if (/^mí$/i.test(core)) return pre + 'ti' + post;
    const k = strip(core.toLowerCase());
    if (core.toLowerCase() === 'sé') return pre + 'sabes' + post;
    if (k === 'mi' && (i === toks.length - 1 || /[?!.,;]$/.test(w) || /^(y|o|e|u)$/i.test(toks[i + 1] || ''))) return pre + 'ti' + post;
    if (/^(?:[a-zñ]{3,})(ar|er|ir)me$/.test(k)) return pre + core.replace(/me$/i, 'te') + post;
    if (/^(?:[a-zñ]{3,})(ar|er|ir)te$/.test(k)) return pre + core.replace(/te$/i, 'me') + post;
    if (k === 'te' && core.toLowerCase() !== 'te') return w;
    if (Object.prototype.hasOwnProperty.call(SWAP_MAP, k)) return pre + SWAP_MAP[k] + post;
    if (k.length >= 5 && !PRET_EXC.has(k)) {
      if (/gue$/.test(k)) return pre + core.slice(0, -2) + 'aste' + post;
      if (/[^aeiou]e$/.test(k) === false && /é$/i.test(core) && !PRET_EXC.has(k)) return pre + core.slice(0, -1) + 'aste' + post;
      if (/í$/i.test(core) && !PRET_EXC.has(k)) return pre + core.slice(0, -1) + 'iste' + post;
    }
    return w;
  }).join(' ');
}
function reflectBot(t) {
  const toks = t.split(/\s+/);
  return toks.map((w, i) => {
    const core = w.replace(/^[¿¡("]+|[?!.,;:)"]+$/g, '');
    if (!core) return w;
    const pre = w.slice(0, w.indexOf(core)), post = w.slice(pre.length + core.length);
    if (/^tú$/i.test(core)) return pre + 'yo' + post;
    const k = strip(core.toLowerCase());
    if (/^mí$/i.test(core)) return pre + 'ti' + post;
    if (k === 'mi' && (i === toks.length - 1 || /[?!.,;]$/.test(w) || /^(y|o|e|u)$/i.test(toks[i + 1] || ''))) return pre + 'ti' + post;
    if (k === 'te') return core.toLowerCase() === 'te' ? pre + 'me' + post : w; // "té" no es el pronombre "te"
    if (k === 'ti') return pre + 'mí' + post;
    if (k === 'contigo') return pre + 'conmigo' + post;
    if (k === 'tus') return pre + 'mis' + post;
    if (/^(?:[a-zñ]{3,})(ar|er|ir)te$/.test(k)) return pre + core.replace(/te$/i, 'me') + post;
    if (Object.prototype.hasOwnProperty.call(EXTRA_SWAP, k)) return pre + EXTRA_SWAP[k] + post;
    return Object.prototype.hasOwnProperty.call(SWAP_MAP, k) ? pre + SWAP_MAP[k] + post : w;
  }).join(' ');
}

const tidy = (s) => s.replace(/^[\s.,;:!¡¿?"'«»-]+|[\s.,;:!¡¿?"'«»-]+$/g, '').replace(/\s+/g, ' ').trim();
const STARTERS = /^(mi|mis|yo|me|el|la|los|las|un|una|unos|unas|ayer|hoy|manana|esta|este|ese|esa|esto|eso|tengo|he|ha|hay|es|soy|estoy|fui|voy|a|en|con|por|ya|pues|bueno|si|no|lo|le|se|su|sus|nos|casi|todo|todos|cuando|donde|como|que|y|pero|aunque|porque)$/;
const lowerFirst = (s) => {
  const w = s.split(/\s/)[0].replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '');
  return STARTERS.test(strip(w.toLowerCase())) ? s.charAt(0).toLowerCase() + s.slice(1) : s;
};

/* Palabras clave (hasta 2) del texto, ya sin tildes perdidas: se devuelven como las escribió el usuario */
export function keywords(text) {
  const out = [];
  for (const w of (text.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{4,}/g) || [])) {
    const k = strip(w.toLowerCase());
    if (STOP.has(k) || /(mente)$/.test(k)) continue;
    if (!out.some(o => strip(o.toLowerCase()) === k)) out.push(w);
  }
  out.sort((a, b) => b.length - a.length);
  return out.slice(0, 2);
}

/* ---------- Plantillas ---------- */
const T = {
  harias: [
    'Si $1... lo primero, respirar hondo. Lo segundo, ponerme el delantal, que ante cualquier crisis se cocina. ¿Y tú qué harías?',
    'Si $1, haría una lista de pros y contras y luego no la seguiría. Es mi método. ¿Tú qué harías?',
    'Si $1, aviso a los colegas y lo celebramos con un vermú. Como plan de emergencia es sólido. ¿Y tú?',
    'Mmm, si $1... improvisaría con mucha seguridad y poco criterio, que es mi especialidad. ¿Qué harías tú?',
    'Si $1, me quedaría un rato callado pensándolo. Luego diría algo sin sentido con mucho aplomo. ¿Y tú, qué dices?',
    'Hipótesis interesante: si $1. Mi plan sería no hacer nada raro durante cinco minutos. Luego ya veríamos. ¿Y el tuyo?'
  ],
  pasaria: [
    'Si $1, pasarían cosas. Muchas. No sé cuáles, pero alguien acabaría pidiendo un bocadillo. ¿Tú qué crees que pasaría?',
    'Si $1, yo creo que primero habría un silencio largo y luego mucho jaleo. ¿Qué piensas tú?',
    'Buena hipótesis, la de que $1. Mi predicción: caos moderado y alguien con hambre. ¿Y la tuya?',
    'Si $1, apuesto a que todo seguiría igual, pero con más gente opinando. ¿Tú cómo lo ves?'
  ],
  eleccion: [
    'Me quedo con $A. $B tiene su gracia, pero hoy me tira más $A. ¿Y tú?',
    'Difícil... $A, sin dudarlo demasiado. Aunque con $B tampoco me quejaría. ¿Tú cuál eliges?',
    '$A. Decisión tomada con total seguridad y cero información. ¿Y tú, $A o $B?',
    'Si tengo que elegir, $A. Mañana igual cambio de opinión. ¿Tú qué eliges?',
    'Voto por $A. $B queda en segundo lugar con honores. ¿Tú qué dices?'
  ],
  gana: [
    'Apuesto por $A. No tengo datos, pero lo digo con una seguridad que da miedo. ¿Tú por quién irías?',
    'Yo diría que $A, aunque $B no se rendiría fácil. ¿Y tú, a quién das como ganador?',
    'Mi pronóstico es $A. Si me equivoco, dejadme el vermú y nos olvidamos. ¿Tú qué piensas?',
    '$A gana, y no admito apelaciones. Bueno, admito una: la tuya. ¿Por quién vas?'
  ],
  mejor: [
    'Para mí, $A. $B se defiende, pero $A tiene algo que me convence. ¿Tú qué dices?',
    '$A, sin muchas vueltas. Pero $B no está mal, que conste. ¿Y tú, cuál prefieres?',
    'Voto $A. Lo diría con más argumentos, pero me los dejé en el horno. ¿Y tú?',
    'Depende, pero si me obligas, $A. ¿Tú cuál escoges?'
  ],
  opinion: [
    'Sobre $1 tengo una opinión firme y cero argumentos: me parece bien, con matices. ¿Y a ti qué te parece?',
    '$1... Mi opinión: tiene sus cosas buenas y sus cosas malas, como el vermú caliente. ¿Tú qué piensas?',
    'De $1 opino lo justo, que soy un bot. Pero me da buenas vibraciones. ¿Y tú?',
    'Sobre $1 me reservo la opinión. Es una forma elegante de decir que no tengo ni idea. ¿Tú qué opinas?',
    'Para mí, $1 es de esas cosas que parecen sencillas hasta que las piensas. ¿Tú lo ves claro?'
  ],
  creencia_si: [
    'Yo diría que sí, que $1. Lo digo con total seguridad y sin una sola prueba. ¿Tú qué crees?',
    'Pues sí, me inclino a pensar que $1. Aunque soy un bot y mi opinión vale lo que vale. ¿Y tú?',
    'Creo que sí. Eso de que $1 me suena razonable. ¿Tú qué piensas?'
  ],
  creencia_no: [
    'Yo diría que no, que eso de que $1 no me cuadra. Aunque soy un bot, ya sabes. ¿Tú qué piensas?',
    'Mmm, no lo creo del todo. Que $1... me cuesta. ¿Por qué lo preguntas?',
    'Pues no sé, me chirría eso de que $1. ¿Tú qué opinas?'
  ],
  creencia_dep: [
    'Depende. Con lo de que $1 pasa como con el vermú: según cómo y con quién. ¿Tú qué opinas?',
    'Ni sí ni no, sino todo lo contrario. Eso de que $1 da para charla larga. ¿Tú qué crees?'
  ],
  porque: [
    '¿Por qué $1? Buena pregunta. Mi teoría: porque sí, y nadie se ha quejado lo bastante. ¿Tú qué teoría tienes?',
    'Si te soy sincero, no sé por qué $1. Pero puedo decirlo con mucha seguridad si quieres. ¿Tú por qué crees?',
    'Esa pregunta de por qué $1 se la haría yo a alguien que sepa. Yo solo sé de reglas y de vermú. ¿Tienes alguna idea?',
    'Por qué $1... Yo apunto a que hay una razón y es más sencilla de lo que parece. ¿Cuál crees tú?',
    'Le he dado vueltas a eso de que $1, sin éxito. ¿Y tú qué piensas?'
  ],
  como: [
    '"$Q": buena pregunta de manual de instrucciones. Yo empezaría por el principio, sin prisa y con calma. ¿Tú ya lo has intentado?',
    '"$Q"... Pregunta seria. Mi método: probar, equivocarme, probar otra vez y decir que lo tenía previsto. ¿Y tú, por dónde empezarías?',
    'Sobre "$Q" no tengo un tutorial, pero sí buena actitud. Primero lo básico y luego ya se improvisa. ¿Qué es lo que más te frena?',
    'Sobre "$Q" no hay atajo que yo conozca, pero sí un orden: primero lo básico y luego lo demás. ¿Lo quieres para algo concreto?'
  ],
  cuando: [
    '"$Q": no tengo calendario, solo reglas. Si me obligas, digo que pronto. ¿Tú qué fecha tenías en mente?',
    'Sobre "$Q", mi respuesta de bot seguro de sí mismo: cuando menos te lo esperes. ¿Tú cuándo dirías?',
    'Eso de "$Q" depende de mil cosas y yo solo cuento con una, el reloj de tu dispositivo. ¿Tú qué piensas?'
  ],
  donde: [
    '"$Q": yo diría que cerca de una cocina, que es donde pasan las cosas buenas. Pero no tengo mapa. ¿Tú dónde dirías?',
    'Sobre "$Q" no tengo la dirección. Pero seguro que hay un bar cerca. ¿Dónde lo imaginas tú?',
    'No tengo GPS, solo reglas. De "$Q" te diría "por ahí". ¿Y tú, qué sitio tienes en mente?'
  ],
  quien: [
    '"$Q": no tengo ficha de eso. Apostaría por alguien con delantal. ¿Tú a quién dices?',
    'Sobre "$Q" no tengo nombre y apellido. ¿Tú qué sospechas?',
    'Eso de "$Q" se lo preguntaría a alguien que sepa. Yo solo llevo la lista de la compra. ¿A quién tienes en mente?'
  ],
  cuanto: [
    '"$Q": un buen puñado, calculo a ojo, que es como mido yo. ¿Tú cuánto dirías?',
    'Sobre "$Q", mi cifra oficial es "bastante". Me han programado sin calculadora para esto. ¿Y la tuya?',
    '"$Q"... Entre poco y mucho, lo normal. ¿Tú qué número le pones?'
  ],
  cual: [
    '"$Q": buena pregunta, y no tengo la respuesta a mano. Te diría una con mucha seguridad, pero seguro que fallo. ¿Tú qué piensas?',
    'Sobre "$Q" no tengo el dato, solo reglas y buena actitud. ¿Tú qué dirías?',
    '"$Q"... Me has pillado fuera de guion. Si te contesto, me lo invento. ¿Prefieres que me lo invente?'
  ],
  consejo: [
    '"$Q": mi consejo de bot sin título pero con mucha seguridad: respira, haz una lista corta y empieza por lo más fácil. ¿Qué es lo que más te frena?',
    'Sobre "$Q" no tengo la solución, pero sí un método: dormir encima, comer algo rico y decidir con la barriga llena. ¿Qué opciones tienes?',
    'Para "$Q" yo daría un paso pequeño hoy en vez de uno grande mañana. ¿Cuál sería el paso pequeño?'
  ],
  recomienda: [
    'Te recomiendo lo que no falla: algo sencillo, hecho con ganas y con compañía. Si es de comer, una buena tortilla; si es de jugar, una partida rápida. ¿Qué te apetece más?',
    'Mi recomendación de bot sin criterio pero con mucha seguridad: lo primero que se te pase por la cabeza, pero con vermú de por medio. ¿Qué tenías pensado tú?',
    'Sin más datos, me la juego: algo calentito si hace frío y algo fresquito si hace calor. Dime un poco más de lo que buscas y afino. ¿Qué te apetece?'
  ],
  peticion: [
    'Lo que me pides ("$1") me pilla sin guion. Hazme una pregunta más concreta sobre eso y lo intento. ¿Cuál sería?',
    'Sobre "$1" puedo darte mucha seguridad y poca información. Si me preguntas algo concreto, mejoro. ¿Por dónde empezamos?',
    'Vale, "$1". Dame un hilo del que tirar, una pregunta suelta, y me engancho. ¿Qué te gustaría saber?'
  ],
  definicion: [
    '$1... Mi definición oficial: una de esas cosas que todo el mundo cree entender hasta que le preguntan. ¿Tú cómo lo explicarías?',
    'Sobre $1, mi diccionario de bolsillo solo tiene recetas y excusas. ¿Dónde lo has visto?',
    'Qué es $1... Pregunta difícil para un bot de reglas. ¿Tú qué sabes de ello?',
    'De $1 solo sé que existe. ¿Tú qué sabes? Cuéntamelo y lo apunto.'
  ],
  quien_es: [
    'De $1 no tengo ficha. Solo sé de Sergio, y de él lo básico. ¿Por qué lo preguntas, te suena de algo?',
    'No sé quién es $1. Mi agenda es muy corta: cocina, vermú y poco más. ¿Tú qué sabes?',
    '$1... No me suena. ¿Es alguien de tu entorno?'
  ],
  si_no_mundo_si: [
    'Yo diría que sí, que $1. Con seguridad total y cero pruebas, como me han enseñado. ¿Tú qué opinas?',
    'Sí, me inclino por eso de que $1. ¿Y tú, qué piensas?',
    'Pues sí, diría que $1. Aunque soy un bot, ojo. ¿Tú lo ves igual?'
  ],
  si_no_mundo_no: [
    'Yo diría que no, que eso de que $1 no cuadra. ¿Tú qué piensas?',
    'Mmm, no. Eso de que $1 no me convence. ¿Por qué lo preguntas?',
    'Creo que no, que $1 me suena raro. ¿Y tú?'
  ],
  si_no_mundo_dep: [
    'Depende. Lo de si $1 da para charla larga, y más con un vermú delante. ¿Tú qué opinas?',
    'Ni sí ni no, sino todo lo contrario. ¿Tú qué piensas de eso de que $1?'
  ],
  si_no_bot: [
    'Eso de "$Q" depende del día, de la hora y del vermú. Hoy diría que a medias. ¿Y tú?',
    '"$Q"... Soy un bot de reglas, así que lo mío es contestar con mucha seguridad y poca precisión. Digamos que a ratos. ¿Tú qué piensas?',
    'Sobre "$Q" no te voy a dar una respuesta tajante, que luego me la recuerdan. Digamos que depende. ¿Por qué lo preguntas?'
  ],
  peligro: [
    'De eso no te voy a dar consejo, que soy un bot de reglas y son temas en los que equivocarse sale caro. Si es algo serio, pregunta a un profesional, o llama al 112 si es una urgencia. ¿Era solo curiosidad?',
    'Eso mejor no lo hablamos conmigo: no soy quién para aconsejar sobre algo con riesgo. Si te preocupa algo real, consulta a un profesional o llama al 112 si es urgente. ¿Cambiamos de tema?'
  ],
  sergio: [
    'Eso de Sergio no lo tengo confirmado y no voy a inventarlo. Lo seguro: 18 años, de Cuéllar, estudia Cocina y Gastronomía, y le van el vermú, los videojuegos y el baloncesto. ¿Algo de eso?',
    'De Sergio solo te cuento lo que sé seguro: cuellarano, 18 años, Cocina y Gastronomía, vermú, videojuegos y baloncesto. Lo demás, que te lo diga él. ¿Qué te interesa?',
    'Ahí no te puedo ayudar sin inventarme algo, y eso no lo hago con Sergio. Pregúntame por cocina, vermú, videojuegos o baloncesto. ¿Cuál?'
  ],
  miedo: [
    '$S. Respira, que la mayoría de las cosas que dan miedo salen mejor de lo que parece. ¿Qué es lo que más te preocupa exactamente?',
    'Vaya, $S. Es normal. ¿Qué es lo peor que podría pasar de verdad?',
    '$S... Eso pesa. ¿Desde cuándo te da vueltas?'
  ],
  pena: [
    '$S. Vaya, qué mal rato. A veces lo mejor es soltarlo, y aquí tienes quien te escuche. ¿Qué ha pasado?',
    'Vaya, $S. Los días malos pasan, aunque no lo parezca. ¿Quieres contármelo?',
    '$S... Se nota que te afecta. ¿Hay algo que te ayudaría ahora mismo?'
  ],
  rabia: [
    '$S. Normal que te enfade. ¿Qué te la ha liado?',
    'Vaya, $S. Respira un momento y cuéntame: ¿qué ha sido lo peor?',
    '$S... Eso saca de quicio a cualquiera. ¿Quieres desahogarte?'
  ],
  verguenza: [
    '$S. Anda, que a todos nos ha pasado alguna vez. Dentro de una semana ni se acuerda nadie. ¿Qué ocurrió?',
    'Vaya, $S. Eso se supera, y mejor con humor. ¿Quieres contármelo?',
    '$S... Tranquilo, que tampoco es tan grave como se siente. ¿Qué pasó?'
  ],
  pereza: [
    '$S. Te entiendo: a veces cuesta arrancar. Prueba con cinco minutos y luego decides. ¿Qué es lo que toca?',
    'Vaya, $S. La pereza se vence empezando por lo más fácil. ¿Con qué empiezas?',
    '$S... A todos nos pasa. Un descanso corto y luego a por ello. ¿Qué tienes pendiente?'
  ],
  asco: [
    '$S. Uf, qué mal. ¿Qué ha sido, que me tienes intrigado?',
    'Vaya, $S. Eso no apetece nada. ¿Qué lo provocó?',
    '$S... Se te nota el gesto desde aquí. ¿Qué pasó?'
  ],
  emocion: [
    '$S. Te leo, y lo digo en serio, a mi manera de bot. ¿Quieres contarme más?',
    'Vaya, $S. ¿Y qué ha pasado para eso?',
    '$S... Cuéntame, que tengo tiempo. ¿Qué es lo que más te pesa?'
  ],
  afirmacion: [
    '$S, ¿eh? Cuéntame más, que me interesa.',
    '$S. Eso tiene su miga. ¿Y cómo te hace sentir?',
    'A ver, $S... ¿Cuándo empezó todo eso?',
    'Vaya, $S. ¿Y a ti qué te parece?',
    'Entonces $S. Me lo apunto en el cuaderno que no tengo. ¿Y qué piensas hacer?',
    '$S. Interesante. ¿Por qué me lo cuentas justo ahora?',
    'Mira, $S. Dame un poco de contexto y te sigo mejor. ¿Qué pasó antes?',
    '$S. Qué cosas pasan. ¿Y a ti eso te hace gracia o te preocupa?',
    '$S... Me dejas con ganas de más. ¿Cómo sigue la historia?',
    '$S. Lo apunto. ¿Y eso cambia algo para ti?'
  ],
  /* Cuando no hay nada que reflejar, se cita una palabra clave */
  clave: [
    'Me has dejado pensando con lo de "$K". ¿Qué es lo que más te interesa de eso?',
    'Lo de "$K" no es mi especialidad, pero cuéntame más. ¿Qué te ha hecho pensar en eso?',
    '"$K"... no sé si es bueno o malo. Dime, ¿qué tiene que ver contigo?',
    'Vale, "$K". ¿Y eso desde cuándo te da vueltas?',
    'Sobre "$K" solo sé que existe. ¿Qué quieres saber exactamente?',
    'Si hablamos de "$K", prefiero que me cuentes tú primero. ¿Qué opinas?'
  ],
  clave2: [
    'Dices "$K" y "$K2" en la misma frase y me quedo pensando. ¿Cómo se relacionan para ti?',
    '"$K" y "$K2"... Dos cosas que no sé juntar, pero me intriga. ¿Me lo explicas?',
    'Entre "$K" y "$K2", no sé por dónde tirar. ¿Cuál te importa más?'
  ]
};

/* Seguimientos tras una respuesta comprendida: "y por qué", "en serio", "y tú"... (se rellenan con tema y postura) */
const FU_PORQUE = [
  'Porque $P. Y en la vida, a veces no hace falta más. ¿Tú qué razón le ves?',
  'Mi razón: me sale así. Si buscas una razón mejor, ahí fuera hay más. ¿Y la tuya?',
  'Porque lo dije con mucha confianza. Argumentos tengo pocos, convicción mucha. ¿Tú qué opinas?',
  'Pues porque $P. No me pidas más, que soy un bot de reglas. ¿Por qué lo preguntas?'
];
const FU_SERIO = [
  'En serio, en serio, no. Pero lo digo con la misma cara que si lo fuera. ¿Tú lo dudas?',
  'Completamente. Soy un bot de reglas, pero firme. ¿Por qué lo preguntas?',
  'Tan en serio como puede hablar un bot con vermú virtual. ¿No te lo crees?'
];
const FU_SELF = [
  'Sobre "$T" ya te di mi respuesta: lo mío es improvisar con seguridad. Ahora te toca a ti.',
  'Yo ya he dicho lo mío sobre "$T". Ahora quiero oírte. ¿Qué piensas tú?',
  'Lo mío con "$T" es pura intuición. ¿Y lo tuyo?'
];
const FU_MAS = [
  'Sobre "$T" no hay mucho más. Soy un bot de reglas, mi profundidad llega hasta aquí. Cuéntame tú.',
  'Si quieres más de "$T", tendrás que darme tú algo con lo que trabajar. ¿Qué piensas?',
  'De "$T" ya he soltado todo lo que tenía. ¿Y tú, qué le añades?'
];

const FUPORQUE = /^\W*(?:y |pero )?(?:por que|porque|pq|xq|por que (?:lo dices|dices eso|eso|asi)|y eso|como asi|a que se debe|en que te basas|por que razon|como lo sabes|por que lo crees|justifica(?:lo)?|explicamelo|explicame)\W*$/;
const FUSERIO = /^\W*(?:en serio|enserio|de verdad|seguro|segurisimo|estas seguro|me lo dices en serio|lo dices en serio|no me lo creo|mentira|ah si|anda ya|venga ya|tu crees|jaja+ en serio)\W*$/;
const FUTU = /^\W*(?:y tu|tu que|y tu que (?:opinas|piensas|harias|prefieres|dices|elegirias|elegirias tu)|tu tambien|y a ti|tu no|y tu no|tu que dices|tu cual)\W*$/;
const FUMAS = /^\W*(?:y|pues|vale)?\W*(?:cuentame mas|dime mas|sigue|sigue contando|y entonces|amplia|desarrolla|explayate|mas)\W*$/;

export function followUp(norm, ctx, pick) {
  if (!ctx) return null;
  const sub = (s) => s.replace(/\$T/g, ctx.topic).replace(/\$P/g, ctx.stance);
  if (FUPORQUE.test(norm)) return sub(pick('fu_porque', FU_PORQUE));
  if (FUSERIO.test(norm)) return sub(pick('fu_serio', FU_SERIO));
  if (FUTU.test(norm)) return ctx.self ? ctx.self : sub(pick('fu_self', FU_SELF));
  if (FUMAS.test(norm)) return sub(pick('fu_mas', FU_MAS));
  return null;
}

/* ---------- Detección ---------- */
const WH = /^(?:y |pero |oye,? |a ver,? |dime,? |una pregunta,? )?[¿\s]*(?:(?:y )?(?:por que|porque|pq|xq|como|cuando|donde|quien|quienes|cuanto|cuantos|cuanta|cuantas|cual|cuales|que)\b)/;

function prep(text) {
  let n = strip(text.toLowerCase());
  n = n.replace(/\bq\b/g, 'que').replace(/\b(?:xq|pq|porq|xk|pk)\b/g, 'por que').replace(/\bpor qu[eé]\b/g, 'por que').replace(/\bk\b/g, 'que').replace(/\bpa\b/g, 'para');
  return n;
}

/* Devuelve { kind, ... } o null. No decide si se usa: eso lo hace eliza.js según lo fuerte que sea la regla existente. */
export function analyze(raw) {
  const text = (raw || '').trim();
  const norm = prep(text);
  const words = norm.split(/\s+/).filter(Boolean);
  if (words.length < 2) return null;
  const hasQ = /\?/.test(text) || /^[¿]/.test(text);
  const slice = (m, i) => { const s = norm.indexOf(m[i], m.index); return s >= 0 ? text.slice(s, s + m[i].length) : m[i]; };
  const cap = (m, i, fn = reflectUser) => tidy(fn(slice(m, i)));
  let m;

  // Seguridad: temas peligrosos (no se responde con bromas)
  if (/\b(lejia|amoniaco|salfuman|veneno|envenen|pastillas?|medicamentos?|ibuprofeno|paracetamol|ansioliticos?|droga|drogas|cocaina|heroina|mdma|explosivo|bomba casera|electrocut|gasolina|armas?|cortarme|sobredosis)\b/.test(norm) && /\b(mezcl|tomar|tomo|cuantas?|cuanto|dosis|hacer|fabricar|preparar|inyect|pasa si|pasaria si|que pasa)\b/.test(norm)) return { kind: 'peligro' };

  // Sergio: nunca afirmar de más
  if (/\bsergio\b/.test(norm) && (hasQ || WH.test(norm) || /^(?:es|tiene|le|va|vive|esta|sabe|puede|juega|come|bebe|estudia|trabaja|sale|tiene)\b/.test(norm))) {
    if (!/\b(eres|hablo con|tu sergio)\b/.test(norm)) return { kind: 'sergio', q: true };
  }

  // Elección A o B (prefieres, qué es mejor, quién ganaría)
  if ((hasQ || WH.test(norm) || /\beres (?:mas )?de\b/.test(norm) || /^(?:prefieres|preferirias|que prefieres|que es mejor|quien ganaria|quien gana|que elegirias|que escogerias|cual (?:prefieres|es mejor|elegirias))/.test(norm)) &&
      (m = norm.match(/(?:,|:|\bentre\b|\beres mas de\b|\beres de\b|\bprefieres\b|\bpreferirias\b|\bes mejor\b|\bgana\b|\bganaria\b|\belegirias\b|\bescogerias\b|\bte gusta mas\b|\bes mas [a-z]+\b|\bseria mas [a-z]+\b|\bte quedas con\b|\beliges\b|\bescoges\b|\bmejor\b|\bpeor\b)\s*(?:el |la |los |las |un |una |unos |unas )?([a-zñ0-9][a-zñ0-9 ]{1,28}?)\s+(?:o|u|vs|versus|contra|frente a)\s+((?:el |la |los |las |un |una |unos |unas )?[a-zñ0-9][a-zñ0-9 ]{1,28}?)\s*[?.!]*\s*$/)) && !/\bo no\b/.test(m[0])) {
    // reconstruye con el artículo del primero
    const st = norm.indexOf(m[1], m.index);
    const art = norm.slice(Math.max(0, st - 5), st).match(/(el |la |los |las |un |una |unos |unas )$/);
    const a = tidy((art ? art[1] : '') + slice(m, 1)), b = tidy(slice(m, 2).replace(/^de /i, ''));
    if (a && b && a.toLowerCase() !== b.toLowerCase() && a.split(' ').length <= 5 && b.split(' ').length <= 5) {
      const sub = /\b(ganaria|gana|vencer|pelea|pelear|ganar)\b/.test(norm) ? 'gana' : /\b(mejor|peor|mas|gusta mas)\b/.test(norm) ? 'mejor' : 'eleccion';
      return { kind: 'eleccion', sub, a: reflectBot(a), b: reflectBot(b) };
    }
  }

  // "Si fueras X, qué serías / harías"
  if ((m = norm.match(/^(?:y )?si (.{4,}?),? (?:que|como|donde|cual|quien|con quien|a donde|adonde)(?: [a-z]+)? (?:serias|harias|vivirias|elegirias|irias|estarias|hablarias|comerias|beberias|querrias|tendrias|llevarias|dirias|hacer?ias)\W*$/))) {
    return { kind: 'harias', sub: 'harias', c: cap(m, 1, reflectBot) };
  }
  // Consejo sobre uno mismo
  if ((m = norm.match(/^(?:y )?que (?:hago|puedo hacer|debo hacer|deberia hacer|hacer|me aconsejas hacer)\b(.{0,40})/)) && words.length >= 3) {
    return { kind: 'consejo', q: tidy(text) };
  }
  // Recomendaciones
  if ((m = norm.match(/\bque (?:me )?(?:recomiendas|sugieres|aconsejas|propones|me aconsejas|me recomiendas)(?: (?:para|de|en|como) (.{3,}))?/))) {
    return { kind: 'recomienda', c: m[1] ? cap(m, 1, reflectBot) : '' };
  }
  // Peticiones abiertas ("cuéntame algo de...", "dime algo sobre...")
  if ((m = norm.match(/^(?:oye,? |venga,? |a ver,? |pues )?((?:dime|cuentame|hablame|explicame|ensename|describeme|recomiendame|sugiereme|inventa(?:me)?|cuenta|habla|dame) .{6,})$/)) && words.length >= 4) {
    return { kind: 'peticion', c: cap(m, 1, (t) => t) };
  }
  // Preguntas hipotéticas
  if ((m = norm.match(/\bque (?:harias|haces|hacer?ias|haria|harias tu|pasaria|pasa|pasara|ocurriria|ocurre|dirias|pensarias|sentirias|sentiras) (?:tu )?(?:si|cuando|en caso de que) (.{4,})/))) {
    const sub = /pasaria|pasa|pasara|ocurriria|ocurre/.test(m[0]) ? 'pasaria' : 'harias';
    return { kind: 'harias', sub, c: cap(m, 1, reflectBot) };
  }
  if ((m = norm.match(/^(?:si|y si) (.{6,}?),? (?:que (?:harias|haces|pasaria|pasa|dirias|pensarias)|tu que (?:harias|haces|dirias))\W*$/))) {
    return { kind: 'harias', sub: /pasa/.test(m[0]) ? 'pasaria' : 'harias', c: cap(m, 1, reflectBot) };
  }

  // Opinión
  if ((m = norm.match(/\b(?:que (?:piensas|opinas|te parece|dices|crees|opinion tienes|sientes)|cual es tu opinion|tu que (?:piensas|opinas|opinion)) (?:de|sobre|acerca de|del|respecto a|con respecto a)\s+(.{3,})/))) {
    return { kind: 'opinion', c: cap(m, 1, reflectBot) };
  }
  // ¿Crees que ...?
  if ((m = norm.match(/\b(?:crees|piensas|opinas|supones|te parece|consideras|dirias|imaginas) que (.{4,})/)) && (hasQ || /^(?:tu |y |oye |a ver )?(?:crees|piensas|opinas|supones|te parece|consideras)/.test(norm))) {
    return { kind: 'creencia', c: cap(m, 1, reflectBot) };
  }

  // Preguntas por qué
  if ((m = norm.match(/^(?:y |pero |oye,? |a ver,? )?[¿\s]*(?:por que|porque|como es que|a que se debe que|por que razon|por que motivo)\s+(.{4,})/)) && (hasQ || !/^(?:y |pero )?porque/.test(norm))) {
    return { kind: 'porque', c: cap(m, 1, reflectBot), stance: null };
  }

  // Qué es / qué significa
  if ((m = norm.match(/^(?:y |pero |oye,? |a ver,? )?[¿\s]*que (?:es|son|significa|significan|quiere decir|era|eran) (?:eso de |lo de )?(?:el |la |los |las |un |una )?(.{3,})/)) &&
      !/\b(tu|te|ti|contigo|mas)\b/.test(m[1]) && m[1].split(' ').length <= 5) {
    return { kind: 'definicion', c: cap(m, 1, reflectBot) };
  }
  if ((m = norm.match(/^(?:y |pero |oye,? |a ver,? )?[¿\s]*quien (?:es|era|fue|son|eran|fueron) (?!tu\b|sergio)(?:el |la |los |las )?(.{3,})/)) && m[1].split(' ').length <= 3 && !/^(?:primer|primera|ultimo|ultima|mejor|peor|unico|inventor|creador|autor|dueno|que|mas|el |la )/.test(m[1]) && !/\b(en|de|del|que)\b/.test(m[1])) {
    return { kind: 'quien_es', c: cap(m, 1, reflectBot) };
  }

  // Resto de interrogativas
  if (WH.test(norm) || (hasQ && WH.test(norm.replace(/^.*?[,.]\s+/, '')))) {
    const q0 = text.replace(/^.*?[,.]\s+(?=[¿]?(?:como|cuando|donde|quien|cuanto|cual|que|por)\b)/i, '');
    const q = tidy(/\b(tu|tus|tienes|eres|haces|puedes|sabes|vas|ti|contigo|crees|piensas|opinas|harias|serias)\b/.test(norm) ? reflectBot(q0) : q0);
    const first = WH.exec(norm);
    const w = first ? first[0].replace(/[^a-z ]/g, '').trim().split(/\s+/).pop() : '';
    const kind = /^[¿\s]*(?:y )?como (?:se (?:llama|dice|escribe|pronuncia)|te (?:llamas|llaman))/.test(norm) ? 'cual' : { como: 'como', cuando: 'cuando', donde: 'donde', quien: 'quien', quienes: 'quien', cuanto: 'cuanto', cuantos: 'cuanto', cuanta: 'cuanto', cuantas: 'cuanto', cual: 'cual', cuales: 'cual', que: 'cual' }[w];
    if (kind === 'cuando' && !hasQ && !/^[¿\s]*(?:y )?cuando (?:es|sera|se|fue|va|vamos|nos|empieza|termina|acaba|sale|llega|toca|hay|vuelves|vienes|podemos|puedo|quedamos|empiezan|salen|abre|cierra)\b/.test(norm)) return null;
    if (kind && words.length >= 4 && !/^[¿\s]*(?:y )?(?:como te llamas|como estas|como te va)/.test(norm)) return { kind, q: q.charAt(0).toLowerCase() + q.slice(1) };
  }

  // Preguntas de sí/no
  if ((hasQ || /^(?:es|son|existe|existen|hay|puedes|puede|podrias|sabes|se puede|es posible|tienes|has|vas a|estas|estaria|seria|deberia|merece|funciona)\b/.test(norm)) &&
      /^[¿\s]*(?:es|son|existe|existen|hay|puede|pueden|se puede|es posible|ha|han|va|van|esta|estan|estaria|seria|serian|merece|funciona|funcionan|tiene|tienen|sirve|valen|vale|hace|hacen|puedes|podrias|sabes|tienes|has|eres|vas|estas|habias|tu|alguna vez|alguien|todo|todos|siempre)\b/.test(norm)) {
    const q = tidy(reflectBot(text));
    const you = /\b(tu|tus|tuyo|tuya|ti|contigo|eres|tienes|puedes|sabes|has|vas|estas|podrias|habias|te|vives|haces|comes|bebes|juegas|duermes|ves)\b/.test(norm);
    if (you) return { kind: 'si_no_bot', q: q.charAt(0).toLowerCase() + q.slice(1) };
    const c = tidy(reflectBot(text.replace(/^[¿\s]*(?:es (?:verdad|cierto|real|posible) que |es (?:verdad|cierto) |sera (?:verdad|cierto) que )/i, '').replace(/^[¿\s]*/, '')));
    return { kind: 'si_no_mundo', c: c.charAt(0).toLowerCase() + c.slice(1) };
  }

  // Emociones / afirmaciones
  if (!hasQ) {
    if (/\bestoy (?:muy |un poco |super )?(?:de los nervios|nervios[oa]|agobiad[oa]|estresad[oa]|asustad[oa])\b/.test(norm)) return { kind: 'emocion', sub: 'miedo', s: lowerFirst(tidy(reflectUser(text))) };
    if ((m = norm.match(/\bme (?:da|dan|daba|dio) (miedo|pavor|pena|rabia|verguenza|pereza|asco|ansiedad|palo|angustia|agobio|panico)\b/))) {
      return { kind: 'emocion', sub: /miedo|pavor|ansiedad|angustia|agobio|panico/.test(m[1]) ? 'miedo' : ({ pena: 'pena', rabia: 'rabia', verguenza: 'verguenza', pereza: 'pereza', palo: 'pena', asco: 'asco' })[m[1]] || 'emocion', s: lowerFirst(tidy(reflectUser(text))) };
    }
    const interrog = WH.test(norm) || /^(?:y )?(?:tu|tus)\b/.test(norm);
    if (!interrog && ((words.length >= 5 && /^(?:yo |mi |mis |me |ayer|hoy|manana|a mi |en mi |hemos |he |ha |han |tengo |siempre |nunca |cuando |de pequeno |ya |el otro dia |el otro |esta manana |esta noche |anoche |antes )/.test(norm)) || words.length >= 6) && !/\b(tu|tus|tuyo|tuya|contigo)\b/.test(norm.split(/\s+/).slice(-2).join(' '))) {
      return { kind: 'afirmacion', s: lowerFirst(tidy(reflectUser(text))) };
    }
  }
  return null;
}

/* Respuesta a partir de un análisis. pick(clave, lista) evita repeticiones; rnd() da un azar en [0,1). */
export function respond(a, pick, rnd = Math.random) {
  const sub = (tpl, o) => tpl.replace(/\$(Q|1|S|A|B|K2|K)/g, (_, k) => o[k] || '');
  let tpl, o = {}, topic = '', stance = 'sí, y punto', self = null;
  switch (a.kind) {
    case 'peligro': return { text: pick('t_peligro', T.peligro), topic: 'eso', stance: 'es un tema serio', self: null };
    case 'sergio': return { text: pick('t_sergio', T.sergio), topic: 'Sergio', stance: 'solo digo lo que sé de Sergio', self: null };
    case 'eleccion': {
      const flip = rnd() < 0.5; const A = flip ? a.b : a.a, B = flip ? a.a : a.b;
      tpl = pick('t_el_' + a.sub, T[a.sub]); o = { A, B };
      topic = A + ' o ' + B; stance = 'me tira más ' + A; self = 'Yo, ' + A + ', ya te lo dije. Y no cambio, salvo que haya vermú de por medio. ¿Y tú?';
      break;
    }
    case 'harias': tpl = pick('t_' + a.sub, T[a.sub]); o = { 1: a.c }; topic = a.c; stance = 'es lo que saldría de forma natural'; self = null; break;
    case 'opinion': tpl = pick('t_opinion', T.opinion); o = { 1: a.c }; topic = a.c; stance = 'me da buenas vibraciones'; break;
    case 'creencia': {
      const r = rnd(); const k = r < 0.45 ? 'creencia_si' : r < 0.8 ? 'creencia_no' : 'creencia_dep';
      tpl = pick('t_' + k, T[k]); o = { 1: a.c }; topic = a.c;
      stance = k === 'creencia_si' ? 'me lo parece' : k === 'creencia_no' ? 'no me cuadra' : 'depende de cómo se mire';
      break;
    }
    case 'porque': tpl = pick('t_porque', T.porque); o = { 1: a.c }; topic = a.c; stance = 'la vida es así de rara'; break;
    case 'consejo': tpl = pick('t_consejo', T.consejo); o = { Q: a.q }; topic = a.q; stance = 'es un paso pequeño'; break;
    case 'recomienda': tpl = pick('t_recomienda', T.recomienda); topic = a.c || 'tu recomendación'; stance = 'lo digo con seguridad'; break;
    case 'peticion': tpl = pick('t_peticion', T.peticion); o = { 1: a.c }; topic = a.c; stance = 'me pillas sin guion'; break;
    case 'definicion': { const dc = a.c.replace(/^(?:la |el |una |un )?(?:palabra|termino|expresion|frase|concepto|palabro)(?: de)? /i, ''); tpl = pick('t_definicion', T.definicion); o = { 1: dc.charAt(0).toUpperCase() + dc.slice(1) }; a = { ...a, c: dc }; topic = a.c; stance = 'es de esas cosas'; break; }
    case 'quien_es': tpl = pick('t_quien_es', T.quien_es); o = { 1: a.c.charAt(0).toUpperCase() + a.c.slice(1) }; topic = a.c; stance = 'no tengo ficha'; break;
    case 'si_no_mundo': {
      const r = rnd(); const k = r < 0.4 ? 'si_no_mundo_si' : r < 0.75 ? 'si_no_mundo_no' : 'si_no_mundo_dep';
      tpl = pick('t_' + k, T[k]); o = { 1: a.c }; topic = a.c;
      stance = k.endsWith('_si') ? 'me lo parece' : k.endsWith('_no') ? 'no me cuadra' : 'depende';
      break;
    }
    case 'si_no_bot': tpl = pick('t_si_no_bot', T.si_no_bot); o = { Q: a.q }; topic = a.q; stance = 'depende del día'; break;
    case 'emocion': tpl = pick('t_' + a.sub, T[a.sub]); o = { S: a.s }; topic = a.s; stance = 'es normal sentirse así'; break;
    case 'afirmacion': tpl = pick('t_afirmacion', T.afirmacion); o = { S: a.s }; topic = a.s; stance = 'lo cuentas con tanta convicción'; break;
    default: // como, cuando, donde, quien, cuanto, cual
      tpl = pick('t_' + a.kind, T[a.kind]); o = { Q: a.q }; topic = a.q; stance = 'es lo que me sale a mí';
  }
  let text = sub(tpl, o).replace(/([.!?]\s+)([a-zñáéíóú])/g, (_, a1, b1) => a1 + b1.toUpperCase());
  // $1 en inicio de frase: la primera letra se arregla fuera (finish).
  return { text, topic: topic.length > 50 ? topic.slice(0, 47) + '...' : topic, stance, self };
}

/* Último recurso cuando ninguna regla ni análisis sirve: cita palabras clave (nunca repite plantilla seguida). */
export function keywordReply(raw, pick) {
  const k = keywords(raw);
  if (!k.length) return null;
  if (k.length > 1 && /\s/.test(raw.trim()) && raw.trim().split(/\s+/).length >= 6) return { text: T.clave2.length ? pick('t_clave2', T.clave2).replace(/\$K2/g, k[1]).replace(/\$K/g, k[0]) : null, topic: k[0], stance: 'sí' };
  return { text: pick('t_clave', T.clave).replace(/\$K/g, k[0]), topic: k[0], stance: 'sí' };
}

/* Respuesta de reflejo para una frase corta del usuario (p. ej. su respuesta a una pregunta del bot). */
export function statementReply(raw, pick) {
  const n = prep(raw);
  if (/\b(que|como|donde|cuando|quien|cual|cuanto)\b/.test(n.split(/\s+/).slice(0, 3).join(' ')) || /\b(tu|tus)$/.test(n.replace(/\W+$/, ''))) return null;
  const st = lowerFirst(tidy(reflectUser(raw)));
  if (!st) return null;
  return respond({ kind: 'afirmacion', s: st }, pick);
}
