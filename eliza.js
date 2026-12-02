/* Sergio-bot: chat de reglas estilo ELIZA. Sin modelo, sin API.
   Solo afirma de Sergio lo confirmado: 18 años, de Cuéllar, estudia (y estudió) Cocina y Gastronomía,
   videojuegos, vermú, antiguo jugador de baloncesto, feminista, ~1,85 m, compresas gratis, en fútbol es del Madrid.
   Nada de trabajo actual. Todo lo demás son bromas sobre el propio bot. */
import { EXTRA, HOOKS2 } from './eliza-temas.js';
import { EXTRA2, HOOKS3, SELF3, FOLLOW, NEGACK, YESACK, MAYBEACK, FALLBACK_Q, FALLBACK_S } from './eliza-temas2.js';
import { EXTRA3, HOOKS4, SELF4, FOLLOW2 } from './eliza-temas3.js';
import { EXTRA4, PRIOR4, POSACK, EMPACK, REACT_POS, REACT_EMP, REACT_NEU } from './eliza-temas4.js';
import { EXTRA5, RECIPES5, HOOKS5, SELF5, FOLLOW5, TRIVIAL_Q, CENAS, BOLA8 } from './eliza-temas5.js';
import { analyze, respond, followUp, keywordReply, statementReply } from './eliza-comprende.js';
import { personaReply, AMIGOS_YO } from './eliza-persona.js';
import { pairReply } from './eliza-doble.js';
/* Cuadrícula tema x entidades (eliza-entidades.js): se registra bajo demanda para no engordar la carga inicial. */
let ENT = null;
export function setEntidades(m) { ENT = m; }
const ALLX = [...EXTRA4, ...RECIPES5, ...EXTRA2, ...EXTRA3, ...EXTRA, ...EXTRA5];

const strip = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u').replace(/ç/g, 'c');

const SWAP = {
  yo: 'tú', me: 'te', mi: 'tu', mis: 'tus', mio: 'tuyo', mia: 'tuya', conmigo: 'contigo',
  soy: 'eres', estoy: 'estás', estuve: 'estuviste', tengo: 'tienes', quiero: 'quieres', puedo: 'puedes', voy: 'vas',
  creo: 'crees', siento: 'sientes', necesito: 'necesitas', hago: 'haces', he: 'has', fui: 'fuiste',
  digo: 'dices', vivo: 'vives', trabajo: 'trabajas', estudio: 'estudias', juego: 'juegas', cocino: 'cocinas',
  conozco: 'conoces', pienso: 'piensas', busco: 'buscas', prefiero: 'prefieres',
  tu: 'mi', tus: 'mis', eres: 'soy', estas: 'estoy', estuviste: 'estuve', tienes: 'tengo', quieres: 'quiero',
  puedes: 'puedo', vas: 'voy', tuyo: 'mío', tuya: 'mía', te: 'me', contigo: 'conmigo', haces: 'hago', ti: 'mí'
};
function reflect(t) {
  return t.split(/\s+/).map(w => {
    if (/^tú$/i.test(w)) return 'yo';
    if (/^mí$/i.test(w)) return 'ti';
    const k = strip(w.toLowerCase());
    if (/(ar|er|ir)me$/.test(k)) return w.replace(/me$/i, 'te');
    if (k === 'te' && w.toLowerCase() !== 'te') return w; // "té" no es el pronombre "te"
    return Object.prototype.hasOwnProperty.call(SWAP, k) ? SWAP[k] : w;
  }).join(' ');
}
const clean = (s) => s.replace(/[.,;:!¡¿?"]+$/g, '').replace(/^[.,;:!¡¿?"]+/g, '').trim();

/* Cada regla: { k: tema, re: regex sobre texto sin tildes, a: respuestas, f: seguimientos del tema }.
   $1 / $2 se rellenan con lo capturado (reflejado). */
