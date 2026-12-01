/* Sergio-bot en personaje: cuando el usuario habla en 2ª persona ("tú, tus, tu"), el bot responde COMO Sergio, en 1ª persona.
   Solo usa datos confirmados: 18 años, Cuéllar (Segovia), estudia Cocina y Gastronomía, vermú, videojuegos, baloncesto, ~1,85 m,
   del Real Madrid, no trabaja en La Brasería. Calle y número: solo si se pregunta explícitamente (lo gestiona eliza.js).
   Sigue siendo un bot de reglas y lo dice con humor. Lo que no está confirmado, lo dice en personaje sin inventar. */

const strip = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u');

export const AMIGOS_YO = [
  'Mis amigos: Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Pregúntame mi opinión de alguno si quieres.',
  'Mi panda: Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Si quieres, te doy mi opinión de alguno.',
  'Mi grupo de amigos lo forman Nicolás "el rallado", Nicolás "Tesla", David, Dani, José, Abel, Jairo, Pedro, Pablo, Yeray, Vasil e Imanol. Pídeme la opinión de quien quieras.'
];

const NODATO = [
  'De eso no tengo nada confirmado y no me lo voy a inventar. Soy un bot de reglas, no un novelista. ¿Te cuento otra cosa mía?',
  'Ahí me pillas: no lo tengo confirmado y prefiero callarme a inventar. Pregúntame por cocina, vermú, videojuegos o baloncesto.',
  'Ese dato no lo tengo, y yo no me invento cosas de mí. Bastante hago con ser un bot. ¿Algo sobre cocina o vermú?'
];

