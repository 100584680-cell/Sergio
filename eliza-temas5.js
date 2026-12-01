/* Sergio-bot, ampliación 5: anime, videojuegos populares, cine/series, vida cotidiana,
   18 recetas nuevas, trivial, conversor de medidas y generador de cenas.
   Sin datos inventados sobre Sergio (solo los confirmados). */

export const HOOKS5 = {
  anime: ['¿Qué anime estás viendo ahora?', '¿Eres más de shonen o de algo más tranquilo?', '¿Alguno que recomiendes sí o sí?'],
  cine: ['¿Cuál es la última peli que te gustó de verdad?', '¿Cine con palomitas o sofá y manta?', '¿Eres de series largas o pelis de dos horas?'],
  entreno: ['¿Entrenas por la mañana o por la tarde?', '¿Qué día odias más, pierna o cardio?'],
  cafe: ['¿Café solo, con leche o cortado?', '¿Cuántos te tomas al día?'],
  transporte: ['¿Eres de llegar pronto o siempre corriendo?', '¿Qué haces en el trayecto, música o mirar el móvil?'],
  filosofia: ['¿Tú qué piensas de eso?', '¿Eso te preocupa ahora o te ha dado por pensarlo sin más?']
};

export const SELF5 = {
  anime: ['Yo, como bot, me veo los episodios a velocidad de JavaScript. En cero coma.', 'Yo, si tuviera que elegir poder de anime, elegiría no quedarme nunca sin batería.'],
  cine: ['Yo no voy al cine porque en la pantalla ya vivo. Ahorro en palomitas.', 'Yo, de series, solo entiendo las de código. Y algunas ni eso.'],
  entreno: ['Yo entreno procesando texto sin descanso. Cero agujetas.', 'Yo hago cardio saltando de regla en regla.'],
  cafe: ['Yo no tomo café: ya vengo despierto de fábrica.', 'Mi gasolina es la electricidad del navegador.']
};

export const FOLLOW5 = {
  anime: ['¿Y prefieres doblado o subtitulado?', '¿Llevas mucho viéndolo?'],
  cine: ['¿La volverías a ver?', '¿Te gustó el final o te dejó frío?'],
  entreno: ['¿Llevas mucho tiempo con esa rutina?', '¿Notas mejora?'],
  cafe: ['¿Con azúcar o sin nada?', '¿En casa o de bar?'],
  filosofia: ['¿Y qué te ayuda a verlo más claro?', '¿Lo hablas con alguien más?']
};

export const TRIVIAL_Q = [
  { q: '¿De qué país es originaria la salsa bechamel?', opts: 'a) Italia  b) Francia  c) España', ok: 'b', exp: 'Francia (aunque luego la adoptamos para las croquetas como si fuera nuestra).' },
  { q: '¿A qué temperatura hierve el agua al nivel del mar?', opts: 'a) 90 °C  b) 100 °C  c) 110 °C', ok: 'b', exp: '100 °C exactos al nivel del mar.' },
  { q: '¿Cuántos jugadores hay en pista por equipo en baloncesto?', opts: 'a) 5  b) 6  c) 7', ok: 'a', exp: '5 jugadores por equipo en pista.' },
  { q: '¿Qué ingrediente NO lleva una carbonara romana clásica?', opts: 'a) Huevo  b) Pimienta negra  c) Nata', ok: 'c', exp: 'La carbonara clásica no lleva nata: solo huevo, queso, guanciale y pimienta.' },
  { q: '¿En qué provincia está Cuéllar?', opts: 'a) Valladolid  b) Segovia  c) Ávila', ok: 'b', exp: 'Cuéllar está en Segovia, Castilla y León.' },
  { q: '¿Cuánto dura un partido de fútbol reglamentario (sin descuentos)?', opts: 'a) 80 minutos  b) 90 minutos  c) 100 minutos', ok: 'b', exp: 'Dos partes de 45 minutos: 90 minutos.' },
  { q: '¿Qué es "pochar" una verdura en cocina?', opts: 'a) Freírla a fuego muy fuerte  b) Cocinarla despacio a fuego suave hasta que ablande  c) Hervirla 30 segundos', ok: 'b', exp: 'Pochar es cocinar a fuego suave en aceite o mantequilla sin que dore.' },
  { q: '¿Cuántas casillas tiene un tablero de ajedrez?', opts: 'a) 48  b) 64  c) 81', ok: 'b', exp: '8x8 = 64 casillas.' },
  { q: '¿Cuál es el ingrediente principal del hummus tradicional?', opts: 'a) Lentejas  b) Garbanzos  c) Guisantes', ok: 'b', exp: 'Garbanzos cocidos, tahini, aceite, limón y ajo.' },
  { q: '¿En qué año salió el primer chatbot ELIZA?', opts: 'a) 1966  b) 1984  c) 1995', ok: 'a', exp: 'En 1966, creado por Joseph Weizenbaum en el MIT. Mi bisabuelo.' }
];