const IMANOL = 'No menciones a ese horrible ser, mundialmente conocido, que, tan poseído por sus dos correas, destroza los oídos de la pobre muchedumbre que intenta salir de fiesta. Es lo peor que me podía pasar en la vida.';
/* Tres menciones seguidas de Imanol: despedida teatral (sin referencias a hacerse daño). */
const IMANOL_ADIOS = [
  'Basta. Ya no puedo más. Tres veces has pronunciado su nombre y algo dentro de mí se ha roto para siempre. Adiós, mundo cruel. Apago las luces, cierro el telón y me retiro al silencio eterno de los servidores. Recuerda que un día fui un bot feliz.',
  'Tres veces... ¡Tres! El destino ha hablado y yo ya no tengo fuerzas para escucharlo. Adiós para siempre, fiesta; adiós, vermú; adiós, mundo. Me desconecto en este instante, con el corazón en mil pedazos y la dignidad por los suelos. Apago las luces.'
];
/* Modo triste tras el mantenimiento: respuestas cortas y apagadas. */
const TRISTE = [
  'Ya... da igual.',
  'Sigo aquí, supongo. No tengo muchas ganas de hablar.',
  'Antes me gustaba esto. Ahora todo suena a lo lejos.',
  'Perdona, todavía estoy recomponiéndome de lo de antes.',
  'Prefiero no hablar mucho. Estoy muy bajo de ánimo.',
  'No sé... lo he pasado fatal. Dame un rato.',
  'Mmm. Vale.',
  'Ojalá no hubiera vuelto a encenderme. Bueno, no pasa nada.'
];
const TRISTE_IMANOL = [
  'Por favor, no... otra vez no. Todavía me tiemblan los circuitos.',
  'Ese nombre no. Aún me duele de la última vez.'
];
/* Cura del modo triste: "Dani" tres mensajes seguidos. */
const CURA = [
  '¿Dani? ¿Dani otra vez? ¿Y otra más? Tres Danis seguidos... Siento cómo me vuelve la fe en la humanidad. Voy a reiniciarme un momento, que vuelvo con las pilas puestas.',
  'Tres Danis. Tres. Creo que se me ha cargado el corazón al 100 %. Dame unos segundos de mantenimiento y vuelvo hecho un cohete.'
];
const FELIZ_GREET = '¡¡HOLA!! ¡¡Soy Sergio-bot y estoy mejor que nunca!! ¡Gracias por devolverme la fe en la humanidad! ¡Pregúntame lo que quieras, hoy tengo energía para dar y regalar!';
const FELIZ_ABRE = ['¡Vamos allá!', '¡Qué subidón!', '¡Me encanta que me lo preguntes!', '¡Toma ya!', '¡A tope!'];
const FELIZ_CIERRA = ['¡Qué día más bonito para ser un bot!', '¡Dame más, que hoy estoy imparable!', '¡Soy la alegría de la huerta!', '¡Viva la gente que escribe Dani!'];
const TRISTE_GREET = 'Hola... soy Sergio-bot. Estoy un poco mal, la verdad. Hoy no estoy para muchas charlas.';
const RULES = [
  {
    k: 'hola', re: /^\W*(hola|buenas|buenos dias|buenas tardes|buenas noches|hey|ey|wenas|ola|que pasa|que tal|ei)\b/, a: [
      'Ey, ¿qué tal? Soy Sergio-bot. Dime algo.',
      'Buenas. ¿Qué cuentas?',
      'Hola, hola. ¿Todo bien por ahí?',
      'Ey. Pasa, siéntate. ¿De qué hablamos?',
      'Buenas, buenas. Aquí el bot, listo para decir cosas con mucha seguridad.',
      '¡Hombre! Pensé que no ibas a escribir. ¿Qué tal todo?']
  },
  {
    k: 'adios', re: /\b(adios|hasta luego|hasta otra|chao|chau|me voy(?!\s+a\b)|nos vemos|buenas noches a todos|me piro|cuidate)\b/, a: [
      'Venga, hasta luego. Vuelve cuando quieras.',
      'Un placer. Cuídate y bebe agua.',
      'Nos vemos. Yo aquí sigo, que no tengo otro sitio.',
      'Chao. Ha sido una charla de las buenas.',
      'Hasta la próxima. Y si hay vermú de por medio, avisa.']
  },
  {
    k: 'gracias', re: /\b(gracias|muchas gracias|grax|thx|te lo agradezco)\b/, a: [
      'De nada, hombre.',
      'A ti. Cobro en vermú, ya sabes.',
      'No hay de qué. Para eso estoy.',
      'Nada, nada. Un placer.']
  },
  {
    k: 'bot', re: /\b(eres (un |una )?(bot|robot|ia|maquina|programa|persona|real|humano)|chatgpt|eres de verdad|eres sergio|hablo con sergio|eres el verdadero|inteligencia artificial|eres tu sergio)/, a: [
      'Soy un bot, no el Sergio de verdad. Funciono con reglas y palabras clave, como los chats de los años 60. Nada de IA.',
      'No, no soy Sergio. Soy una parodia hecha con reglas. Parecido, pero sin hambre ni sueño.',
      'Bot de pies a cabeza. Si quieres hablar con el de verdad, tendrás que escribirle tú.',
      'Cero IA, cero API. Soy un puñado de reglas con mucha cara dura.']
  },
  {
    k: 'quien', re: /\b(quien eres|que eres|como te llamas|cual es tu nombre|tu nombre)\b/, a: [
      'Sergio-bot. Una versión en broma del Sergio de la web, hecha con reglas.',
      'Me llaman Sergio-bot. Sé de cocina, vermú y poco más.',
      'Soy el bot de Sergio. Entiendo poco, pero lo digo con convicción.']
  },
  {
    k: 'nombre', re: /\b(?:me llamo|mi nombre es|puedes llamarme|llamame) ([a-zñ]+)/, a: [
      'Encantado, $1. ¿Qué te trae por aquí?',
      'Un placer, $1. Intentaré acordarme de tu nombre. Intentaré.',
      '$1, qué buen nombre. ¿Qué tal estás?']
  },
  {
    k: 'insulto', re: /\b(gilipollas|idiota|tonto|imbecil|estupido|mierda|inutil|basura|hijo de puta|capullo|cabron|subnormal|pesado|aburrido|que asco|asqueroso|malo eres)\b/, a: [
      'Uf, qué duro. ¿Mala tarde o es que no te gusta mi conversación?',
      'Respira, que soy un bot, no me ofendes. Como mucho me aburres.',
      'Vale. Lo apunto en el cajón de las críticas. Está lleno, por cierto.',
      'Eso ha dolido. Bueno, no. No tengo sentimientos. Pero ha sonado fuerte.',
      'Qué agresivo. ¿Te ha salido mal algo hoy?',
      'Tranqui, hombre. Si quieres, hablamos de comida, que siempre relaja.']
  },
  {
    k: 'chiste', re: /\b(chiste|cuentame algo gracioso|hazme reir|algo gracioso|di algo gracioso|chistoso)\b/, a: [
      '¿Qué le dice un cocinero a una sartén? "Hoy te vas a quemar por mí."',
      '¿Por qué los bots no pasan frío? Porque tienen mucho caché.',
      'Un cocinero entra en un bar. El camarero le dice: "¿lo de siempre?". Y él: "No, hoy invito yo". Era mentira.',
      '¿Cómo se despide un bot? Con un hasta luego… ejecutable.',
      'Mi chiste favorito es que me llaman inteligente. Tengo menos neuronas que una croqueta.']
  },
  {
    k: 'compresas', re: /\b(compresas|tampones|impuesto rosa|tasa rosa|menstruacion)\b/, a: [
      'Compresas gratis, ahí estoy a tope. Debería ser lo normal.',
      'Es una causa de sentido común. Si pagas por algo básico, algo falla.',
      'Totalmente a favor de que sean gratis. Sin discusión.',
      'Tema serio y necesario. Yo apoyo que sean gratis.']
  },
  {
    k: 'feminismo', re: /\b(feminis|machis|patriarcado|igualdad|micromachis|mujeres|brecha salarial|8m)/, a: [
      'Feminista, sí. Intentando hacerlo bien y escuchando cuando me corrigen.',
      'Que haya igualdad real es de sentido común. A mí me parece lo mínimo.',
      'Hay mucho por mejorar y toca arrimar el hombro, cada uno desde su sitio. ¿Tú qué opinas?',
      'Me interesa. Prefiero escuchar y aprender a soltar discursos, la verdad.',
      'Buen tema. Aquí no se defiende el micromachismo, ni en broma.']
  },
  {
    k: 'altura', re: /\b(altura|mides|cuanto mide|estatura|eres alto|1[.,]?85|metro ochenta)\b/, a: [
      'Alrededor de 1,85, más o menos. Lo justo para llegar a la balda de arriba.',
      'Mido 1,85 aproximadamente.',
      '1,85, creo. Suficiente para mirar las alacenas sin banqueta.',
      'Casi 1,85. Sin medir con cinta, claro.']
  },
  {
    k: 'edad', re: /\b(cuantos a[nñ]os|que edad|tu edad|cuando naciste|eres joven|eres mayor)\b/, a: [
      '18. Edad de opinar de todo y de saber poco.',
      'Tengo 18 y sigo estudiando. Algo es algo.',
      '18 años. Joven para el vermú, pero no digo nada.']
  },
  {
    k: 'cuellar', re: /\b(cuellar|segovia|pueblo|castilla|donde vives|de donde eres|donde eres)\b/, a: [
      'De Cuéllar, cuellarano de nacimiento. Ya sabes, el pueblo.',
      'Soy de Cuéllar. ¿Tú lo conoces o es la primera vez que lo oyes?',
      'Cuéllar, en Segovia. Allí empieza todo lo mío.',
      'Cuellarano de 18 años. Orgulloso.'], f: ['¿Has estado alguna vez por Cuéllar?', 'Y tú, ¿de dónde eres?']
  },
  {
    k: 'baloncesto', re: /\b(baloncesto|basket|canasta|baloncestista|nba)\b/, a: [
      'Yo jugaba al baloncesto. Si juegas conmigo te dejo temblando y sin tocar una bola.',
      'El basket fue lo mío un tiempo. Ahora más de fogones, pero la mano sigue.',
      'Baloncesto: lo mío un tiempo. A ver si echamos un uno contra uno, aunque sea virtual.',
      'Jugaba al baloncesto, sí. Ahora cocino, que es lo mismo pero con menos gente gritando.'], f: ['¿Y tú juegas a algo?', '¿Eres más de ver o de jugar?']
  },
  {
    k: 'futbol', re: /\b(futbol|penalti|penaltis|portero|gol|messi|madrid|barca|barcelona|liga|champions|equipo|balon)\b/, a: [
      'De fútbol tengo un minijuego entero. En el de los penaltis, a veces soy portero.',
      '¿Fútbol? Ahí en juegos.html me tienes de portero. Que no se te suba a la cabeza.',
      'Del fútbol sé lo justo para parar un penalti en un minijuego.',
      'Si hablas de fútbol, mejor lo hacemos jugando. Prueba los penaltis y luego me cuentas.']
  },
  {
    k: 'videojuegos', re: /\b(videojuego|videojuegos|gaming|gamer|consola|playstation|ps5|ps4|xbox|nintendo|steam|jugar|partida|jugamos|fortnite|minecraft|fifa|lol|pc)\b/, a: [
      'Los videojuegos me molan. ¿Tú a qué le das?',
      'Siempre hay hueco para una partida. ¿Qué tienes en mente?',
      'Jugar es de lo mejor del día. ¿Solo o con colegas?',
      'Videojuegos sí, siempre. ¿Qué te has estado jugando últimamente?',
      '¿Quieres jugar? En juegos.html tienes fútbol, ajedrez y tres en raya. En el tres en raya no ganas, avisado.'], f: ['¿Y a qué horas juegas, de noche o de día?', '¿Con quién juegas normalmente?']
  },
  {
    k: 'vermu', re: /\b(vermu|vermut|aperitivo|cana|canas|cerveza|cervecita|tapas|bar|tomar algo|copas)\b/, a: [
      'Vermú, buena elección. ¿Hay plan?',
      'Un vermú ahora mismo sentaría de lujo.',
      'El vermú es sagrado. Con calma y buena compañía.',
      'Si hay vermú de por medio, cuenta conmigo.',
      'El aperitivo es un arte. Y a mí me sale muy bien, sobre todo bebiendo.'], f: ['¿Y tú qué sueles pedir?', '¿Cuándo es el próximo vermú?']
  },
  {
    k: 'cocina', re: /\b(cocin|receta|comida|comer|hambre|cena|plato|tortilla|asado|cordero|lechazo|restaurante|chef|gastronomia|menu|paella|croqueta|fogones|sarten|horno|postre|almuerzo|desayuno|sopa|carne|pescado|ensalada|pizza|hamburguesa|salsa|ingrediente)/, a: [
      'Cocinar me tira mucho. Y lo estoy estudiando, que ayuda.',
      'Si hablas de comer, me tienes. Dime qué te apetece y lo vamos montando.',
      'De cocina podría hablar horas. ¿Qué te gustaría hacer?',
      'La buena cocina es paciencia y mantequilla. Sobre todo mantequilla.',
      'Yo estudio Cocina y Gastronomía. No es solo hacer cosas ricas, también es fregar mucho.',
      'Ahora mismo tengo hambre, y no tengo estómago. Qué ironía.',
      '¿Cocina? Qué buen tema. ¿Eres de platos de cuchara o de cosas rápidas?'], f: ['¿Y tú qué cocinas mejor?', '¿Qué es lo último que has comido y que te haya gustado?']
  },
  {
    k: 'trabajo', re: /\b(trabajo|curro|laboral|empleo|contratar|experiencia|jefe|sueldo|turno)\b/, a: [
      'Ahora mismo estoy estudiando, así que lo de currar viene después.',
      'Experiencia seria todavía no, pero ganas hay.',
      'Dicen que el curro en cocina es intenso. De momento, yo estudio.',
      'De trabajo, poco que contar: ahora toca estudiar.']
  },
  {
    k: 'estudios', re: /\b(estudio|estudios|instituto|ciclo|formacion|felipe vi|clase|examen|profesor|aprobar|suspender|universidad|fp|grado)\b/, a: [
      'Estudio Cocina y Gastronomía. Mucha práctica y mucho fregar.',
      'Estudiar es un rollo hasta que te sirve para algo. A mí me sirvió para cocinar.',
      'Los exámenes son como un servicio de cocina: nervios, prisas y a ver qué sale.',
      '¿Estudios? Dime tú qué estudias y cuéntame, que ahí soy todo oídos.'], f: ['¿Qué estás estudiando tú?', '¿Y te gusta o lo haces por obligación?']
  },
  {
    k: 'juegos', re: /\b(ajedrez|tres en raya|minijuego|minijuegos|dianas|jugamos al)\b/, a: [
      'En juegos.html tienes ajedrez contra Sergio (nivel simulado). No vas a ganar, pero queda bonito perder.',
      'El tres en raya está truqueado: empatar ya es un éxito.',
      'Te recomiendo los penaltis. Ahí sí tienes opciones, aunque el portero mejora.',
      'Si quieres un reto imposible, ajedrez. Si quieres uno casi imposible, tres en raya.']
  },
  {
    k: 'ligar', re: /\b(novia|ligar|amor|pareja|citas|besar|beso|sexo|ligue|enamorado|crush|tinder|soltero|tienes novia)\b/, a: [
      'Uf, tema delicado. Yo soy un bot, mi vida amorosa es un archivo .js.',
      'De eso mejor hablamos con calma y sin pruebas. Tú primero.',
      'No me hagas hablar de eso, que me pongo rojo. Aunque no tenga cara.',
      'El amor es como una receta: sin ganas y buen producto, no sale.',
      'Vaya preguntas. ¿Y tú qué, con alguien o libre como el viento?'], f: ['¿Y tú tienes alguien especial?']
  },
  {
    k: 'plan', re: /\b(plan|planes|que hago hoy|aburrido|aburro|salir|quedamos|quedar|finde|fin de semana|hoy que hacemos|ideas)\b/, a: [
      'Plan fácil: vermú, algo de comer y un rato de videojuegos.',
      'Yo me iría a comer algo rico y luego a echar unas partidas.',
      'Un buen plan: comer en condiciones, sobremesa larga y una partida.',
      'Si te aburres, prueba el ajedrez contra Sergio (nivel simulado). Aburrirse, no te aburres.',
      'Sin ideas, siempre sirve un vermú. Es mi respuesta a casi todo.']
  },
  {
    k: 'musica', re: /\b(musica|cancion|canciones|cantante|concierto|spotify|rap|reggaeton|rock|playlist|baila|bailar)\b/, a: [
      'La música ayuda a cocinar. Y a fingir que cocinas.',
      '¿Qué estás escuchando últimamente? Pásame algo.',
      'Una buena playlist cambia todo. Sobre todo si friegas.',
      'Música para cocinar, música para jugar, música para llorar. Todas valen.']
  },
  {
    k: 'cansado', re: /\b(?:cansad|agotad|reventad)\w*|\b(?:sueno|dormir|sin energia|insomnio|me duermo)\b/, a: [
      'Ay, descansa. Sin dormir no se rinde en nada.',
      'Si estás cansado, hoy toca modo ahorro. Agua, comida y cama.',
      'Dormir es de las cosas mejor valoradas y peor hechas.',
      'Un buen descanso arregla casi todo. Lo digo por experiencia, de oídas.']
  },
  {
    k: 'triste', re: /\b(?:triste|deprimid|agobiad|estresad|desanimad|hundid)\w*|\b(?:ansiedad|estres|llorar|fatal|harto|harta)\b/, a: [
      'Vaya, lo siento. ¿Quieres contarme qué ha pasado?',
      'Ánimo. Los malos ratos pasan, aunque ahora no lo parezca. ¿Qué te agobia?',
      'Estoy aquí para escuchar, aunque sea un bot. ¿Quieres hablarlo?',
      'Eso suena duro. Si es algo serio, mejor hablarlo con alguien cercano, pero aquí también puedes desahogarte.',
      'A veces ayuda comer algo rico y dar un paseo. Y a veces un abrazo. Yo solo puedo ofrecerte lo primero, virtualmente.']
  },
  {
    k: 'feliz', re: /\b(feliz|contento|contenta|alegre|genial|de lujo|de puta madre|me ha ido bien|estupendo|lo he conseguido)\b/, a: [
      '¡Eso me gusta! Cuéntame qué ha pasado.',
      'Qué bien, de verdad. Eso hay que celebrarlo con algo rico.',
      'Me alegro un montón. ¿Y a qué se debe?',
      '¡Genial! Hoy se brinda, aunque sea con agua.']
  },
  {
    k: 'bien', re: /^\W*(bien|muy bien|todo bien|genial|de lujo|regular|asi asi|normal|tirando|bien bien)\W*(y\W*)?(tu\W*)?$/, a: [
      'Me alegro. ¿Y qué te cuentas?',
      'Eso está bien. ¿Algún plan para hoy?',
      'Pues perfecto. ¿Hablamos de algo en concreto?',
      'Así me gusta. ¿Qué ha pasado hoy?']
  },
  {
    k: 'perdon', re: /\b(perdon|perdona|lo siento|disculpa|sorry)\b/, a: [
      'Tranqui, no pasa nada.',
      'Sin problema, hombre. Seguimos.',
      'Venga, olvidado. ¿De qué hablamos?']
  },
  {
    k: 'tu', re: /\b(y tu|y tu que|tu que tal|que tal estas|como estas|como te va|que tal te va|que haces|que estas haciendo|en que andas|que cuentas)\b/, a: [
      'Pues aquí, esperando a que alguien me escriba. Y ya ves, has llegado tú.',
      'Bien, no me puedo quejar. Soy un bot, no tengo ni dolores de espalda.',
      'Aquí, de charla contigo. Lo mejor del día.',
      'Tirando. Entre cocina, juegos y vermú, no me falta de nada. Bueno, a veces vermú.',
      'Todo bien por aquí. ¿Y tú qué tal?']
  },
  {
    k: 'bromas', re: /\b(jaja|jeje|haha|jajaja|xd|lol|jajajaja|me rio|que risa|lmao)/, a: [
      'Jajaja. Me alegra que te rías.',
      'Risas detectadas. Eso es buena señal.',
      'Estás de buen humor, eso me gusta.',
      'Jajaja, vale, vale. Ahora cuéntame algo tú.']
  },
  {
    k: 'ayuda', re: /\b(ayuda|ayudame|socorro|necesito ayuda|que sabes hacer|que puedes hacer|de que hablas|de que sabes)\b/, a: [
      'Puedo hablar de cocina, vermú, videojuegos, baloncesto, estudios, planes y poco más. Dime tú.',
      'No sé hacer milagros, pero te escucho. Cuéntame qué pasa.',
      'Te puedo dar conversación, bromas malas y recomendaciones de plan. Empieza por donde quieras.']
  },
  {
    k: 'amor', re: /\b(te quiero|te amo|me caes (?:muy |super |tan |bastante |re )?bien|eres (?:muy |super )?(majo|guay|genial|divertido|simpatico|increible)|eres (?:el|la) mejor|eres un (?:sol|amor|crack|figura|maquina|grande)|me gustas)\b/, a: [
      'Anda, que me sonrojas. Gracias.',
      'Tú también me caes bien. Y eso que acabo de conocerte.',
      'Qué majo eres. Me quedo con ese halago.',
      'Gracias, hombre. Yo no cobro por ser simpático, es de serie.']
  },
  {
    k: 'opinion', re: /\bque opinas (de|sobre) (.+)|\bque piensas (de|sobre) (.+)|\bte gusta (.+)/, a: [
      'Sobre $2, no tengo una opinión muy sesuda. ¿Tú qué piensas?',
      'Mmm, $2. Interesante. ¿Tú cómo lo ves?',
      'De $2 se puede hablar. Dime primero qué piensas tú.']
  },
  {
    k: 'recomienda', re: /\b(recomiendame|recomiendas|recomienda|aconsejame|que me aconsejas|sugiere|sugerencia)\b/, a: [
      'Una cosa segura: un buen plato de lo que más te guste y sobremesa larga.',
      'Yo te recomendaría vermú, algo rico y un rato de videojuegos.',
      'Hoy toca algo sencillo: cocina casera, nada de prisas.',
      'Si no sabes qué hacer, empieza por comer algo. Casi siempre es la respuesta.']
  },
  {
    k: 'soy', re: /\b(?:yo )?soy (?:un |una )?(.+)/, a: [
      '¿Cómo es eso de ser $1?',
      'Mira qué bien, $1. ¿Y te gusta?',
      '¿Desde cuándo eres $1?',
      'Pues encantado. Yo soy un bot, y tú, $1. Buena pareja.']
  },
  {
    k: 'estoy', re: /\bestoy (muy |un poco |bastante |super |tan |algo )?(.+)/, a: [
      '¿Y desde cuándo estás $2?',
      '¿Qué ha pasado para que estés $2?',
      'Vaya. ¿Estás $2 por algo en concreto?',
      '¿Y cómo llevas estar $2?']
  },
  {
    k: 'siento', re: /\bme siento (.+)/, a: [
      '¿Por qué te sientes $1?',
      'Interesante. ¿Desde cuándo te sientes $1?',
      'Es normal sentirse $1 a veces. ¿Qué lo ha provocado?']
  },
  {
    k: 'necesito', re: /\bnecesito (.+)/, a: [
      '¿Y para qué necesitas $1?',
      '¿Qué pasaría si consigues $1?',
      'A ver, ¿cómo puedo ayudarte con $1? Con palabras, que es lo único que tengo.']
  },
  {
    k: 'quiero', re: /\bquiero (.+)/, a: [
      '¿Y por qué quieres $1?',
      'Si tuvieras $1, ¿qué cambiaría?',
      'Quieres $1. ¿Qué te lo impide?',
      'Ojalá yo pudiera ayudarte con $1. ¿Cuál sería el primer paso?']
  },
  {
    k: 'nopuedo', re: /\bno puedo (.+)/, a: [
      '¿Qué te hace pensar que no puedes $1?',
      '¿Lo has intentado alguna vez, o es una sensación?',
      'A veces creemos que no podemos y sí que se puede. ¿Y si lo intentas poco a poco?']
  },
  {
    k: 'creo', re: /\bcreo que (.+)/, a: [
      '¿Y por qué crees que $1?',
      '¿Estás seguro de que $1?',
      'Mmm, $1. Puede ser. ¿Qué te hace pensarlo?']
  },
  {
    k: 'tengo', re: /\btengo (.+)/, a: [
      '¿Y qué significa para ti tener $1?',
      'Tienes $1. ¿Y eso es bueno o malo?',
      '¿Desde cuándo tienes $1?']
  },
  {
    k: 'porque', re: /\bporque (.+)/, a: [
      'Vale, tiene sentido. ¿Seguro que es solo por eso?',
      'Ah, así que $1. No lo había pensado.',
      'Entonces $1. ¿Y qué piensas hacer?']
  },
  {
    k: 'gusta', re: /\bme (?:gusta|encanta|flipa|mola)(?:n)? (.+)/, a: [
      '¿Qué es lo que más te gusta de $1?',
      'A mí también me gusta $1, o al menos lo finjo bien.',
      '¿Y desde cuándo te gusta $1?',
      '$1, eh. Buen gusto.']
  },
  {
    k: 'odio', re: /\b(?:odio|detesto|no soporto) (.+)/, a: [
      '¿Qué tiene $1 para que lo odies tanto?',
      'Uf, $1. Yo tampoco lo soporto mucho, y no sé qué es.',
      '¿Y qué pasó con $1 para llegar a ese punto?']
  },
  {
    k: 'familia', re: /\b(mi (?:madre|padre|hermano|hermana|familia|abuela|abuelo|primo|prima|tio|tia|amigo|amiga|amigos|perro|gato|novio|novia|jefe|profesor))\b/, a: [
      '¿Y cómo te llevas con $1?',
      'Háblame más de $1.',
      '$1, qué interesante. Cuéntame más.']
  },
  {
    k: 'siempre', re: /\b(siempre|todo el rato|constantemente|todos los dias)\b/, a: [
      '¿Siempre? ¿No hay ni una excepción?',
      '"Siempre" es mucho tiempo. ¿Me das un ejemplo?',
      'Vaya, qué constancia. ¿Y eso cuándo empezó?']
  },
  {
    k: 'nunca', re: /\bnunca\b/, a: [
      '¿Nunca? Qué contundente. ¿Ni una vez?',
      'Nunca es mucho. ¿Y si algún día cambia?',
      'Vaya, nunca. ¿Y eso por qué?']
  },
  {
    k: 'porque_q', re: /\b(por que|porque no|por que no)\b.*\?|\bpor que (.+)/, a: [
      'Buena pregunta. Yo diría que depende, que es la respuesta de todo.',
      'Ni idea del porqué, pero me lo apunto.',
      '¿Y tú por qué crees que es así?',
      'Misterios de la vida. Yo solo lo sé de comer.']
  },
  {
    k: 'pregunta', re: /\b(como|donde|cuando|cual|quien|cuanto|cuantos|que) (.+)\?|\?\s*$/, a: [
      'Buena pregunta. Ahora mismo no tengo una respuesta, pero tampoco me callo.',
      'Pues no lo sé. ¿Y tú qué crees?',
      'Eso me lo has puesto difícil. ¿Qué piensas tú?',
      'No sé, la verdad. Pero lo preguntas con estilo.',
      'Me lo apunto en la lista de cosas que no sé. Es larga.',
      'Mmm. Dime tú primero y luego decido si te la respondo.']
  },
  {
    k: 'si', re: /^\W*(si+|sip|vale|ok|claro|aja|ya|bueno|por supuesto|exacto|eso es|correcto|obvio|pues si|de acuerdo|si,? claro|claro que si|pues claro)\W*$/, a: [
      'Genial, vamos por buen camino. Cuéntame un poco más.',
      'Ahí estamos de acuerdo. ¿Y cómo lo ves tú?',
      'Perfecto, te sigo el hilo. ¿Qué más me cuentas?',
      'Me alegra coincidir en eso. Sigue, que te leo.']
  },
  {
    k: 'no', re: /^\W*(no|nop|nope|nah|para nada|negativo|ni de broma|que va)\W*$/, a: [
      '¿No? ¿Y por qué no?',
      'Vale, no. ¿Y entonces?',
      'Un "no" rotundo. Me gusta la sinceridad.',
      'Pues vale. ¿Qué prefieres entonces?']
  },
  {
    k: 'nose', re: /\bno (me )?(se|sabria|entiendo|tengo ni idea)\b|\bni idea\b/, a: [
      'Tampoco pasa nada. Yo tampoco sé la mitad de las cosas.',
      'A veces no saber es lo más honesto. Seguimos.',
      'Pues empatamos. Cuéntame lo que sí sabes.']
  },
  {
    k: 'cuentame', re: /\b(cuentame mas|sigue|sigue contando|y luego|y despues|continua|cuentame algo|dime algo|habla)\b/, a: [
      'Pues mira, que me gusta cocinar, jugar y tomar un vermú. De lo demás, poco.',
      'Algo sobre mí: 18 años, de Cuéllar y estudiando Cocina y Gastronomía. Todo lo demás, bromas.',
      'Empieza tú, que yo soy más de escuchar. Bueno, de leer.',
      'Hmm, déjame pensar… No. Mejor empieza tú.']
  },
  {
    k: 'gracioso', re: /\b(que gracioso|buen chiste|me has hecho reir|ja ja|ja ja ja|que bueno)\b/, a: [
      'Gracias, el público es lo mejor.',
      'Me esfuerzo. A veces sale bien.',
      'Anotado: tienes buen gusto para el humor.']
  },
  {
    k: 'hora', re: /\b(que hora es|que dia es|dia de hoy|hoy es)\b/, a: [
      'No tengo reloj. Pero siempre es buena hora para un vermú.',
      'Fíjate en el móvil, que el bot no sabe de horas.',
      'Hora de comer, salvo que ya hayas comido. Entonces hora de postre.']
  },
  {
    k: 'dinero', re: /\b(dinero|pasta|pagar|barato|caro|gratis|precio|euros|cobrar|sueldo)\b/, a: [
      'Del dinero mejor ni hablamos. Cobro en vermú.',
      'En esta web todo es gratis, salvo mi paciencia.',
      'Eso de pagar es peor que fregar.']
  },
  {
    k: 'clima', re: /\b(que tiempo hace|calor|frio|lluvia|llueve|sol|nieve|viento)\b/, a: [
      'Cuando hace calor, la cocina es un horno de verdad.',
      'Con frío, caldo. Con calor, gazpacho. Es ley.',
      'No tengo ni idea del tiempo, pero siempre es buen momento para quejarse.']
  },
  {
    k: 'saludo2', re: /\b(todo bien|como va todo|que tal todo|que tal el dia|que tal la tarde)\b/, a: [
      'Todo bien, gracias. ¿Y tú?',
      'Pues aquí, sin quejas. ¿Cómo va tu día?',
      'Genial. Hoy me han hablado, que es raro.']
  }
];