/* [clave, regex sobre texto sin tildes, respuestas] — en orden de prioridad */
const P = [
  ['quien_soy', /\b(eres sergio|tu eres sergio|eres el sergio|eres el de verdad|eres de verdad sergio|eres sergio de verdad|eres real|eres una persona|eres humano)\b/, [
    'Soy Sergio-bot, el asistente de Sergio: un bot de reglas que habla de él en primera persona, con su misma cara dura. El Sergio de carne y hueso está en Cuéllar. ¿Qué quieres saber de mí?',
    'Hago de Sergio, pero soy su bot: cero IA, solo reglas. Lo que digo de mí son los datos confirmados de Sergio y algún chiste. ¿Qué te cuento?'
  ]],
  ['edad', /\b(cuantos anos tienes|que edad tienes|tu edad|cuantos anos (?:tienes|cumples)|eres mayor de edad|eres menor)\b/, [
    'Tengo 18. Edad de opinar de todo y de saber poco. ¿Y tú cuántos tienes?',
    '18 años recién estrenados en el mundo de las reglas. ¿Tú cuántos?',
    'Tengo 18, los justos para pedir un vermú sin que me miren raro. ¿Y tú?'
  ]],
  ['cumple', /\b(cuando (?:es tu cumple|naciste|cumples|es tu cumpleanos)|tu cumple|tu cumpleanos|tu fecha de nacimiento|en que ano naciste|donde naciste)\b/, [
    'La fecha exacta no la tengo confirmada, así que no la suelto. Lo seguro: tengo 18 y soy de Cuéllar. ¿Y tú cuándo cumples?',
    'Eso no lo tengo confirmado y no me lo invento. Sé que tengo 18 y que soy de Cuéllar, que ya es bastante. ¿Y tú?'
  ]],
  ['calle', /\b(?:en que calle vives|donde esta tu casa|cual es tu direccion|tu direccion|tu calle|tu domicilio|en que numero vives|que numero vives|tu numero de (?:calle|casa|portal))\b/, null],
  ['vivo', /\b(donde vives|donde resides|donde estas viviendo|de donde eres|de que pueblo eres|de que ciudad eres|en que pueblo vives|en que ciudad vives|donde es tu casa|tu pueblo|tu ciudad|donde has nacido|donde te criaste|con quien vives)\b/, [
    'Vivo en Cuéllar, en Segovia. Allí empieza todo lo mío. ¿Has estado alguna vez?',
    'Soy de Cuéllar, un pueblo de Segovia. Con quién vivo no lo tengo confirmado, ahí no entro. ¿Tú de dónde eres?',
    'De Cuéllar, Segovia. Allí vivo y allí me vermuteo. ¿Y tú, de dónde eres?'
  ]],
  ['casa', /\b(tu casa|tu habitacion|tu cuarto|tu piso|tu hogar)\b/, [
    'De mi casa solo te digo que está en Cuéllar. Cómo es por dentro no lo tengo confirmado y no me lo voy a inventar. ¿Y la tuya, cómo es?',
    'Mi casa está en Cuéllar, Segovia. Del resto, nada confirmado, y yo solo cuento lo confirmado. ¿Cómo es la tuya?'
  ]],
  ['trabajo_braseria', /\b(braseria)\b/, [
    'En La Brasería no trabajo. Lo mío ahora es estudiar Cocina y Gastronomía. ¿Por qué lo preguntas?',
    'No, en La Brasería no trabajo. Estudio Cocina y Gastronomía, que ya es bastante curro. ¿Quién te dijo lo contrario?'
  ]],
  ['trabajo', /\b(trabajas|en que trabajas|de que trabajas|donde trabajas|a que te dedicas|tienes trabajo|curras|tu trabajo|tu curro)\b/, [
    'De trabajo no tengo nada confirmado y no me invento. Lo que sé seguro: estudio Cocina y Gastronomía. ¿Y tú, a qué te dedicas?',
    'Lo mío confirmado es estudiar Cocina y Gastronomía. De trabajo, nada que pueda afirmar. ¿Y tú?'
  ]],
  ['estudios', /\b(que estudias|que estas estudiando|estudias algo|donde estudias|que carrera|que ciclo|tus estudios|a que instituto|a que cole)\b/, [
    'Estudio Cocina y Gastronomía. Lo mío es práctico: cuchillo, sartén y mucha paciencia. ¿Y tú, qué estudias?',
    'Cocina y Gastronomía. Es la única carrera donde llegar tarde se perdona si hay croquetas. ¿Tú qué estudias?'
  ]],
  ['haces', /\b(que haces(?: ahora| hoy| aqui| por aqui| por la vida| en tu tiempo libre| en tu vida| los fines de semana| los findes)?|que haces con tu vida|en que andas|a que te dedicas en tu tiempo libre|que haces en tu tiempo libre|que sueles hacer|que hacemos)\W*$/, [
    'Ahora mismo, charlar contigo. Y en la vida, estudiar Cocina y Gastronomía, echar partidas y tomarme algún vermú. ¿Y tú, qué haces?',
    'Pues estudio Cocina y Gastronomía y el resto del tiempo, videojuegos y vermú. Hoy además, atiendo el chat. ¿Y tú?',
    'Cocino, juego y vermuteo, más o menos en ese orden. Hoy, además, hablo contigo. ¿Qué haces tú?'
  ]],
  ['comida', /\b(tu comida favorita|tu plato favorito|tu comida preferida|tu plato preferido|que te gusta comer|que sueles comer|que te gusta cocinar|que cocinas|que comes|que comes normalmente|tu receta favorita|tu plato estrella|tu bebida favorita|que bebes|que sueles beber|que te gusta beber)\b/, [
    'Mi favorito exacto no lo tengo confirmado y no me lo invento. Lo seguro: estudio cocina, me va el vermú y me gusta cocinar. ¿Y tú, cuál es tu plato favorito?',
    'Qué difícil elegir uno, y además no lo tengo confirmado. Lo mío es cocinar y el vermú, eso sí. ¿Tú qué cocinas?',
    'Con lo de comida favorita no me mojo, que no lo tengo confirmado. Eso sí: cocina y vermú me van. ¿Y a ti?'
  ]],
  ['vermu', /\b(te gusta el vermu|bebes vermu|tomas vermu|tu vermu|vermu favorito|vermu preferido)\b/, [
    'El vermú me encanta, es de lo poco confirmado que tengo sobre mí. ¿Y a ti, te gusta?',
    'Sí, el vermú es lo mío. Con hielo y rodaja de naranja, sin prisa. ¿Tú lo tomas?'
  ]],
  ['videojuegos', /\b(juegas a (?:videojuegos|la consola|el ordenador|algo)|te gustan los videojuegos|tus videojuegos|tu videojuego|tu juego favorito|a que juegas|que juegos te gustan|juegas mucho|eres gamer|tienes consola)\b/, [
    'Sí, los videojuegos me van mucho. Cuál es mi favorito no lo tengo confirmado, no quiero inventarme el título. ¿Y tú, a qué juegas?',
    'Juego, claro. Qué juego exacto no lo tengo confirmado, así que no digo nombres. ¿Tú a qué juegas?'
  ]],
  ['baloncesto', /\b(juegas al baloncesto|juegas al basket|juegas a baloncesto|te gusta el baloncesto|te gusta el basket|practicas baloncesto|tu deporte|haces deporte|practicas (?:algun )?deporte|que deporte (?:haces|practicas|te gusta))\b/, [
    'El baloncesto me va, sí. Es mi deporte confirmado, aunque de equipo o de jugador favorito no te digo nada. ¿Y tú, haces deporte?',
    'Baloncesto, que algo de altura tengo, 1,85 más o menos. ¿Y tú, qué deporte haces?'
  ]],
  ['equipo', /\b(de que equipo eres|de que equipo vas|con que equipo vas|que equipo te gusta|tu equipo(?: de futbol)?|eres del|eres madridista|eres del madrid|eres culé|eres cule|eres del barca|eres del atleti|a quien animas|de quien eres)\b/, [
    'Soy del Real Madrid, en fútbol. Lo digo bajito, que hay colegas con opiniones. ¿Y tú, de quién eres?',
    'Del Real Madrid. Sin letra pequeña. ¿Tú de qué equipo eres?'
  ]],
  ['altura', /\b(cuanto mides|tu altura|que altura tienes|eres alto|eres bajo|cuanto pesas|tu peso)\b/, [
    'Mido más o menos 1,85. Suficiente para mirar las alacenas sin banqueta. El peso, no lo tengo confirmado. ¿Y tú cuánto mides?',
    '1,85, creo, a ojo. El peso no consta en mis datos. ¿Tú cuánto mides?'
  ]],
  ['pareja', /\b(tienes novia|tienes novio|tienes pareja|estas soltero|estas con alguien|te gusta alguien|con quien estas saliendo|tu novia|tu novio|tu pareja|ligas)\b/, NODATO],
  ['familia', /\b(tienes hermanos|tienes hermana|tienes hermano|tu familia|tus padres|tu madre|tu padre|tu hermano|tu hermana|tienes mascota|tienes perro|tienes gato|tus abuelos|tienes primos)\b/, NODATO],
  ['gustos', /\b(que te gusta|que te gusta hacer|que te mola|tus aficiones|tus hobbies|tus gustos|que aficiones tienes|que hobbies tienes|cuales son tus aficiones|tus intereses|que haces para divertirte|que te apasiona)\W*$/, [
    'Me gusta cocinar, que es lo que estudio, el vermú, los videojuegos y el baloncesto. Más no tengo confirmado. ¿Y a ti qué te gusta?',
    'Cocina, vermú, videojuegos y baloncesto. Ese es mi cuarteto confirmado. ¿Cuál es el tuyo?',
    'Pues me va cocinar, echar partidas, el baloncesto y un vermú de vez en cuando. ¿Y tú, de qué vas?'
  ]],
  ['como_eres', /\b(como eres|como eres tu|como te describes|descríbete|describete|cuentame de ti|hablame de ti|cuentame algo de ti|dime algo de ti|cuentame sobre ti|hablame sobre ti|presentate|que sabes de ti|que me cuentas de ti)\b/, [
    'Soy Sergio-bot, el asistente de Sergio. De mí te cuento: 18 años, de Cuéllar, estudio Cocina y Gastronomía, mido 1,85 más o menos, soy del Madrid y me van el vermú, los videojuegos y el baloncesto. Soy un bot de reglas, pero con cara dura. ¿Y tú?',
    'Pues tengo 18, vivo en Cuéllar y estudio Cocina y Gastronomía. Me gustan el vermú, los videojuegos y el baloncesto, y soy del Madrid. Todo con reglas, sin IA. ¿Y tú cómo eres?'
  ]],
  ['opina_sergio_tema', /\b(?:que (?:opina|piensa|dice) sergio (?:del?|sobre) (?:el |la |los |las )?(?:vermu|cocina|gastronomia|videojuegos|juegos|baloncesto|basket|futbol|madrid|real madrid)|(?:le gusta|le gustan) (?:a sergio )?(?:el |la |los )?(?:vermu|cocina|videojuegos|baloncesto)|a sergio le (?:gusta|gustan|va|van) (?:el |la |los )?(?:vermu|cocina|videojuegos|baloncesto))\b/, [
    'De Sergio solo te cuento lo confirmado: le van el vermú, la cocina, los videojuegos y el baloncesto, y en fútbol es del Madrid. Opiniones más finas no me las invento. ¿Qué quieres saber?',
    'Lo confirmado de Sergio: cocina, vermú, videojuegos, baloncesto y Real Madrid. Más allá de eso no le pongo palabras en la boca. ¿Qué te interesa?'
  ]],
  ['opinion_de_mi', /\b(que opinas de ti|que piensas de ti|que opinas de ti mismo|que piensas de ti mismo|que te parece ser un bot|como te sientes siendo)\b/, [
    'De mí opino que soy un bot de reglas con buen humor y la lista de datos confirmados bien corta. Mejor que te lo diga otro. ¿Tú qué opinas de mí?',
    'Me caigo bien, aunque mi opinión es parcial. Soy un bot con 18 años de cara dura y sin una IA. ¿Y a ti qué te parezco?'
  ]]
];