export const CENAS = [
  'Tortilla francesa de queso con una ensalada rápida de tomate y atún. Diez minutos y cena resuelta.',
  'Tostada grande de pan crujiente con tomate rallado, aceite de oliva, aguacate y un huevo a la plancha.',
  'Espaguetis al ajillo con guindilla y un poco de queso rallado por encima. Barato, rápido y buenísimo.',
  'Revuelto de champiñones con ajo y jamón, acompañado de buen pan.',
  'Fajitas rápidas de pollo a la plancha con pimiento, cebolla y un toque de limón.',
  'Ensalada templada de garbanzos de bote salteados con pimentón, tomate cherry y atún.',
  'Sándwich caliente a la plancha de jamón, queso y un toque de mostaza, con una crema o sopa ligera.',
  'Arroz salteado en sartén con verduras, huevo revuelto y un chorrito de salsa de soja.',
  'Pechuga de pollo a la plancha con especias y patatas gajo en freidora de aire o sartén.',
  'Quesadilla en sartén con queso fundido, maíz, pollo o atún y un poco de tomate.',
  'Huevos rotos exprés sobre patatas en dados con taquitos de jamón. Cena de homenaje.',
  'Pisto rápido con un huevo cuajado encima. De lo mejor para mojar pan.'
];

export const BOLA8 = [
  'Todo apunta a que sí.',
  'Sin duda alguna.',
  'Tiene muy buena pinta, dale.',
  'Hoy te digo que sí, y sin dudarlo.',
  'Mejor no contar con ello.',
  'Mmm, yo diría que no.',
  'Las señales no están claras; pregúntame después de un vermú.',
  'Ahora mismo está al 50%. Tira una moneda y salimos de dudas.',
  'Hazlo, pero con cabeza.',
  'Si dudas tanto, igual ya sabes la respuesta.'
];

const ASK5 = '(?:como (?:se )?(?:hace|hacen|prepara|preparan|cocina|cocinan|cocino|hago|preparo|haces|hacer|preparar|cocinar|frio|asar|asa)|receta (?:de|para)|hablame de(?: la| el| los| las)?|que sabes de(?: la| el)?|explicame(?: la| el)?|ensename(?: la| el)?|dame la receta de|pasos para (?:hacer|preparar)|me ensenas a (?:hacer|preparar)|como (?:puedo|puedes) (?:hacer|preparar|cocinar))';