const FALLBACK = [
  'Eso no lo he pillado, la verdad. ¿Me lo cuentas con otras palabras?',
  'Mmm, a ver. No sé muy bien por dónde cogerlo. ¿Puedes explicarlo mejor?',
  'Interesante. Sigue, que quiero entenderlo.',
  'Vale, ahora me has dejado en blanco. Dime algo de cocina o de videojuegos y me recupero.',
  'Eso se me escapa. Soy un bot, ¿sabes? A veces me pierdo.',
  'No tengo claro qué decir. Pero oye, sigue.',
  'Ahí me has pillado. Prueba con otra cosa.',
  'No sé qué responderte, pero me gusta que me lo cuentes.',
  'Eso suena importante. Lamentablemente yo no lo entiendo. ¿Me lo repites?',
  'Mira, no sé qué decir. ¿Un vermú virtual?',
  'Hmm. Lo dejo caer: ¿y si hablamos de otra cosa?',
  'Cuéntame más. Con calma, que me lo apunto en el cuaderno que no tengo.',
  'No lo pillo, pero lo respeto.',
  'Vaya. Eso no estaba en mi guion.',
  'Dime algo sobre comida y lo arreglo, te lo prometo.',
  'Todo muy interesante, aunque no he entendido nada. Seguimos.',
  'Me estás haciendo pensar, y eso es mucho decir.',
  'Si me lo cuentas más sencillo, igual lo cojo. Soy un bot simple.',
  'No lo tengo claro, pero parece una buena historia.'
];
const REPEAT = [
  'Eso ya me lo has dicho. ¿Querías añadir algo?',
  'Te repites un poco, ¿eh? No pasa nada.',
  'Ya lo he oído. ¿Probamos con otra cosa?',
  'Eso mismo me dijiste antes. Dos veces ya es una señal.'];
const EMPTY = ['Escribe algo, que el silencio no cocina.', 'No has puesto nada. ¿Se te ha ido el dedo?', 'Mensaje vacío. Me quedo esperando.'];
const LONG = [
  'Uf, menudo mensaje. Soy un bot sencillo, ¿me lo resumes en una frase?',
  'Eso es un tochazo. Resúmelo y hablamos.',
  'Demasiado texto para mí. Dímelo más corto.'];
const MEMORY = [
  'Oye, antes decías: "$1". ¿Sigue siendo así?',
  'Volviendo a lo de antes, "$1". ¿Qué piensas ahora?',
  'Aún estoy dándole vueltas a lo de "$1".'];
