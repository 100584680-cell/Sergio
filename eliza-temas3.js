/* Sergio-bot, ampliación 3: áreas nuevas y separadas (cocina internacional, técnicas, juegos de mesa, ciencia, historia,
   astrología, fiestas, hogar, seguridad online, compras, medio ambiente, matemáticas, datos del usuario...). Sin datos nuevos de Sergio. */
export const HOOKS4 = {
  intl: ['¿Cuál es tu cocina del mundo favorita?', '¿Has probado a cocinarlo en casa?', '¿Qué plato de fuera te falta por probar?'],
  tecnica: ['¿Tú cocinas con receta o a ojo?', '¿Qué técnica se te da mejor?'],
  mesa: ['¿Con quién juegas normalmente?', '¿Eres de ganar o de pasarlo bien?', '¿Cuál es tu juego de mesa favorito?'],
  ciencia: ['¿Qué es lo que más curiosidad te da?', '¿Eres de ciencias o de letras?'],
  historia: ['¿Qué época te gusta más?', '¿Te gusta viajar para ver sitios con historia?'],
  fiestas: ['¿Cuál es tu fiesta favorita?', '¿Qué plato no puede faltar en tu mesa?'],
  hogar: ['¿Quién friega en tu casa?', '¿Eres de orden o de caos controlado?'],
  online: ['¿Eres de los que cambian la contraseña o de los que no?', '¿Alguna vez te han intentado timar?'],
  compra: ['¿Eres de lista de la compra o de improvisar?', '¿Qué es lo primero que metes en el carro?'],
  eco: ['¿Reciclas en casa?', '¿Aprovechas las sobras?'],
  usuario: ['¿Y qué te gusta hacer?', '¿Cuéntame algo más de ti?'],
  astro: ['¿Tú crees en eso o es por reírse?', '¿Cuál es tu signo?'],
  reto: ['¿Quieres que te ponga uno?', '¿Te atreves con otro?']
};
export const SELF4 = {
  intl: ['Yo, de cocina del mundo, de todo un poco: no discrimino, pruebo de todo.', 'Yo soy de probar cosas nuevas. Mientras no queme nada.'],
  mesa: ['Yo juego a todo, pero pierdo a casi todo menos al tres en raya.', 'Yo soy muy competitivo para ser un bot.'],
  ciencia: ['Yo, de ciencia, solo sé lo de los bits y poco más.', 'Yo soy de ciencias, sobre todo la de los unos y ceros.'],
  fiestas: ['Yo siempre pienso en la comida de esos días.']
};
export const FOLLOW2 = {
  intl: ['¿Y qué es lo que más te gusta, el sabor o la técnica?', '¿Y has ido a algún sitio que lo haga bien?'],
  mesa: ['¿Y sois muchos jugando?', '¿Y quién suele ganar?'],
  ciencia: ['¿Y de dónde te viene esa curiosidad?', '¿Y qué es lo último que has aprendido?'],
  historia: ['¿Y cuál es tu momento favorito de la historia?', '¿Y has visitado algún sitio con historia?'],
  fiestas: ['¿Y cómo lo celebráis en tu casa?', '¿Y qué es lo que más te gusta?'],
  online: ['¿Y tomas alguna precaución?', '¿Y tienes activada la verificación en dos pasos?'],
  hogar: ['¿Y cómo os repartís las tareas?', '¿Y a ti qué te cuesta más?']
};
const T = (k, re, a, h) => ({ k, re, a, h });
export const EXTRA3 = [
  /* ---------- Cocina internacional ---------- */
  T('japonesa', /\b(ramen|japonesa|comida japonesa|nigiri|maki|gyoza|tempura|miso|udon|onigiri|wasabi|tonkatsu|takoyaki|mochi|matcha|yakisoba|izakaya)\b/, [
    'La cocina japonesa es pura precisión: producto fresco, cortes limpios y respeto por el ingrediente.',
    'Un buen ramen es horas de caldo. Cuando está bien hecho, se nota en la primera cucharada.',
    'Los gyozas bien hechos, crujientes por abajo y jugosos por dentro, son una gozada.',
    'En la cocina japonesa lo sencillo es lo difícil. Un buen nigiri parece fácil y no lo es.'], 'intl'),
  T('mexicana', /\b(tacos|taco|burrito|burritos|nachos|guacamole|quesadilla|quesadillas|enchiladas|fajitas|mole|pozole|tamales|elote|comida mexicana|mexicana|jalapenos|chipotle|salsa roja|tortilla de maiz|pico de gallo)\b/, [
    'La cocina mexicana es un mundo: maíz, chile y mucha técnica en cada salsa.',
    'Unos buenos tacos con tortilla de maíz recién hecha. Eso sí es felicidad.',
    'El guacamole bueno lleva poco: aguacate maduro, lima, cebolla y sal. Lo demás sobra.',
    'Lo picante de México tiene sabor además de fuego, y eso es lo difícil.'], 'intl'),
  T('italiana', /\b(italiana|comida italiana|parmesano|mozzarella|focaccia|bruschetta|gnocchi|risotto|osobuco|prosciutto|burrata|pesto|ragu|boloñesa|bolonesa|panettone|espresso italiano|cannoli|polenta|aperol|limoncello|trattoria|pizzeria)\b/, [
    'Los italianos hacen magia con tres ingredientes. Buen producto y respeto, esa es la clave.',
    'Una buena burrata con tomate y aceite no necesita nada más.',
    'El pesto de verdad lleva albahaca, piñones, parmesano, ajo y aceite. Sin atajos.',
    'Una focaccia recién salida del horno es un regalo para el día.'], 'intl'),
  T('asiatica', /\b(china|comida china|wok|dim sum|arroz tres delicias|rollitos de primavera|pato laqueado|noodles|thai|tailandesa|pad thai|curry verde|vietnamita|pho|coreana|kimchi|bibimbap|bulgogi|india|comida india|tikka|masala|naan|samosa|biryani|kebab|durum|shawarma|falafel|hummus|libanesa|turca|baklava|paella china)\b/, [
    'La cocina asiática es técnica pura: fuego fuerte, rapidez y un equilibrio de sabores que cuesta años dominar.',
    'Un buen curry se hace con paciencia y con especias en su punto. Tostar antes de usar, siempre.',
    'Un kebab a las tantas tiene su magia. No es alta cocina, pero salva noches.',
    'El hummus casero es de las cosas más fáciles y más agradecidas que hay.'], 'intl'),
  T('americana', /\b(bbq|barbacoa americana|costillas bbq|pulled pork|mac and cheese|nuggets|alitas|wings|donuts americanos|pancakes|waffles|bacon|tex mex|fast food|mcdonalds|burger king|kfc|telepizza|dominos|five guys|vips|foster|starbucks)\b/, [
    'La comida rápida es un placer culpable, pero de vez en cuando no hace daño.',
    'Unas alitas bien crujientes y una cerveza fría. Plan clásico.',
    'Los pancakes con sirope un domingo por la mañana son medio fin de semana arreglado.',
    'La barbacoa americana es lenta y paciente: se cocina horas a fuego bajo y vale la pena.'], 'intl'),
  /* ---------- Técnicas de cocina ---------- */
  T('tecnicas', /\b(marinar|marinado|adobo|adobar|sofreir|rehogar|emplatar|emplatado|reducir una salsa|reduccion|baja temperatura|sous vide|fermentar|fermentacion|encurtidos|encurtir|escabeche|conservas|salmuera|curar|ahumar|ahumado|confitar|confit|flambear|flambe|bridar|trinchar|desglasar|ligar una salsa|montar nata|punto de nieve|blanquear|escaldar|glasear|brasear|estofar|rustir|gratinar|gratinado|bano maria|banomaria)\b/, [
    'Esa técnica marca la diferencia entre un plato correcto y uno bueno. Cuesta, pero se aprende cocinando.',
    'Las técnicas básicas, bien aprendidas, son la mejor receta. Con ellas improvisas lo que quieras.',
    'En cocina profesional se repite hasta que sale sin pensar. Lo difícil es la constancia.',
    'Cada técnica tiene su porqué: temperatura, tiempo y paciencia.'], 'tecnica'),
  T('seguridad_alim', /\b(higiene alimentaria|appcc|alergenos|caducidad|fecha de caducidad|consumo preferente|intoxicacion|salmonella|descongelar|congelar|cadena de frio|contaminacion cruzada|lavarse las manos|guantes de cocina|temperatura de coccion|termometro de cocina|conservar|conservacion|sobras|aprovechar las sobras|tupper de ayer)\b/, [
    'Seguridad alimentaria, lo primero: manos limpias, cadena de frío y cada cosa en su sitio.',
    'Las sobras bien guardadas se aprovechan. Mal guardadas, riesgo. Con cabeza y a la nevera pronto.',
    'Descongelar en la nevera, no en la encimera. Un clásico que se olvida mucho.',
    'Con los alérgenos no se juega. En cualquier cocina es obligatorio saberlos y avisarlos.'], 'tecnica'),
  T('medidas', /\b(gramos|kilos de|litros|mililitros|cucharada|cucharadita|taza de|pizca|una pizca|al gusto|a ojo|cantidad de|cuanta sal|cuanto tiempo en el horno|a cuantos grados|grados en el horno|180 grados|200 grados|temperatura del horno|punto de sal)\b/, [
    'En cocina, a ojo se aprende tras mucho cocinar. Al principio, balanza y receta.',
    'Una pizca es lo que cabe entre los dedos. Y sí, es subjetivo, por eso es un arte.',
    'El horno, siempre precalentado. Es de las cosas que más cambia el resultado.',
    'La sal, mejor poco a poco y probando. Es más fácil añadir que quitar.'], 'tecnica'),
  /* ---------- Juegos de mesa y cartas ---------- */
  T('cartas', /\b(baraja|cartas|el mus|mus|brisca|tute|chinchon|poker|poker|blackjack|siete y media|solitario|uno de cartas|el uno|mentiroso|cinquillo|guinote|julepe)\b/, [
    'Las cartas con amigos es un plan clásico. Un buen mus o una brisca y la tarde vuela.',
    'El mus es un deporte nacional de mesa. Señas, faroles y mucho pique.',
    'El póker es mitad probabilidad y mitad cara de póker. Yo no tengo cara, así que lo tengo difícil.',
    'Una partida de cartas con unas cañas al lado es de lo mejor que hay.'], 'mesa'),
  T('mesa_juegos', /\b(parchis|juego de la oca|monopoly|risk|catan|colonos de catan|dominó|domino|ajedrez de mesa|damas|cluedo|trivial|pictionary|jenga|twister|dobble|carcassonne|ticket to ride|party game|juegos de mesa|juego de mesa|rol de mesa|dungeons|d&d|dnd|warhammer|escape room|cubo de rubik|rubik|tangram|sudoku|crucigrama|sopa de letras)\b/, [
    'Los juegos de mesa unen familias y las separan en el mismo rato. Es la magia.',
    'El Monopoly es largo y acaba en discusión. Pero qué divertido.',
    'El Catan y el Carcassonne son perfectos para ratos largos con amigos.',
    'Un dominó con los abuelos es de los mejores recuerdos que se pueden tener.',
    'Los escape room son un test de amistad: sobrevives o te enfadas.'], 'mesa'),
  T('retos', /\b(te reto|reto|retame|ponme un reto|reto a|a que no puedes|piensa un numero|a ver si adivinas|adivina que pienso|un reto|dime un reto|ponme una prueba|desafio|desafiame|apuesto a que)\b/, [
    'Reto aceptado. Dime algo que no sea del tres en raya, que ahí no pierdo.',
    'Te pongo uno: piensa en un número del 1 al 10 y no me lo digas. Yo no lo adivino, pero tú sí podrías contarlo.',
    'Reto: nombra tres platos que empiecen por la misma letra en menos de diez segundos.',
    'Venga, el reto es este: una frase sin la letra "e". Suerte.'], 'reto'),
  /* ---------- Ciencia y curiosidades ---------- */
  T('espacio', /\b(planeta|planetas|universo|galaxia|via lactea|agujero negro|agujeros negros|estrellas|nasa|spacex|luna|marte|jupiter|saturno|venus|mercurio|cometa|asteroide|eclipse|big bang|astronauta|extraterrestre|ovni|alienigenas|telescopio|constelacion|orbita|cohete)\b/, [
    'El universo es tan grande que nuestros problemas, por una vez, parecen pequeños.',
    'Un eclipse o una lluvia de estrellas es de esos planes que merecen salir de casa.',
    'Marte y los cohetes me flipan, aunque yo viajo solo por el navegador.',
    'Los agujeros negros son los únicos que se tragan todo y no dejan propina.',
    'Hay más estrellas que granos de arena en todas las playas. Y aún así, uno quiere ir a la suya.'], 'ciencia'),
  T('ciencia', /\b(ciencia|cientifico|fisica|quimica|biologia|geologia|atomo|molecula|adn|genetica|evolucion|dinosaurio|dinosaurios|fosil|neurona|cerebro humano|gravedad|relatividad|einstein|newton|tesla|curie|darwin|experimento|laboratorio|microscopio|bacteria|virus informatico|robotica avanzada|ia cuantica|cuantica|particulas|big data)\b/, [
    'La ciencia es una de las mejores cosas que hemos inventado: explicar el mundo y, de paso, cocinar mejor.',
    'La cocina es química y física con delantal: emulsiones, reacciones, cambios de temperatura.',
    'Los dinosaurios siguen fascinando. Un bicho enorme, un millón de años y un meteorito, y se acabó.',
    'Einstein, Curie, Newton... gente que cambió la forma de ver el mundo. Y de calcular el horno.'], 'ciencia'),
  T('animales_curiosos', /\b(elefante|delfin|ballena|tiburon|pulpo gigante|aguila|lobo|leon|tigre|jirafa|pinguino|koala|canguro|panda|serpiente|cocodrilo|insecto|abeja|hormiga|mariposa|arana|biodiversidad|fauna|especie|extincion|zoo|zoologico|safari|acuario)\b/, [
    'Los animales tienen cada cosa curiosa. Las abejas, por ejemplo, son clave para casi todo lo que comemos.',
    'Un pulpo tiene tres corazones y es más listo de lo que parece. Y está buenísimo en cocina, qué contradicción.',
    'Los pingüinos y los koalas son los animales más cariñosos del mundo, según el bot.',
    'En un zoo o en un acuario, me quedo siempre con los más raros.'], 'ciencia'),
  /* ---------- Historia y geografía ---------- */
  T('historia', /\b(historia|romanos|egipcios|vikingos|edad media|medieval|renacimiento|revolucion francesa|napoleon|guerra civil|franco|reyes catolicos|colon|descubrimiento de america|imperio|castillos|caballeros|templarios|piramides|segunda guerra mundial|primera guerra mundial|prehistoria|neandertal|antigua grecia|griegos|cleopatra|julio cesar|historiador|museo|arqueologia|monumentos)\b/, [
    'La historia es un cuento de verdad, con muchos errores que se repiten. Aprender de ella, a ratos, ayuda.',
    'Los museos están muy bien para una tarde de lluvia. Y para el bocadillo de después.',
    'Los romanos dejaron calzadas, acueductos y receta de garum. Y todavía cocinamos con lo que aprendieron.',
    'Los castillos y las murallas tienen algo que no se aprende en un libro: hay que subir y verlos.'], 'historia'),
  T('geografia', /\b(capital de|capitales|paises|pais mas grande|rio mas largo|montana mas alta|everest|oceano|continente|continentes|desierto|selva|amazonas|sahara|polo norte|polo sur|isla mas grande|banderas|bandera|geografia|que pais|en que pais)\b/, [
    'Geografía es de esas cosas que se aprenden mejor viajando. Y si no viajas, con Google Maps.',
    'El Everest es el más alto, pero el reto de verdad es llegar a fin de mes. Es broma.',
    'Los mapas siempre me han gustado: te dejan imaginar sin moverte.',
    'Con el atlas en la mano se pierde el miedo a perderse. O eso dicen.'], 'historia'),
  /* ---------- Astrología y supersticiones ---------- */
  T('horoscopo', /\b(horoscopo|signo|signos|aries|tauro|geminis|cancer|virgo|escorpio|sagitario|capricornio|piscis|zodiaco|ascendente|carta astral|mercurio retrogrado|astrologia|tarot|cartas del tarot|adivino|vidente|tu signo)\b/, [
    'De horóscopos, sin presión: es divertido, pero la vida se decide con cabeza y no con estrellas.',
    'Mercurio retrógrado siempre tiene la culpa de todo. Es la excusa más cómoda del universo.',
    'Cada signo tiene su fama. Yo soy un bot, así que mi signo es el de la sartén.',
    'El tarot es un buen juego de conversación. Pero prefiero predecir lo que voy a cenar.'], 'astro'),
  T('suerte2', /\b(supersticion|supersticioso|martes 13|viernes 13|gato negro|espejo roto|sal derramada|trebol|cuatro hojas|talisman|amuleto|mala suerte|buena suerte|gafe|cruzar los dedos|tocar madera|pedir un deseo|estrella fugaz|sorteo de navidad|el gordo|loteria de navidad|decimo)\b/, [
    'Tocar madera no cuesta nada. Yo toco madera siempre que alguien dice "esto va a salir bien".',
    'El gordo se compra por ilusión, no por matemáticas. Pero la ilusión también vale.',
    'Las supersticiones son una forma bonita de creer que controlamos algo. Aunque sea el viernes 13.',
    'Un trébol de cuatro hojas es raro de verdad. Si lo encuentras, cógelo y no lo cuentes.'], 'astro'),
  /* ---------- Fiestas y tradiciones ---------- */
  T('navidad', /\b(turron|turrones|polvorones|roscon|roscon de reyes|mazapan|cava navideno|nochebuena|nochevieja|uvas de nochevieja|las uvas|campanadas|belen|arbol de navidad|villancicos|papa noel|reyes magos|carbon|cabalgata|cena de navidad|comida de navidad|cotillon|amigo invisible|amigo secreto)\b/, [
    'En Navidad se come como en ningún otro momento. Turrón, polvorones, marisco... y ganas de repetir.',
    'Las uvas de Nochevieja son un deporte de riesgo. Doce campanadas y un atragantamiento seguro.',
    'El roscón de Reyes, con nata o sin nata, hay debate. Yo, con nata, aunque con respeto.',
    'El amigo invisible es una tradición con trampa: siempre te toca el regalo raro.'], 'fiestas'),
  T('semanasanta', /\b(semana santa|torrijas|procesion|procesiones|cofradia|pascua|monas de pascua|vigilia|tamborrada|fallas|san fermin|feria de abril|carnaval|carnavales|romeria|rocio|san isidro|san juan|hogueras|moros y cristianos|tomatina|oktoberfest|halloween|dia de todos los santos|huesos de santo|buñuelos|castañas)\b/, [
    'Las torrijas en Semana Santa son un clásico. Con miel o con azúcar, pero con pan del día anterior.',
    'Las fiestas populares son el alma de España: cada pueblo tiene la suya y todas son excusa para comer.',
    'En San Juan, hogueras y un deseo. En Carnaval, disfraces y buen humor.',
    'Los buñuelos y los huesos de santo, en otoño, son el sabor de la tradición.'], 'fiestas'),
  /* ---------- Hogar y tareas ---------- */
  T('hogar', /\b(fregar|friega|lavavajillas|lavadora|secadora|tender la ropa|planchar|plancha de ropa|barrer|fregona|aspiradora|limpiar la casa|limpieza|desorden|hacer la cama|colada|bayeta|detergente|suavizante|taladro|destornillador|martillo|chapuza|goteo|fontanero|electricista|manitas|cuarto de bano|retrete|cocina sucia)\b/, [
    'Las tareas de casa no hacen ilusión a nadie, pero con música y buen rollo salen más rápido.',
    'Fregar es la parte menos glamurosa de la cocina. Pero alguien tiene que hacerlo.',
    'La lavadora siempre tiene un calcetín menos al final. Es un misterio de la humanidad.',
    'Un poco de orden cada día evita el gran desastre del domingo.',
    'El manitas de casa merece un aplauso y un vermú. Es ley.'], 'hogar'),
  T('compra', /\b(supermercado|mercadona|lidl|carrefour|aldi|alcampo|eroski|hipercor|el corte ingles|lista de la compra|carro de la compra|carrito|cola de la caja|caja de autoservicio|oferta|ofertas|descuento|rebajas|black friday|cupon|cupones|tienda|tienda de barrio|mercado|mercadillo|el super|hacer la compra|ir a comprar|comprar cosas)\b/, [
    'Ir al súper con hambre es el mayor error. Siempre acabas con la mitad de cosas que no necesitas.',
    'Una lista de la compra bien hecha te ahorra dinero y viajes. Aunque se te olvide algo siempre.',
    'Las rebajas y el Black Friday son pruebas de paciencia y cartera.',
    'El mercado de toda la vida tiene lo que el súper no: trato y producto.'], 'compra'),
  /* ---------- Seguridad online, medio ambiente, matemáticas ---------- */
  T('seguridad_online', /\b(contrasena|contrasenas|password|phishing|estafa|timo|timar|malware|hackeo|hackear|me han hackeado|verificacion en dos pasos|2fa|vpn|antivirus|enlace sospechoso|correo falso|fraude|robo de datos|privacidad|datos personales|cookies|spam|ciberseguridad|cuenta bloqueada)\b/, [
    'Consejo de bot: contraseñas largas y distintas, verificación en dos pasos y desconfía de los enlaces con prisa.',
    'Si te piden datos por correo o mensaje con urgencia, huele a timo. Mejor entrar tú mismo a la web oficial.',
    'Un gestor de contraseñas es la mejor inversión que puedes hacer en seguridad.',
    'La privacidad es de cada uno. Yo no guardo nada, así que ahí estás tranquilo.'], 'online'),
  T('ecologia', /\b(reciclar|reciclo|reciclas|reciclando|reciclaje|contenedor|contenedor amarillo|plastico|plasticos|residuos|sostenible|sostenibilidad|ecologico|ecologia|medio ambiente|cambio climatico|calentamiento global|huella de carbono|energia solar|placas solares|coche electrico|bici electrica|compostaje|desperdicio de comida|cero residuos|km 0|kilometro cero|de temporada|producto local)\b/, [
    'En cocina, aprovechar todo es profesional y también sostenible: huesos para caldo, cortezas para sofritos.',
    'Comprar de temporada y cerca es mejor para el planeta y suele estar más rico.',
    'Reciclar bien es pequeño pero suma. Cada cosa en su contenedor.',
    'Desperdiciar comida es tirar dinero y trabajo. Con un buen tupper se arregla.'], 'eco'),
  T('porcentaje', /(\d+(?:[.,]\d+)?)\s*(?:%|por ciento)\s*de\s*(\d+(?:[.,]\d+)?)/, ['$PCT']),
  T('raiz', /\braiz cuadrada de (\d+)\b/, ['$RAIZ']),
  T('mates_gen', /\b(matematicas|mates|algebra|calculo|ecuacion|derivada|integral|geometria|estadistica|probabilidad|numero primo|numeros primos|fibonacci|tabla de multiplicar|teorema|pitagoras|logaritmo|fracciones|decimales|regla de tres)\b/, [
    'Las mates son como cocinar: si sigues los pasos, sale. Y si no, sale otra cosa.',
    'Una regla de tres para ajustar recetas es la mejor aplicación de las matemáticas en la vida real.',
    'Los números primos son los que no se dejan dividir. Un poco como mi sartén favorita.',
    'La estadística dice que casi todo el mundo se queda corto de sal. Y se pasa con ella luego.'], 'ciencia'),
  /* ---------- Datos que da el usuario sobre sí mismo ---------- */
  T('edad_usuario', /\b(?:tengo|cumplo) (\d{1,2}) (?:anos|años)\b/, [
    'Tienes $1 años, entonces. Buena edad para probar cosas nuevas.',
    '$1 años, anda. Aún queda mucho por cocinar y por jugar.',
    'A los $1 se tiene toda la vida por delante. Y ganas de comer rico.'], 'usuario'),
  T('vivo_en', /\b(?:vivo en) ([a-zñ ]{3,25})$/, [
    'Vivir en $1 debe tener su cosa. ¿Qué es lo que más te gusta de allí?',
    '$1, qué bien. ¿Cuál es el plato típico de por ahí?',
    'Me suena $1. Cuéntame cómo es vivir allí.'], 'usuario'),
  T('soy_de', /\bsoy de ([a-zñ ]{3,25})$/, [
    'Eres de $1, entonces. ¿Qué es lo mejor que tiene tu sitio?',
    '$1, anda. ¿Y qué se come por allí?',
    'De $1, buena tierra. ¿Y qué fiestas tenéis?'], 'usuario'),
  T('me_llamo2', /\b(?:me dicen|mis amigos me llaman|mi apodo es) ([a-zñ ]{2,20})$/, [
    '$1, me gusta. Suena a nombre de colega.',
    'Pues encantado, $1. Dime, ¿qué te cuentas?',
    '$1, vale. Lo apunto en el cuaderno invisible.'], 'usuario'),
  T('estoy_comiendo', /\b(estoy comiendo|estoy cenando|estoy desayunando|estoy cocinando|estoy preparando|estoy haciendo la comida|estoy haciendo la cena|ahora estoy comiendo|me estoy haciendo)\b/, [
    'Qué envidia. Buen provecho. ¿Qué hay en el plato?',
    '¡Que aproveche! Si es casero, mejor aún.',
    'Buen provecho. Mientras cocinas, no se te queme nada, que yo no apago el fuego.'], 'comida'),
  T('con_amigos_ahora', /\b(estoy con mis amigos|estoy con mi familia|estoy con mi novia|estoy con mi novio|estoy en el bar|estoy en la playa|estoy de vacaciones|estoy de viaje|estoy en el trabajo|estoy en clase|estoy en casa|estoy en el sofa|estoy en la cama|estoy en el tren|estoy en el bus|estoy en el coche)\b/, [
    'Qué bien. Disfruta del momento, que yo no me muevo de aquí.',
    'Qué plan. Me lo cuentas luego si quieres.',
    'Pues a aprovechar. Y si te aburres, aquí estoy.'], 'plan')
];