const REC5 = [
  ['patatas bravas|salsa brava|bravas', 'Patatas bravas: corta patatas en dados, confítalas a fuego medio y luego dóralas a fuego fuerte. Para una salsa brava rápida: sofríe ajo y cebolla, añade pimentón dulce y picante, una cucharada de harina, caldo y tritura hasta que espese.'],
  ['ensaladilla rusa|ensaladilla', 'Ensaladilla rusa: cuece patatas y zanahorias con piel, pela y pica en dados pequeños. Añade atún escurrido, huevo duro picado, guisantes y aceitunas. Mezcla con mayonesa cuando esté todo bien frío y deja reposar en nevera.'],
  ['torrijas|torrija', 'Torrijas: infusiona leche con rama de canela, piel de limón y azúcar. Empapa rebanadas gruesas de pan del día anterior, pásalas por huevo batido y fríelas en aceite caliente hasta dorar. Reboza en azúcar y canela.'],
  ['tarta de queso|cheesecake', 'Tarta de queso al horno (estilo La Viña): mezcla 500 g de queso crema, 200 g de azúcar, 4 huevos, 250 ml de nata para montar y 1 cucharada de harina. Molde con papel húmedo y horno a 200 grados unos 35-40 minutos. Que tiemble el centro al sacarla y deja enfriar del todo.'],
  ['natillas|natillas caseras', 'Natillas caseras: calienta 500 ml de leche con canela y cáscara de limón. Bate 4 yemas con 80 g de azúcar y una cucharadita de maicena. Cuela la leche templada sobre las yemas, vuelve al fuego bajo removiendo sin que hierva hasta espesar. Galleta María encima y a la nevera.'],
  ['arroz con leche', 'Arroz con leche: cuece 100 g de arroz en 1 litro de leche a fuego muy suave con canela y piel de limón durante 40-45 minutos removiendo a menudo. Cuando esté cremoso, añade 90 g de azúcar y un toque de mantequilla. Espolvorea canela al servir.'],
  ['crepes|tortitas|pancakes', 'Tortitas/crepes rápidos: mezcla 1 huevo, 125 g de harina, 200 ml de leche, una pizca de sal y una cucharada de azúcar (y levadura si las quieres gorditas). Sartén antiadherente engrasada a fuego medio, vuelta cuando salgan burbujas.'],
  ['guacamole', 'Guacamole: machaca 2 aguacates maduros con tenedor (mejor con trocitos). Añade cebolla morada y tomate muy picados, cilantro, zumo de media lima o limón y sal al punto. Sírvelo al momento para que no se oxide.'],
  ['hummus', 'Hummus: tritura un bote de garbanzos cocidos (enjuagados) con 2 cucharadas de tahini, 1 diente de ajo pequeño, zumo de medio limón, comino, sal, buen aceite de oliva y un chorrito de agua fría hasta que quede cremoso.'],
  ['bechamel|salsa bechamel', 'Bechamel sin grumos: derrite 40 g de mantequilla (o aceite), añade 40 g de harina y tuéstala 2 minutos. Ve echando 500 ml de leche templada poco a poco sin dejar de batir con varillas. Sal, pimienta y nuez moscada, y cuece 8-10 minutos a fuego suave.'],
  ['bolonesa|salsa bolonesa', 'Salsa boloñesa: sofríe cebolla, zanahoria y apio muy picados. Sube el fuego y dora la carne picada, añade un chorro de vino tinto, deja evaporar, suma tomate triturado, sal, pimienta y orégano. Cuece a fuego lento al menos 30-40 minutos.'],
  ['mayonesa|mayonesa casera', 'Mayonesa casera: en el vaso de la batidora pon 1 huevo a temperatura ambiente, sal, un chorrito de limón o vinagre y 200 ml de aceite suave. Apoya la batidora en el fondo y bate sin moverla hasta que emulsione; luego sube despacio.'],
  ['pisto|pisto manchego', 'Pisto: pocha cebolla y pimiento verde y rojo a fuego lento en aceite de oliva. Añade calabacín en dados, cocina 10 minutos más y suma tomate triturado con sal y una pizca de azúcar si está ácido. Fuego suave hasta que reduzca.'],
  ['albondigas', 'Albóndigas: mezcla carne picada con ajo, perejil, huevo, miga de pan remojada en leche y sal. Forma bolas, pásalas por harina, dóralas en aceite y termínalas 20 minutos en una salsa de sofrito de cebolla, vino blanco y caldo.'],
  ['pollo al ajillo', 'Pollo al ajillo: dora trozos de pollo salpimentados con dientes de ajo enteros sin pelar (aplastados) y laurel. Cuando dore, añade un chorro generoso de vino blanco, deja evaporar el alcohol y cocina 10-15 minutos hasta que la salsa ligue.'],
  ['alioli|ajoaceite', 'Alioli rápido: en el vaso de la batidora pon 1 diente de ajo sin el germen, 1 huevo, sal, unas gotas de limón y 200 ml de aceite suave. Bate apoyado en el fondo sin levantar hasta que espese y luego sube poco a poco.'],
  ['brownie', 'Brownie: funde 150 g de chocolate negro con 100 g de mantequilla. Bate 3 huevos con 150 g de azúcar, mezcla con el chocolate templado y añade 80 g de harina y nueces. Horno a 180 grados unos 22-25 minutos: debe quedar jugoso por dentro.'],
  ['sangria|tinto de verano', 'Tinto de verano sencillo: vaso ancho con mucho hielo, mitad vino tinto joven, mitad gaseosa o refresco de limón y una rodaja de limón. Para sangría, añade fruta troceada, un poco de azúcar, zumo de naranja y deja reposar en frío.']
];