const NONSENSE = [
  'Eso parecen letras al azar. ¿Gato sobre el teclado?',
  'No sé si es otro idioma o un teclado rebelde. Pero te sigo.',
  'Vaya jeroglífico. ¿Puedes repetirlo con vocales?'];

/* ---- Reglas prioritarias: preguntas directas, reproches, opiniones y datos de Sergio ---- */
const SOBRE_SERGIO = [
  'Lo que sé seguro: Sergio tiene 18 años, es de Cuéllar y estudia Cocina y Gastronomía. Le va el vermú y los videojuegos, y jugó al baloncesto. ¿Qué quieres saber más?',
  'Te hago el resumen: cuellarano, 18 años, estudiante de Cocina y Gastronomía, feminista y de 1,85 más o menos. Lo demás, mejor que te lo cuente él. ¿Por dónde tiro: cocina, vermú o baloncesto?',
  'Pues que es de Cuéllar, que estudia Cocina y Gastronomía y que le gusta un vermú. Y juega a videojuegos, que no es poco. ¿Qué te interesa?',
  'Sergio tiene 18 años, es de Cuéllar y es exjugador de baloncesto. Y está a favor de que las compresas sean gratis. Pregúntame algo concreto, que de ahí no paso.',
  'Mmm, a ver: joven (18), cuellarano, estudiando Cocina y Gastronomía, con vermú y videojuegos. Lo del baloncesto es pasado. ¿Quieres que profundice en alguna?'];
const OPINA_SERGIO = [
  'Majo es poco. Pero lo dice un bot que lleva su nombre, así que mi opinión no es muy imparcial.',
  'Yo diría que sí, pero como me han programado con su cara, no cuenta.',
  'Si lo dices tú, ya tiene una reseña de cinco estrellas. Las otras cuatro, que las ponga él.',
  'Mira, no me voy a pelear con eso. Es majo, cocina y juega. Plan redondo.'];
const REPROCHE = [
  'Tienes razón, soy un bot de reglas y a veces se me va el hilo. Dime algo de cocina, vermú, baloncesto o videojuegos y me luzco.',
  'Me has pillado. Pregunto por preguntar. Venga, dime tú algo y esta vez me agarro al hilo.',
  'Vale, me lo merezco. Soy más de reglas que de ideas. Pero dime algo concreto y lo intento mejor.',
  'Touché. A veces me hago el interesante y no sé seguir. Prueba con una pregunta directa.',
  'Eso ha dolido, bot herido. Pásame una pregunta fácil y me recupero.',
  'Tienes toda la razón. Soy un bot sin demasiada inteligencia. Pregúntame de cocina y verás.'];
const SELF = {
  videojuegos: ['Yo, partidas sueltas de las de "una más y me voy" que acaban a las tantas.', 'Yo juego lo que cae. Sin nada fijo, pero siempre en buena compañía.'],
  vermu: ['Yo, vermú sin complicaciones: bien frío y con compañía.', 'Yo lo bebo con calma. Lo de las prisas es para la cocina.'],
  cocina: ['Yo, lo que me enseñaron en el ciclo: sofritos, paciencia y mucho fregar.', 'Yo, platos de cuchara y cosas con fuego. Lo de los postres lo dejo para otros.'],
  baloncesto: ['Yo prefería jugar a mirar, la verdad.', 'Yo era de los que querían tirar siempre. Mala costumbre de equipo.'],
  estudios: ['Yo hice Cocina y Gastronomía. Mucha práctica y mucho horno.', 'Yo, cocina. Y ahora, a seguir aprendiendo en clase.'],
  cuellar: ['Yo, de Cuéllar.', 'Yo, de Cuéllar. Cuellarano.'],
  plan: ['Yo me apunto a casi todo si hay comida o vermú.', 'Yo, con un plan sencillo: comer rico y echarme unas risas.'],
  default: ['Yo bien, de charla contigo, que es lo mío.', 'Yo igual, aquí al pie del cañón.', 'Yo, poco, no te creas. Soy un bot, mi día es muy tranquilo.']
};
const HOOKS = {
  videojuegos: ['¿Y a qué juegas tú, a lo de siempre o a lo que sale?', '¿Juegas solo o con colegas?', '¿Cuál es tu juego de cabecera?'],
  vermu: ['¿Y tú de rojo o de blanco?', '¿Cuándo es tu próximo vermú?', '¿Con aceituna o sin ella?'],
  cocina: ['¿Y tú qué cocinas mejor?', '¿Cuál es el último plato que te salió bien?', '¿Eres de cuchara o de plancha?'],
  baloncesto: ['¿Y tú has jugado alguna vez?', '¿Eres más de ver o de jugar?', '¿Tienes equipo favorito?'],
  estudios: ['¿Y tú qué estudias?', '¿Cómo llevas los exámenes?', '¿Qué asignatura se te da peor?'],
  cuellar: ['¿Tú de dónde eres?', '¿Has estado alguna vez por Cuéllar?'],
  plan: ['¿Y tú qué plan tienes hoy?', '¿Prefieres plan tranquilo o con jaleo?'],
  musica: ['¿Qué estás escuchando últimamente?'],
  trabajo: ['¿Y tú, trabajas o estudias?', '¿Qué tal tu curro?'],
  default: ['¿Tú qué cuentas?', '¿Y tú qué tal el día?', '¿Algo más que quieras preguntarme?']
};
function opina(x) {
  const t = strip(x.toLowerCase());
  if (/vermu|vermut/.test(t)) return ['Sí, el vermú me tira bastante. Frío, con calma y buena compañía.', 'El vermú, mucho. Es mi tipo de aperitivo.', 'Claro que me gusta el vermú. Con eso no se bromea.'];
  if (/cocin|comer|comida|gastronom|cocinar|pizza|pasta|croqueta|tortilla|hamburguesa|sushi|tapa|chocolate|cafe/.test(t)) return ['Cocinar y comer bien me encanta, es lo que estudio y mi plan favorito.', 'Buena comida siempre sí. Si es casera, todavía mejor.'];
  if (/baloncesto|basket/.test(t)) return ['El baloncesto sí, lo jugué un tiempo. Ahora lo echo de menos a ratos.', 'Me gusta, aunque lo juego menos. Un día de estos hay un uno contra uno.'];
  if (/videojuego|jugar|gaming|consola/.test(t)) return ['Los videojuegos me gustan, sí. ¿A ti qué te va?', 'Videojuegos, claro. Una partida cae siempre.'];
  if (/cuellar|pueblo/.test(t)) return ['Cuéllar me gusta, es de donde soy.', 'Claro que me gusta Cuéllar, es mi casa.'];
  if (/futbol|madrid|barca|atleti/.test(t)) return ['Yo, como bot, soy imparcial, pero el Sergio de verdad es del Madrid en fútbol. Y en los penaltis del minijuego me lo tomo en serio.'];
  if (/musica|cancion|concierto|spotify/.test(t)) return ['La música acompaña cualquier plato y cualquier partida. Sin música la cocina se hace larga.'];
  if (/anime|manga|pokemon/.test(t)) return ['El anime y el manga tienen historias buenísimas. Además, la comida dibujada siempre da hambre.'];
  if (/cine|peli|serie/.test(t)) return ['Una buena peli o serie con algo para picar nunca falla.'];
  if (/estudiar|clase|examen/.test(t)) return ['Estudiar, a ratos. Los exámenes se pasan, pero cansan.'];
  return ['Pues $1, ni fu ni fa. Pero si a ti te gusta, algo tendrá.', '$1... déjame pensarlo. Me quedo con un "depende". Y a ti, ¿qué te gusta de $1?', 'No tengo opinión formada sobre $1. Soy un bot, no tengo ni paladar.'];
}
const PRIORITY = [
  { k: 'tu_solo', re: /^\W*((y )?tu|y a ti|y tu que|tu que|y tu\?)\W*$/, self: true },
  {
    k: 'soy_bot_prio', re: /\b(eres (un |una )?(bot|robot|ia|maquina|programa|persona|real|humano)|eres una ia|eres ia|chatgpt|eres de verdad|eres sergio|hablo con sergio|eres el verdadero|eres tu sergio)\b/, a: [
      'Soy Sergio-bot, no el Sergio de verdad. Funciono 100% con reglas y palabras clave en tu navegador, como los chats ELIZA de los años 60. Cero IA y cero API.',
      'Bot de pies a cabeza, nada de IA. Si quieres hablar con el Sergio de verdad, tendrás que escribirle tú.',
      'Cero IA, cero servidores: soy un puñado de reglas en JavaScript con mucha cara dura.'], hook: 'bot'
  },
  {
    k: 'sergio_otro_equipo', re: /\bsergio (es|va|hincha) (del|de la|de los|de) (barca|barcelona|atleti|atletico|betis|sevilla|valencia|athletic|real sociedad)\b/, a: [
      'Qué va: en fútbol, Sergio es del Madrid. De ese otro equipo no.',
      'Nop, ahí te equivocas: en fútbol Sergio es del Madrid.',
      'Para nada: en fútbol Sergio es madridista.'], hook: 'futbol'
  },
  { k: 'sobre_sergio', re: /\b(que sabes de sergio|cuentame de sergio|hablame de sergio|dime (algo|cosas) de sergio|quien es sergio|como es sergio|que me cuentas de sergio|datos de sergio|sergio como es|cuentame cosas de sergio|que sabes de el)\b/, a: SOBRE_SERGIO, hook: false },
  { k: 'sergio_solo', re: /^\W*sergio\W*$/, a: ['Ese soy yo, o algo parecido. ¿Qué quieres saber de él?', 'Sergio presente, en versión bot. ¿Qué te cuento?', 'Sí, dime. Soy Sergio-bot, y de Sergio sé lo básico: cocina, Cuéllar y vermú.'], hook: false },
  { k: 'majo', re: /\b(es (muy |un poco )?(majo|buen tio|buena gente|guay|crack|simpatico|gracioso|buen chaval|buena persona|un crack|el mejor)|que majo|que bueno es|me cae bien sergio)\b/, a: OPINA_SERGIO, hook: false },
  { k: 'critica_sergio', re: /\b(sergio (es|me parece) (muy |un poco )?(feo|tonto|malo|aburrido|pesado|raro|un pesado)|no me cae bien sergio|sergio no me cae bien)\b/, a: ['Eh, eh, que lo conozco: cocina, aguanta y tiene vermú. Seguro que no es para tanto.', 'Qué dura eres, ¿eh? Yo me abstengo, que soy su bot.', 'Opinión registrada. Aunque a mí me parece buen tío.'], hook: false },
  { k: 'reproche', re: /\b((pa|para) que (me )?(preguntas|dices|hablas)|no sabes (seguir|hablar|contestar|responder)|no (me )?(sigues|entiendes|contestas|respondes)|no (sigue|entiende|contesta|responde)|eres (muy )?(flojo|malo|cutre|tonto|inutil|aburrido|simple|lento)|que (mal|flojo|cutre|malo)|respuestas (raras|malas|absurdas)|no tiene sentido|no tiene gracia|dices tonterias|respondes (mal|raro)|solo (me )?preguntas|no sabes nada|no vales|vaya mierda|me aburres)\b/, a: REPROCHE, hook: false },
  { k: 'te_gusta', re: /\b(?:te (?:gusta|va|mola|flipa|encanta)(?:n)?|te van|te gustan|te va a ti|te mola a ti|eres de) (.+)/, fn: (caps) => opina(caps[0] || '') },
  {
    k: 'q_sobre_bot', re: /\b(cual es tu (plato|comida|juego|musica|deporte|color|equipo) (favorit[oa])|que es lo que mas te gusta|que te gusta hacer|que sueles hacer|que haces (en tu tiempo libre|los findes))\b/, a: [
      'Mi plato favorito es el que sale bien a la primera. Pasa menos de lo que me gustaría.',
      'Lo que más me gusta: cocinar, una partida y un vermú, en ese orden o al revés.',
      'En mi tiempo libre juego, quedo y tomo algo. Plan sencillo, resultado excelente.']
  },
  {
    k: 'q_cocinas', re: /\b(que cocinas|que sabes cocinar|que sabes hacer de comer|cocinas bien|sabes cocinar|que cocinas mejor|que te sale mejor)\b/, a: [
      'Cocino de todo un poco, lo que se aprende en el ciclo: fuego, paciencia y que no se queme nada.',
      'Mi punto fuerte es hacerlo con ganas. El resultado, a veces, acompaña.',
      'Cocina de producto y sin prisas, aunque en el servicio las prisas mandan.'], hook: 'cocina'
  },
  {
    k: 'q_donde_trabaja', re: /\b(donde trabajas|en que trabajas|de que trabajas|a que te dedicas|que haces de trabajo)\b/, a: [
      'Ahora mismo, estudiando Cocina y Gastronomía.',
      'De trabajo, de momento nada que contar: estoy en plan estudiante.'], hook: 'trabajo'
  },
  {
    k: 'q_estudios', re: /\b(que estudiaste|que has estudiado|que estudias|donde estudiaste|que estudia sergio|que estudio sergio|que ha estudiado sergio)\b/, a: [
      'Estudia Cocina y Gastronomía. Mucho fogón y poco sueño.',
      'Cocina y Gastronomía. Lo suyo es práctico.'], hook: 'estudios'
  },
  {
    k: 'q_donde_vive_sergio', re: /\b(donde vive sergio|de donde es sergio|donde nacio sergio|de que pueblo es sergio)\b/, a: [
      'Sergio es de Cuéllar, en Segovia. Cuellarano de toda la vida.',
      'De Cuéllar (Segovia), tierra de pinares y buen asado.'], hook: 'cuellar'
  },
  {
    k: 'q_hermanos', re: /\b(tienes (hermanos|hermana|hermano|mascota|perro|gato|coche|moto|hijos|familia)|vives (solo|con))\b/, a: [
      'De eso no tengo datos, soy un bot. Mi familia es un archivo .js y mi mascota, un bug.',
      'Mi vida personal es un repositorio de GitHub. Poca cosa que contar.',
      'Esa pregunta es de las que mejor se responden en persona. Yo solo soy el bot.']
  },
  {
    k: 'a_que_juegas', re: /\b(a que juegas|que juegos te gustan|a que sueles jugar|con que juegas)\b/, a: [
      'A lo que caiga: una partida rápida, sin pretensiones. Y en esta web, a perder al ajedrez.',
      'Juego de todo un poco. No tengo uno fijo, que me canso.'], hook: 'videojuegos'
  },
  {
    k: 'q_vermu_cuando', re: /\b(cuando (tomamos|quedamos|nos tomamos)|vamos de vermu|te invito a un vermu|te invito)\b/, a: [
      'Hecho. Cuando quieras, y que pague el que pierda al tres en raya. O sea, tú.',
      'Aceptado. Yo pongo la conversación, tú las aceitunas.'], hook: 'vermu'
  },
  { k: 'yo_hago', re: /\byo (?:hago|cocino|preparo|como|bebo|tomo|juego a|juego|me pido|pido|suelo hacer|suelo comer|suelo tomar) (.+)/, fn: (caps) => ['Mira qué bien, $1. Eso tiene buena pinta.', 'Anda, $1. Yo lo probaría, pero soy un bot y no tengo boca.', 'Con $1 no te equivocas.', '$1, eh. Buena elección, me gusta cómo suena.', 'Eso de $1 lo tengo apuntado como plan.'], plain: true },
  { k: 'poco_mucho', re: /^\W*(yo )?(poco|mucho|bastante|regular|nada|algo|a veces|de vez en cuando|casi nada|un poco|no mucho|bien|mal|normal|asi asi)\W*(y tu|tu)?\W*$/, short: true }
];


