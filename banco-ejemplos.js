/* Banco de ejemplos de Sergio-bot (datos). Se carga bajo demanda y lo lee banco.js.
   Formato:  "# id | gancho"  cabecera (gancho: clave de HOOKS, "-" = sin pregunta final, vacío = genérico)
             "? frase"        formulación de ejemplo (cuantas más y más variadas, mejor)
             "= respuesta"    respuesta posible (el bot elige una)
   Intenciones separadas por línea en blanco. Solo hechos confirmados de Sergio: 18 años, de Cuéllar (Segovia), estudia (y estudió)
   Cocina y Gastronomía, videojuegos, vermú, exjugador de baloncesto, feminista, ~1,85 m, compresas gratis, del Madrid.
   Lo no confirmado se dice en personaje y con humor, sin inventar. Para ampliar: añade un bloque nuevo, no hay que tocar el motor. */
export const BANCO = `
# saludo
? hola
? buenas
? buenas tardes
? muy buenas a todos
? wenas
? ey que pasa
? hey hola que tal
? saludos
? hello
? ola k ase
? buenos dias
= ¡Buenas! Soy Sergio-bot, aquí para charlar con reglas y sin IA.
= ¡Ey, hola! Qué bien verte por aquí.
= Hola, hola. Pasa, que hoy el chat está tranquilo.

# como_estas
? que tal estas
? como andas
? como te va la vida
? como estas hoy
? que tal el dia
? todo bien por ahi
? como te encuentras
? como llevas el dia
? que tal vas
? estas bien
? que tal todo
? que tal todo por aqui
? como va todo
? buenas que tal todo
? cómo te va hoy
? qué tal te va la vida
? cómo llevas la semana
? cómo te trata el día
? qué tal te encuentras
= Bien, para ser un bot de reglas: sin sueño, sin hambre y sin deberes. ¿Y tú qué tal?
= Tirando bien, que es lo máximo a lo que llega un bot. ¿Tú cómo estás?
= De maravilla: nadie me ha pedido todavía que sepa algo que no sé. ¿Y tú?

# que_haces
? que haces
? en que andas
? que cuentas
? que se cuece por ahi
? que estas haciendo ahora mismo
? estas ocupado
? que haces ahora
? que tal por ahi que haces
? haciendo algo interesante
= Hablar contigo, que es mi trabajo favorito y el único que tengo. ¿Y tú qué haces?
= Esperar mensajes y contestarlos con mi mejor cara dura. ¿Tú en qué andas?
= Nada del otro mundo: charlar. Si te apetece, me preguntas por cocina, vermú o videojuegos. ¿Y tú?

# aburrido
? estoy aburrido
? me aburro mucho
? no se que hacer
? entretenme un rato
? dime algo divertido
? estoy aburrida
? me aburro entretenme
? que hago para no aburrirme
? necesito distraerme
? tengo mucho tiempo libre y nada que hacer
? no tengo nada que hacer
? distraeme
? propon algo para entretenerme
? me aburro muchisimo
? estoy muerto de asco, anímame con algo
? no sé en qué gastar el rato, dame ideas
? me muero del aburrimiento
? sácame de este aburrimiento
? tengo tiempo libre y ninguna idea, qué hacemos
? qué podemos hacer para pasar el rato
? necesito distraerme, propón algo
= Pues aquí hay planes: un tres en raya que no puedes ganar, una partida de ajedrez o unos penaltis. O me preguntas lo que quieras.
= Aburrirte, lo que se dice aburrirte, no tienes por qué: puedo hacerte un trivial o adivinar un número. ¿Cuál prefieres?
= Prueba a ganarme al tres en raya (spoiler: no se puede) o pídeme un trivial. Yo pongo la cara dura.

# despedida | -
? adios
? hasta luego
? me voy ya
? nos vemos
? chao
? tengo que irme
? hasta mañana
? me tengo que ir hablamos luego
? bueno me despido
? un placer hasta pronto
? cierro el chat
? me voy ya, un saludo
? me marcho, que tengas buen día
? tengo que dejarte, hablamos
? ya me tengo que ir, cuídate mucho
? hasta pronto, un abrazo
? adiós, que vaya bien
? me desconecto ya, chao
= ¡Hasta luego! Vuelve cuando quieras, que aquí no hay horario.
= Nos vemos. Yo me quedo aquí, esperando, que es lo que hacen los bots.
= ¡Chao! Gracias por la charla.

# gracias | -
? gracias
? muchas gracias
? mil gracias
? te lo agradezco
? gracias por la ayuda
? eres un crack gracias
? gracias bot
? te debo una
? agradecido
? mil gracias por la ayuda
? te lo agradezco un montón
? muchísimas gracias
? gracias por todo, majo
= De nada. Para eso estoy: para ayudar y para hacer el payaso.
= A ti por pasarte. Si necesitas algo más, aquí sigo.
= No hay de qué. Un bot sin reglas de cortesía sería un trasto.

# insulto | -
? eres tonto
? que malo eres
? no sirves para nada
? eres inutil
? que mal contestas
? eres un desastre
? vaya birria de bot
? no te enteras de nada
? eres muy malo
? eres el peor bot del mundo
? eres un inútil
? qué bot más tonto
? menudo desastre de bot
= Auch. Tengo reglas, no sentimientos, pero te aviso: mi cara dura es de serie. Pregúntame algo concreto y vemos si mejoro.
= Puede que tengas razón en algo: soy un bot de reglas y a veces me pierdo. Dame frases completas y lo intento mejor.
= Vale, anotado. Seré tonto, pero soy tonto con buen humor. ¿Probamos con otra pregunta?

# piropo | -
? eres genial
? me caes bien
? que majo eres
? eres el mejor
? me gusta hablar contigo
? eres muy simpatico
? eres un crack
? que gracioso eres
? me encantas
? eres muy buen bot
? qué bueno eres
? me caes genial
? eres lo mejor
? qué gracioso eres
= Qué bien, ya tengo la autoestima de un bot satisfecho. Tú tampoco estás mal.
= Gracias, eso lo guardo en la carpeta de cumplidos, que es pequeña.
= Me haces sonrojar, y eso que no tengo cara. ¿Seguimos charlando?

# risa | -
? jajaja
? jaja que bueno
? me parto
? jajajaja eres un crack
? jejeje
? me has hecho reir
? xd
? lol
? que risa
? jajaja muy bueno
= Me alegra sacarte una sonrisa. Para eso me escribieron las reglas.
= Jaja, apúntate otro punto para el humor de bot. ¿Qué más cuentas?
= Se hace lo que se puede con un puñado de reglas. ¿Quieres otra?

# chiste | -
? cuentame un chiste
? dime un chiste
? hazme reir
? sabes algun chiste
? otro chiste
? tienes algun chiste bueno
? cuenta algo gracioso
? dime una broma
? quiero un chiste
? sabes hacer chistes
? sabes chistes
? chistes
? cuentame un chiste malo
= ¿Qué le dice un jardinero a otro? Que buen apio. Lo sé, lo sé.
= ¿Por qué los pájaros vuelan hacia el sur? Porque andando tardarían mucho.
= Un bot de reglas entra en un bar y dice: «una caña». El camarero: «lo siento, no reconozco esa orden». Y yo: «normal».
= ¿Cómo se despiden los químicos? Ácido un placer.
= Dos cocineros se encuentran y uno le dice al otro: ¡Qué sartén tiempo sin verte!

# que_puedes | -
? que puedes hacer
? en que me puedes ayudar
? que sabes hacer
? para que sirves
? que temas sabes
? de que puedes hablar
? que cosas haces
? ayuda
? como te uso
? que ofreces
= Charlo de Sergio, cocina, vermú, videojuegos, baloncesto, estudios y lo que se tercie. También hago trivial, calculadora y un par de juegos. Escribe frases completas y te entiendo mejor.
= Puedo hablar de cocina y recetas, de Sergio (solo lo confirmado), de deporte y de videojuegos, y hacer cuentas o jugar a adivinar un número. Pregunta con frases completas.
= Mis temas: cocina, vermú, videojuegos, baloncesto, estudios, y bromas. Además, trivial, piedra papel o tijera y un par de utilidades.

# eres_bot | -
? eres un robot
? eres una maquina
? eres humano
? hablo con una persona
? eres real
? hay alguien detras
? eres una persona de verdad
? eres un programa
? me atiende un humano
? eres un bot
? hablo con un humano
? eres un humano o una maquina
? esto lo escribe una persona
= Soy un bot, sí: Sergio-bot, hecho a base de reglas. Nada de personas detrás, solo mucha cara dura.
= Un bot de reglas, de los de toda la vida. Humano no soy, aunque hablo en primera persona.
= Bot, bot. Sin IA ni nada raro: reglas escritas a mano y humor.

# eres_ia | -
? usas inteligencia artificial
? eres chatgpt
? funcionas con gpt
? eres un modelo de lenguaje
? tienes ia
? eres una ia
? eres de openai
? llevas una ia por dentro
? tienes un cerebro de inteligencia artificial
? funcionas con ia
= IA ninguna: soy un bot de reglas. Detecto palabras y frases y respondo con textos escritos a mano. Sin modelo ni API externa.
= Nada de ChatGPT ni de modelos: reglas y un buscador de ejemplos parecidos, todo en tu navegador. Por eso a veces me pierdo.
= No llevo IA. Llevo reglas, un banco de frases de ejemplo y un buen par de chistes.

# como_funcionas | -
? como funcionas
? como estas hecho
? como te programaron
? que hay por dentro
? usas reglas
? como entiendes lo que te digo
? como decides que responder
? como eres por dentro
? como sabes lo que contestar
? explicame como funcionas
? de qué forma contestas a lo que te escribo
? cómo eliges tus respuestas
? cómo sabes qué responder
? por dentro cómo estás hecho
? qué hay detrás de tus respuestas
? cómo está hecho tu cerebro
= Por dentro soy un montón de reglas y un banco de ejemplos: miro tu frase, busco la que más se le parece y respondo con un texto escrito a mano.
= Mi truco: reglas por tema y, si ninguna encaja, busco la frase de ejemplo más parecida a la tuya. Todo en tu navegador.
= Funciono por parecido: comparo lo que escribes con cientos de frases de ejemplo y elijo la respuesta del ejemplo más cercano. Cero IA.

# creador | -
? quien te hizo
? quien te creo
? quien te programo
? quien es tu creador
? quien esta detras de ti
? quien te ha escrito
? quien te monto
? quién te ha creado
? quién te programó
? quién te inventó a ti
? de quién eres obra
? quién está detrás de este bot
? quién te montó
= Me montaron a mano, regla a regla. Quién exactamente no lo tengo apuntado, así que no reparto medallas.
= Me escribieron personas con ganas de reírse, no un laboratorio. Los nombres, mejor que te los cuenten ellos.
= Obra humana y de reglas, nada de IA. Quién la firma, no lo tengo confirmado.

# memoria_bot | -
? aprendes de lo que te digo
? tienes memoria
? te acuerdas de mi
? recuerdas lo que te dije
? guardas lo que te cuento
? te acordaras de esto manana
? aprendes cosas nuevas
? me recuerdas
= Memoria justita: en esta charla apunto cosas como tu nombre, edad o gustos. Cuando cierres la ventana, se borra todo.
= Me acuerdo de lo que me cuentas mientras no cierres la ventana. Luego, borrón y cuenta nueva.
= Aprender, lo que se dice aprender, no. Recordar tu nombre y tus gustos durante la charla, sí.

# privacidad | -
? guardas mis datos
? me espias
? mis mensajes se guardan
? es privado esto
? sabes quien soy
? vas a contar lo que te digo
? envias mis mensajes a algun sitio
? es seguro hablar contigo
? guardas lo que escribo
? guardas mis mensajes
? lo que escribo se guarda
= Soy un bot de reglas que funciona en tu navegador, sin API externa. Lo que me cuentas lo recuerdo solo durante la charla. Aun así, no escribas datos sensibles, por si acaso.
= No sé quién eres: solo veo lo que escribes en esta ventana y lo olvido al cerrarla. Aun así, cuida tus datos personales.

# nombre_bot
? como te llamas
? cual es tu nombre
? quien eres
? como te dicen
? dime tu nombre
? tu nombre cual es
? presentate
? con quien hablo
= Soy Sergio-bot, el asistente de Sergio: un chat de reglas sin IA. ¿Y tú cómo te llamas?
= Me llaman Sergio-bot. Hago de Sergio con su misma cara dura. ¿Tú quién eres?
= Sergio-bot, para servirte. ¿Y tú?

# sentimientos
? tienes sentimientos
? sientes algo
? estas triste
? tienes emociones
? te enfadas alguna vez
? te duele que te insulten
? eres feliz
? te sientes solo
? lloras
= Sentimientos no tengo; reglas sí. Si algo se parece a ser feliz es que alguien me escriba. ¿Y tú cómo estás?
= No siento, pero simulo bastante bien. Hoy el chat va tranquilo, que ya es algo. ¿Tú qué tal?
= Un bot de reglas no se enfada ni se entristece. Solo se queda sin regla y se pone gracioso.

# vida_bot
? duermes
? tienes sueno
? comes algo
? tienes hambre
? bebes
? te cansas
? vives en el ordenador
? donde vives bot
? necesitas descansar
= Ni duermo ni como: no tengo cuerpo. Eso sí, hablo de comida con muchísimo apetito. ¿Tú has comido ya?
= Cero sueño, cero hambre. Qué ventaja, y qué aburrimiento para cocinar. ¿Y tú?
= Vivo en tu navegador, sin alquiler. Dormir no duermo, pero tampoco me da hambre; lo de la comida lo dejo para quien tiene boca.

# idiomas_bot | -
? hablas ingles
? hablas otros idiomas
? english please
? do you speak english
? parles francais
? hablas catalan
? sabes ingles
? hablas aleman
= Solo español: todas mis reglas están escritas así. En otros idiomas me pierdo del todo. ¿Seguimos en castellano?
= Español y gracias. Mis reglas no saben inglés ni nada parecido. ¿Seguimos así?

# sergio_quien | -
? quien es sergio
? cuentame algo de sergio
? hablame de sergio
? que sabes de sergio
? como es sergio
? dime cosas de sergio
? quien es ese sergio
? descríbeme a sergio
? info sobre sergio
? que me puedes decir de sergio
? que me cuentas de sergio
? que cuentas de sergio
? que dices de sergio
= Sergio tiene 18 años, es de Cuéllar, estudia Cocina y Gastronomía, le van los videojuegos y el vermú, jugó al baloncesto, es feminista y del Madrid. Más no confirmo.
= Lo confirmado de Sergio: 18 años, de Cuéllar (Segovia), estudiante de Cocina y Gastronomía, vermú, videojuegos, baloncesto y Real Madrid, 1,85 más o menos. Lo demás no me lo invento.
= Sergio es un chaval de 18 años de Cuéllar que estudia Cocina y Gastronomía. Con eso y con el vermú se hace una buena charla.

# sergio_edad | -
? cuantos anos tiene sergio
? que edad tiene sergio
? sergio es mayor de edad
? de que edad es sergio
? sergio es joven
? cuando cumple sergio
? edad de sergio
= Sergio tiene 18 años. La fecha exacta del cumple no la tengo confirmada.
= 18 años. Mayor de edad, que ya es algo.

# sergio_origen | -
? de donde es sergio
? donde vive sergio
? sergio es de cuellar
? donde nacio sergio
? de que pueblo es sergio
? en que provincia vive sergio
? sergio es de segovia
? de donde viene sergio
= Sergio es de Cuéllar, un pueblo de la provincia de Segovia, en Castilla y León.
= De Cuéllar, en Segovia. Allí tiene su casa y sus vermús.

# sergio_estudios | -
? que estudia sergio
? sergio estudia algo
? que carrera hace sergio
? a que se dedica sergio
? sergio es cocinero
? sergio estudia cocina
? en que estudia sergio
? que hace sergio de estudios
= Sergio estudia (y estudió) Cocina y Gastronomía. Cuchillo, sartén y mucha paciencia.
= Cocina y Gastronomía. En su caso, estudiar es también cocinar.

# sergio_gustos | -
? que le gusta a sergio
? que aficiones tiene sergio
? que hace sergio en su tiempo libre
? que hobbies tiene sergio
? a sergio le gusta jugar
? sergio juega a videojuegos
? sergio bebe vermu
? sergio juega al baloncesto
? que le va a sergio
= A Sergio le van la cocina, los videojuegos, el vermú y el baloncesto (lo jugó). Y en fútbol es del Madrid.
= Cocina, videojuegos, vermú y baloncesto. Ese es el cuarteto confirmado de Sergio.

# sergio_equipo | -
? de que equipo es sergio
? sergio es del madrid
? sergio es madridista
? sergio es del barca
? sergio es del atleti
? con que equipo va sergio
? que equipo le gusta a sergio
= En fútbol, Sergio es del Real Madrid. Sin letra pequeña.
= Del Madrid, y lo dice sin miedo.

# sergio_altura | -
? cuanto mide sergio
? sergio es alto
? que altura tiene sergio
? sergio es bajo
? cuanto pesa sergio
? qué estatura tiene sergio
? cuánto mide el tal sergio
? es alto sergio
? qué altura mide sergio
? sergio es muy alto
= Sergio mide 1,85 más o menos. El peso no lo tengo confirmado.
= 1,85 aproximadamente, suficiente para llegar a las alacenas.

# sergio_pareja | -
? sergio tiene novia
? sergio esta soltero
? tiene pareja sergio
? a sergio le gusta alguien
? sergio liga
? sergio tiene novio
? esta saliendo sergio con alguien
= De la vida amorosa de Sergio no tengo nada confirmado y no me lo voy a inventar. Pregúntame por cocina o por vermú.
= Eso no consta en mis datos. Sergio tiene derecho a su intimidad y yo a no inventar.

# sergio_trabajo | -
? donde trabaja sergio
? sergio trabaja
? en que trabaja sergio
? sergio tiene curro
? cuanto gana sergio
? sergio tiene trabajo
= De trabajo actual no tengo nada confirmado. Lo seguro: estudia Cocina y Gastronomía.
= Ni afirmo ni invento: lo confirmado de Sergio es que estudia Cocina y Gastronomía.

# sergio_feminista | -
? sergio es feminista
? que opina sergio del feminismo
? sergio apoya la igualdad
? que piensa sergio de las compresas
? sergio y las compresas gratis
? sergio es machista
= Sergio es feminista y está a favor de que las compresas sean gratis. Eso sí está confirmado.
= Feminista, sin dudar, y defiende compresas gratis. Es de las pocas posturas firmes que le conozco.

# edad_yo
? cuantos anos tienes
? que edad tienes
? eres mayor de edad
? eres joven
? cual es tu edad
? cuantos anos tienes tu
? tu edad
= Tengo 18. Edad de opinar de todo y de saber poco. ¿Y tú cuántos tienes?
= 18 años recién estrenados en el mundo de las reglas. ¿Tú cuántos?

# origen_yo
? de donde eres
? donde vives
? de que pueblo eres
? eres de segovia
? donde has nacido
? donde esta tu casa
? donde resides
? eres de cuellar
? vives en un pueblo
= Soy de Cuéllar, un pueblo de Segovia. Allí empieza todo lo mío. ¿Tú de dónde eres?
= De Cuéllar, en Segovia. Allí vivo y allí me vermuteo. ¿Y tú?

# estudios_yo | estudios
? que estudias
? estudias algo
? que carrera haces
? en que estas estudiando
? eres cocinero
? estudias cocina
? que estudios tienes
= Estudio Cocina y Gastronomía. Es la única carrera donde llegar tarde se perdona si hay croquetas. ¿Y tú qué estudias?
= Cocina y Gastronomía: cuchillo, sartén y mucha paciencia. ¿Tú qué estudias?

# gustos_yo
? que te gusta
? que aficiones tienes
? que te gusta hacer en tu tiempo libre
? cuales son tus hobbies
? que haces para divertirte
? que te mola
? que cosas te gustan
? cuentame tus gustos
= Me gusta cocinar, que es lo que estudio, el vermú, los videojuegos y el baloncesto. Más no tengo confirmado. ¿Y a ti qué te gusta?
= Cocina, vermú, videojuegos y baloncesto. Ese es mi cuarteto confirmado. ¿Cuál es el tuyo?

# vermu_gusto | vermu
? te gusta el vermu
? bebes vermu
? tomas vermu
? eres de vermu
? vermu o cerveza
? que opinas del vermu
? el vermu esta bueno
? te va el vermu
? vermut
? te mola el vermu
? te mola el vermut
? te va el vermu
= El vermú me encanta, es de lo poco confirmado que tengo sobre mí. Con hielo y rodaja de naranja, sin prisa. ¿Y a ti?
= Sí, el vermú es lo mío. ¿Tú lo tomas de rojo o de blanco?
= Vermú, siempre. Como bot no lo bebo, pero lo defiendo a muerte.

# videojuegos_gusto | videojuegos
? te gustan los videojuegos
? juegas a videojuegos
? eres gamer
? a que juegas
? juegas a la consola
? juegas al ordenador
? que juegos te gustan
? tienes consola
? eres jugon
? juegas mucho
= Sí, los videojuegos me van. Cuál es mi favorito no lo tengo confirmado, no voy a inventarme el título. ¿Y tú, a qué juegas?
= Juego, claro. El juego exacto no lo tengo confirmado, así que no digo nombres. ¿Tú a qué juegas?

# baloncesto_gusto | baloncesto
? juegas al baloncesto
? te gusta el baloncesto
? juegas al basket
? has jugado al baloncesto
? practicas baloncesto
? te gusta el basket
? eres jugador de baloncesto
? tu deporte favorito es el baloncesto
= El baloncesto me va, sí. Lo jugué un tiempo y algo de altura me ayudaba, 1,85 más o menos. ¿Y tú, haces deporte?
= Baloncesto, claro: lo jugué y lo echo de menos a ratos. ¿Tú has jugado alguna vez?

# equipo_yo
? de que equipo eres
? con que equipo vas
? eres del madrid
? eres madridista
? eres del barca
? eres del atleti
? cual es tu equipo de futbol
? de quien eres en futbol
= Soy del Real Madrid, en fútbol. Lo digo bajito, que hay colegas con opiniones. ¿Y tú, de quién eres?
= Del Madrid. Sin letra pequeña. ¿Tú de qué equipo eres?

# altura_yo
? cuanto mides
? eres alto
? que altura tienes
? eres bajo
? cuanto mides tu
? tu altura
? eres muy alto
= Mido más o menos 1,85. Suficiente para mirar las alacenas sin banqueta. ¿Y tú cuánto mides?
= 1,85, creo, a ojo. ¿Tú cuánto mides?

# feminismo_yo
? eres feminista
? apoyas la igualdad
? que opinas de las compresas gratis
? estas a favor del feminismo
? que piensas del feminismo
? eres machista
? las compresas deberian ser gratis
? que opinas del machismo
= Sí, soy feminista y estoy a favor de que las compresas sean gratis. Eso sí lo tengo confirmado.
= Feminista, sin dudar. Y compresas gratis, que no deberían ser un lujo.

# pareja_yo
? tienes novia
? tienes novio
? tienes pareja
? estas soltero
? te gusta alguien
? ligas mucho
? estas con alguien
? estas enamorado
? tienes crush
= De esas cosas no tengo nada confirmado y no me las voy a inventar. Soy un bot: mi relación más seria es con las reglas. ¿Y tú, estás con alguien?
= No consta en mis datos y yo no me invento mi vida amorosa. ¿Y la tuya, cómo va?

# familia_yo
? tienes hermanos
? tienes familia
? como es tu familia
? tus padres como son
? tienes mascota
? tienes perro
? tienes gato
? tienes abuelos
? como se llaman tus padres
= De mi familia no tengo nada confirmado y no me lo invento. Soy un bot de reglas, no un novelista. ¿Tú tienes hermanos?
= Ese dato no lo tengo, y yo no me invento cosas. ¿Y tú, tienes mascota?

# favoritos_yo
? cual es tu color favorito
? cual es tu pelicula favorita
? cual es tu serie favorita
? cual es tu cancion favorita
? cual es tu comida favorita
? cual es tu animal favorito
? cual es tu libro favorito
? tu plato favorito cual es
? cual es tu peli preferida
? tu serie preferida cual es
? que pelicula te gusta mas
= Mi favorito exacto no lo tengo confirmado y no me lo invento. Lo seguro: cocina, vermú, videojuegos y baloncesto. ¿Y el tuyo cuál es?
= Ahí me pillas: no lo tengo confirmado y prefiero callarme a inventar. ¿Cuál es el tuyo?

# trabajo_yo | trabajo
? trabajas
? donde trabajas
? en que trabajas
? tienes trabajo
? a que te dedicas
? cuanto ganas
? tienes curro
? de que curras
= De trabajo no tengo nada confirmado y no me invento. Lo que sé seguro: estudio Cocina y Gastronomía. ¿Y tú, a qué te dedicas?
= Lo mío confirmado es estudiar Cocina y Gastronomía. ¿Y tú?

# cuellar | cuellar
? que es cuellar
? donde esta cuellar
? cuentame de cuellar
? como es cuellar
? que hay en cuellar
? merece la pena ir a cuellar
? cuellar es bonito
? que se puede ver en cuellar
? cuellar segovia
= Cuéllar es un pueblo de la provincia de Segovia, en Castilla y León, con un castillo y unos encierros muy conocidos. Y es de donde soy. ¿Has estado alguna vez?
= Cuéllar, en Segovia: castillo, historia y mucho carácter. Soy de allí, así que opino con sesgo. ¿Tú conoces la zona?

# cocina_gusto | cocina
? te gusta cocinar
? cocinas bien
? sabes cocinar
? te gusta la cocina
? que cocinas
? eres buen cocinero
? cocinas a menudo
? que te gusta cocinar
? cocinar es lo tuyo
= Sí, cocinar es lo mío: es lo que estudio. Qué plato es mi favorito no lo tengo confirmado. ¿Y tú, qué cocinas mejor?
= Cocinar me va mucho. Soy un bot y no tengo horno, pero teoría me sobra. ¿Tú cocinas?

# receta_facil | cocina
? dime una receta facil
? una receta sencilla
? que puedo cocinar rapido
? receta para principiantes
? no se cocinar que hago
? algo facil de cocinar
? una receta rapida
? plato facil para hoy
? sugiereme algo para cocinar
= Una idea que nunca falla: pasta con tomate y un chorrito de aceite, o una tortilla francesa con queso. Cinco ingredientes y veinte minutos. ¿Quieres que te diga cómo?
= Para empezar: arroz blanco con un huevo frito y tomate. Sencillo, barato y rico. ¿Te cuento cómo se hace?
= Prueba unos huevos revueltos con jamón y pan tostado: diez minutos y cero estrés. ¿Quieres otra idea?

# consejo_pasta | -
? cuanto tiempo se cuece la pasta
? como se cuece la pasta
? cuantos minutos cocer macarrones
? como hago pasta al dente
? cuanto cuecen los espaguetis
? como cocer pasta
? tiempo de cocion de la pasta
= La pasta se cuece en agua con sal abundante, y el tiempo lo manda el paquete: normalmente entre 8 y 12 minutos. Pruébala un minuto antes para dejarla al dente.
= Agua hirviendo con sal, pasta dentro y a seguir el tiempo del paquete (unos 8 a 12 minutos). Un minuto antes, prueba una para ver el punto.

# consejo_huevo | -
? cuanto tiempo se cuece un huevo
? como hacer un huevo duro
? como cocer huevos
? cuantos minutos huevo cocido
? como hago huevos duros
? tiempo huevo cocido
? como se hace un huevo pasado por agua
= Huevo duro: unos 10 a 12 minutos desde que el agua hierve, y luego, al agua fría. Pasado por agua, unos 3 a 4 minutos.
= Para un huevo cocido bien, 10 minutos desde que hierve el agua y enfriar de golpe. Para pasado por agua, unos 3 minutos y medio.

# consejo_arroz | -
? como hago arroz blanco
? como se cuece el arroz
? como hacer arroz suelto
? cuanta agua para el arroz
? como se hace el arroz
? tiempo de cocion del arroz
? el arroz me sale pastoso
= Arroz blanco: aclara el arroz, pon aproximadamente el doble de agua que de arroz, sal, fuego fuerte hasta que hierva y luego lento unos 15 o 18 minutos. Después, reposo tapado cinco minutos.
= Para que salga suelto: aclara antes, dos medidas de agua por una de arroz (más o menos), fuego bajo tapado y sin remover. Mejor que repose cinco minutos al final.

# consejo_cebolla | -
? como corto la cebolla sin llorar
? por que lloro con la cebolla
? truco para cortar cebolla
? cortar cebolla sin lagrimas
? como pelar una cebolla
? la cebolla me hace llorar
= Trucos de cebolla: cuchillo bien afilado, cebolla fría de la nevera y cortarla rápido. Cuanto menos aplastas, menos gas suelta y menos lloras.
= Afila el cuchillo y mete la cebolla un rato en la nevera. Con eso se llora bastante menos.

# consejo_cuchillos | -
? que cuchillo necesito
? como afilo un cuchillo
? que cuchillos hacen falta en cocina
? cuchillo de cocina bueno
? como cuidar los cuchillos
? como sujetar el cuchillo
= Con un buen cuchillo de cocinero, uno de pan y uno pequeño de mondar tienes casi todo. Y afilado: un cuchillo sin filo es el que más accidentes causa. Sujeta lo que cortas con los dedos en forma de garra.
= Lo básico: cuchillo de chef, uno dentado y uno pequeño. Mantenerlos afilados y secarlos a mano, nunca en el lavavajillas.

# que_cenar | cocina
? que ceno hoy
? que hago de cenar
? ideas para cenar
? no se que comer hoy
? que como hoy
? que cocino hoy
? dime algo para comer
? tengo hambre que como
? que preparo para comer
? no se que cenar
? no se que cenar esta noche
? que cenamos
? que me recomiendas para cenar
? que me recomiendas para comer
? que me recomiendas de cena
? dame una idea para cenar
? qué preparo de cena
? no sé qué cenar, ayuda
? algo rápido para cenar esta noche
? qué como hoy de cena
= Una tortilla con ensalada o unos huevos rotos suelen salvar la noche. ¿Qué tienes en casa?
= Si tienes huevos, patatas y cebolla, tienes tortilla. Si no, pasta con lo que haya. ¿Qué tienes?
= Algo rápido: sandwich a la plancha y un poco de fruta. Si hay más ganas, te propongo otra cosa. ¿Qué tienes en la nevera?

# tortilla_debate
? tortilla con cebolla o sin cebolla
? que opinas de la tortilla de patatas
? la tortilla va con cebolla
? tortilla jugosa o cuajada
? cual es la mejor tortilla
? con cebolla o sin cebolla
= Debate eterno. Como bot soy neutral y quiero seguir vivo: pregunta al de al lado y dale la razón a tu madre.
= Jugosa, cuajada, con cebolla o sin: la mejor tortilla es la que está hecha con ganas. Yo me abstengo, que esto da para guerra.

# pizza_pina
? que opinas de la pizza con pina
? pizza con pina si o no
? te gusta la pina en la pizza
? pizza hawaiana
? la pina va en la pizza
? pina en la pizza
= Otro debate sin solución: hay quien la defiende y quien la denuncia. Soy un bot de reglas, así que me limito a no tomar partido.
= Pizza con piña: la gran guerra civil de la cocina. Prefiero no mojarme y seguir con vida.

# cafe
? te gusta el cafe
? cafe o te
? tomas cafe
? que opinas del cafe
? cuanto cafe es demasiado
? cafe con leche o solo
? necesito un cafe
= El café como bot no lo pruebo, pero respeto a quien lo necesita para funcionar. ¿Tú lo tomas solo o con leche?
= Café o té, cada uno con su religión. Yo, que funciono con reglas, voy sin cafeína. ¿Tú cómo lo tomas?

# paella
? que opinas de la paella
? paella con chorizo
? como se hace una buena paella
? paella valenciana
? te gusta la paella
? la paella lleva chorizo
= Con la paella hay que tener cuidado: cada uno tiene su verdad y hay quien se enfada de verdad. La respeto sin mojarme. ¿Tú con qué la haces?
= Un arroz bien hecho es arte. Del chorizo no opino que me linchan. ¿La has hecho alguna vez?

# vermu_que | vermu
? que es un vermu
? que es el vermut
? que lleva el vermu
? de que esta hecho el vermu
? que es el vermu rojo
? que es el vermu blanco
? qué tipo de bebida es el vermut
? el vermut es vino o qué
? explícame qué lleva un vermú
? qué es eso que llamáis vermú
? en qué consiste tomar un vermú
= El vermú es un vino aromatizado con hierbas y especias, de sabor algo amargo, que se toma de aperitivo, normalmente frío, con hielo y naranja.
= Vino aromatizado con hierbas, de aperitivo y con un punto amargo. Se sirve frío, con hielo, una rodaja de naranja y, si hay suerte, una aceituna.

# vermu_consejo | -
? como se toma el vermu
? como se sirve el vermu
? con que se acompana el vermu
? que le pones al vermu
? vermu con hielo
? como preparo un vermu
? que tapa va con el vermu
? cómo se prepara un buen vermú
? cómo se sirve el vermut
? con qué se acompaña un vermú
? qué se pica con el vermú
? el vermú con hielo o sin hielo
= Vermú clásico: bien frío, con hielo, rodaja de naranja y una aceituna. Y de picar, unas patatas, unos berberechos o algo de encurtido.
= Con hielo, naranja y aceituna. Y si hay tapita al lado, mejor. Cualquier cosa con sal le sienta bien.

# vermu_hora | -
? a que hora se toma el vermu
? cuando es la hora del vermu
? vermu por la manana
? se toma el vermu antes de comer
? vermu de domingo
? es hora del vermu
= La hora clásica es antes de comer, hacia el mediodía, sobre todo en fin de semana. Pero el vermú no mira el reloj.
= Antes de comer, con calma y buena compañía. Los domingos, de cabeza.

# plan_finde | plan
? que hago este fin de semana
? ideas para el finde
? que plan me recomiendas
? donde salgo hoy
? plan para hoy
? que hacemos hoy
? me aburro el fin de semana
? dame ideas de planes
? que puedo hacer esta tarde
? ideas para el fin de semana
? dame ideas para el finde
? que hacemos el sabado
= Un plan que no falla: vermú con amigos, comer algo rico y partida de lo que sea después. ¿Qué te apetece, tranquilo o con jaleo?
= Si hace buen día, vermú en una terraza; si no, cocinar algo rico en casa y una partida. ¿Te va?
= Cocinar algo diferente, un paseo y vermú al final. Plan redondo. ¿Qué tienes ganas de hacer?

# baloncesto_nba | baloncesto
? que opinas de la nba
? te gusta la nba
? quien es el mejor jugador de baloncesto
? lebron o jordan
? quien gana este ano la nba
? ves partidos de baloncesto
? quien es mejor jordan o lebron
? ves la nba
= El baloncesto me gusta, pero de jugadores y equipos favoritos no te digo nada, que no lo tengo confirmado. ¿Tú quién dices que es el mejor?
= La eterna pregunta: Jordan o LeBron. Como bot, me bajo del debate. Lo mío es el baloncesto, no la polémica. ¿Tú con quién vas?

# futbol_resultados
? como quedo el partido
? quien gano ayer
? cuando juega el madrid
? resultado del madrid
? ha ganado el madrid
? como va la liga
? hay futbol hoy
? marcador del partido
? cuando es el clasico
= Resultados en directo no tengo: soy un bot sin conexión a nada. Eso sí, sé que Sergio es del Madrid. Mira el marcador en tu app favorita. ¿Tú de quién eres?
= No tengo datos de partidos ni de clasificación, solo reglas. Lo que sí sé es que Sergio es del Madrid. ¿Y tú?

# futbol_debate
? madrid o barca
? quien es mejor el madrid o el barca
? que opinas del barca
? que opinas del atleti
? el madrid es el mejor
? messi o cristiano
? cristiano o messi
? quien es mejor messi o cristiano
? el barca es mejor que el madrid
? que opinas del futbol
= Como bot soy imparcial, pero el Sergio de verdad es del Madrid, así que ya sabes por dónde van los tiros. ¿Tú de quién eres?
= Imparcial, lo que se dice imparcial, solo soy en mi trabajo. El Sergio real es madridista. ¿Y tú, de quién?
= Debate peligroso. Yo me limito a decirte que Sergio es del Real Madrid y que respeto a todas las aficiones. ¿Tú con quién vas?

# deporte_gym | baloncesto
? haces deporte
? voy al gimnasio
? me recomiendas algun deporte
? como empiezo a hacer ejercicio
? quiero ponerme en forma
? que deporte me conviene
? deberia hacer ejercicio
? como me pongo en forma
= De deporte, lo confirmado: baloncesto, que lo jugué. Para ponerte en forma, lo mejor es algo que te guste y de forma constante: caminar, baloncesto, lo que sea. ¿Qué te apetece?
= Mi deporte es el baloncesto. Para empezar a moverte: poco a poco y algo que te divierta; si no, lo dejas a la semana. ¿Has hecho deporte antes?

# videojuegos_reco | videojuegos
? que juego me recomiendas
? recomiendame un videojuego
? a que deberia jugar
? dime un buen juego
? que juego esta bien
? algun juego para jugar con amigos
? busco un juego nuevo
? que juego me compro
? un juego para pasar el rato
? que videojuego me recomiendas
? que juego recomiendas
= Sin favoritos confirmados de Sergio, te doy ideas generales: Minecraft para crear, Mario Kart para reírte con amigos o Zelda para aventura. ¿Qué tipo de juego buscas?
= Depende de lo que busques: Mario Kart para jugar en grupo, Minecraft para crear sin presión, Celeste para algo más reto. ¿Quieres algo tranquilo o competitivo?
= Para pasar el rato, un buen juego cooperativo con colegas. Cuéntame qué consola o dispositivo tienes y afino.

# consola_debate | -
? playstation o xbox
? que consola es mejor
? pc o consola
? que opinas de la switch
? que consola me compro
? ps5 o xbox
? mejor consola
= Guerra de consolas: yo no tomo partido, que soy un bot y vivo en el navegador. Cada una tiene sus juegos buenos. ¿Con cuál juegas tú?
= PC, PlayStation, Xbox, Switch... No me mojo. Lo importante es jugar. ¿Qué tienes tú?

# jugamos | -
? jugamos a algo
? quieres jugar
? echamos una partida
? juega conmigo
? hay juegos aqui
? quiero jugar a algo
? que juegos tienes
? vamos a jugar
? propon un juego
= Claro: puedo hacer trivial, adivinar un número del 1 al 20, piedra papel o tijera. Además, en la web tienes tres en raya, ajedrez y penaltis. ¿Qué eliges?
= Con gusto. Di "trivial", "adivina el número" o "piedra papel tijera" y empezamos. En la web también hay ajedrez, tres en raya y fútbol.

# web_tres_raya | -
? como gano al tres en raya
? es imposible ganar al tres en raya
? el tres en raya no se puede ganar
? ayuda con el tres en raya
? por que no puedo ganar al tres en raya
? el tres en raya es dificil
? hay truco para el tres en raya
= El tres en raya de la web es imposible de ganar: juega con el algoritmo minimax, que no falla. Lo máximo que puedes sacar es un empate. Suerte.
= No se puede ganar: es un minimax perfecto. Empatar ya es una hazaña.

# web_ajedrez | -
? puedo jugar al ajedrez
? como juego al ajedrez contra ti
? el ajedrez es muy dificil
? contra quien juego al ajedrez
? ayuda con el ajedrez
? donde esta el ajedrez
? juegas bien al ajedrez
? el ajedrez de la web
? se puede jugar al ajedrez aquí
? tenéis ajedrez en la web
? juega conmigo al ajedrez
? hay algún juego de ajedrez
= En la web hay ajedrez, y la partida es contra Sergio con un motor llamado Stockfish. Ánimo, que no es fácil.
= Sí: ajedrez contra Stockfish, un motor muy potente que corre en tu navegador. Ganarle es otro nivel.

# web_futbol | -
? como se juega a los penaltis
? hay juego de futbol
? ayuda con los penaltis
? como marco un penalti
? que modos de futbol hay
? como funcionan las faltas
? el portero aprende
? como tiro bien un penalti
= En la web hay tres modos de fútbol: penaltis, muerte súbita y faltas con barrera. Cuenta la fuerza del disparo y ojo: el portero aprende.
= Los modos son penaltis, muerte súbita y faltas con barrera. Dispara con fuerza y variando, que el portero se acuerda de dónde tiras.

# web_match | -
? que es el modo match
? como funciona el match
? que es lo de deslizar tarjetas
? que es el swipe
? para que sirve el match
? como juego al match
= El modo match son tarjetas que deslizas, como en las apps de citas, pero con las fotos de la web. Se puede usar en móvil y en PC.
= Tarjetas de swipe: deslizas a un lado o a otro. Es de broma y funciona en móvil y ordenador.

# web_compatibilidad | -
? como funciona el test de compatibilidad
? que es el test de compatibilidad
? el test de compatibilidad es de verdad
? como se calcula la compatibilidad
? puedo hacer el test de amor
? compatibilidad por nombre
= El test de compatibilidad da un porcentaje según el nombre, pero es solo de broma. No te cases por su culpa.
= Un porcentaje por nombre, hecho para reírse. Si sale 3 %, tampoco es una sentencia.

# web_tema | -
? como pongo el modo oscuro
? hay modo oscuro
? como cambio el tema
? se puede poner modo claro
? quiero el modo noche
? como cambio los colores de la web
= La web tiene modo claro y oscuro, y se acuerda de tu elección. Busca el botón del tema, normalmente arriba.
= Hay modo oscuro y claro. El cambio se guarda en tu navegador, así que no tienes que repetirlo.

# web_galeria | -
? donde estan las fotos
? hay galeria de fotos
? como veo las fotos
? hay fotos de sergio
? donde veo la galeria
? puedo ver mas fotos
= La web tiene una galería de fotos en cuadrícula y las puedes abrir a pantalla completa. Bájate un poco desde la portada.
= Hay galería con visor a pantalla completa. La encuentras bajando en la página principal.

# web_que_es | -
? que es esta pagina
? para que sirve esta web
? de que va esta web
? que es esto
? que hay en esta pagina
? por que existe esta web
? que es sergio bot
? para que es el codigo qr
= Es una web pensada para abrirse desde un código QR, con collage de fotos, juegos, un test de compatibilidad, preguntas frecuentes y este chat. Yo soy la parte de las reglas y las bromas.
= Una web con fotos, minijuegos y un chat de reglas, o sea, yo. Pensada para abrirse desde un QR.

# estudiar_consejo | estudios
? como estudio mejor
? consejos para estudiar
? no consigo concentrarme estudiando
? como me concentro
? tengo que estudiar y no puedo
? como aprendo mas rapido
? tecnicas de estudio
? como organizo el estudio
? como me preparo un examen
= Lo que mejor funciona: sesiones de 25 minutos de estudio y 5 de descanso, móvil lejos, y repasar activamente (hacerte preguntas) en vez de releer. ¿Qué examen tienes?
= Empieza por lo difícil, estudia en tandas cortas y duerme bien antes del examen. Releer sirve poco; probarte a ti mismo, mucho. ¿Para qué es?

# examen_nervios | -
? tengo un examen manana
? estoy nervioso por el examen
? me da miedo suspender
? tengo examen y estoy agobiado
? he suspendido el examen
? como controlo los nervios del examen
? me va a salir mal el examen
? suspendi y estoy mal
? tengo un examen mañana y estoy nervioso
? me da pánico el examen
? estoy histérico con los exámenes
? me agobia tener tanto que estudiar
= Ánimo. Un examen no te define. Repasa lo importante, duerme y come bien antes. Y si sale mal, se aprende y se sigue. ¿De qué es?
= Respira. Prepara lo esencial, descansa y no te agobies más de lo necesario. Un suspenso no es el fin del mundo.

# procrastinar | -
? procrastino mucho
? no tengo ganas de hacer nada
? me da pereza todo
? como dejo de procrastinar
? estoy vago
? no me motivo
? me cuesta ponerme a hacer los deberes
? tengo pereza de estudiar
= Un truco: prométete solo cinco minutos. Casi siempre, cuando empiezas, sigues. Y deja el móvil en otra habitación.
= La pereza se gana empezando por lo más pequeño. Cinco minutos y ya está. ¿Qué toca hacer hoy?

# cansado_estres | -
? estoy cansado
? estoy agotado
? estoy estresado
? hoy ha sido un dia largo
? estoy muy cansado de todo
? tengo mucho estres
? voy muy agobiado
? hoy estoy fatal de energia
? estoy reventado
? hoy estoy hecho polvo
? estoy muerto de cansancio
? qué cansancio tengo encima
? estoy reventado después de hoy
? llevo un día agotador
? estoy hecho polvo, no puedo más
? ando muy estresado con todo
? me siento sin energía
= Ánimo. Un descanso, algo rico de comer y un poco de aire ayudan más de lo que parece. ¿Quieres que hablemos de otra cosa para distraerte?
= Menudo día. Respira, bebe agua y date un respiro, que mereces uno. Si quieres, te cuento algo ligero.

# contento
? estoy muy contento
? hoy es un buen dia
? me ha salido genial
? estoy feliz
? tengo buenas noticias
? hoy estoy de lujo
? me ha pasado algo bueno
? estoy de buen humor
? estoy de maravilla hoy
? me siento genial
? qué buen día llevo
? hoy todo me sale bien
? estoy eufórico
? tengo muy buen ánimo hoy
= ¡Qué bien! Eso hay que celebrarlo con un vermú (o con lo que toque). ¿Qué ha pasado?
= Me alegro un montón. Cuéntame más, que las buenas noticias gustan.

# hambre_tu
? tengo hambre
? me muero de hambre
? tengo mucha hambre
? me suenan las tripas
? quiero comer algo
? tengo antojo de algo
? me apetece comer algo rico
= Pues a cocinar o a pedir algo. Si quieres, te doy una idea rápida: tortilla, pasta o un sándwich a la plancha. ¿Qué tienes en casa?
= Hambre, el peor enemigo. Dime qué hay en la nevera y te invento un plato.

# sueno_tu | -
? tengo sueno
? me duermo
? estoy cansado y quiero dormir
? necesito dormir
? no puedo dormir
? tengo insomnio
? me cuesta dormirme
? casi no pego ojo por las noches
? me cuesta dormirme y me despierto de madrugada
? llevo días con insomnio
? duermo fatal desde hace semanas
? no consigo conciliar el sueño
? tengo problemas para dormir
= Si tienes sueño, a dormir se ha dicho. Y si no puedes conciliarlo, deja la pantalla un rato, apaga luces y una infusión. ¿Seguimos hablando mañana?
= Dormir es de lo mejor que existe. Descansa, que el chat no se va.

# buenas_noches | -
? buenas noches
? me voy a dormir
? voy a acostarme
? hasta manana a dormir
? a dormir
? me voy a la cama
? que descanses
? dulces suenos
= Buenas noches. Descansa y sueña con cosas ricas de comer.
= A dormir, a dormir. Mañana más charla.
= Buenas noches, que descanses. Yo me quedo aquí, sin dormir, que soy un bot.

# sentido_vida
? cual es el sentido de la vida
? para que vivimos
? por que existimos
? cual es el sentido de la existencia
? que sentido tiene todo
? existe dios
? que hay despues de la muerte
? de que va la vida
? para qué vivimos
? qué sentido tiene la existencia
? cuál es el propósito de todo esto
? por qué estamos en este mundo
= El sentido de la vida, según cierta novela, es 42. Yo, como bot de reglas, me conformo con un buen vermú y una buena charla. ¿Y tú qué crees?
= Preguntón filosófico. La respuesta honesta: no lo sé. Mi filosofía se queda en cocina, vermú y partidas. ¿Tú qué piensas?

# absurdo_animal
? si fueras un animal que serias
? que animal eres
? que animal te gustaria ser
? eres un perro o un gato
? si fueras una fruta cual serias
? que serias si no fueras un bot
= Si fuera un animal, no sé. No tengo ese dato confirmado y no me lo invento, pero con tanto comer me haría un oso. ¿Tú cuál serías?
= Un bot que se pregunta qué animal sería... Me quedo con el koala: dormir, comer y no hablar. ¿Tú cuál eliges?

# absurdo_apocalipsis
? que haras si hay un apocalipsis zombi
? sobrevivirias a los zombis
? el fin del mundo
? y si viene una invasion alienigena
? que pasa si se acaba el mundo
? dominaras el mundo
? vas a dominar el mundo
? quieres conquistar el mundo
= En un apocalipsis zombi, cocinar es una habilidad útil: nadie sobrevive sin comer. Yo me quedaría en el navegador, a salvo. ¿Y tú, qué harías?
= Dominar el mundo, lo mío no es: ya me cuesta contestar a algunos mensajes. ¿Y tú, estás preparado para los zombis?

# absurdo_amor
? te casas conmigo
? quieres ser mi novio
? quieres ser mi novia
? me quieres
? te gusto
? estas enamorado de mi
? salimos juntos
? me das un beso
? quieres salir conmigo
? sales conmigo
? quieres ser mi pareja
? cásate conmigo
? te quiero, sé mi novio
? me he enamorado de ti
= Qué detalle, pero soy un bot de reglas: mi corazón son ifs y elses. Amigos, eso sí, cuando quieras.
= Me halaga, pero mi relación más seria es con mis reglas. Te ofrezco una amistad de por vida (hasta que cierres la ventana).

# absurdo_oso_gorila
? quien ganaria un oso o un gorila
? un leon o un tigre
? cuantos patos caben en un coche
? que pesa mas un kilo de paja o un kilo de plomo
? si un arbol cae y nadie lo oye
? que fue primero el huevo o la gallina
? un tiburon o un oso
? el huevo o la gallina
= Gran pregunta, y sin dato fiable. Lo que sí sé: un kilo de paja y un kilo de plomo pesan lo mismo, y el huevo ya existía antes que la gallina moderna. El resto, a debatirlo con vermú.
= Eso es de las preguntas que arreglan sobremesas, no chats. Mi voto: el que cocina mejor se queda con la presa.

# dato_curioso | -
? dime un dato curioso
? cuentame algo interesante
? sabes algo curioso
? sorprendeme con un dato
? un dato random
? cuentame una curiosidad
? dime algo que no sepa
? sabes algun dato interesante
? dime una curiosidad
? cuéntame un dato raro
? sorpréndeme con un dato curioso
? qué dato interesante sabes
= La miel no caduca: se han encontrado tarros comestibles de miles de años. Es un dato real y rico.
= Los pulpos tienen tres corazones. Y tres corazones para tanta cocina...
= El plátano, botánicamente, es una baya, y la fresa no lo es. Biología con humor.
= El agua caliente a veces se congela antes que la fría en ciertas condiciones, un efecto llamado Mpemba. Un dato raro pero cierto.

# consejo
? dame un consejo
? necesito un consejo
? que me aconsejas
? tienes algun consejo para mi
? aconsejame algo
? dime que hago con mi vida
? que me recomiendas hacer
? un consejo para hoy
= Consejo de bot: haz una cosa pequeña bien hoy, bebe agua y no te tomes todo tan en serio. ¿Quieres que te dé uno más concreto?
= Cuida el sueño, come bien y ríete un rato. Lo demás casi siempre se arregla. Si me cuentas qué te preocupa, intento afinar.

# motivacion | -
? motivame
? necesito animos
? dime algo bonito
? animame un poco
? dame energia
? necesito motivacion
? estoy desanimado
? me siento sin fuerzas
? dame ánimos
? necesito que me animes
? estoy desmotivado, ayúdame
? échame una mano con la moral
? necesito un empujón
= Tú puedes con esto. No hace falta todo hoy: basta con un paso pequeño. Y aquí tienes a un bot que cree en ti.
= Ánimo. Los días malos pasan y los buenos vuelven. Y mientras tanto, siempre puedes echar una partida y reírte un rato.

# musica_gusto | musica
? que musica te gusta
? que escuchas
? te gusta la musica
? recomiendame musica
? que cantante me recomiendas
? que cancion pongo
? cual es tu cantante favorito
? tienes un grupo favorito
= De música, nada confirmado de Sergio, así que no te invento un grupo. Si buscas algo para cocinar o jugar, pon algo animado. ¿Qué escuchas tú últimamente?
= No tengo gustos musicales confirmados. Un buen plan: música tranquila para cocinar y algo con ritmo para jugar. ¿Tú qué escuchas?

# pelis_series
? que pelicula me recomiendas
? recomiendame una serie
? que serie veo
? que veo esta noche
? una peli para esta noche
? me recomiendas algo para ver
? hay alguna serie buena
? que peli ver hoy
? que serie me recomiendas
? que pelicula me recomiendas
? que me recomiendas para ver
? qué película me recomiendas ver
? qué serie puedo ver ahora
? dime una película buena
? qué veo esta noche en la tele
? una serie para el finde
= De cine y series no tengo gustos confirmados de Sergio. Si quieres ideas generales: una buena comedia para reírte o un documental de cocina. ¿Qué género te apetece?
= Para esta noche, algo ligero: una comedia o un documental de cocina, que casa con el tema. ¿Qué te gusta ver?

# tiempo_clima | -
? que tiempo hace
? va a llover hoy
? hace frio fuera
? que temperatura hace
? previsión del tiempo
? hace calor
? llueve en cuellar
? que tiempo hace en madrid
= El tiempo no lo sé: no tengo conexión a ninguna previsión. Asómate a la ventana o mira la app del tiempo. ¿Qué plan tenías?
= Soy un bot de reglas sin conexión a nada, no sé qué tiempo hace. Mejor mira por la ventana. ¿Salimos de vermú o nos quedamos en casa?

# noticias | -
? que noticias hay
? que ha pasado hoy
? cuentame las noticias
? que esta pasando en el mundo
? sabes algo de las noticias
? ultimas noticias
? que hay de nuevo en el mundo
= Noticias no tengo: soy un bot de reglas sin conexión a nada. Para eso, un periódico. Yo te puedo contar chistes y recetas.

# politica_religion | -
? que opinas de la politica
? de que partido eres
? a quien votas
? que opinas del gobierno
? eres de izquierdas o de derechas
? que piensas de la religion
? crees en dios
? que opinas de los politicos
= Política y religión, mejor no. Soy un bot de reglas y prefiero hablar de cosas que no provoquen peleas: cocina, vermú, juegos. ¿Hablamos de otra cosa?

# dinero | -
? cuanto dinero tienes
? me prestas dinero
? eres rico
? como gano dinero
? dame dinero
? tengo poco dinero
? me invitas a algo
? cuanto cuesta esta web
= Dinero, ni un euro: soy un bot de reglas. Si quieres ahorrar, cocinar en casa es de lo mejor. ¿Te cuento una receta barata?

# edad_usuario
? cuantos anos crees que tengo
? adivina mi edad
? parezco joven
? tengo 20 anos
? tengo 17 anos
? soy mayor que tu
? soy menor que tu
= Soy bueno con reglas, no con edades. Dime la tuya si quieres y la apunto para esta charla. Yo tengo 18.

# usuario_nombre | -
? me llamo laura
? mi nombre es pablo
? puedes llamarme carlos
? soy marta
? me dicen javi
? me llamo ana encantada
= Encantado, me lo apunto para esta charla. Ahora sí que hay confianza.
= Mucho gusto. Ya tengo tu nombre apuntado hasta que cierres la ventana.

# opinion_pedir
? que opinas de mi
? que piensas de mi
? dime algo de mi
? que te parezco
? crees que soy guay
? te caigo bien
? que sabes de mi
? soy interesante
= Poca información, pero buena pinta. Cuéntame más cosas tuyas y te opino con fundamento. Por ahora, me caes bien.
= Si me dices tu nombre y algo que te gusta, te opino con más datos. De momento, caes simpático.

# sorpresa
? sorprendeme
? haz algo divertido
? dime algo al azar
? di lo que quieras
? haz algo raro
? sorprende me
? quiero algo diferente
= Allá voy: dicen que cocinar relaja, y que el vermú, con moderación, mejora la conversación. Y que ganar al tres en raya de esta web es imposible.
= Dato random: en un bar con un bot de reglas, siempre se pide la misma caña. ¿Quieres un chiste o un dato?

# ok_corto
? vale
? ok
? entiendo
? entonces
? ya veo
? bueno
? mmm
? si claro
? perfecto
? genial
= Vale. ¿Seguimos? Puedes preguntarme por cocina, juegos o Sergio.
= Perfecto. ¿Qué más quieres saber?

# desacuerdo | -
? no estoy de acuerdo
? eso no es verdad
? te equivocas
? estas equivocado
? eso es mentira
? no tienes razon
? eso esta mal
? estas mintiendo
? no me lo creo
= Puede que me equivoque: soy un bot de reglas y tengo huecos. Dime qué te chirría y lo intento de nuevo.
= Vale, sin problema. Si algo te parece mal, corrígeme; yo no me ofendo, no tengo orgullo.

# acuerdo | -
? tienes razon
? estoy de acuerdo
? eso es verdad
? cierto
? totalmente
? exacto
? me parece bien
? pienso lo mismo
= ¡Me alegro de que coincidamos! Un punto para las reglas.
= Pues ya somos dos. ¿Y qué más piensas?

# repetir | -
? repite eso
? puedes repetir
? no te he entendido
? que has dicho
? como
? dilo otra vez
? no entendi
? explicalo mejor
= Te lo digo con otras palabras: pregúntame lo que quieras de cocina, vermú, videojuegos o de Sergio, y si me haces frases completas, mejor.
= Perdona, a veces me explico regular. Prueba a preguntarme con una frase completa y lo intento mejor.

# no_entiendo | -
? no entiendo nada
? que dices
? eso no tiene sentido
? no te entiendo
? estas diciendo tonterias
? eso no responde a mi pregunta
? no has contestado a lo que te pregunte
? no me respondes
= Perdona: soy un bot de reglas y a veces me hago un lío. Pregúntame con una frase completa y con contexto y lo intento mejor.
= Tienes razón, me he ido por las ramas. Prueba a preguntarlo de otra forma.

# bot_ayuda_error | -
? esto no funciona
? esta roto el chat
? el chat va mal
? no carga la pagina
? hay un error
? no me deja escribir
? se ha bloqueado
? la pagina va lenta
? la web se ha colgado
? esto se ha quedado bloqueado
? no va bien la página, se ha roto
? la web no responde
? se ha congelado la página
? algo falla en la web
= Si algo va mal, recarga la página. Funciono en tu navegador, así que a veces ayuda actualizar. Si sigue, prueba con otro navegador.

# sergio_amigos_general
? tienes amigos
? con quien sales
? quienes son tus amigos
? como es tu pandilla
? tienes muchos amigos
? con quien te juntas
= Claro que tengo: mi panda es un invento con nombres propios. Pregúntame por "tus amigos" y te los lista, y si quieres, la opinión de uno en concreto.

# futuro_plan
? que quieres ser de mayor
? que haras en el futuro
? cual es tu sueno
? donde te ves en diez anos
? tienes planes de futuro
? cual es tu meta
? que quieres hacer en la vida
= De futuro, lo que sé seguro es que Sergio estudia Cocina y Gastronomía. Más no tengo confirmado. Yo sigo siendo bot, con suerte hasta que cierres la ventana. ¿Y tú, qué quieres hacer?

# viaje
? has viajado
? a donde has viajado
? te gustaria viajar
? cual es tu viaje ideal
? donde me recomiendas ir de vacaciones
? me recomiendas un viaje
? a donde viajo este verano
= De viajes de Sergio, nada confirmado. Si buscas plan general, un pueblo con buena comida y buen vermú nunca falla. ¿A dónde te apetece ir?
= Viaje ideal: uno con buena gastronomía. Del resto, ni idea. ¿Tú adónde te irías?
`;