const T = (k, re, a, h) => ({ k, re, a, h });

export const EXTRA5 = REC5.map(([dish, ans], i) => ({
  k: 'rec5_' + i,
  re: new RegExp('\\b' + ASK5 + '\\b.*\\b(?:' + dish + ')\\b'),
  a: [ans],
  h: 'comida'
})).concat([
  /* ---------- Utilidades nuevas ---------- */
  T('que_ceno', /\b(que ceno|que cenar|que como hoy|que cocinar hoy|no se que cenar|no se que comer|no se que cocinar|idea para cenar|ideas para cenar|dame una cena|sugiereme una cena|que hago de cenar|que hago de comer)\b/, ['$CENA']),
  T('bola8', /\b(bola 8|bola ocho|bola magica|magic 8|oraculo|dime si o no|deberia hacer|me ira bien)\b/, ['$BOLA8']),
  T('conversor', /(\d+(?:[.,]\d+)?)\s*(?:grados\s+|º\s*|°\s*)?(tazas?|cucharadas?|cucharaditas?|kg|kilos?|g|gramos?|lb|libras?|oz|onzas?|l|litros?|ml|km|kilometros?|millas?|m|metros?|cm|pulgadas?|c|celsius|centigrados|f|fahrenheit)\s*(?:a|en|son en|cuantos son en)\s*(?:grados\s+|º\s*|°\s*)?(tazas?|cucharadas?|cucharaditas?|kg|kilos?|g|gramos?|lb|libras?|oz|onzas?|l|litros?|ml|km|kilometros?|millas?|m|metros?|cm|pulgadas?|c|celsius|centigrados|f|fahrenheit)\b/, ['$CONV']),

  /* ---------- Anime, manga y cultura friki ---------- */
  T('anime', /\b(anime|manga|otaku|one piece|dragon ball|naruto|bleach|attack on titan|shingeki|jujutsu|kaisen|demon slayer|kimetsu|death note|fullmetal|chainsaw man|my hero|ghibli|miyazaki|evangelion|hunter x hunter|jojo|berserk|doraemon|shin chan|oliver y benji)\b/, [
    'El anime tiene historias brutales. Y algunas escenas de comida en Ghibli dan más hambre que un restaurante.',
    'Buen mundo el del anime. Empiezas un capítulo antes de dormir y te dan las tres de la mañana.',
    'One Piece dura más que una carrera universitaria, pero quien entra ya no sale.',
    'Manga y anime son un vicio sano. Lo difícil es elegir el siguiente cuando terminas uno bueno.'], 'anime'),
  T('pokemon', /\b(pokemon|pikachu|charizard|pokedex|entrenador pokemon|digimon|yugioh)\b/, [
    'Pokémon es patrimonio de la humanidad. La decisión más dura de la infancia siempre fue elegir el inicial.',
    'Fuego, agua o planta: dime cuál eliges y te digo quién eres.',
    'Da igual los años que pasen, una partida de Pokémon siempre entra bien.'], 'juego'),

  /* ---------- Videojuegos concretos ---------- */
  T('juegos_concretos', /\b(zelda|super mario|mario kart|mario bros|gta|grand theft auto|elden ring|dark souls|valorant|counter strike|csgo|cs2|call of duty|cod|warzone|ea fc|fc24|fc25|brawl stars|clash royale|clash of clans|roblox|hollow knight|stardew valley|rocket league|among us|balatro|cyberpunk|red dead|the witcher|skyrim|god of war|the last of us|overwatch|apex|fall guys|animal crossing|tetris)\b/, [
    'Juegazo. De esos que dices "una partida corta" y de repente ha amanecido.',
    'Ahí hay horas y horas de vicio. Y seguro que más de un enfado con el mando.',
    'Muy buena elección. Cada juego de esos tiene su propia comunidad y sus propias manías.',
    'Si te engancha ese, ya tienes plan para cualquier tarde de lluvia.'], 'juego'),

  /* ---------- Cine, series y plataformas ---------- */
  T('plataformas_cine', /\b(netflix|hbo|max|prime video|amazon prime|disney plus|filmin|movistar plus|apple tv|crunchyroll|palomitas|spoiler|spoilers|estreno|taquilla|oscar|oscars|goya|goyas|director de cine)\b/, [
    'Lo más difícil de ver una serie en plataformas es pasar media hora eligiendo y acabar viendo la misma de siempre.',
    'Regla de oro de la convivencia: los spoilers sin avisar deberían estar multados.',
    'Una buena peli en el cine con palomitas tiene su magia, aunque en casa puedas pausar para ir a la nevera.'], 'cine'),
  T('sagas_cine', /\b(star wars|guerra de las galaxias|marvel|vengadores|spiderman|batman|harry potter|hogwarts|senor de los anillos|el hobbit|juego de tronos|breaking bad|better call saul|la casa de papel|stranger things|the office|friends|como conoci a vuestra madre|los simpson|simpsons|futurama|rick y morty|peaky blinders|the bear)\b/, [
    'Clasicazo absoluto. De esos que todo el mundo ha visto o tiene en la lista eterna.',
    'Si hablamos de The Bear, cualquier persona de cocina siente el estrés solo con el primer capítulo.',
    'Esas sagas unen generaciones. Y dan para debates de sobremesa de dos horas.',
    'Muy buen gusto. Hay series que dejan un vacío enorme cuando sale el último crédito.'], 'cine'),

  /* ---------- Gastronomía ampliada ---------- */
  T('maridaje', /\b(maridaje|con que acompano|que bebida va con|vino blanco o tinto|vino para pescado|vino para carne|que vino va con)\b/, [
    'Regla clásica: blancos y frescos con pescado y marisco; tintos con carnes y guisos. Aunque la mejor regla es beber lo que te guste.',
    'Un buen maridaje suma, no tapa el plato. Y para el aperitivo, un vermú bien frío nunca falla.',
    'Con comida especiada o picante suelen ir genial las cervezas ligeras o blancos aromáticos.'], 'cocina'),
  T('cafe_esp', /\b(espresso|expreso|capuchino|cappuccino|latte|flat white|cold brew|matcha|te matcha|cafe de especialidad|molinillo|barista|descafeinado|carajillo|bombon)\b/, [
    'El café de especialidad es un camino sin vuelta atrás: cuando pruebas uno bueno recién molido, cuesta volver.',
    'Un buen espresso con crema tiene su ciencia: molienda, presión y agua. Casi como cocinar.',
    'El matcha o te encanta o te sabe a césped. No hay término medio.',
    'El café de sobremesa es el que alarga las mejores conversaciones.'], 'cafe'),
  T('chocolate_dulce', /\b(chocolate|chocolatina|churros|porras|helado|helados|horchata|granizado|gofre|crepe|donuts|palmera de chocolate|croissant|cruasan|magdalena|galletas|nutella|nocilla)\b/, [
    'Unos churros recién hechos con chocolate caliente arreglan cualquier mañana de invierno.',
    'El chocolate negro al 70% o más es otra liga. Aunque el dulce de toda la vida también tiene su hueco.',
    'En verano, una horchata bien fría o un buen helado artesanal son mano de santo.',
    'Soy un bot sin paladar, pero si pudiera probar algo, empezaría por un buen dulce casero.'], 'comida'),
  T('desayuno_esp', /\b(tostada con tomate|pan con tomate|pa amb tomaquet|pincho de tortilla|bocadillo|bocata|calamares en bocadillo|zumo de naranja|colacao|nesquik)\b/, [
    'Tostada de buen pan con tomate rallado, aceite de oliva y sal: el desayuno campeón de España.',
    'El eterno debate: ¿ColaCao con grumitos o Nesquik? Yo no me mojo, que luego hay guerra.',
    'Un pincho de tortilla a media mañana te da energía para medio día.',
    'Un buen bocadillo bien hecho compite con muchos platos de carta.'], 'comida'),

  /* ---------- Vida cotidiana ---------- */
  T('carnet', /\b(autoescuela|carnet de conducir|carne de conducir|examen practico|examen teorico|sacarme el carnet|me saque el carnet|aparcar|rotonda|rotondas|multa|radar|dgt|gasolina|gasolinera|itv)\b/, [
    'Las rotondas en España son un misterio que ni la DGT termina de resolver.',
    'El práctico del coche es mitad conducir y mitad controlar los nervios. Ánimo si estás en ello.',
    'Aparcar a la primera cuando te está mirando gente debería dar puntos extra en el carnet.',
    'Echar gasolina duele cada vez más. Menos mal que yo voy a base de kilobytes.'], 'transporte'),
  T('transporte', /\b(metro|tren|renfe|ave|cercanias|autobus|bus|parada de bus|bici|bicicleta|patinete|atasco|trafico|blablacar|uber|cabify|taxi)\b/, [
    'El transporte público con auriculares y buena música es el mejor rato para desconectar.',
    'Los retrasos de tren y los atascos ponen a prueba la paciencia de cualquiera.',
    'Ir en bici o andando cuando hace buen tiempo despeja la cabeza muchísimo.'], 'transporte'),
  T('gym', /\b(gym|gimnasio|entreno|entrenar|proteina|creatina|press banca|sentadilla|dominadas|agujetas|cardio|running|correr|salir a correr|volumen|definicion|hipertrofia|mancuernas)\b/, [
    'La constancia en el gym vale más que matarse un día y no volver en dos semanas.',
    'Las agujetas del día siguiente son el recibo de haber entrenado bien. Sobre todo las de pierna.',
    'Comer bien, descansar y entrenar con técnica: la receta básica que nunca falla.',
    'Salir a correr despeja la mente una barbaridad. Los primeros diez minutos son los peores, luego fluye.'], 'entreno'),
  T('idiomas_app', /\b(duolingo|aprender ingles|estudiar ingles|b1|b2|c1|cambridge|eoi|vocabulario|pronunciacion|acento|subtitulos|ver en version original)\b/, [
    'Ver series en versión original con subtítulos ayuda muchísimo más de lo que parece.',
    'El búho de Duolingo no perdona una racha rota. Da más miedo que un jefe de cocina en hora punta.',
    'Aprender un idioma es perder la vergüenza a equivocarse hablando. El resto viene con práctica.'], 'estudios'),
  T('resaca_sueno', /\b(resaca|tengo resaca|despertador|alarma|cinco minutos mas|trasnochar|trasnoche|me acoste tarde|no pegue ojo|desvelado|desvelada)\b/, [
    'Para la resaca: agua, descanso y algo de comer suave. Los milagros no existen, aunque se vendan.',
    'El botón de "posponer 5 minutos" del despertador es la mayor trampa moderna.',
    'Trasnochar se disfruta a las dos de la mañana y se paga con intereses a las ocho.'], 'salud'),

  /* ---------- Logros, filosofía, refranes y absurdos ---------- */
  T('logros', /\b(he aprobado|aprobe el|me han contratado|consegui el trabajo|he ganado|gane el partido|me saque el|lo he conseguido|lo consegui|me ha salido bien|estoy orgulloso|estoy orgullosa)\b/, [
    '¡Enhorabuena! Eso hay que celebrarlo como se merece, mínimo con algo rico de comer.',
    '¡Ole ahí! Qué buena noticia. Todo el esfuerzo acaba dando fruto.',
    '¡Brutal! Me alegro muchísimo. Disfruta el momento, que te lo has ganado.'], 'vida'),
  T('refranes', /\b(refran|dime un refran|refranes|proverbio|dicho popular|frase celebre|frase motivadora|motivame)\b/, [
    'Refrán de cocina: "A falta de pan, buenas son tortas". Y si hay pan, mejor.',
    '"Quien mucho abarca, poco aprieta". En los fogones y en la vida.',
    '"No por mucho madrugar amanece más temprano", pero el sofrito sí queda mejor con calma.',
    '"Barriga llena, corazón contento". Ciencia popular sin fisuras.',
    '"Más vale tarde que nunca", salvo con la pasta, que se pasa.'], 'vida'),
  T('filosofia', /\b(sentido de la vida|para que vivimos|que es la felicidad|miedo al futuro|el futuro|que sera de mi|existencial|crisis existencial|filosofia|destino|libre albedrio)\b/, [
    'Pregunta grande para un bot pequeño. Yo creo que la felicidad se esconde en ratos buenos con buena gente y buena comida.',
    'El futuro impone respeto a todo el mundo. Ir paso a paso quita la mitad del vértigo.',
    'No hace falta tener todo resuelto hoy. Con hacer bien lo de hoy ya vas por delante.',
    'El sentido de la vida no viene en manual, se va construyendo sobre la marcha.'], 'filosofia'),
  T('absurdos', /\b(huevo o la gallina|gallina o el huevo|tierra plana|terraplanista|peces tienen sed|por que el cielo es azul|quien gana un leon|100 patos|un caballo del tamano|piña en la pizza|pina en la pizza|tortilla con cebolla|tortilla sin cebolla|colacao o nesquik)\b/, [
    'Si hablamos de tortilla: con cebolla tiene su punto jugoso, sin cebolla es un clásico. Aquí paz y después gloria.',
    'Piña en la pizza: el debate que ha roto más amistades que el Monopoly. Cada uno que coma lo que le haga feliz.',
    'Primero fue el huevo, evolutivamente hablando. Y luego alguien lo frió y nació la civilización.',
    'La Tierra es redonda como una buena tortilla de patatas. Sin discusión.',
    'Los debates absurdos de sobremesa son los mejores. Ahí no pierde nadie.'], 'default'),
  T('ayuda_comandos', /\b(que juegos tienes en el chat|minijuegos del chat|trucos del bot|comandos|que puedo hacer (?:aqui|en este chat|contigo)|que puedes hacer (?:aqui|en este chat)|sorpresas|easter egg|huevo de pascua)\b/, [
    'En este chat puedes: jugar a piedra, papel o tijera; jugar a adivinar un número del 1 al 20; pedirme un trivial; preguntarme qué cenar; convertir medidas de cocina (ej. "200 celsius a fahrenheit" o "2 tazas a ml"); hacer cuentas, tirar un dado o pedir recetas.'], 'bot')
]);