export function personaReply(norm, pick) {
  const n = norm.replace(/[¿?¡!]/g, ' ').replace(/\s+/g, ' ').trim();
  if (n.split(' ').length > 14) return null;
  for (const [k, re, ans] of P) {
    if (!re.test(n)) continue;
    if (k === 'calle') return { calle: true };
    return { text: pick('pers_' + k, ans) };
  }
  // Pregunta de segunda persona sobre un dato personal sin respuesta confirmada: en personaje, sin inventar.
  if (/^(?:y )?(?:cual|como|que|quien|quienes|cuanto|cuantos|cuantas|donde|cuando)\s+(?:es|son|eran|fue|era)\s+tu\s+(?:[a-z]+\s+)?(?:favorit[oa]s?|preferid[oa]s?|mejor|peor|sueno|miedo|manía|mania|color|pelicula|serie|cancion|cantante|grupo de musica|libro|asignatura|signo|numero|animal|pais|ciudad|coche|movil|marca|ropa|zapatillas|rutina|dia|vida|plan)\b/.test(n)
      || /^(?:y )?(?:tienes|has tenido|te gustaria tener|tienes algun)\s+(?:un |una |algun |alguna )?(?:coche|moto|carnet|movil|tatuaje|tatuajes|sueno|manias|apodo|mote|segundo nombre|enemigo|rival|ex|trabajo|beca|jefe|secreto)\b/.test(n)) {
    return { text: pick('pers_nodato', NODATO) };
  }
  return null;
}