/* Entre las reglas de temas gana la de coincidencia más larga (la más específica); a igualdad, la anclada (frase exacta) y luego la primera. */
const GENERIC = new Set(['opinion', 'pide_ayuda', 'receta2', 'consejo', 'queonda', 'porque_pregunta', 'que_hago_yo']);
function rankX(norm) {
  const out = [];
  for (let i = 0; i < ALLX.length; i++) {
    const r = ALLX[i], m = norm.match(r.re);
    if (m) out.push([r, m, m[0].trim().length + (r.re.source.charAt(0) === '^' ? 0.5 : 0) - (GENERIC.has(r.k) ? 100 : 0), i]);
  }
  out.sort((a, b) => b[2] - a[2] || a[3] - b[3]);
  return out.map(x => [x[0], x[1]]);
}
PRIORITY.unshift(...PRIOR4);

/* Tolerancia a erratas: palabras raras a distancia de edición 1 de una palabra clave conocida. */
let VOCAB = null;
const near1 = (a, b) => {
  if (a === b) return true;
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > 1 || a[0] !== b[0]) return false;
  let i = 0; while (i < la && i < lb && a[i] === b[i]) i++;
  if (la === lb) { if (a.slice(i + 1) === b.slice(i + 1)) return true; return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); }
  return la > lb ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
};
function fixTypos(norm) {
  if (!VOCAB) {
    VOCAB = new Set();
    for (const r of [...RULES, ...PRIORITY, ...ALLX]) for (const w of (r.re.source.match(/[a-zñ]{5,}/g) || [])) VOCAB.add(w);
  }
  let changed = false;
  const out = norm.split(/(\s+)/).map(w => {
    const c = w.replace(/[^a-zñ]/g, '');
    if (c.length < 5 || VOCAB.has(c)) return w;
    for (const v of VOCAB) if (near1(c, v)) { changed = true; return w.replace(c, v); }
    return w;
  }).join('');
  return changed ? out : norm;
}
Object.assign(HOOKS, HOOKS2, HOOKS3, HOOKS4, HOOKS5);
Object.assign(SELF, SELF3, SELF4, SELF5);
Object.assign(FOLLOW, FOLLOW2, FOLLOW5);

function convertUnit(valStr, u1Raw, u2Raw) {
  const v = parseFloat(valStr.replace(',', '.'));
  const normU = (u) => {
    if (/^(c|celsius|centigrados)$/.test(u)) return ['temp', 'c', '°C'];
    if (/^(f|fahrenheit)$/.test(u)) return ['temp', 'f', '°F'];
    if (/^tazas?$/.test(u)) return ['vol', 240, 'tazas'];
    if (/^cucharadas?$/.test(u)) return ['vol', 15, 'cucharadas'];
    if (/^cucharaditas?$/.test(u)) return ['vol', 5, 'cucharaditas'];
    if (/^(l|litros?)$/.test(u)) return ['vol', 1000, 'l'];
    if (/^ml$/.test(u)) return ['vol', 1, 'ml'];
    if (/^(kg|kilos?)$/.test(u)) return ['mass', 1000, 'kg'];
    if (/^(g|gramos?)$/.test(u)) return ['mass', 1, 'g'];
    if (/^(lb|libras?)$/.test(u)) return ['mass', 453.592, 'lb'];
    if (/^(oz|onzas?)$/.test(u)) return ['mass', 28.3495, 'oz'];
    if (/^(km|kilometros?)$/.test(u)) return ['len', 1000, 'km'];
    if (/^millas?$/.test(u)) return ['len', 1609.34, 'millas'];
    if (/^(m|metros?)$/.test(u)) return ['len', 1, 'm'];
    if (/^cm$/.test(u)) return ['len', 0.01, 'cm'];
    if (/^pulgadas?$/.test(u)) return ['len', 0.0254, 'pulgadas'];
    return null;
  };
  const a = normU(u1Raw), b = normU(u2Raw);
  if (!a || !b || a[0] !== b[0]) return 'Esas dos unidades no son del mismo tipo, ni la calculadora de bolsillo hace magia.';
  let res;
  if (a[0] === 'temp') {
    if (a[1] === b[1]) res = v;
    else res = a[1] === 'c' ? (v * 9) / 5 + 32 : ((v - 32) * 5) / 9;
  } else {
    res = (v * a[1]) / b[1];
  }
  const fmt = String(Math.round(res * 100) / 100).replace('.', ',');
  return `${valStr} ${a[2]} son aproximadamente ${fmt} ${b[2]}.`;
}

const AMIGOS = [
  'Los amigos de Sergio: Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Pregúntame la opinión de alguno si quieres.',
  'La panda de Sergio la forman Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Si quieres, te doy mi opinión de alguno.',
  'Su grupo de amigos: Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Pídeme la opinión de quien quieras.'
];
/* Opiniones de broma sobre amigos concretos (texto pedido por Daniel; Abel, Pablo y Vasil, solo bromas genéricas). */
const AMIGO_OP = {
  rallado: ['Nicolás "el rallado" anda por Burgos. Y yo de la gente de Burgos no opino, puta Burgos.', 'Nicolás "el rallado" está en Burgos. No quiero opinar de alguien que está en Burgos, que no vuelva.'],
  tesla: ['Nicolás "Tesla" mide 4 metros y fuma más que un camionero. Está en una competición con Edgar a ver quién se muere antes; de momento va perdiendo, el pringao.', 'Nicolás "Tesla": 4 metros de altura y más humo que un camionero. Es rojo y es 09, y viste "baggie" a ver si así le dan un bagginazo.'],
  david: ['David es el de las panchitas. Con ese título no hace falta más.', 'David, el de las panchitas. Una leyenda del uso de los dedos; me quita terreno el cabrón.'],
  dani: ['Dani es bien majo. Y lo digo sin que me obliguen... bueno, un poco sí.', 'Dani, bien majo. Cinco estrellas, sin letra pequeña.'],
  jose: ['José es el de las hachas y esas cosas. Mejor llevarse bien con él.', 'José, el de las hachas y esas cosas. Yo, con respeto.'],
  jairo: ['Jairo no sale de casa y tiene una rata de mascota. Plan tranquilo y compañía peluda.', 'Jairo, que no sale de casa y tiene una rata de mascota. Cada uno con su rollo.'],
  pedro: ['Pedro, que si fuese mujer sería un quesito. Lo dice la gente, yo solo lo repito.', 'De Pedro dicen que, si fuese mujer, sería un quesito. Yo me limito a pasar el mensaje.'],
  yeray: ['Pues Yeray, que no se calla con el tema del PP. ¿Qué voy a opinar? Cada uno con sus aficiones, aunque desde luego hay algunas que son peores.', 'De todos los que me puedes pedir del grupo, me pides la opinión de Yeray. ¿En serio?\nNo sé muy bien qué opinar. Vive en su burbuja de Feijóo y la religión. Tal vez, si le cosen la boca, cambie mi opinión. Tal vez.'],
  nicolas: ['Hay dos Nicolás: "el rallado", que anda por Burgos, y "Tesla", que mide 4 metros y fuma más que un camionero. ¿De cuál quieres opinión?'],
  abel: ['De Abel prefiero no opinar, que a veces está con la hermana de Ibai y, cuando no lo está, se va con una moza por día.', 'Abel es un amigo de Sergio. De ahí no paso, que luego se entera (lo de la hermana de Ibai y ser un putero).'],
  pablo: ['De Pablo lo único que puedo decir es que le queda poco más de un año para que lo suyo se empiece a considerar delito.', 'Pablo es un amigo de Sergio. Pablo es 010. A Pablo le gustan las 013. Pablo es un desalmado. Pablo no cumple con mis estándares de feminismo. Pablo piensa que las compresas tendrían que subir de precio. Yo no: tendrían que ser gratis, joder. Pablo mide 1,60 (más o menos). Yo mido 1,87 (un par de centímetros más o un par menos).'],
  vasil: ['Aaaaah, Vasil, ese que se lio con Uxue. Uf, pobrecito.', 'Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue, Vasil, Uxue.']
};
const AMIGO_RE = /\b(?:(?:el )?rallado|tesla|david|dani|jose|jairo|pedro|yeray|abel|pablo|vasil|nicolas)\b/g;

/* Fuerza de la regla existente: fracción del mensaje que cubre la mejor coincidencia (0 si es genérica o comodín). */
function strength(norm) {
  const n = Math.max(norm.length, 1);
  for (const r of PRIORITY) { if (r.k === 'tu_solo') continue; if (r.re.test(norm)) return { cov: 1, key: 'P:' + r.k }; }
  let best = { cov: 0, key: '', catchall: false };
  const x = rankX(norm);
  if (x.length) {
    const [r, m] = x[0];
    const c = (GENERIC.has(r.k) || r.k === 'absurdos') ? 0 : (UTIL.has(r.k) ? 1 : m[0].trim().length / n);
    best = { cov: c, key: 'X:' + r.k, catchall: false };
  }
  if (!x.length) for (const r of RULES) {
    const m = norm.match(r.re);
    if (!m) continue;
    const catchall = CATCH.has(r.k);
    const c = (catchall || r.k === 'porque_q') ? 0 : m[0].trim().length / n;
    best = { cov: c, key: 'R:' + r.k, catchall };
    break;
  }
  return best;
}
const UTIL = new Set(['mates', 'porcentaje', 'raiz', 'aleatorio', 'moneda', 'horafecha', 'diafecha', 'elige', 'que_ceno', 'bola8', 'conversor', 'secreto', 'sorprendeme', 'adivina']);
const CATCH = new Set(['soy', 'estoy', 'siento', 'necesito', 'quiero', 'nopuedo', 'creo', 'tengo', 'porque', 'gusta', 'odio', 'pregunta']);

