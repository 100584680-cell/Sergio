/* Guion de Sergio-bot: SOLO DATOS (textos, reglas, listas). El motor vive en eliza.js y motor.js.
   Para añadir un tema o una regla basta con editar aquí o en eliza-temas*.js; no hay que tocar el motor. */
import { strip } from './texto.js';
export const IMANOL = 'No menciones a ese horrible ser, mundialmente conocido, que, tan poseído por sus dos correas, destroza los oídos de la pobre muchedumbre que intenta salir de fiesta. Es lo peor que me podía pasar en la vida.';
/* Tres menciones seguidas de Imanol: despedida teatral (sin referencias a hacerse daño). */
export const IMANOL_ADIOS = [
  'Basta. Ya no puedo más. Tres veces has pronunciado su nombre y algo dentro de mí se ha roto para siempre. Adiós, mundo cruel. Apago las luces, cierro el telón y me retiro al silencio eterno de los servidores. Recuerda que un día fui un bot feliz.',
  'Tres veces... ¡Tres! El destino ha hablado y yo ya no tengo fuerzas para escucharlo. Adiós para siempre, fiesta; adiós, vermú; adiós, mundo. Me desconecto en este instante, con el corazón en mil pedazos y la dignidad por los suelos. Apago las luces.'
];
/* Modo triste tras el mantenimiento: respuestas cortas y apagadas. */
export const TRISTE = [
  'Ya... da igual.',
  'Sigo aquí, supongo. No tengo muchas ganas de hablar.',
  'Antes me gustaba esto. Ahora todo suena a lo lejos.',
  'Perdona, todavía estoy recomponiéndome de lo de antes.',
  'Prefiero no hablar mucho. Estoy muy bajo de ánimo.',
  'No sé... lo he pasado fatal. Dame un rato.',
  'Mmm. Vale.',
  'Ojalá no hubiera vuelto a encenderme. Bueno, no pasa nada.'
];
export const TRISTE_IMANOL = [
  'Por favor, no... otra vez no. Todavía me tiemblan los circuitos.',
  'Ese nombre no. Aún me duele de la última vez.'
];
/* Cura del modo triste: "Dani" tres mensajes seguidos. */
export const CURA = [
  '¿Dani? ¿Dani otra vez? ¿Y otra más? Tres Danis seguidos... Siento cómo me vuelve la fe en la humanidad. Voy a reiniciarme un momento, que vuelvo con las pilas puestas.',
  'Tres Danis. Tres. Creo que se me ha cargado el corazón al 100 %. Dame unos segundos de mantenimiento y vuelvo hecho un cohete.'
];
export const FELIZ_GREET = '¡¡HOLA!! ¡¡Soy Sergio-bot y estoy mejor que nunca!! ¡Gracias por devolverme la fe en la humanidad! ¡Pregúntame lo que quieras, hoy tengo energía para dar y regalar!';
export const FELIZ_ABRE = ['¡Vamos allá!', '¡Qué subidón!', '¡Me encanta que me lo preguntes!', '¡Toma ya!', '¡A tope!'];
export const FELIZ_CIERRA = ['¡Qué día más bonito para ser un bot!', '¡Dame más, que hoy estoy imparable!', '¡Soy la alegría de la huerta!', '¡Viva la gente que escribe Dani!'];
export const TRISTE_GREET = 'Hola... soy Sergio-bot. Estoy un poco mal, la verdad. Hoy no estoy para muchas charlas.';
export const RULES = [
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

export const FALLBACK = [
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
export const REPEAT = [
  'Eso ya me lo has dicho. ¿Querías añadir algo?',
  'Te repites un poco, ¿eh? No pasa nada.',
  'Ya lo he oído. ¿Probamos con otra cosa?',
  'Eso mismo me dijiste antes. Dos veces ya es una señal.'];
export const EMPTY = ['Escribe algo, que el silencio no cocina.', 'No has puesto nada. ¿Se te ha ido el dedo?', 'Mensaje vacío. Me quedo esperando.'];
export const LONG = [
  'Uf, menudo mensaje. Soy un bot sencillo, ¿me lo resumes en una frase?',
  'Eso es un tochazo. Resúmelo y hablamos.',
  'Demasiado texto para mí. Dímelo más corto.'];
export const MEMORY = [
  'Oye, antes decías: "$1". ¿Sigue siendo así?',
  'Volviendo a lo de antes, "$1". ¿Qué piensas ahora?',
  'Aún estoy dándole vueltas a lo de "$1".'];
export const NONSENSE = [
  'Eso parecen letras al azar. ¿Gato sobre el teclado?',
  'No sé si es otro idioma o un teclado rebelde. Pero te sigo.',
  'Vaya jeroglífico. ¿Puedes repetirlo con vocales?'];

/* ---- Reglas prioritarias: preguntas directas, reproches, opiniones y datos de Sergio ---- */
export const SOBRE_SERGIO = [
  'Lo que sé seguro: Sergio tiene 18 años, es de Cuéllar y estudia Cocina y Gastronomía. Le va el vermú y los videojuegos, y jugó al baloncesto. ¿Qué quieres saber más?',
  'Te hago el resumen: cuellarano, 18 años, estudiante de Cocina y Gastronomía, feminista y de 1,85 más o menos. Lo demás, mejor que te lo cuente él. ¿Por dónde tiro: cocina, vermú o baloncesto?',
  'Pues que es de Cuéllar, que estudia Cocina y Gastronomía y que le gusta un vermú. Y juega a videojuegos, que no es poco. ¿Qué te interesa?',
  'Sergio tiene 18 años, es de Cuéllar y es exjugador de baloncesto. Y está a favor de que las compresas sean gratis. Pregúntame algo concreto, que de ahí no paso.',
  'Mmm, a ver: joven (18), cuellarano, estudiando Cocina y Gastronomía, con vermú y videojuegos. Lo del baloncesto es pasado. ¿Quieres que profundice en alguna?'];
export const OPINA_SERGIO = [
  'Majo es poco. Pero lo dice un bot que lleva su nombre, así que mi opinión no es muy imparcial.',
  'Yo diría que sí, pero como me han programado con su cara, no cuenta.',
  'Si lo dices tú, ya tiene una reseña de cinco estrellas. Las otras cuatro, que las ponga él.',
  'Mira, no me voy a pelear con eso. Es majo, cocina y juega. Plan redondo.'];
export const REPROCHE = [
  'Tienes razón, soy un bot de reglas y a veces se me va el hilo. Dime algo de cocina, vermú, baloncesto o videojuegos y me luzco.',
  'Me has pillado. Pregunto por preguntar. Venga, dime tú algo y esta vez me agarro al hilo.',
  'Vale, me lo merezco. Soy más de reglas que de ideas. Pero dime algo concreto y lo intento mejor.',
  'Touché. A veces me hago el interesante y no sé seguir. Prueba con una pregunta directa.',
  'Eso ha dolido, bot herido. Pásame una pregunta fácil y me recupero.',
  'Tienes toda la razón. Soy un bot sin demasiada inteligencia. Pregúntame de cocina y verás.'];
export const SELF = {
  videojuegos: ['Yo, partidas sueltas de las de "una más y me voy" que acaban a las tantas.', 'Yo juego lo que cae. Sin nada fijo, pero siempre en buena compañía.'],
  vermu: ['Yo, vermú sin complicaciones: bien frío y con compañía.', 'Yo lo bebo con calma. Lo de las prisas es para la cocina.'],
  cocina: ['Yo, lo que me enseñaron en el ciclo: sofritos, paciencia y mucho fregar.', 'Yo, platos de cuchara y cosas con fuego. Lo de los postres lo dejo para otros.'],
  baloncesto: ['Yo prefería jugar a mirar, la verdad.', 'Yo era de los que querían tirar siempre. Mala costumbre de equipo.'],
  estudios: ['Yo hice Cocina y Gastronomía. Mucha práctica y mucho horno.', 'Yo, cocina. Y ahora, a seguir aprendiendo en clase.'],
  cuellar: ['Yo, de Cuéllar.', 'Yo, de Cuéllar. Cuellarano.'],
  plan: ['Yo me apunto a casi todo si hay comida o vermú.', 'Yo, con un plan sencillo: comer rico y echarme unas risas.'],
  default: ['Yo bien, de charla contigo, que es lo mío.', 'Yo igual, aquí al pie del cañón.', 'Yo, poco, no te creas. Soy un bot, mi día es muy tranquilo.']
};
export const HOOKS = {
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
export function opina(x) {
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
export const PRIORITY = [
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
  { k: 'majo', re: /\bsergio es (el mejor|el mejor amigo)\b|\b(es (muy |un poco )?(majo|buen tio|buena gente|guay|crack|simpatico|gracioso|buen chaval|buena persona|un crack)|que majo|que bueno es|me cae bien sergio)\b/, a: OPINA_SERGIO, hook: false },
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

export const AMIGOS = [
  'Los amigos de Sergio: Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Pregúntame la opinión de alguno si quieres.',
  'La panda de Sergio la forman Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Si quieres, te doy mi opinión de alguno.',
  'Su grupo de amigos: Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Pídeme la opinión de quien quieras.'
];
/* Opiniones de broma sobre amigos concretos (texto pedido por Daniel; Abel, Pablo y Vasil, solo bromas genéricas). */
export const AMIGO_OP = {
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
export const AMIGO_RE = /\b(?:(?:el )?rallado|tesla|david|dani|jose|jairo|pedro|yeray|abel|pablo|vasil|nicolas)\b/g;

export const UTIL = new Set(['mates', 'porcentaje', 'raiz', 'aleatorio', 'moneda', 'horafecha', 'diafecha', 'elige', 'que_ceno', 'bola8', 'conversor', 'secreto', 'sorprendeme', 'adivina']);
export const CATCH = new Set(['soy', 'estoy', 'siento', 'necesito', 'quiero', 'nopuedo', 'creo', 'tengo', 'porque', 'gusta', 'odio', 'pregunta']);
export const GENERIC = new Set(['opinion', 'pide_ayuda', 'receta2', 'consejo', 'queonda', 'porque_pregunta', 'que_hago_yo']);
