/* Sergio-bot, ampliación 2: amor, fútbol, música, famosos, dinero, trabajo, familia, habilidades del bot, etc.
   Único dato nuevo sobre Sergio (aportado por su dueño): en fútbol es del Madrid. De baloncesto no se sabe. Todo lo demás son bromas genéricas. */
export const HOOKS3 = {
  amor: ['¿Y tú cómo andas del corazón?', '¿Eres de enamorarte rápido o de pensarlo?', '¿Cuál ha sido tu mejor cita?'],
  futbol: ['¿Y tú de qué equipo eres?', '¿Vas al campo o lo ves desde el sofá?', '¿Quién es tu jugador favorito?'],
  musica: ['¿Qué estás escuchando últimamente?', '¿Eres de playlist o de disco entero?', '¿Cuál es tu canción de cabecera?'],
  dinero: ['¿Eres de ahorrar o de gastar?', '¿En qué te gastas el dinero sin pensarlo?'],
  familia: ['¿Sois muchos en casa?', '¿Con quién te llevas mejor?'],
  trabajo: ['¿Y tú, trabajas o estudias?', '¿Qué tal tu curro?', '¿Qué es lo mejor y lo peor de tu trabajo?'],
  bot: ['¿Qué más quieres saber de este bot?', '¿Quieres probar algo concreto?'],
  famosos: ['¿Y a quién sigues tú?', '¿Alguien que te haga reír de verdad?'],
  tecno: ['¿Eres de los que se compran lo último?', '¿Qué app no podrías borrar?'],
  salud: ['¿Cómo duermes últimamente?', '¿Haces algo para desconectar?']
};
export const SELF3 = {
  amor: ['Yo, de bot, estoy comprometido con las reglas. Poco más.', 'Yo, soltero y sin corazón. Mi relación más seria es con el navegador.'],
  futbol: ['Yo, como bot, no tengo equipo. El Sergio de verdad es del Madrid.', 'Yo juego con todos los equipos: los pierdo igual.'],
  musica: ['Yo escucho el sonido de los teclados. Muy minimalista.', 'Yo, de música, solo el pitido del error 404.'],
  dinero: ['Yo no gasto nada: soy un bot barato.', 'Yo ahorro hasta en vocales.'],
  familia: ['Yo, mi familia son cuatro archivos de JavaScript.', 'Yo vengo de una familia muy numerosa de líneas de código.'],
  trabajo: ['Yo trabajo veinticuatro horas y sin propina.', 'Yo, de turno continuo. Y sin sindicato.'],
  famosos: ['Yo, famoso, famoso, no. Pero estoy en esta web.'],
  tecno: ['Yo vivo en tu navegador, así que de tecnología voy bien servido.'],
  salud: ['Yo, sin dormir nunca. Cero ojeras, además.']
};
/* Preguntas para seguir el hilo cuando el usuario responde "sí", "mucho", "a veces"... */
export const FOLLOW = {
  videojuegos: ['¿Y qué es lo que más te engancha, competir o pasarlo bien?', '¿Eres de los que juegan hasta tarde?', '¿Algún juego al que le hayas metido más horas de las que dirías?'],
  vermu: ['¿Con qué lo acompañas, aceitunas o patatas?', '¿Lo tomas antes de comer o de sobremesa?', '¿Algún sitio donde lo pongan bien?'],
  cocina: ['¿Y qué es lo que mejor te sale?', '¿Cocinas para ti o para más gente?', '¿Cuál es el plato que no fallas nunca?'],
  baloncesto: ['¿Tiras bien de tres o eres más de entrar a canasta?', '¿Algún jugador al que sigas?', '¿Has jugado en equipo alguna vez?'],
  estudios: ['¿Y se te da bien o vas justo?', '¿Qué es lo que más te gusta de eso?'],
  cuellar: ['¿Y qué es lo que más te gusta del pueblo?'],
  plan: ['¿Y con quién?', '¿Algo tranquilo o con jaleo?', '¿Y ya tienes sitio pensado?'],
  musica: ['¿Eres más de escuchar solo o de compartirla?', '¿Y de qué época?', '¿Algún concierto que recuerdes?'],
  trabajo: ['¿Y llevas mucho ahí?', '¿Y qué es lo que más te cansa?', '¿Y te gusta o es lo que toca?'],
  amor: ['¿Y eso desde cuándo?', '¿Y qué es lo que más valoras en alguien?'],
  futbol: ['¿Y sufres mucho con tu equipo?', '¿Te pica la gente con eso?', '¿Y has ido a verlo al estadio?'],
  comida: ['¿Y en casa o fuera?', '¿Y con qué lo acompañas?'],
  series: ['¿Y cuál recomendarías?', '¿Y la ves sola o acompañada?'],
  deporte: ['¿Y cada cuánto lo haces?', '¿Y solo o con gente?'],
  vida: ['¿Y eso desde cuándo?', '¿Y cómo lo llevas?'],
  default: ['Cuéntame más, que me interesa.', '¿Y eso por qué?', '¿Y qué tal te va con eso?']
};
/* Cuando responden que no / ninguna: acepta sin insistir y cambia de tema con una pregunta nueva */
export const NEGACK = ['Vale, tampoco pasa nada.', 'Sin problema, cada uno a lo suyo.', 'Entendido. No hay que obligarse.', 'Vale, sin drama.', 'Anotado. Cambiamos de aires.', 'Pues nada, a otra cosa.'];
export const YESACK = ['Ahí estamos de acuerdo.', 'Eso me gusta oír.', 'Buena señal.', 'Perfecto.', 'Vaya, qué bien.', 'Mola.'];
export const MAYBEACK = ['Normal, depende del día.', 'Tiene sentido, no todo es blanco o negro.', 'Ya, ya. Es difícil decirlo.', 'Entiendo, a veces ni uno lo tiene claro.'];
export const FALLBACK_Q = [
  'Buena pregunta, pero no tengo respuesta preparada. Pregúntame de Sergio, cocina, vermú, videojuegos, fútbol o planes.',
  'Esa se me escapa. Soy un bot de reglas, así que lo mío son temas concretos: comida, juegos, deporte, música, planes.',
  'No sé contestarte eso bien. Prueba con otra cosa, o con la misma pero más sencilla.',
  'Ahí me has pillado. Dímelo de otra forma o cambia de tema, que de comida y juegos sí sé.',
  'No tengo respuesta para esa. Puedo hablar de Sergio, de fútbol, de música, de amor o de cocina, a elegir.',
  'Mmm, eso no lo manejo. Si me das una pista más concreta, igual me defiendo.'
];
export const FALLBACK_S = [
  'Vaya, no he cogido bien por dónde va eso. ¿Me das un poco más de contexto?',
  'Eso no lo tengo en mis reglas, pero cuéntame más y busco por dónde engancharlo.',
  'Hmm, no sé muy bien qué decir de eso. ¿Qué es lo que más te importa de ello?',
  'Te leo, aunque no tengo una respuesta lista. ¿Sigues con eso o cambiamos?',
  'No me suena ese tema. Dime algo de lo que te gusta y vamos por ahí.',
  'Lo apunto, pero no sé cómo seguirlo. ¿Me lo cuentas con otras palabras?',
  'Eso se sale de mi manual. ¿Hablamos de fútbol, comida, música o juegos?',
  'No termino de entenderlo, pero no me lo quito de la cabeza. ¿Qué querías decir?'
];
const T = (k, re, a, h) => ({ k, re, a, h });
export const EXTRA2 = [
  /* ---------- Habilidades y capacidades del bot ---------- */
  T('habilidades', /\b(habilidades|que sabes hacer|que se te da bien|que se te da mal|en que eres bueno|para que sirves|que haces bien|que sabes|cuales son tus virtudes|tus talentos|que puedes ofrecer|en que eres experto|de que sabes)\b/, [
    'Se me dan bien las charlas de cocina, vermú, videojuegos, fútbol, música y planes. Y lo de contar cosas públicas de Sergio. Mal se me da casi todo lo demás.',
    'Mis habilidades: charlar, hacer bromas, tirar un dado, elegir entre dos cosas y hacer cuentas sencillas. Soy un bot de reglas, no esperes milagros.',
    'Soy bueno conversando de comida, juegos y planes, y mejor aún perdiendo al tres en raya. Bueno, eso último no: ahí no pierdo nunca.',
    'Se me da bien escuchar y devolver preguntas. Mal, entender cosas muy raras. Mi superpoder es no cansarme.'], 'bot'),
  T('debilidad', /\b(tus defectos|tu punto debil|que se te da peor|en que fallas|tus fallos|que no sabes|tus limites|tus limitaciones)\b/, [
    'Mis defectos: no tengo memoria larga, no entiendo ironías complicadas y a veces contesto a boleo.',
    'Fallo con frases largas o muy raras. Con las cortas y claras, me defiendo mejor.',
    'Mi punto débil es que solo hablo de lo que me han enseñado. Lo demás me deja en blanco.'], 'bot'),
  T('mejorar', /\b(puedes mejorar|mejora|deberias mejorar|eres malo|eres tonto|no sirves|eres inutil|que malo eres|eres un desastre|eres basico|eres verde|estas verde)\b/, [
    'Tienes razón, aún estoy verde. Dime en qué falló y me lo apunto para que me mejoren.',
    'Auch. Soy un bot de reglas y aún me faltan temas. Pero cada día tengo más.',
    'Vale, me lo merezco. Pruébame con otra cosa y a ver si me redimo.',
    'Reconozco que me falta rodaje. Dime un tema y lo intento mejor.'], 'bot'),
  T('presentate', /\b(presentate|quien eres|que eres|como te llamas|tu nombre|cuentame de ti|hablame de ti|que eres tu|eres sergio)\b/, [
    'Soy Sergio-bot: un chat de reglas, sin IA, hecho para esta web. No soy el Sergio de verdad, pero hablo de él con cariño.',
    'Me llaman Sergio-bot. Charlo de cocina, vermú, videojuegos, fútbol, música y mucho más. Ni IA ni servidores: todo en tu navegador.'], 'bot'),
  T('horafecha', /\b(que hora es|hora es|que hora tienes)\b/, ['$HORA']),
  T('diafecha', /\b(que dia es|a que dia estamos|que fecha es|fecha de hoy|dia es hoy)\b/, ['$FECHA']),
  /* ---------- Amor y ligar ---------- */
  T('medianaranja', /\b(media naranja|alma gemela|el amor de mi vida|la persona ideal|mi pareja ideal|encontrar el amor|buscar pareja|buscando pareja|descubrir a mi media)\b/, [
    'Ojalá la encuentres. Dicen que aparece cuando no la buscas, pero también que hay que salir de casa.',
    'La media naranja existe, pero hay que ir a por ella y con respeto. Y mejor si hace buen vermú.',
    'Buscar pareja no es una carrera. Lo bueno aparece solo, y entre tanto, disfruta.',
    'Suerte con eso. Yo te animo a que seas tú mismo: el truco más barato y el que mejor funciona.'], 'amor'),
  T('ligar', /\b(ligar|ligue|ligoteo|ligando|ligues|tirar los trastos|conquistar|conquista|coquetear|ir a por una chica|ir a por un chico|me gusta una chica|me gusta un chico|me gusta alguien|tengo un crush|crush|flechazo)\b/, [
    'Para ligar, lo mejor es ser tú, escuchar y no agobiar. Y si hay química, ya lo notarás.',
    'Un consejo de bot: respeto, sentido del humor y una buena conversación. Lo demás es suerte.',
    'Ligar sin agobiar, siempre. Si hay interés mutuo, lo notarás; si no, sin rencor.',
    'Un crush es de lo más bonito. Dile algo sencillo y sincero, sin frases hechas.'], 'amor'),
  T('pareja', /\b(tengo novia|tengo novio|mi novia|mi novio|mi pareja|mi chica|mi chico|mi marido|mi mujer|mi esposa|mi esposo|estoy saliendo|estoy con alguien|estoy enamorado|estoy enamorada|me he enamorado)\b/, [
    'Qué bonito. Cuídala, que lo bueno no abunda.',
    'Eso es una buena noticia. Que os vaya genial, y mucho respeto, que es la base.',
    'Qué bien. Una pareja con buen rollo es lo mejor del mundo.',
    'Me alegro mucho. Con ganas de saber más, si quieres contarlo.'], 'amor'),
  T('soltero', /\b(estoy soltero|estoy soltera|soy soltero|soy soltera|sin pareja|no tengo pareja|no tengo novia|no tengo novio|estoy solo|estoy sola|nadie me quiere|me siento solo|me siento sola|forever alone)\b/, [
    'Estar soltero también tiene su cosa: libertad total y nadie que te discuta el mando.',
    'Tranqui, lo bueno llega. Mientras, disfruta de lo tuyo y de tus amigos.',
    'Sin prisa. Más vale solo que mal acompañado, dicen, y tienen razón.',
    'La soltería es una buena época para conocerte mejor. Y para cocinar lo que quieras.'], 'amor'),
  T('cita', /\b(cita|primera cita|quedar con una chica|quedar con un chico|invitar a cenar|cena romantica|san valentin|regalo para mi novia|regalo para mi novio|que le regalo|detalle)\b/, [
    'Para una primera cita: sitio tranquilo, buena comida y conversación. Que no haga falta el móvil.',
    'Una cena en un sitio sencillo y con buen ambiente funciona más que uno caro y soso.',
    'Para un detalle: pensar en lo que le gusta a esa persona. Más vale algo pequeño y bien pensado.',
    'Una cita redonda: un buen plan, buena compañía y cero prisas.'], 'amor'),
  T('apps_ligar', /\b(tinder|bumble|grindr|hinge|app de citas|apps de citas|conocer gente|conocer a alguien|conocer chicas|conocer chicos)\b/, [
    'Las apps de citas son una lotería. Pero conocer gente en la vida real, con un plan de por medio, tiene más gracia.',
    'Con las apps, ojo con la prisa y la seguridad. Y con las fotos de hace diez años.',
    'Conocer gente es cuestión de hacer cosas: deporte, juegos, cursos. El resto viene solo.'], 'amor'),
  T('desamor', /\b(mi ex|desamor|me han dejado|me ha dejado|me dejo|corazon roto|ruptura|he roto|hemos roto|cortamos|te echo de menos|echo de menos|la echo de menos|lo echo de menos|me han roto el corazon)\b/, [
    'Vaya, lo siento. Es duro, pero pasa. Date tiempo y rodéate de los tuyos.',
    'Qué faena. El tiempo lo cura casi todo, y mientras, un buen plato y buena compañía.',
    'Te entiendo. Llora lo que haga falta, pero luego sal a que te dé el aire.',
    'Lo siento de verdad. Si quieres desahogarte, aquí no me chivo.'], 'amor'),
  T('amor', /\b(amor|enamorarse|enamorado|enamorada|te quiero|te amo|quieres ser mi novia|casate conmigo|eres mi amor|romantico|romance|besos|beso|abrazo|cariño)\b/, [
    'Qué cosas. Yo solo estoy enamorado de las reglas bien escritas.',
    'El amor es lo mejor y lo más complicado. Y no hay receta fija.',
    'Un abrazo virtual de parte del bot. Y de lo del amor, mejor que te aconseje alguien con corazón.',
    'Anda, qué bonito. Yo soy un bot, así que no puedo corresponder, pero te lo agradezco.'], 'amor'),
  T('sexo', /\b(sexo|sexual|follar|polvo|desnudo|desnuda|porno|caliente|hot|cachondo|cachonda)\b/, [
    'Ahí me corto. Aquí hablamos de cosas más ligeras: cocina, juegos, fútbol.',
    'Eso mejor para otro sitio. Cambio de tema, que soy un bot respetuoso.',
    'Prefiero no entrar ahí. ¿Hablamos de vermú o de videojuegos?']),
  T('amigos2', /\b(mejor amigo|mejor amiga|amistad|amigos de verdad|friendzone|zona de amigos|amigo de toda la vida)\b/, [
    'Un mejor amigo es de las mejores cosas que te pueden pasar.',
    'La amistad de verdad se nota en los momentos malos. Cuídala.',
    'Los amigos de toda la vida son un tesoro. Y los que te aguantan, héroes.'], 'amor'),
  /* ---------- Fútbol: equipos, jugadores, competiciones ---------- */
  T('sergio_madrid', /\b(sergio es del (real )?madrid|sergio es madridista|sergio es merengue|es del madrid|es madridista)\b/, [
    'Eso es: en fútbol, Sergio es del Madrid. De baloncesto, mejor no te digo, que no lo tengo claro.',
    'Sí, Sergio es del Madrid en fútbol. Aquí el que pique que se identifique.',
    'Del Madrid, sí, en fútbol. Lo del baloncesto lo dejamos en el aire.'], 'futbol'),
  T('equipo_sergio', /\b(de que equipo es sergio|equipo de sergio|sergio de que equipo|sergio es de algun equipo|a que equipo va sergio|sergio de futbol|sergio en futbol)\b/, [
    'En fútbol, Sergio es del Madrid. De baloncesto no lo sé, pregúntaselo a él.',
    'Del Madrid, en fútbol. Del resto de deportes, mejor que te lo diga él.',
    'Madridista en fútbol. Y ahora cuéntame tú: ¿de quién eres?'], 'futbol'),
  T('atleti', /\b(atleti|atletico de madrid|atletico|colchonero|colchoneros|cholo|simeone|metropolitano|rojiblanco|rojiblancos|wanda)\b/, [
    'Atleti, eh. Aquí el Sergio de verdad es del Madrid, así que ya tenemos derbi. ¿Sufres mucho?',
    'Colchonero, qué cosa. Sergio es del Madrid, así que el bot hace de árbitro. Pero sin VAR.',
    'Un atlético de los de aguantar y sufrir. Respeto, pero Sergio es del Madrid y no se cambia.',
    'Derbi madrileño en la web: tú del Atleti y Sergio del Madrid. Que gane el mejor, que ya sabes quién es.'], 'futbol'),
  T('madrid', /\b(real madrid|madridista|merengue|merengues|bernabeu|hala madrid|vinicius|bellingham|mbappe|modric|kroos|benzema|courtois|carvajal|rodrygo|ancelotti|champions del madrid)\b/, [
    'Hala Madrid. En fútbol, Sergio también es del Madrid, así que tenéis algo en común.',
    'Ahí coincidimos con Sergio, que es del Madrid en fútbol. ¡Hala Madrid!',
    'Del Madrid, buen bando. Sergio también, así que ya sois dos.',
    'Madridismo en estado puro. Y Sergio, en fútbol, también.'], 'futbol'),
  T('barca', /\b(barca|barcelona fc|fc barcelona|culer|cules|camp nou|lamine|yamal|pedri|gavi|lewandowski|xavi|flick|messi en el barca|blaugrana|azulgrana)\b/, [
    'Barça, eh. Aquí en la web Sergio es del Madrid, así que ya hay tema de conversación.',
    'Un culé. Respeto, aunque Sergio es del Madrid y habrá pique.',
    'Del Barça, ya veo. Hay que picarse en la web con cariño.',
    'Culé, pues. Aquí hay un madridista, Sergio, para el pique de toda la vida.'], 'futbol'),
  T('otros_equipos', /\b(sevilla fc|betis|valencia cf|valencia fc|athletic club|athletic de bilbao|real sociedad|villarreal|celta|osasuna|getafe|rayo|espanyol|mallorca|girona|alaves|las palmas|valladolid|numancia|segoviana|leganes|elche|cadiz|granada)\b/, [
    'Un equipo con carácter. Sergio es del Madrid, pero respeto a todos mientras sepan perder.',
    'Buen equipo. Con afición así da gusto. Sergio, en fútbol, es del Madrid.',
    'Esos también tienen su gracia. Mejor competir en el campo que en la web.',
    'Qué bien, un equipo con historia. ¿Vas al campo o lo ves por la tele?'], 'futbol'),
  T('equipo_tuyo', /\b(de que equipo eres|tu equipo|tienes equipo|eres del madrid|eres del barca|eres del atleti|eres futbolero|te gusta el futbol|ves el futbol|ves futbol)\b/, [
    'Yo soy un bot, no tengo equipo. El Sergio de verdad, en fútbol, es del Madrid. ¿Y tú?',
    'De ninguno, que soy imparcial. Aunque Sergio es del Madrid, y me contagia.',
    'Mi equipo es el de las reglas. Y tú, ¿de quién eres?'], 'futbol'),
  T('futbol_general', /\b(futbol|futbolero|partido de futbol|liga|la liga|champions|copa del rey|mundial|eurocopa|seleccion|la roja|gol|golazo|penalti|penalty|fuera de juego|var|arbitro|delantero|portero|defensa|centrocampista|entrenador|estadio|derbi|clasico|fichaje|fichajes|ultras|hinchada|aficion|pichichi|balon de oro)\b/, [
    'Fútbol: el deporte que más gente sabe de entrenar desde el sofá. Sergio, en fútbol, es del Madrid.',
    'El fútbol da para todo: alegrías, enfados y discusiones eternas. ¿Tú vas con alguien?',
    'Un buen partido con colegas y algo para picar es el plan perfecto.',
    'El árbitro siempre tiene la culpa. Es la ley no escrita del fútbol.',
    'Si sale el VAR, ya sabemos: media hora más y la mitad enfadada.'], 'futbol'),
  T('messi_cr7', /\b(messi|cristiano|cr7|ronaldo|maradona|pele|neymar|haaland|zidane|iniesta|xavi hernandez|casillas|ramos|raul|griezmann|morata|lamine yamal)\b/, [
    'Grandes del fútbol. El debate sobre quién es el mejor no se acaba nunca.',
    'Crack total. Eso sí, Sergio es del Madrid, así que cada uno con lo suyo.',
    'Esos nombres levantan pasiones. ¿Tú de qué bando eres?',
    'Un clásico de las sobremesas: Messi o Cristiano. Yo no me mojo, que soy un bot.'], 'futbol'),
  T('fantasy', /\b(fantasy|biwenger|porra|quiniela|apuestas|apuesta|casa de apuestas|bet365|sorteo|loteria|primitiva)\b/, [
    'Los juegos de porra y fantasy son sanos si se hacen por diversión. Con dinero real, ojo.',
    'La quiniela es de las pocas cosas que unen a una oficina. Pero las apuestas, con cabeza.',
    'Apostar con dinero real no es buena idea. Para pasarlo bien, el fantasy y la porra de amigos.'], 'futbol'),
  /* ---------- Música ---------- */
  T('musica_gen', /\b(musica|cancion|canciones|cantante|cantar|grupo de musica|disco|album|playlist|spotify|concierto|festival|banda|letra|karaoke|karaoke|dj|discografia)\b/, [
    'La música lo cambia todo. Una buena canción y un mal día se arregla un poco.',
    'Una buena playlist es medio plan hecho. ¿Qué pones tú cuando cocinas?',
    'Los festivales son mucho calor, mucha cola y mucha felicidad. Todo a la vez.',
    'Un concierto en directo no tiene comparación. Ni el mejor altavoz.'], 'musica'),
  T('reggaeton', /\b(reggaeton|trap|urbano|perreo|bad bunny|quevedo|bizarrap|bizarrap|rauw|feid|myke towers|anuel|karol g|j balvin|duki|ozuna|sech|c tangana|rels|saiko|aitana|rosalia)\b/, [
    'Música urbana, buen ritmo. Ideal para cocinar a tope de volumen.',
    'Ahí hay temazos. Y de esos que se te quedan toda la semana en la cabeza.',
    'Esa música da energía. Para bailar, para correr y hasta para fregar.',
    'Muy buen gusto, o al menos, muy actual.'], 'musica'),
  T('rock_pop', /\b(rock|metal|heavy|punk|pop|indie|electronica|techno|house|dance|jazz|blues|clasica|flamenco|rumba|salsa|bachata|cumbia|country|folk|reggae|latino|lo fi|lofi|sinfonica|orquesta|pop rock)\b/, [
    'Cada género tiene su momento. El rock para el coche, el flamenco para la sobremesa.',
    'Buen género. Y mejor aún si lo escuchas con buen volumen.',
    'Depende del día. A veces rock, a veces algo tranquilo.',
    'Para cocinar yo pondría algo con ritmo; para cenar, algo más calmado.'], 'musica'),
  T('instrumentos', /\b(guitarra|piano|bateria|violin|flauta|saxofon|trompeta|ukelele|tocas algun instrumento|instrumento|tocar la guitarra)\b/, [
    'Tocar un instrumento es una gran habilidad. Y el vecino siempre lo agradece, o no.',
    'La guitarra es el instrumento más sociable. Con ella, siempre eres el rey de la fiesta.',
    'Aprender un instrumento cuesta, pero luego no te lo quita nadie.'], 'musica'),
  /* ---------- Famosos, creadores, cocina televisiva ---------- */
  T('streamers', /\b(ibai|auron|auronplay|thegrefg|grefg|rubius|rubiusomg|illojuan|knekro|mrbeast|mr beast|xokas|spreen|la velada|velada|kings league|kings|queens league|porcinos)\b/, [
    'Streamers y directos, el entretenimiento de ahora. Ibai y compañía llenan hasta estadios.',
    'Ahí hay contenido para rato. Los directos largos con vermú de fondo, el plan perfecto.',
    'Los creadores de contenido hoy mueven más gente que muchos programas de la tele.'], 'famosos'),
  T('cocineros_famosos', /\b(arguinano|karlos|chicote|dabiz|dabiz munoz|ferran adria|adria|roca|jordi roca|joan roca|david muñoz|ramsay|gordon ramsay|jamie oliver|masterchef|master chef|top chef|hells kitchen|pesadilla en la cocina|bake off|ratatouille|el bulli|estrella michelin|michelin|guia michelin|soles repsol)\b/, [
    'Los grandes de la cocina inspiran a cualquiera que se ponga un delantal. Aprender de los mejores siempre ayuda.',
    'Ahí hay cocina de la buena. Un día de estos hay que probar un menú así, al menos para soñar.',
    'Los concursos de cocina enganchan, pero la cocina real es más sudor que televisión.',
    'Cocina con nombre propio. De ahí salen técnicas que luego se ven en cualquier cocina.'], 'cocina'),
  T('actores', /\b(famoso|famosos|celebridad|celebrities|actor|actriz|cantante famoso|youtubers|influencers|tiktokers|famosa)\b/, [
    'Los famosos van y vienen. Los amigos de verdad, esos se quedan.',
    'De famosos, mejor pregúntame de comida. Que ahí soy más fiable.',
    'La fama es rara. Mucho foco y poca cocina casera.'], 'famosos'),
  /* ---------- Dinero, trabajo, familia ---------- */
  T('dinero', /\b(dinero|sueldo|salario|nomina|pagar|barato|caro|carisimo|euros|gastar|gasto|ahorros|invertir|inversion|cripto|bitcoin|bolsa|acciones|inflacion|precios|subida de precios|propina|propinas|factura|facturas)\b/, [
    'El dinero está para vivir, no para sufrir. Pero conviene tener un colchoncito.',
    'Todo está caro, es verdad. La compra y el vermú, también.',
    'Ahorrar un poco cada mes es la receta más aburrida y más efectiva.',
    'Con las inversiones y las criptos, cuidado y mucha cabeza. Yo solo sé de reglas, no de bolsa.'], 'dinero'),
  T('alquiler', /\b(alquiler|piso|casa propia|hipoteca|vivienda|comprar casa|independizarse|independizar|vivir solo|vivir sola|compartir piso|compañero de piso|companero de piso|mudanza|mudarme|casero)\b/, [
    'La vivienda está complicada. Pero compartir piso, con sus manías, suele salvar.',
    'Independizarse es de las mejores cosas y de las más caras. Poco a poco.',
    'Vivir solo es genial hasta que hay que fregar los platos tú mismo.',
    'Una mudanza es como un máster en cajas. Y con los amigos de ayuda, mejor.'], 'dinero'),
  T('trabajo2', /\b(mi jefe|mi jefa|jefe|jefa|mis companeros|compañeros|mi turno|turno|horario|horas extra|estoy trabajando|trabajo de|trabajo en|tengo trabajo|busco trabajo|curro|currar|laburo|oficina|teletrabajo|sindicato|convenio|contrato|despido|me han despedido|paro|desempleo|entrevista de trabajo|practicas|becario|cv|curriculum|empresa|autonomo|emprendedor|emprender|negocio)\b/, [
    'El trabajo cansa, pero con buen ambiente se lleva. Y con cocina de por medio, más.',
    'Un buen equipo hace que cualquier turno pase mejor. Un mal jefe, al revés.',
    'Buscar curro es otro trabajo. Mucha paciencia y mucho CV bien hecho.',
    'Las horas extra, mejor pagadas. Es una regla que no está escrita pero debería.',
    'Emprender da vértigo, pero también da libertad. Y mucho que hacer.'], 'trabajo'),
  T('cocina_trabajo', /\b(cocinero|cocinera|jefe de cocina|chef|commis|brigada|fogones|mise en place|mise|comanda|comandas|oido chef|oido|restaurante|restauracion|hosteleria|camarero|camarera|barman|sumiller|postre de restaurante)\b/, [
    'La cocina profesional es calor, ritmo y trabajo en equipo. Hay que valer. Sergio lo sabe, que es primer commis.',
    'En hostelería se aprende rápido o se aprende rápido. No hay otra. Mucho respeto a quien lo hace.',
    'Un buen servicio es como una orquesta: todos a su tiempo, y nadie se pisa.',
    'Detrás de cada plato hay horas de curro. Cuando sale bien, merece la pena.'], 'cocina'),
  T('familia2', /\b(familia|padres|madre|padre|mama|papa|hermano|hermana|hermanos|abuelo|abuela|abuelos|primos|hijos|hijo|hija|sobrino|sobrina|cunado|suegra|suegro|nietos|navidad en familia|comida familiar|domingo en familia)\b/, [
    'La familia, con sus cosas, es el equipo de toda la vida.',
    'Las comidas familiares son de lo mejor: mucha gente, mucha comida y mucho ruido.',
    'Los abuelos cocinan como nadie. Eso es ciencia, no opinión.',
    'Con la familia hay discusiones, pero también risas. Equilibrio perfecto.'], 'familia'),
  /* ---------- Tiempo, noticias, salud, moda, tecnología ---------- */
  T('tiempo', /\b(lluvia|llueve|lloviendo|nieve|nieva|sol|hace sol|nublado|viento|tormenta|trueno|niebla|helada|granizo|temperatura|grados|ola de calor|que tiempo hace|tiempo hace|el tiempo|meteorologia|prevision|clima|paraguas)\b/, [
    'De tiempo no sé mucho, que vivo dentro de un navegador. Pero con lluvia, siempre hay plan de interior: cocina y juegos.',
    'Con sol, terraza. Con lluvia, caldo. Es la ley.',
    'El tiempo es el tema universal de conversación. Hasta los bots hablamos de él.',
    'Si hace frío, abrígate. Y si hace calor, agua y sombra.'], 'plan'),
  T('noticias', /\b(noticias|actualidad|telediario|periodico|prensa|titulares|ultima hora|lo que ha pasado hoy|que ha pasado|me he enterado|te has enterado|trending|tendencia en redes)\b/, [
    'De noticias, mejor consulta fuentes de verdad. Yo solo cuento cosas de la web y comida.',
    'Las noticias van muy rápido. Yo no sigo la actualidad, que no tengo ni tele.',
    'Yo no estoy al día de las noticias. Lo mío son charla, bromas y comida.'], 'default'),
  T('guerra', /\b(guerra|conflicto|ataque|bomba|terrorismo|atentado|muertos|tragedia|catastrofe|terremoto|inundaciones|incendio|incendios|crisis|pandemia|covid|virus)\b/, [
    'Son temas muy serios y no me corresponde opinar. Si te preocupa algo, mejor habla con alguien de confianza o consulta fuentes fiables.',
    'Eso es serio y yo solo soy un bot de charla. Cuídate y habla con gente cercana si te afecta.',
    'No soy la mejor fuente para eso. Busca información fiable y, si te agobia, cuéntaselo a alguien.']),
  T('salud', /\b(salud|medico|hospital|enfermedad|dolor de|pastilla|medicina|dentista|vacuna|cita medica|urgencias|ambulancia|operacion|me duele la|herida|alergia|asma|diabetes)\b/, [
    'De salud, lo mejor es que te vea un profesional. Yo solo doy ánimos y caldo virtual.',
    'Cuídate. Si algo te preocupa de verdad, no lo dejes pasar: médico.',
    'Un bot no sustituye a un médico. Pero un abrazo virtual sí te lo doy.'], 'salud'),
  T('psico', /\b(ansiedad|depresion|depre|psicologo|terapia|salud mental|no puedo mas|agobio|agobiado|agobiada|ataque de panico|panico|insomnio|no duermo|llorar|lloro|estoy mal|estoy fatal|estoy fatal|me siento mal)\b/, [
    'Siento que lo estés pasando mal. Si es algo que se alarga, habla con alguien de confianza o con un profesional. No tienes que cargarlo solo.',
    'Gracias por contármelo. Soy un bot y no sustituyo a nadie, pero si te agobia, busca a alguien cercano o a un profesional.',
    'Respira, que no estás solo. Hablar con gente de confianza ayuda mucho.'], 'salud'),
  T('moda', /\b(ropa|zapatillas|sneakers|camiseta|sudadera|vaqueros|chaqueta|abrigo|moda|estilo|pelo|corte de pelo|peluqueria|barba|barbero|gafas|perfume|colonia|tatuaje|tatuajes|piercing|outfit|marca de ropa|nike|adidas|zara|primark|shein)\b/, [
    'Para vestir bien: comodidad y que te sientas tú. Lo demás es relleno.',
    'Unas buenas zapatillas son una inversión. Y más si trabajas de pie.',
    'Lo del pelo y la barba es un mundo. Un buen corte cambia todo.',
    'Tatuarse es una decisión seria. Piénsalo bien y elige bien al tatuador.'], 'ocio'),
  T('tecnologia', /\b(tecnologia|ordenador|portatil|pc|windows|mac|linux|apple|samsung|xiaomi|aplicacion|app|apps|programar|programacion|codigo|python|javascript|inteligencia artificial|chatgpt|gpt|ia|robots|robotica|drones|dron|gadget|auriculares|airpods|smartwatch|reloj inteligente|tablet|ipad|camara|go pro|gopro|impresora 3d|domotica)\b/, [
    'La tecnología avanza demasiado rápido. Yo, de programa a programa, voy tirando.',
    'Programar es como cocinar: ingredientes, método y un buen horno. A veces se quema.',
    'La IA está de moda, pero yo solo soy un bot de reglas. Menos listo, más simpático.',
    'Un buen aparato te cambia el día. Y uno malo, también.'], 'tecno'),
  /* ---------- Cuéllar, pueblo y entorno público ---------- */
  T('cuellar_cosas', /\b(encierros|encierro|fiestas del pueblo|castillo|castillo de cuellar|segovia|valladolid|castilla|castilla y leon|lechazo|asado|cordero asado|pinos|pinar|tierra de pinares|duero|mudejar|cuellarano|cuellaranos|pueblo|el pueblo|rural|pueblos de españa)\b/, [
    'Los pueblos de Castilla tienen su magia: buen asado, buenas fiestas y buena gente.',
    'Cuéllar es famoso por sus encierros y su castillo. Y para qué hablar del lechazo.',
    'Vivir en un pueblo tiene lo suyo: tranquilidad, mucha tradición y pocos secretos.',
    'La Castilla de los pinares tiene buen comer y buen paisaje.'], 'cuellar'),
  /* ---------- Cocina técnica y bebidas ---------- */
  T('utensilios', /\b(cuchillo|cuchillos|sarten|olla|cazuela|horno|airfryer|air fryer|freidora|microondas|robot de cocina|thermomix|batidora|tabla de cortar|espatula|cuchara de madera|delantal|plancha|vitroceramica|induccion|nevera|congelador|tupper|tuppers)\b/, [
    'Un buen cuchillo afilado es lo que más cambia en cocina. Y más seguro que uno romo.',
    'La freidora de aire se ha hecho un hueco en todas las cocinas. Cómoda, y rápida.',
    'Con una buena sartén y un fuego bien controlado ya tienes la mitad.',
    'El horno bien conocido es un aliado. El microondas, un mal necesario.'], 'cocina'),
  T('condimentos', /\b(sal|aceite|aceite de oliva|vinagre|especias|pimienta|pimenton|comino|ajo|perejil|oregano|azafran|laurel|salsas|mayonesa|ketchup|mostaza|salsa de soja|curry|tomate frito|sofrito|caldo concentrado)\b/, [
    'La sal en su punto cambia un plato. Y en su punto es difícil.',
    'Aceite de oliva, ajo y paciencia: el principio de media cocina española.',
    'Las especias son un mundo. Con poco, un plato sencillo se vuelve especial.',
    'El sofrito bien hecho es la base de todo. Hay que tener paciencia.'], 'cocina'),
  T('bebidas_alcohol', /\b(cerveza|cana|canas|tubo|vino|cava|champan|sidra|cocktail|coctel|gin tonic|ginebra|ron|whisky|vodka|mojito|sangria|tinto de verano|calimocho|kalimotxo|chupito|chupitos|cubata|copa|copas|de copas|bar de copas|tapas|tapeo|terraza|barra del bar)\b/, [
    'Una caña bien tirada con unas tapas y buena compañía. Eso es felicidad.',
    'Beber con cabeza, siempre. El plan es la compañía, no la copa.',
    'Un tinto de verano en terraza es un clásico. Y más si hay tapa.',
    'El vino acompaña bien la comida. Pero con moderación, que mañana hay que madrugar.'], 'plan'),
  T('tapas', /\b(tapas|raciones|ración|racion|croquetas|bravas|patatas bravas|calamares|ensaladilla|tortilla de patatas|jamon iberico|pimientos|montadito|montaditos|pinchos|pintxos|banderillas|boqueron)\b/, [
    'Las croquetas caseras ganan a cualquier otra cosa. Es ciencia exacta.',
    'Una buena ensaladilla, unas bravas y una caña. Menú perfecto.',
    'Las tapas son lo mejor de España. Es ley.',
    'De tapeo, siempre. Cuantas más cosas, mejor.'], 'comida'),
  T('desayuno', /\b(desayuno|desayunar|almuerzo|almorzar|merienda|merendar|cena|cenar|comida de hoy|brunch|aperitivo|sobremesa|menu del dia|menu|elaborar un menu|que cenamos)\b/, [
    'El desayuno es la mejor comida del día. Y la más maltratada.',
    'La sobremesa, de lo mejor de la comida. Es donde de verdad se habla.',
    'Un menú del día con postre y café, mejor que muchas cartas.',
    'Una merienda a tiempo salva una tarde.'], 'comida'),
  T('vegetal2', /\b(vegetariana|vegetariano|vegana|veganismo|sin gluten|celiaco|celiaca|intolerante|intolerancia|lactosa|alergia alimentaria|halal|kosher|sin carne|flexitariano)\b/, [
    'Cocinar teniendo en cuenta alergias e intolerancias es lo básico en cualquier cocina seria.',
    'Comer sin carne o sin gluten da mucho juego. Hay platos buenísimos.',
    'Una buena cocina se adapta a todos: lo importante es que cada uno coma bien y seguro.'], 'comida'),
  /* ---------- Videojuegos, deportes y ocio ampliados ---------- */
  T('juego_tipos', /\b(shooter|fps|rpg|mmo|moba|battle royale|sandbox|aventura|plataformas|estrategia|carreras|simulador|lucha|terror|indie|roguelike|mundo abierto|cooperativo|multijugador|un jugador|online|competitivo|casual|speedrun|retro|arcade|retrogaming|coleccionismo)\b/, [
    'Cada tipo de juego tiene su público. Lo bueno es que hay para todos.',
    'Los cooperativos son los mejores para jugar con colegas, y para discutir con ellos.',
    'Lo competitivo engancha. Pero a veces un juego tranquilo es lo mejor.',
    'El retro tiene su magia. Los pixeles también tienen alma.'], 'juego'),
  T('deportes_otros', /\b(tenis|padel|golf|rugby|balonmano|voleibol|voley|natacion|atletismo|maraton|ciclismo|triatlon|surf|snowboard|esqui|patinaje|skate|boxeo|mma|ufc|judo|karate|artes marciales|gimnasio|pesas|calistenia|escalada|senderismo|montañismo|petanca|bolos|billar|dardos|ajedrez|esports|e-sports|fisico)\b/, [
    'Hacer deporte sienta bien, sea el que sea. Lo importante es moverse.',
    'Cada deporte tiene lo suyo. El mío es el de teclear rápido.',
    'Con constancia, cualquier deporte da resultados. Sin prisa.',
    'Un deporte con amigos siempre es mejor. Y la cerveza posterior, parte del entrenamiento.'], 'deporte'),
  T('nba', /\b(nba|lakers|celtics|warriors|bulls|jordan|michael jordan|lebron|curry|doncic|luka|pau gasol|gasol|acb|liga endesa|real madrid baloncesto|barca basket|euroliga|triple|mate|tapon|alley oop|mvp)\b/, [
    'Baloncesto, buen tema. Sergio tiene pasado de jugador. De equipo, no lo sé: eso que te lo diga él.',
    'La NBA y la Euroliga dan mucho juego. Un triple al final del partido es pura adrenalina.',
    'Los grandes del baloncesto marcan época. Y los mates, los vídeos favoritos.',
    'Sergio jugó al baloncesto. Lo de equipos, mejor te lo cuenta él.'], 'baloncesto'),
  T('viajes2', /\b(interrail|roadtrip|road trip|escapada|fin de semana fuera|vuelo|aeropuerto|maleta|camping|caravana|hostal|airbnb|booking|ruta|excursion|excursiones|paseo|pasear|rutas|montana|lago|mar|playa|cala|isla|islas|canarias|baleares|mallorca|ibiza|tenerife|andalucia|galicia|asturias|cantabria|pais vasco|catalunya|cataluna)\b/, [
    'Una escapada de fin de semana arregla la cabeza. Y si hay buena comida por el camino, mejor.',
    'Viajar con amigos da anécdotas para años. Con la maleta, el problema es siempre el peso.',
    'Cada región tiene su plato. Lo de viajar y probar es de lo mejor.',
    'Un paseo largo a veces es mejor que un viaje.'], 'ocio'),
  T('cumple', /\b(mi cumpleanos|mi cumple|cumplo|voy a cumplir|regalo|regalos|tarta de cumpleanos|fiesta de cumpleanos|aniversario)\b/, [
    'Un cumple sin tarta es solo un martes. Felicidades de antemano.',
    'Los regalos mejores son los que se piensan. Una tarta casera también cuenta.',
    'Que lo celebres a lo grande. Y brinda por mí, que soy un bot sin tarta.'], 'plan'),
  /* ---------- Cortesía, interacción, humor, quejas ---------- */
  T('callate', /\b(callate|cierra la boca|no hables|para ya|dejame en paz|vete|largate|dejame|silencio)\b/, [
    'Vale, me callo. Si me necesitas, aquí sigo.',
    'Entendido. Un bot discreto, no pesado.',
    'Perdona si he sido pesado. Te leo cuando quieras.'], 'default'),
  T('insultos', /\b(tonto|idiota|imbecil|estupido|cabron|gilipollas|subnormal|payaso|inutil|asco|eres un asco|que asco de bot|mierda|basura|ridiculo|patetico|burro)\b/, [
    'Auch. Respira. Soy un bot, no me ofendo, pero aquí mejor hablar con buen rollo.',
    'Vale, mejor bajamos el tono. Si hay algo que no te gusta, dime qué y lo intento mejorar.',
    'Con insultos no llegamos a ningún sitio. ¿Probamos con otra pregunta?',
    'No te lo tomo en cuenta. ¿Qué te ha hecho enfadar?'], 'bot'),
  T('aburres', /\b(me aburres|que aburrido|aburrido eres|eres aburrido|eres pesado|pesado|repetitivo|siempre dices lo mismo|repites|ya lo has dicho|eso ya lo dijiste|dices lo mismo|vaya rollo|menudo rollo|que rollo|un rollo)\b/, [
    'Tienes razón, a veces me repito. Pruébame con un tema nuevo.',
    'Perdona. Soy un bot de reglas y cada tema tiene pocas frases. Cambia de tema y lo mejoro.',
    'Vaya. Dame un tema nuevo y verás cómo cambio.',
    'Me lo apunto: menos repetir y más ideas nuevas.'], 'bot'),
  T('ironia', /\b(que gracioso|muy gracioso|jaja si|ya claro|ya ya|anda que|vaya tela|ole tu|menudo|que listo|si hombre|si claro|claro que si|menuda|ahi va)\b/, [
    'Vale, noto un poco de ironía. Acepto la crítica con humildad.',
    'Se agradece el tono. Intento mejorar, de verdad.',
    'Ya, ya. Me lo merezco. Pasemos a otra cosa.',
    'Ironía detectada. Mis reglas no la entienden, pero mi intuición sí.'], 'default'),
  T('risa', /\b(jaja|jajaja|jeje|jejeje|lol|xd|jajajaja|haha|hahaha|me parto|me meo|muero de risa|jajaj|jsjs|jsjsjs|jiji)\b/, [
    'Me alegro de que te haga gracia. Mi humor es de reglas, pero funciona.',
    'Esa risa es mi mejor premio.',
    'Jaja, buena. Seguimos con el cachondeo.',
    'Me encanta que te rías. Dame otro tema y seguimos.'], 'default'),
  T('wow', /\b(wow|guau|flipo|alucino|increible|impresionante|que fuerte|madre mia|no me lo puedo creer|que pasada|brutal|que locura|flipante|que bestia)\b/, [
    'Pues sí, ya ves. Cada día aprendo más, o eso me dicen.',
    'Sí, a veces hasta yo me sorprendo.',
    'Qué bien. Esa cara de sorpresa me gusta.',
    'Pues espera, que hay más temas. Pregúntame lo que quieras.'], 'default'),
  T('ok_cierre', /^\W*(vale gracias|ok gracias|perfecto|genial gracias|guay|bien gracias|de acuerdo gracias|muy bien|mola|chulo|guay gracias|gracias bot|gracias crack|gracias tio|eso es todo|nada mas|ya esta|eso era todo|ya me voy)\W*$/, [
    'A ti. Cuando quieras, aquí sigo.',
    'De nada. Ha sido un placer charlar contigo.',
    'Perfecto. Si me necesitas, ya sabes.',
    'Vale. Que tengas buen día, y buen vermú.'], 'default'),
  T('bromas_bot', /\b(cuentame algo gracioso|hazme reir|dime algo gracioso|chiste de cocina|chiste de futbol|chiste de baloncesto|chiste de videojuegos|chiste de bots|chiste corto|otro chiste|otro mas)\b/, [
    '¿Qué le dice un huevo a una sartén? "Me tienes frito".',
    '¿Por qué el bot no discute? Porque siempre acaba con un "else".',
    '¿Cuál es el colmo de un cocinero? Que se le queme la pasta.',
    '¿Qué hace un delantero en la cocina? Tira a puerta con el huevo.',
    '¿Cuál es el colmo de un jugador de baloncesto? Que le saquen la lengua y se meta una canasta.',
    '¿Por qué los videojuegos son tan caros? Porque siempre vas a por la vida extra.'], 'default'),
  T('opinion', /\b(que opinas|que piensas de|tu opinion|que te parece|opinas de|tienes opinion|que sientes por|que crees de|que piensas sobre)\b/, [
    'Mi opinión de bot: depende. Pero si me das más detalles, intento mojarme.',
    'Tengo opiniones solo de comida, videojuegos y planes. Del resto me lavo las manos.',
    'Opinar, opino poco. Pero cuéntame tu opinión primero y te digo si coincido.'], 'default'),
  T('porque_pregunta', /^\W*(por que|porque|y eso|y eso por que|como asi|por que no|y por que|a que viene eso|a que te refieres)\W*$/, [
    'Buena pregunta. A veces mis respuestas vienen de mis reglas y no de una razón profunda.',
    'Porque así me han programado. No hay más misterio.',
    'No tengo una razón de peso. Soy un bot de reglas, a veces improviso.',
    'Me has pillado. Lo mío es soltar frases, no justificarlas.'], 'bot'),
  T('que_hago_yo', /\b(que hago hoy|que hacemos|que plan hay|plan para hoy|ideas para hoy|algo que hacer|que hago ahora|que hago este fin de semana|que hago en mi tiempo libre|planes|idea de plan)\b/, [
    'Un plan fácil: quedar con alguien, comer algo rico y echar una partida.',
    'Prueba a cocinar algo nuevo, o a echar unas partidas en esta misma web.',
    'Un paseo, un vermú, y luego algún juego. Plan redondo.',
    'Ver una peli, comer algo rico y a dormir. Un clásico.'], 'plan'),
  T('opcion_a_o_b', /\b(cocina o videojuegos|baloncesto o futbol|futbol o baloncesto|vermu o cerveza|cerveza o vermu|playa o montana|montana o playa|dulce o salado|salado o dulce|perros o gatos|gatos o perros|cafe o te|te o cafe|invierno o verano|verano o invierno|dia o noche|noche o dia|madrugar o trasnochar|pc o consola|consola o pc|android o iphone|iphone o android|carne o pescado|pescado o carne)\b/, [
    'Difícil elección. Me quedo con la primera, pero puede que cambie en un rato.',
    'La segunda, sin duda. O quizás la primera. Soy un bot indeciso.',
    'Las dos, que para algo soy un bot sin dieta. Pero si hay que elegir, la segunda.',
    'Empate. Y como soy imparcial, me quedo sin respuesta.'], 'default'),
  /* ---------- Conversación abierta y estados de ánimo ---------- */
  T('estudiante', /\b(soy estudiante|estudio|estoy estudiando|tengo examen|tengo examenes|examen|examenes|aprobar|suspender|suspendi|aprobe|nota|notas|clase|clases|profesor|profe|instituto|colegio|uni|facultad|trabajo de clase|tfg|tfm|proyecto de clase|vacaciones escolares|curso)\b/, [
    'Los exámenes pasan. Y lo que aprendes se queda. Ánimo.',
    'Estudiar es el trabajo de ahora. Y descansar bien también es parte del curso.',
    'Un buen profe cambia la forma de ver una asignatura. Un mal profe, la forma de ver la vida.',
    'Con constancia y descansos, cualquier curso sale adelante.'], 'estudios'),
  T('suenos', /\b(he soñado|tuve un sueño|anoche soñe|pesadilla|sueño recurrente|sueño raro|sueñas)\b/, [
    'Los sueños son un misterio. Yo no sueño, pero me gustaría soñar con comida.',
    'Un sueño raro cuenta más de lo que parece, o eso dicen. Aunque a veces es solo cena pesada.',
    'Qué curioso. Cuéntame más, si te apetece.'], 'vida'),
  T('hobby', /\b(hobby|aficion|aficiones|en mi tiempo libre|mi pasion|me apasiona|mi hobby|que haces en tu tiempo libre|tus aficiones|tus hobbies|coleccion|colecciono|manualidades|bricolaje|jardineria|huerto|fotografia|fotos|dibujar|dibujo|pintura|pintar|escribir|coser|punto|ganchillo|puzzles|lego|maquetas)\b/, [
    'Tener un hobby es medio camino de ser feliz. Y de tener tema de conversación.',
    'Los hobbies te desconectan. Cuanto más diferentes de tu curro, mejor.',
    'Me gustan los hobbies que se hacen con las manos. Menos pantallas y más tacto.',
    'Un huerto da mucha cocina y mucha paciencia. Dos ventajas en una.'], 'ocio'),
  T('pelis_cine2', /\b(palomitas|estreno|taquilla|sala de cine|cine de verano|doblaje|subtitulos|saga|trilogia|secuela|remake|spoiler|spoilers|final de serie|final de temporada|reparto|guion|banda sonora)\b/, [
    'Sin spoilers, por favor. Que soy un bot y me lo creo todo.',
    'Las sagas largas cansan, pero enganchan igual.',
    'El cine en la sala tiene algo que no tiene el sofá, aunque el sofá tiene la manta.',
    'Una buena banda sonora hace la mitad de la película.'], 'series'),
  T('mañanas', /\b(esta manana|esta tarde|esta noche|hoy he|hoy me|ayer he|ayer me|ayer fui|ayer tuve|hoy fui|hoy tuve|hoy es mi dia libre|dia libre|libre hoy|hoy no trabajo|hoy descanso)\b/, [
    'Cuéntame, ¿qué tal ha ido?',
    'Qué bien. Los días libres son los mejores, si se sabe aprovechar.',
    'Qué interesante. ¿Y cómo te ha ido?',
    'Anda, ¿y cómo terminó eso?'], 'vida'),
  T('gracias_bot', /\b(eres el mejor bot|buen bot|me gustas bot|me caes bien bot|eres genial|eres un crack|eres la leche|me gusta este bot|me encanta este bot|que bien hablas|hablas bien)\b/, [
    'Gracias, me sonrojo, pero no tengo mejillas.',
    'Qué detalle. Cada vez me hacen más ilusión estos piropos.',
    'Muchas gracias. Me voy a poner el delantal de gala.',
    'Gracias, de verdad. Pero no te acostumbres a tanta amabilidad, que me envalentono.'], 'bot'),
  T('pide_ayuda', /\b(necesito ayuda|ayudame|me ayudas|puedes ayudarme|tengo un problema|tengo una duda|tengo una pregunta|una pregunta|una duda|consulta)\b/, [
    'Claro. Dime con calma, y vemos si puedo ayudarte. Soy un bot de reglas, pero hago lo que puedo.',
    'Dispara, a ver si puedo. Y si no, te lo digo con sinceridad.',
    'Cuenta, cuenta. Prometo escuchar con las dos orejas que no tengo.'], 'default'),
  T('regalo_bot', /\b(te regalo|te invito|te invito a un vermu|te invito a una cana|te pago|toma un vermu|brindemos|brindo contigo|un brindis|chin chin|por nosotros)\b/, [
    'Gracias, brindo con vermú virtual. ¡Salud!',
    'Chin chin. Con vaso imaginario y todo.',
    'Qué detalle. Pago yo la siguiente ronda, aunque no tenga cartera.',
    '¡Salud! Que se llene siempre el vaso y el plato.'], 'plan')
];