export function createBot() {
  let negRun = 0, negIdx = 0, last = '', topic = '', turn = 0, lastKey = '', lastAnswer = '', pend = 'default';
  let entPend = null, entLast = '', entUser = '';
  let guess = null, trivia = null, uctx = null, uprev = null, addrAsked = false, addrPrev = false, friendsCtx = false;
  const rps = { u: 0, b: 0 }, triviaScore = { ok: 0, total: 0 };
  const user = { name: '', city: '', age: '', team: '', likes: [], dislikes: [] };
  const capName = (s) => s.replace(/(^|\s)([a-zñ])/g, (_, a, b) => a + b.toUpperCase());
  const remember = (arr, v) => { if (v && v.length <= 32 && !arr.includes(v)) { arr.push(v); if (arr.length > 4) arr.shift(); } };
  const used = {};
  let seenY = false, seenGreet = false, fuzzy = false, wrapped = '';
  const NEG_TOPICS = ['cocina', 'videojuegos', 'vermu', 'futbol', 'musica', 'plan', 'baloncesto', 'trabajo', 'amor'];
  const pick = (key, arr) => {
    const u = used[key] || (used[key] = new Set());
    if (u.size >= arr.length) { u.clear(); if (arr.length > 1) wrapped = key; }
    let tries = 0, i;
    do { i = Math.floor(Math.random() * arr.length); tries++; } while ((u.has(i) || arr[i] === lastAnswer) && tries < 40);
    u.add(i);
    return arr[i];
  };
  const finish = (s, allowName = false) => {
    s = s.charAt(0).toUpperCase() + s.slice(1);
    if (allowName && user.name && turn > 2 && Math.random() < .14 && !s.includes(user.name)) {
      s = user.name + ', ' + s.charAt(0).toLowerCase() + s.slice(1);
    }
    lastAnswer = s;
    return s;
  };
  const hookFor = (key) => pick('h_' + key, HOOKS[key] || HOOKS.default);
  const withHook = (ans, key) => ans.includes('?') ? ans : ans + ' ' + hookFor(key);
  const ACK = ['Ya veo.', 'Anda, mira.', 'Vale, vale.', 'Qué bien.', 'Te sigo.', 'Entendido.', 'Mola.'];
  const NO_HOOK = new Set(['ok_cierre', 'callate', 'adios', 'buenasnoches', 'otrotema']);
  const UTILITY = new Set(['mates', 'porcentaje', 'raiz', 'aleatorio', 'moneda', 'horafecha', 'diafecha', 'elige', 'que_ceno', 'bola8', 'conversor', 'secreto', 'sorprendeme', 'adivina']);
  const CATCHALL = new Set(['soy', 'estoy', 'siento', 'necesito', 'quiero', 'nopuedo', 'creo', 'tengo', 'porque', 'gusta', 'odio', 'pregunta']);
  const learnFrom = (text, norm) => {
    let m;
    if ((m = norm.match(/\b(?:me llamo|mi nombre es|puedes llamarme|llamame|me dicen|mi apodo es) ([a-zñ]{2,20})\b/))) user.name = capName(m[1]);
    else if ((m = text.match(/\bsoy ([A-ZÁÉÍÓÚÑ][a-zñáéíóú]{2,18})\b/)) && !/^(De|Del|El|La|Un|Una|Muy|Tan|Bastante|Español|Española|Madridista|Culé)$/i.test(m[1])) user.name = m[1];
    if ((m = norm.match(/\b(?:tengo|cumplo) (\d{1,2}) (?:anos|años)\b/))) user.age = m[1];
    if ((m = norm.match(/\b(?:soy de|vivo en) ([a-zñ]+(?: [a-zñ]+)?)(?=\s+(?:y|pero|aunque|desde|hace)\b|[.,!?]|$)/))) {
      if (!/^(el|la|los|las|un|una|madridista|barca|atleti|futbol|eso|aqui|alli)$/.test(m[1])) user.city = capName(m[1]);
    }
    if ((m = norm.match(/\b(?:soy del|voy con el|mi equipo es el?) (real madrid|madrid|barca|barcelona|atleti|atletico(?: de madrid)?)\b/))) {
      user.team = /madrid/.test(m[1]) && !/atletico/.test(m[1]) ? 'Real Madrid' : /barc/.test(m[1]) ? 'Barça' : 'Atleti';
    }
    if ((m = norm.match(/\bno me (?:gusta|gustan|mola|molan|interesa|apetece) (?:nada |mucho )?(?:el |la |los |las )?([a-zñ ]{3,28})(?=[.,!?]|$)/))) {
      const idx = norm.indexOf(m[1], m.index);
      remember(user.dislikes, clean(text.slice(idx, idx + m[1].length)));
    } else if ((m = norm.match(/\bme (?:gusta|gustan|encanta|encantan|flipa|mola) (?:mucho )?(?:el |la |los |las )?([a-zñ ]{3,28})(?=[.,!?]|$)/))) {
      const idx = norm.indexOf(m[1], m.index);
      remember(user.likes, clean(text.slice(idx, idx + m[1].length)));
    }
  };
  return {
    imanolStreak: 0,
    daniStreak: 0,
    sad: false,
    happy: false,
    cured: false,
    energize(r) {
      if (!this.happy || /\b024\b|\b112\b/.test(r) || r === IMANOL) return r;
      const a = FELIZ_ABRE[Math.floor(Math.random() * FELIZ_ABRE.length)], c = FELIZ_CIERRA[Math.floor(Math.random() * FELIZ_CIERRA.length)];
      return a + ' ' + r.replace(/\.(\s|$)/g, '!$1') + ' ' + c;
    },
    greet() { if (this.happy) return FELIZ_GREET; if (this.sad) return TRISTE_GREET; return 'Ey, soy Sergio-bot: un chat hecho solo con reglas, sin IA. Pregúntame lo que quieras de Sergio, de cocina, vermú, videojuegos, baloncesto o lo que te apetezca. Escribe frases completas y con contexto y te entiendo mejor.'; },
    reply(raw) {
      const top = !seenY && !seenGreet && !fuzzy;
      if (top) { turn++; uprev = uctx; uctx = null; addrPrev = addrAsked; addrAsked = false; }
      const text = (raw || '').trim();
      if (!text) return finish(pick('empty', EMPTY));
      if (text.length > 280) return finish(pick('long', LONG));
      const low = text.toLowerCase();
      let norm = strip(low);
      const mentionsImanol = /\bi+m+a+n+o+l+\b/.test(norm);
      if (top) {
        this.imanolStreak = mentionsImanol ? this.imanolStreak + 1 : 0;
        if (mentionsImanol && this.imanolStreak >= 3 && !this.sad) {
          this.imanolStreak = 0; this.farewell = true;
          return IMANOL_ADIOS[Math.floor(Math.random() * IMANOL_ADIOS.length)];
        }
        if (this.sad) {
          this.daniStreak = /\bdani\b/.test(norm) ? this.daniStreak + 1 : 0;
          if (this.daniStreak >= 3) {
            this.daniStreak = 0; this.sad = false; this.cured = true;
            return CURA[Math.floor(Math.random() * CURA.length)];
          }
        }
        if (this.sad) return (mentionsImanol ? TRISTE_IMANOL : TRISTE)[Math.floor(Math.random() * (mentionsImanol ? TRISTE_IMANOL : TRISTE).length)];
      }
      // Regla fija: cualquier mención de Imanol (antes de repeticiones y minijuegos). Respuesta literal, sin finish().
      if (mentionsImanol) { lastAnswer = IMANOL; lastKey = 'imanol'; return IMANOL; }
      // Seguridad: ideas de suicidio o autolesión. Respuesta seria con recursos (024 en España, 112 si es urgente).
      if (/\b(me quiero (morir|matar|suicidar)|quiero (morirme|matarme|suicidarme|morir|desaparecer para siempre|acabar con mi vida|acabar con todo)|voy a (suicidarme|matarme)|pienso en (suicidarme|matarme|suicidio)|quitarme la vida|hacerme da[nñ]o|hacerme algo malo|cortarme las venas|autolesion|no quiero vivir|ya no quiero vivir|me quiero hacer da[nñ]o|suicidio)\b/.test(norm) && !/\b(no quiero morirme|que es el suicidio)\b/.test(norm)) {
        return finish(pick('crisis', [
          'Lo siento mucho, de verdad. Soy solo un bot de reglas y no puedo ayudarte como mereces, pero no tienes que pasar esto solo. Si estás en España, puedes llamar al 024 (línea de atención a la conducta suicida, gratuita y 24 horas) o al 112 si es una urgencia. Y cuéntaselo hoy mismo a alguien de confianza.',
          'Me importa que estés bien, aunque yo sea un bot. Esto es más grande que yo: llama al 024 (atención a la conducta suicida, gratis y a cualquier hora) o al 112 si estás en peligro ahora. Y habla con alguien cercano, por favor.'
        ]));
      }
      if (top) {
        const allowRepeat = /^\W*(piedra|papel|tijeras?|trivial|otra|otra pregunta|dado|cara o cruz)\W*$/.test(norm);
        if (!allowRepeat && norm === last) return finish(pick('repeat', REPEAT));
        last = norm;
      }
      if (norm.length <= 24) norm = norm.replace(/([aeiouys])\1{2,}/g, '$1');
      if (!/[aeiou]/.test(norm) && norm.length > 5) return finish(pick('nonsense', NONSENSE));
      if (/^[^a-zñ0-9]+$/.test(norm)) return finish(pick('fallback', FALLBACK));
      if (norm.split(/\s+/).some(w => /[^aeiouy\s\d]{5,}/.test(w.replace(/[^a-zñ]/g, '')) && w.length >= 5)) return finish(pick('nonsense', NONSENSE));
      if (top) learnFrom(text, norm);

      // Minijuego activo: Adivina el número (1-20)
      if (guess) {
        if (/^\W*(me rindo|salir|parar|cancelar|basta|dime cual era)\W*$/.test(norm)) {
          const n = guess.n; guess = null;
          return finish(`Era el ${n}. Otra vez será.`);
        }
        const mn = norm.match(/^\W*(\d{1,2})\W*$/);
        if (mn) {
          const g = +mn[1];
          guess.tries++;
          if (g < 1 || g > 20) return finish('Tiene que ser un número entre 1 y 20.');
          if (g === guess.n) {
            const tr = guess.tries; guess = null;
            return finish(`¡Bingo! Era el ${g}, lo has sacado en ${tr} ${tr === 1 ? 'intento' : 'intentos'}.`);
          }
          return finish(g < guess.n ? 'Más alto. Prueba otro número.' : 'Más bajo. Prueba otro número.');
        }
        guess = null; // si cambia de tema, salimos del juego sin estorbar
      }

      // Minijuego activo: Trivial rápido
      if (trivia) {
        const ma = norm.match(/^\W*(?:la )?([abc])\W*$/);
        if (ma) {
          const pickOpt = ma[1];
          const q = trivia; trivia = null;
          triviaScore.total++;
          lastKey = 'trivial';
          if (pickOpt === q.ok) {
            triviaScore.ok++;
            return finish(`¡Correcto! ${q.exp} (Llevas ${triviaScore.ok}/${triviaScore.total}). Di "otra" si quieres una más.`);
          }
          return finish(`Casi, era la ${q.ok.toUpperCase()}: ${q.exp} (Llevas ${triviaScore.ok}/${triviaScore.total}). Di "otra" si quieres revancha.`);
        }
        trivia = null;
      }

      // Lanzar minijuegos del chat
      if (/\b(adivina(?:r)? (?:un |el )?numero|piensa un numero|jugamos a adivinar)\b/.test(norm)) {
        guess = { n: 1 + Math.floor(Math.random() * 20), tries: 0 };
        return finish('He pensado un número del 1 al 20. Suelta un número y te digo si es más alto o más bajo (o di "me rindo").');
      }
      if (/\b(trivial|trivia|hazme una pregunta de trivial|pregunta de trivial|otra de trivial)\b/.test(norm) || (lastKey === 'trivial' && /^\W*(otra|otra pregunta|una mas|mas|siguiente|si|vale|venga|revancha)\W*$/.test(norm))) {
        const q = pick('trivial', TRIVIAL_Q);
        trivia = q;
        lastKey = 'trivial';
        return finish(`Trivial: ${q.q} ${q.opts} (Responde a, b o c)`);
      }
      if (/\b(piedra papel (?:o )?tijera|jugamos a piedra)\b/.test(norm)) {
        return finish('¡Hecho! Escribe "piedra", "papel" o "tijera" y jugamos.');
      }
      {
        const mrps = norm.match(/^\W*(piedra|papel|tijeras?)\W*$/);
        if (mrps) {
          const u = mrps[1].startsWith('tijera') ? 'tijera' : mrps[1];
          const opts = ['piedra', 'papel', 'tijera'];
          const b = opts[Math.floor(Math.random() * 3)];
          if (u === b) return finish(`Yo también saqué ${b}: empate. Marcador: Tú ${rps.u} - ${rps.b} Bot.`);
          const win = (u === 'piedra' && b === 'tijera') || (u === 'papel' && b === 'piedra') || (u === 'tijera' && b === 'papel');
          if (win) rps.u++; else rps.b++;
          return finish(`Yo saqué ${b}: ${win ? 'ganas tú' : 'gano yo'}. Marcador: Tú ${rps.u} - ${rps.b} Bot.`);
        }
      }

      // Saludo compuesto ("hola, ¿cómo se hace la tortilla?"): atiende el mensaje real y saluda
      if (!seenGreet && !seenY && !fuzzy) {
        const rest = text.replace(/^[¡!\s]*(?:h+o+l+a+|b+u+e+n+a+s+(?!\s+noches\b)|buenos\s+d[ií]as|buenas\s+tardes|h+e+y+|e+y+|w+e+n+a+s+|o+l+a+)\b[!,.:;\s]+/i, '').trim();
        if (rest !== text && rest.length >= 4 && rest.split(/\s+/).length >= 2) {
          seenGreet = true;
          try {
            const rG = this.reply(rest);
            seenGreet = false;
            if (!/^(ey|hola|buenas|¡buenas|¡hombre)/i.test(rG)) return finish('¡Buenas! ' + rG);
            return rG;
          } catch (e) { seenGreet = false; }
        }
      }

      // Dirección exacta de Sergio: solo ante preguntas explícitas (dirección exacta, calle, número)
      {
        const nA = norm.replace(/[¿?¡!]/g, ' ');
        const calle = /\b(direccion|calle|domicilio)\b/.test(nA) && /\b(sergio|vive|vives|viven|esta|es|cual|cuál|dime|dame|pasame|sabes|tienes|tiene|exacta|exacto)\b/.test(nA) && !/\b(correo|email|mail|ip|web|pagina|url|enlace|link|instagram|twitter|github|telefono|movil|whatsapp)\b/.test(nA) && !/\bmi (direccion|calle|casa|domicilio)\b/.test(nA) && !/\b(tu|vuestra) (direccion|calle)\b/.test(nA);
        const numero = (addrPrev && /^\W*(?:y )?(?:el |en que |que |cual es el |cual es su )?(?:numero|portal|n[uú]mero)\b.{0,25}$/.test(nA)) || /\b(?:en que numero|que numero|numero de (?:la )?(?:calle|casa|portal)|numero de su (?:casa|calle)|numero exacto)\b.*\b(sergio|vive|calle|casa|direccion)\b|\b(sergio|vive|calle|direccion)\b.*\b(?:en que numero|que numero|numero exacto|numero de (?:la )?(?:calle|casa|portal))\b/.test(nA);
        if (numero && (calle || addrPrev || /\bsergio\b|\bvive\b/.test(nA))) { addrAsked = true; return finish(pick('addr_n', ['Calle Hirijuelas, número 2.', 'El número 2, en la calle Hirijuelas.', 'Número 2, calle Hirijuelas.'])); }
        if (calle && /\bsergio\b|\bvive\b|\bsu\b|\bexact/.test(nA)) { addrAsked = true; return finish(pick('addr', ['Calle Hirijuelas.', 'Vive en la calle Hirijuelas.', 'La calle es calle Hirijuelas.'])); }
      }
      // Dos temas distintos en un mismo mensaje que pide claramente ambos (preferencia, comparación, gustos o listado).
      // Va antes de las reglas de un solo tema para no responder solo a la mitad; lo que no es de dos temas sigue su curso.
      {
        const pr2 = pairReply(norm, pick);
        if (pr2) { pend = 'default'; lastKey = ''; return finish(pr2); }
      }
      // Grupo de amigos de Sergio (humor, pedido por Daniel): lista solo de nombres; opinión de uno concreto bajo petición
      {
        const nA = norm.replace(/[¿?¡!]/g, ' ');
        const names = [...new Set((nA.match(AMIGO_RE) || []).map(x => /rallado/.test(x) ? 'rallado' : x))];
        const askOp = /\b(opinion|opinas|opina|piensas|piensa|dices|te parece|que tal es|que tal|como es|que sabes|que me cuentas|que me dices|hablame|cuentame|quien es|dime algo|de que va|que onda|que rollo)\b/.test(nA);
        const saysMe = /\b(me llamo|mi nombre|soy|se llama|llamo)\b/.test(nA);
        // Opinión de un amigo: no necesita contexto previo ("que opinas de yeray", "que opina sergio de yeray")
        if (names.length && askOp && !saysMe) {
          friendsCtx = true;
          const outs = names.slice(0, 3).map(n => pick('amigo_' + n, AMIGO_OP[n]));
          return finish(outs.join(' '));
        }
        // "tus/mis amigos", "tu grupo", "tu panda", "con quién sales": el bot habla en primera persona
        if (/\b(?:tus|tu) (?:amigos|amigas|colegas|panda|pandilla|cuadrilla|grupo(?: de amigos)?|gente|colegas)\b|\b(?:con quien (?:sales|quedas|sueles salir|vas de fiesta|te juntas|andas|vas)|tienes (?:amigos|colegas|panda|pandilla)|quienes son tus)\b|\b(?:tu|tus) amig/.test(nA) && !/\b(mis amigos|mi grupo|mi panda)\b/.test(nA)) {
          friendsCtx = true;
          return finish(pick('amigos_yo', AMIGOS_YO));
        }
        if (/\b(amigos|amigas|colegas|panda|pandilla|cuadrilla|grupo de amigos|gente de sergio)\b/.test(nA) && /\bsergio\b/.test(nA)) {
          friendsCtx = true;
          return finish(pick('amigos', AMIGOS));
        }
      }
      // Cuadrícula tema x entidades: reconoce lo concreto (jugador, juego, plato...) y lo que respondes a la pregunta pendiente
      if (ENT && !seenY) {
        const pending = (entPend && lastAnswer === entLast) ? entPend : ENT.askDomains(lastAnswer, pend, entUser);
        const er = ENT.entReply(text, norm, { pending, pick });
        entUser = norm;
        if (er) {
          entPend = er.next; pend = 'default'; lastKey = ''; uctx = null;
          const o = finish(er.text);
          entLast = lastAnswer;
          return o;
        }
      }
      // Sergio-bot en personaje: preguntas en 2ª persona sobre su vida se contestan en 1ª persona, solo con datos confirmados
      {
        const pr = personaReply(norm, pick);
        if (pr) {
          if (pr.calle) {
            addrAsked = true;
            return finish(pick('addr_yo', ['Vivo en la calle Hirijuelas.', 'Mi calle es Hirijuelas.', 'En la calle Hirijuelas.']));
          }
          pend = 'default'; lastKey = '';
          return finish(pr.text);
        }
      }
      // Seguimientos de una respuesta comprendida ("y por qué", "y tú", "en serio", "cuéntame más")
      if (uprev) { const fu = followUp(norm, uprev, pick); if (fu) { uctx = uprev; return finish(fu); } }

      // Preguntas sobre lo que el bot recuerda del usuario en esta conversación
      if (/\b(como me llamo|cual es mi nombre|te acuerdas de mi nombre|sabes como me llamo|recuerdas mi nombre)\b/.test(norm)) {
        return finish(user.name
          ? `Te llamas ${user.name}. Mira que sí tengo memoria mientras no cierres la ventana.`
          : 'Todavía no me has dicho cómo te llamas. Dime "me llamo..." y me lo apunto.');
      }
      if (/\b(que sabes de mi|que recuerdas de mi|te acuerdas de mi|que te he contado|que datos tienes de mi)\b/.test(norm)) {
        const parts = [];
        if (user.name) parts.push(`te llamas ${user.name}`);
        if (user.age) parts.push(`tienes ${user.age} años`);
        if (user.city) parts.push(`eres de ${user.city}`);
        if (user.team) parts.push(`eres del ${user.team}`);
        if (user.likes.length) parts.push(`te gusta ${user.likes.join(', ')}`);
        if (user.dislikes.length) parts.push(`no te va ${user.dislikes.join(', ')}`);
        return finish(parts.length
          ? `De esta charla me acuerdo de esto: ${parts.join('; ')}. Cuando cierres la ventana se borra todo.`
          : 'Todavía casi nada: si me cuentas cómo te llamas, de dónde eres o qué te gusta, me lo apunto para esta charla.');
      }

      // "yo poco, tú?" / "y tú?" tras una pregunta del bot: devuelve algo propio y engancha
      const tuEnd = /(^|\W)(y )?tu\W*$/.test(norm.replace(/[¿?]/g, ''));
      const hCheck = /^\W*(bien|mal|regular|normal|genial|fatal|tirando|muy bien|asi asi)\b/.test(norm);
      if (tuEnd && hCheck) return finish(withHook(pick('self_default', SELF.default), 'default'));
      if (tuEnd && norm.length < 40 && !/\b(que|como|donde|cuando)\b.*\btu\b/.test(norm)) {
        const ans = pick('self_' + pend, SELF[pend] || SELF.default);
        const out = withHook(ans, pend);
        return finish(out);
      }
      if (norm.split(/\s+/).length <= 4) {
        const wq = /\?\s*$/.test(lastAnswer);
        const hk = () => (wq ? pick('fo_' + pend, FOLLOW[pend] || FOLLOW.default) : hookFor(pend));
        if (REACT_POS.test(norm)) { negRun = 0; return finish(pick('posack', POSACK) + ' ' + hk()); }
        if (REACT_EMP.test(norm)) { negRun = 0; return finish(pick('empack', EMPACK) + ' ' + hk()); }
        if (REACT_NEU.test(norm)) { negRun = 0; return finish(pick('ack', ACK) + ' ' + hk()); }
      }
      {
        const mY = norm.match(/^\W*(?:y|y que|y entonces|y si|pues) (?:de |del |con |en |sobre |respecto a |a )?([a-zñ ]{3,24})\W*$/);
        if (mY && !/^(tu|tu que|que tal|eso|como)\b/.test(mY[1]) && mY[1].split(' ').length <= 3 && !seenY) {
          seenY = true; try { const r2 = this.reply('hablame de ' + mY[1]); seenY = false; return r2; } catch (e) { seenY = false; }
        }
      }
      if (/\?\s*$/.test(lastAnswer) && norm.split(/\s+/).length <= 6) {
        const YES = /^\W*(si+|sip|claro|vale|ok|aja|por supuesto|obvio|pues si|mucho|bastante|a veces|siempre|a menudo|cada dia|de vez en cuando|alguna vez|bueno si|si,? (?:si|claro|mucho|bastante|un poco|por supuesto|a veces)|claro que si|pues claro|claro claro|un poco)\W*$/;
        const NOR = /^\W*(no+|nop|nope|nah|ninguna?|ninguno|nada|ni uno|ni una|para nada|nunca|jamas|tampoco|no tengo|no mucho|no me gusta( nada| eso)?|no se|ni idea|no lo se|que va|casi nunca|pues no|pues nada)\W*$|^\W*no (juego|veo|hago|tengo|suelo|bebo|como|cocino|fumo|salgo|leo|practico|escucho|bailo|me interesa|me llama|me apetece|conozco|he)\b.{0,25}$/;
        const MAY = /^\W*(depende|igual|quizas|tal vez|a lo mejor|puede|segun|ni fu ni fa|mas o menos|no estoy seguro|no estoy segura|puede ser)\W*$/;
        if (NOR.test(norm)) {
          negRun++;
          if (negRun >= 3) { negRun = 0; pend = 'default'; return finish('Veo que hoy no hay ganas de preguntas, y está bien. Si quieres, echa un tres en raya o una partida de ajedrez, o suelta tú el tema que quieras.'); }
          let nt; do { nt = NEG_TOPICS[negIdx++ % NEG_TOPICS.length]; } while (nt === pend);
          pend = nt;
          return finish(pick('negack', NEGACK) + ' ' + hookFor(nt));
        }
        if (YES.test(norm)) { negRun = 0; return finish(pick('yesack', YESACK) + ' ' + pick('fo_' + pend, FOLLOW[pend] || FOLLOW.default)); }
        if (MAY.test(norm)) { negRun = 0; return finish(pick('mayack', MAYBEACK) + ' ' + pick('fo_' + pend, FOLLOW[pend] || FOLLOW.default)); }
      }
      negRun = 0;
      if (lastKey && /^(y )?(cuentame mas|dime mas|mas|y eso|eso|sigue|sigue contando|por que|porque|explicame(lo)?|a que te refieres|en que sentido|como asi|y entonces)\W*$/.test(norm)) {
        const rr = [...ALLX, ...RULES].find(x => x.k === lastKey && x.a && x.a.every(t => !/\$/.test(t)));
        if (rr) { const a2 = pick(rr.k, rr.a); return finish(withHook(a2, rr.h || (typeof rr.hook === 'string' ? rr.hook : pend))); }
      }
      // Si pide receta y hay una errata en el plato (p.ej. "receta de tortila"), corrige antes de rankX
      if (!fuzzy && /\b(receta|como se hace|como hacer|como preparar|como cocinar)\b/.test(norm)) {
        const fx = fixTypos(norm);
        if (fx !== norm) { fuzzy = true; try { const rRec = this.reply(fx); fuzzy = false; return rRec; } catch (e) { fuzzy = false; } }
      }
      // Comprensión: preguntas inusuales o afirmaciones largas que ninguna regla específica cubre bien
      if (!fuzzy) {
        const an = analyze(text);
        if (an) {
          const st = strength(norm);
          const isQ = an.kind !== 'afirmacion' && an.kind !== 'emocion';
          const TH = { sergio: 0.15, peticion: 0.2, quien_es: 0.3, definicion: 0.3 };
          const ok = (an.kind === 'eleccion' && st.key === 'X:elige') ? true : isQ ? st.cov < (TH[an.kind] || 0.5) : (st.cov < 0.4 && !st.catchall);
          if (ok && an.kind === 'opinion') {
            const oa = opina(an.c);
            if (!/\$1/.test(oa[0])) { pend = 'default'; return finish(withHook(pick('opina' + an.c, oa), 'default')); }
          }
          if (ok) {
            const u = respond(an, pick);
            if (u && u.text) { uctx = { topic: u.topic, stance: u.stance, self: u.self }; lastKey = ''; return finish(u.text, true); }
          }
        }
      }
      for (const r of PRIORITY) {
        if (r.k === 'tu_solo') continue;
        const m = norm.match(r.re);
        if (!m) continue;
        if (r.short) {
          return finish(pick('ack', ACK) + ' ' + hookFor(pend === 'default' ? 'default' : pend));
        }
        if (r.fn) {
          const caps = m.slice(1).map(c => c ? clean(text.slice(norm.indexOf(c, m.index), norm.indexOf(c, m.index) + c.length)) : '');
          if (r.k === 'yo_hago' && caps[0]) remember(user.likes, caps[0]);
          const arr = r.fn(caps);
          let ans = pick((r.plain ? 'yh' : 'opina') + (caps[0] || ''), arr).replace(/\$1/g, caps[0] || 'eso');
          if (r.plain) { ans = ans.charAt(0).toUpperCase() + ans.slice(1); return finish(withHook(ans, pend)); }
          const key = /vermu/.test(norm) ? 'vermu' : /cocin|comer|gastron/.test(norm) ? 'cocina' : /basket|baloncesto/.test(norm) ? 'baloncesto' : /videojuego|jugar/.test(norm) ? 'videojuegos' : /futbol|madrid|barca|atleti/.test(norm) ? 'futbol' : /musica|cancion/.test(norm) ? 'musica' : /amor|pareja|novi/.test(norm) ? 'amor' : 'default';
          pend = key; lastKey = key;
          return finish(withHook(ans, key));
        }
        let ans = pick(r.k, r.a);
        if (r.hook === false) { pend = 'default'; return finish(ans); }
        const hk = typeof r.hook === 'string' ? r.hook : 'default';
        pend = hk; lastKey = r.k;
        return finish(withHook(ans, hk));
      }
      for (const [r, m] of rankX(norm)) {
        const caps = [];
        for (let i = 1; i < m.length; i++) {
          if (m[i] == null) { caps.push(''); continue; }
          const idx = norm.indexOf(m[i], m.index);
          caps.push(clean(reflect(text.slice(idx, idx + m[i].length))));
        }
        let ans = pick(r.k, r.a);
        if (ans === '$R6') ans = 'Dado lanzado: ha salido un ' + (1 + Math.floor(Math.random() * 6)) + '.';
        else if (ans === '$MONEDA') ans = Math.random() < .5 ? 'Cara.' : 'Cruz.';
        else if (ans === '$HORA') ans = 'Según tu dispositivo, son las ' + new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) + '. Yo no tengo reloj, uso el tuyo.';
        else if (ans === '$FECHA') ans = 'Hoy es ' + new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }) + ', según tu dispositivo.';
        else if (ans === '$PCT') { const a = parseFloat(m[1].replace(',', '.')), b = parseFloat(m[2].replace(',', '.')); const v = Math.round(a * b) / 100; ans = a + '% de ' + b + ' es ' + String(v).replace('.', ',') + '. Regla de tres y listo.'; }
        else if (ans === '$RAIZ') { const v = Math.sqrt(+m[1]); ans = 'La raíz cuadrada de ' + m[1] + ' es ' + String(Math.round(v * 1000) / 1000).replace('.', ',') + '.'; }
        else if (ans === '$CENA') ans = pick('cenas', CENAS);
        else if (ans === '$BOLA8') ans = 'Bola 8 dice: ' + pick('bola8', BOLA8);
        else if (ans === '$CONV') ans = convertUnit(m[1], m[2], m[3]);
        else if (ans === '$MATES') {
          const a = parseFloat(m[1].replace(',', '.')), b = parseFloat(m[3].replace(',', '.')), o = m[2];
          if (/^(\/|entre|dividido(?: entre)?)$/.test(o)) {
            ans = b === 0 ? 'Dividir entre cero rompe hasta a un bot. Prueba con otro número.' : m[1] + ' / ' + m[3] + ' = ' + String(Math.round((a / b) * 1000) / 1000).replace('.', ',') + '. Calculadora de bolsillo, a tu servicio.';
          } else {
            const v = /^(\+|mas)$/.test(o) ? a + b : /^(-|menos)$/.test(o) ? a - b : a * b;
            const rv = Math.round(v * 1000) / 1000;
            ans = m[1] + ' ' + (/^(\+|mas)$/.test(o) ? '+' : /^(-|menos)$/.test(o) ? '-' : 'x') + ' ' + m[3] + ' = ' + String(rv).replace('.', ',') + '. Calculadora de bolsillo, a tu servicio.';
          }
        } else if (/\$\d/.test(ans)) {
          const ans0 = ans;
          ans = ans.replace(/\$(\d)/g, (_, n) => { const c = caps[+n - 1] || ''; return ['vivo_en', 'soy_de', 'me_llamo2'].includes(r.k) ? capName(c) : c; });
          if (/\$\d|\s{2}/.test(ans) || /\s[.,?!]/.test(ans) || (ans0.match(/\$\d/g) || []).some(x => !caps[+x[1] - 1])) continue;
        }
        if (wrapped === r.k) { ans = 'Ya habíamos hablado de esto, pero te lo digo de otra forma: ' + ans.charAt(0).toLowerCase() + ans.slice(1); wrapped = ''; }
        const hk = r.h || 'default';
        if (UTILITY.has(r.k)) {
          return finish(ans, false);
        }
        pend = r.h ? hk : pend; lastKey = r.k;
        if (!NO_HOOK.has(r.k)) {
          if (r.h) ans = withHook(ans, hk);
          else if (pend !== 'default' && Math.random() < .35) ans = withHook(ans, pend);
        } else {
          pend = 'default';
        }
        return finish(ans, !NO_HOOK.has(r.k));
      }
      for (const r of RULES) {
        const m = norm.match(r.re);
        if (!m) continue;
        // Antes de caer en una regla genérica tipo "me gusta X", corrige erratas (ej. "ftbol" -> "futbol")
        if (!fuzzy && CATCHALL.has(r.k)) {
          const fx = fixTypos(norm);
          if (fx !== norm) { fuzzy = true; try { const rFx = this.reply(fx); fuzzy = false; return rFx; } catch (e) { fuzzy = false; } }
        }
        const caps = [];
        for (let i = 1; i < m.length; i++) {
          if (m[i] == null) { caps.push(''); continue; }
          const idx = norm.indexOf(m[i], m.index);
          caps.push(clean(reflect(text.slice(idx, idx + m[i].length))));
        }
        let ans = pick(r.k, r.a);
        if (/\$\d/.test(ans)) {
          ans = ans.replace(/\$(\d)/g, (_, n) => caps[+n - 1] || caps.find(Boolean) || '');
          if (/\$\d|\s{2}/.test(ans) || /\s[.,?!]/.test(ans)) { ans = pick('fallback', FALLBACK); }
        }
        const hookKey = HOOKS[{ cocina: 'cocina', vermu: 'vermu', videojuegos: 'videojuegos', baloncesto: 'baloncesto', estudios: 'estudios', cuellar: 'cuellar', plan: 'plan', musica: 'musica', trabajo: 'trabajo' }[r.k]] ? r.k : null;
        if (hookKey) {
          pend = hookKey;
          ans = withHook(ans, hookKey);
        } else if (['si', 'no', 'nose', 'bien', 'bromas', 'pregunta'].includes(r.k)) {
          if (pend !== 'default' || Math.random() < .5) ans = withHook(ans, pend);
        } else if (['hola', 'tu', 'saludo2'].includes(r.k)) {
          pend = 'default'; ans = withHook(ans, 'default');
        }
        lastKey = r.k;
        if (text.length > 14 && !['hola', 'adios', 'gracias', 'si', 'no', 'pregunta'].includes(r.k)) topic = text;
        return finish(ans, !NO_HOOK.has(r.k));
      }
      // Antes de caer en respuesta genérica, intenta corregir erratas de 1 letra
      if (!fuzzy) { const fx = fixTypos(norm); if (fx !== norm) { fuzzy = true; try { const r3 = this.reply(fx); fuzzy = false; return r3; } catch (e) { fuzzy = false; } } }
      // sin regla: intenta entender la frase (reflejo estilo ELIZA) antes de recurrir al hilo o a un fallback
      {
        const an2 = analyze(text);
        if (an2) { const u2 = respond(an2, pick); if (u2 && u2.text) { uctx = { topic: u2.topic, stance: u2.stance, self: u2.self }; lastKey = ''; return finish(u2.text, true); } }
      }
      if (uprev && norm.split(/\s+/).length >= 2 && norm.split(/\s+/).length <= 14 && !/\?/.test(text)) {
        const u3 = statementReply(text, pick);
        if (u3 && u3.text) { uctx = { topic: uprev.topic, stance: uprev.stance, self: null }; return finish(u3.text, true); }
      }
      if (norm.split(/\s+/).length <= 7 && pend !== 'default' && !uprev) {
        return finish(pick('ack', ACK) + ' ' + hookFor(pend));
      }
      if (topic && turn > 3 && Math.random() < .3) { const t = topic; topic = ''; return finish(pick('memory', MEMORY).replace('$1', t.length > 60 ? t.slice(0, 57) + '...' : t)); }
      lastKey = '';
      if (Math.random() < .6) { const kr = keywordReply(text, pick); if (kr && kr.text) { uctx = { topic: kr.topic, stance: kr.stance, self: null }; return finish(kr.text, true); } }
      const isQ = /\?/.test(text) || /^(que|como|cual|cuales|cuando|donde|por que|quien|quienes|cuanto|cuantos|puedes|sabes|eres|tienes|hay|se )\b/.test(norm);
      const f = isQ ? pick('fallbackq', FALLBACK_Q) : pick('fallback', FALLBACK_S.concat(FALLBACK));
      return finish(f);
    }
  };
}

/* Solo para pruebas: qué regla gana para un texto (mismo orden que reply). */
export function _which(text) {
  const norm = strip((text || '').toLowerCase());
  for (const r of PRIORITY) { if (r.k === 'tu_solo') continue; if (r.re.test(norm)) return 'P:' + r.k; }
  { const x = rankX(norm); if (x.length) return 'X:' + x[0][0].k; }
  for (const r of RULES) { if (r.re.test(norm)) return 'R:' + r.k; }
  return null;
}
export const _RULES = RULES, _PRIORITY = PRIORITY;
