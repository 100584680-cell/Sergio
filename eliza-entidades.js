/* Sergio-bot: cuadrícula tema x entidades. Reconoce cosas concretas (Messi, Minecraft, tortilla...) y responde
   de forma específica; sabe qué pregunta hizo el bot para interpretar respuestas cortas ("el cristiano").
   Datos compactos: una línea por entidad = Nombre|alias|?alias débil#comentario~variante. "!" al inicio del
   comentario = dato confirmado de Sergio (primera persona). Los alias débiles solo valen si la pregunta pendiente
   es de ese tema. Solo datos públicos y generales; lo no confirmado de Sergio va con humor, sin inventar.
   Se carga bajo demanda al abrir el chat (juegos-extra.js). */

const D = {};
const add = (id, f, t) => { D[id] = { f, t }; };

add('jugador', [
  '¿Y de equipo, con quién vas tú?@equipo',
  '¿Y de selección, con quién vas?@equipo',
  '¿Juegas tú al fútbol o eres más de verlo?@deporte',
  '¿Y algún otro jugador que te guste?@jugador',
  '¿Y de entrenador, a quién te quedas?@jugador'
], `Messi|leo messi|lionel messi|la pulga|lionel|?leo#Ocho Balones de Oro y campeón del mundo con Argentina en 2022, tras pasar por Barça, PSG e Inter Miami. El currículum es difícil de discutir.~Mundial 2022 con Argentina y ocho Balones de Oro. Yo soy del Madrid, pero esos números se reconocen.
Cristiano Ronaldo|cristiano|cr7|el cristiano|el bicho|?cris|?siu|?siuuu|?portugues|?el portugues#!Cinco Balones de Oro y máximo goleador histórico del Real Madrid, que es mi equipo. Eso no hay quien lo discuta.~!Con el Madrid ganó cuatro Champions y es su máximo goleador histórico. Estaba claro que iba a salir su nombre.
Ronaldo|ronaldo#¿Cristiano o el brasileño? Los dos pasaron por el Real Madrid: Cristiano con cinco Balones de Oro y Ronaldo Nazário, el Fenómeno, campeón del mundo en 2002.
Ronaldo Nazário|r9|el fenomeno|ronaldo brasileno|ronaldo nazario|ronaldo el brasileno|?brasileno|?el brasileno|?el de brasil#El Fenómeno: campeón del mundo con Brasil en 2002, dos Balones de Oro y también pasó por el Real Madrid. Un delantero de otra época.
Julián Álvarez|julian alvarez|julian|alvarez|la arana|?araña#Campeón del mundo con Argentina en 2022. Pasó por el Manchester City y fichó por el Atlético de Madrid en 2025. La Araña no para de correr.
Mbappé|mbappe|kylian|mbape|mbappe#Campeón del mundo con Francia en 2018 y fichó por el Real Madrid en 2024. Ese sí lleva la camiseta buena.
Vinícius|vinicius|vini|vini jr|vinicius junior|vinicius jr#Brasileño del Real Madrid. Marcó el gol que ganó la final de la Champions de 2022. Regate, velocidad y mucho carácter.
Bellingham|jude|jude bellingham|bellin|belingham#Inglés que llegó al Real Madrid en 2023 desde el Dortmund. Medio campo con muchísima personalidad.
Griezmann|griezman|grizi|antoine griezmann|?antoine#Francés del Atlético de Madrid y campeón del mundo en 2018. Rival de ciudad, pero hay que reconocer que es un jugadorazo.
Lamine Yamal|lamine|yamal|lamine yamal#Del Barça y campeón de Europa con España en 2024 siendo casi un crío. Aunque sea del equipo rival, qué barbaridad de jugador.
Pedri#Centrocampista canario del Barça. Calidad pura, parece que juega con el balón pegado al pie.
Gavi#Centrocampista del Barça, de la cantera, de los que no dan un balón por perdido.
Haaland|erling haaland|erling|halland#Noruego del Manchester City y una máquina de marcar goles. Como futuro cocinero, solo puedo decir que ese cuerpo se alimenta bien.
Modrić|modric|luka modric|modri#Balón de Oro 2018 y leyenda del Real Madrid. Con él el balón siempre sale limpio.
Benzema|karim benzema|karim|benzemá#Balón de Oro 2022 y leyenda del Real Madrid, donde ganó cinco Champions.
Kroos|toni kroos#Alemán, estuvo años en el centro del campo del Real Madrid y ganó cinco Champions allí. Pases con regla y escuadra.
Casillas|iker casillas|san iker|iker#Portero histórico del Real Madrid y de la selección que ganó el Mundial de 2010. San Iker.
Sergio Ramos|ramos|sergio ramos#Defensa histórico del Real Madrid y campeón del mundo en 2010. Su cabezazo en el minuto 93 de la final de Lisboa fue de otro mundo.
Raúl|raul|raul gonzalez#El 7 del Real Madrid, goleador durante años y leyenda de la casa. Mucho respeto.
Zidane|zizou|zidan|zinedine zidane#Francés, campeón del mundo en 1998 y, como entrenador del Real Madrid, ganó tres Champions seguidas. Elegancia total.
Iniesta|andres iniesta#Suyo es el gol que le dio el Mundial de 2010 a España. Del Barça, pero ese gol es de todos.
Xavi|xavi hernandez#Maestro del pase corto, del Barça y de la España campeona de todo.
Maradona|diego maradona|el diez|el pelusa|diego#El Pelusa: campeón del mundo en 1986 y autor del gol del siglo contra Inglaterra. Una leyenda total.
Pelé|pele#Tres Mundiales con Brasil, nada menos. Una leyenda del fútbol.
Cruyff|johan cruyff#Holandés, símbolo del Ajax y del Barça y de la "naranja mecánica". Un revolucionario del fútbol.
Neymar|ney|neymar jr#Brasileño con mucho arte y, según quién lo mire, mucho teatro. Pasó por Barça, PSG y Al-Hilal.
Salah|mohamed salah|mo salah#Egipcio, leyenda del Liverpool, marca goles a todas horas.
De Bruyne|kevin de bruyne|kdb|de bruine#Belga con pase de oro durante años en el Manchester City. Un asistente de lujo.
Lewandowski|lewa|lewandoski#Polaco, goleador del Barça. Un 9 de los de toda la vida.
Courtois|thibaut courtois|thibaut#Portero belga del Real Madrid. Su final de Champions de 2022 contra el Liverpool fue de otro planeta.
Valverde|fede valverde|fede|pajarito#Uruguayo del Real Madrid con pulmones por tres. Corre más que el WiFi.
Rodrygo#Brasileño del Real Madrid, famoso por marcar goles importantes en el último momento, como los de la semifinal de 2022 contra el City.
Camavinga|eduardo camavinga#Francés del Real Madrid, joven y capaz de jugar de casi cualquier cosa en el medio.
Tchouaméni|tchouameni|tchouamini|aurelien tchouameni#Centrocampista francés del Real Madrid. Un muro en el medio.
Carvajal|dani carvajal#Lateral derecho del Real Madrid, de la cantera, con varias Champions en la vitrina.
Rüdiger|rudiger|antonio rudiger#Defensa alemán del Real Madrid. Impone solo con la mirada.
Arda Güler|arda guler|guler|arda#Turco del Real Madrid, zurdo con muchísima calidad.
Endrick#Brasileño del Real Madrid, llegó muy joven y con muchísimo cartel.
Mastantuono#Joven argentino que llegó al Real Madrid en 2025. Mucho talento y paciencia.
Di María|di maria|angel di maria|fideo#Argentino con pasado en el Real Madrid, campeón del mundo en 2022 y marcó en la final contra Francia.
Dibu Martínez|dibu|emiliano martinez|dibu martinez|emi martinez#Portero argentino, campeón del mundo en 2022 y con muchísimo carácter bajo los palos.
Lautaro Martínez|lautaro|lautaro martinez#Delantero argentino del Inter y campeón del mundo en 2022.
Rodri#Centrocampista español del Manchester City, Balón de Oro en 2024.
Dembélé|dembele|ousmane dembele#Francés con un regate endiablado, campeón de la Champions con el PSG.
Oblak|jan oblak#Portero esloveno del Atlético de Madrid. Muchos años siendo un muro.
Simeone|cholo|cholo simeone|diego simeone#Entrenador del Atleti desde 2011. El Cholo y su "partido a partido".
Koke#Capitán del Atleti y de la casa. Fiel durante años.
Raphinha|rafinha#Brasileño del Barça con mucho gol y mucho ritmo.
Ancelotti|carletto|carlo ancelotti#El entrenador con más Champions de la historia: cinco, tres con el Real Madrid. Mucha calma bajo la ceja.
Mourinho|jose mourinho|mou#Entrenador portugués que pasó por el Real Madrid y siempre da titulares.
Guardiola|pep|pep guardiola#Entrenador del Manchester City y antes del Barça. Cuando él entra, el fútbol cambia de manual.
Hazard|eden hazard#Belga con muchísimo talento que jugó en el Chelsea y en el Real Madrid.
Bale|gareth bale#Galés del Real Madrid, famoso por la chilena en la final de la Champions de 2018 contra el Liverpool.
Marcelo#Lateral brasileño, histórico del Real Madrid y capitán.
Buffon|gigi buffon#Portero italiano, campeón del mundo en 2006 y leyenda de la Juve.
Piqué|pique|gerard pique#Ex defensa del Barça y campeón del mundo en 2010. Hoy se le conoce también por la Kings League.`);

add('equipo', [
  '¿Y cuál es tu jugador favorito?@jugador',
  '¿Eres de ir al estadio o de verlo desde casa?@',
  '¿Y de baloncesto tienes equipo?@basket',
  '¿Y de selección, con quién vas?@equipo',
  '¿Juegas con ese equipo en el FC?@videojuego'
], `Real Madrid|el madrid|los blancos|merengues|hala madrid|madridista|?madrid|?rm#!¡Mi equipo! Soy del Real Madrid y lo digo con orgullo. Hala Madrid.~!Madridista, como yo. Aquí hay buen rollo. Hala Madrid.
Barça|barca|barcelona|fc barcelona|culer|cule#Rival eterno del Madrid, ya sabes cómo me lo tomo. Pero el Clásico siempre da juego.~Culé, ya veo. Yo soy del Madrid, así que el Clásico lo vivimos de lados opuestos.
Atlético de Madrid|atleti|atletico|atletico de madrid|colchonero|colchoneros#El otro equipo de Madrid, el del Cholo y el Metropolitano. Mucho respeto, aunque yo soy del Real Madrid.
Sevilla|sevilla fc#Siete Europa Leagues, el rey de esa competición.
Betis|real betis#Los verdiblancos, ganaron la Copa del Rey de 2022 en los penaltis contra el Valencia.
Valencia|valencia cf|?valencia#Con ese Mestalla, historia grande, ligas y finales.
Athletic|athletic club|athletic bilbao|athletic de bilbao|?bilbao#Solo juega con jugadores de la cantera vasca, y eso tiene un mérito enorme.
Real Sociedad|la real|?real sociedad#La de San Sebastián, con Anoeta. Ganó la Copa del Rey de 2020, que se jugó en 2021.
Villarreal|submarino amarillo#El Submarino Amarillo, ganó la Europa League en 2021.
Getafe|getafe cf|?getafe#El Getafe, un equipo que no regala nada a nadie. Mucha garra.
Rayo Vallecano|rayo|rayo vallecano#Vallecas, con un campo con muchísimo ambiente.
Osasuna|?osasuna#De Pamplona, con una afición ruidosa.
Girona#Dio la sorpresa en la temporada 2023/24 clasificándose para la Champions.
Celta|celta de vigo#El Celta de Vigo, equipo gallego con mucho encanto.
Manchester City|city|man city|manchester city|?city#El equipo de Guardiola y Haaland, ganó la Champions en 2023.
Manchester United|united|man united|manchester united|mufc#Un gigante inglés, de los clubes con más historia del mundo.
Liverpool#You'll Never Walk Alone y Anfield. Y con el Madrid se ha cruzado en finales de Champions.
Arsenal|gunners#Los gunners de Londres, siempre cerca de la Premier.
Chelsea#El Chelsea de Londres, campeón de la Champions en 2012 y en 2021.
Bayern|bayern munich|bayern de munich|bayern munchen#El gigante alemán, ganadísimo en la Bundesliga.
PSG|paris saint germain|psg|?paris#Campeón de la Champions en 2025, por fin.
Juventus|juve#La vecchia signora, durante años reina de Italia.
Milan|ac milan#Siete Copas de Europa en las vitrinas del Milan.
Inter|inter de milan|inter milan#El Inter, con finales de Champions recientes.
Napoli|napoles#El Nápoles, la ciudad de Maradona.
Boca Juniors|boca|boca juniors#La Bombonera, con muchísimo ambiente.
River Plate|river|river plate#El Monumental y el Superclásico contra Boca.
Dortmund|borussia dortmund#La pared amarilla del Signal Iduna Park.
Inter Miami#El equipo de Messi en Estados Unidos.
Al Nassr|al-nassr#El equipo saudí de Cristiano.
España|espana|la roja|seleccion espanola|?espana#La Roja: Mundial 2010 y Eurocopa 2024, entre otras cosas.
Argentina|la albiceleste|seleccion argentina|?argentina#Campeona del mundo en 2022 con Messi.
Brasil|seleccion brasilena|?brasil#Cinco Mundiales, nadie tiene tantos.
Francia|seleccion francesa|?francia#Campeona del mundo en 1998 y en 2018.
Alemania|?alemania#Cuatro Mundiales.
Portugal|?portugal#El país de Cristiano, ganó la Eurocopa de 2016.
Italia|?italia#Cuatro Mundiales y el catenaccio.
Inglaterra|?inglaterra#Dicen que el fútbol vuelve a casa, pero lleva décadas sin volver.`);

add('basket', [
  '¿Y de fútbol, de quién eres?@equipo',
  '¿Has jugado tú al baloncesto alguna vez?@deporte',
  '¿Y de jugadores, a quién te quedas?@basket',
  '¿Y de equipo en la NBA, tienes alguno?@basket'
], `Michael Jordan|jordan|mj|michael jordan|air jordan#Seis anillos con los Bulls y seis veces MVP de las Finales. Para muchos, el mejor de la historia.
LeBron James|lebron|lebron james|king james|?bron#El máximo anotador de la historia de la NBA. Años y años al máximo nivel.
Kobe Bryant|kobe|kobe bryant|mamba|black mamba#Cinco anillos con los Lakers y la Mamba Mentality. Un grande, descanse en paz.
Stephen Curry|curry|stephen curry|steph curry#Cambió el baloncesto con el triple y ganó cuatro anillos con los Warriors.
Kevin Durant|durant|kevin durant|kd#Anotador letal, campeón olímpico y con anillos en los Warriors.
Giannis|giannis|antetokounmpo|greek freak#El Greek Freak, campeón con los Bucks en 2021.
Jokić|jokic|nikola jokic#Serbio, pívot de los Nuggets, campeón en 2023 y pasador de lujo.
Luka Dončić|luka|doncic|luka doncic#Esloveno, pasó de ser joven del Real Madrid a estrella de la NBA. Se fue de los Mavs a los Lakers en 2025.
Wembanyama|wemby|victor wembanyama|wembanyama#Francés de más de 2,20 de los Spurs. Ese tamaño con esa técnica no es normal.
Tatum|jayson tatum#Alero de los Celtics, campeón en 2024.
Shaquille O'Neal|shaq|shaquille|shaquille o neal#Pívot dominante, cuatro anillos. Imposible de parar bajo el aro.
Magic Johnson|magic|magic johnson#El Showtime de los Lakers, cinco anillos.
Larry Bird|bird|larry bird#Leyenda de los Celtics, tres anillos.
Pau Gasol|pau|pau gasol#Campeón de la NBA con los Lakers en 2009 y 2010 y gran figura de la selección española.
Marc Gasol|marc gasol|marc#Campeón de la NBA con Toronto en 2019 y campeón del mundo con España en 2006.
Ricky Rubio|rubio|ricky rubio#Base español que se fue a la NBA muy joven y campeón del mundo con España en 2019.
Llull|sergio llull|llull#Alma del Real Madrid de baloncesto durante años, el Matador.
Rudy Fernández|rudy|rudy fernandez#Alero español con pasado en el Real Madrid y en la NBA.
Campazzo|facundo campazzo#Base argentino del Real Madrid, pura garra.
Tavares|edy tavares#Pívot caboverdiano de 2,20 del Real Madrid. Metros y metros de envergadura.
Lakers|los lakers|lakers#Los Lakers de Los Ángeles, con 17 anillos.
Celtics|los celtics#Los Celtics, con 18 anillos tras ganar en 2024.
Bulls|los bulls|chicago bulls#Los Bulls, los de Jordan y sus seis anillos.
Warriors|los warriors|golden state#Los Warriors de Curry y su dinastía de triples.
Heat|miami heat|?heat#El Heat de Miami, con mucho carácter en playoffs.
Knicks|los knicks#Los Knicks de Nueva York y el Madison Square Garden.
Spurs|los spurs#Los Spurs de San Antonio, cinco anillos y años de Popovich.
Bucks|los bucks#Los Bucks de Milwaukee, el equipo de Giannis.
Nuggets|los nuggets#Los Nuggets de Denver, campeones en 2023.
Mavericks|mavs|los mavs#Los Mavs de Dallas, con Dirk Nowitzki como campeón en 2011.
Real Madrid de baloncesto|baloncesto del madrid|madrid baloncesto|real madrid baloncesto#El Real Madrid de baloncesto, el club más ganador de la Euroliga. Por si acaso, que quede claro que en fútbol soy del Madrid.
Estudiantes|?estudiantes#Estudiantes de Madrid, histórica cantera del baloncesto madrileño.
Selección española de baloncesto|seleccion de baloncesto|seleccion espanola de baloncesto|la seleccion de basket#La selección española, campeona del mundo en 2006 y 2019.
NBA|la nba|?nba#La NBA, el mayor escaparate del baloncesto. ¿Quién te gusta más de ella?
ACB|liga acb|?acb#La Liga ACB, la liga nacional de baloncesto con muchísimo nivel.`);

add('videojuego', [
  '¿Y en qué consola o plataforma juegas?@consola',
  '¿Juegas solo o con colegas?@',
  '¿Y algún otro juego que te guste?@videojuego',
  '¿Eres de ver también a streamers?@streamer',
  '¿Cuántas horas le echas a la semana, siendo sincero?@'
], `Minecraft|minecraf|maincra|mine craft|minecrap#Uno de los videojuegos más vendidos de la historia: construir, picar y sobrevivir a los creepers.
Fortnite|fornite|fortnai|fortnait#El battle royale de Epic Games, con sus skins y sus bailes. Medio mundo ha bailado por una victoria.
EA Sports FC|fifa|ea fc|fc 24|fc 25|fc 26|fc25|fc26|ea sports fc|ultimate team|?fut|?fc#Antes FIFA, ahora EA Sports FC. Me encanta el fútbol, aunque de verdad soy del Real Madrid.
GTA|gta|gta v|gta 5|gta 6|gta vi|grand theft auto|gta5#Los de Rockstar. GTA V es de los videojuegos más vendidos de la historia y GTA VI genera una expectación enorme.
Zelda|zelda|breath of the wild|botw|tears of the kingdom|totk|the legend of zelda#Zelda, de Nintendo: Breath of the Wild y Tears of the Kingdom son mundos para perderse.
Mario|mario|super mario|mario bros|?mario#Mario, la mascota de Nintendo desde Super Mario Bros. en 1985. Fontanero y símbolo del videojuego.
Mario Kart|mario kart|mariokart#Mario Kart, el juego que ha roto más amistades que los repartos de herencia.
Pokémon|pokemon|pikachu|pokemons#Pokémon: más de mil criaturas y la eterna duda de qué inicial elegir.
League of Legends|league of legends|lol|league|lolsito|?lol#League of Legends, el MOBA de Riot, con fama de poner a prueba la paciencia.
Valorant#Valorant, de Riot Games, un shooter táctico donde manda la puntería y la comunicación.
Counter-Strike|counter strike|cs2|csgo|cs go|counter-strike|?cs#Counter-Strike, de los shooters competitivos con más historia.
Call of Duty|call of duty|cod|warzone|black ops|modern warfare|?cod#Call of Duty, la saga de disparos con una entrega casi cada año.
Rocket League#Coches jugando al fútbol: dos temas míos juntos, el fútbol y los videojuegos.
Among Us|among us|amongus#Among Us, donde el impostor siempre eres tú cuando acusas sin pruebas.
Roblox#Roblox, una plataforma con millones de mundos creados por los propios jugadores.
Clash Royale|clash royale|clash of clans|brawl stars|supercell|clash#Los juegos de Supercell, de esos que haces "una más y lo dejo".
Genshin Impact|genshin|genshin impact#Genshin Impact, de miHoYo, mundo abierto y mucha gente intentando conseguir personajes.
Elden Ring#Elden Ring, de FromSoftware, con mundo escrito junto a George R. R. Martin. Famoso por morir mucho.
Dark Souls|dark souls|souls#El padre del género "souls", famoso por hacerte morir sin parar.
Red Dead Redemption|red dead|red dead redemption|rdr2|red dead 2#Red Dead Redemption 2, de Rockstar: caballos, Arthur Morgan y una historia tremenda.
The Witcher|witcher|the witcher|witcher 3#The Witcher 3, de CD Projekt, considerado de los mejores RPG.
Hollow Knight|hollow knight|silksong#Hollow Knight, el indie del caballero insecto, y su secuela Silksong.
Celeste#Celeste, plataformas indie con una historia preciosa sobre subir una montaña.
Stardew Valley|stardew|stardew valley#Stardew Valley, hecho casi por una sola persona: granja, pesca y hasta cocinar. Mi tipo de juego.
Terraria#Terraria, el "Minecraft en 2D" que mucha gente dice.
Overwatch#Overwatch, de Blizzard, un shooter de héroes con mucho colorido.
Apex Legends|apex|apex legends#Apex Legends, el battle royale de Respawn con héroes.
Rainbow Six Siege|rainbow six|siege|r6#Rainbow Six Siege, de Ubisoft, shooter táctico donde se rompen paredes.
Fall Guys#Fall Guys, carreras caóticas de judías de colores.
Super Smash Bros|smash|super smash bros|smash bros#Smash Bros, que ha roto más sofás que una mudanza.
Animal Crossing#Animal Crossing: tranquilidad total y una deuda con un mapache.
Skyrim#Skyrim, de Bethesda, y su famosa flecha en la rodilla.
God of War#God of War: Kratos, de espartano a dios del norte con su hijo Atreus.
The Last of Us|the last of us|tlou|last of us#The Last of Us, de Naughty Dog, que además tiene serie en HBO.
Spider-Man|spiderman|spider-man|marvel's spider-man#Spider-Man de Insomniac: columpiarse por Nueva York es adictivo.
Assassin's Creed|assassins creed|assassin's creed|ac valhalla|assasins creed#Assassin's Creed, saltar a los montones de heno desde lo más alto.
Resident Evil|resident evil#Resident Evil, de Capcom, sustos con zombis desde los noventa.
Los Sims|sims|los sims|the sims#Los Sims: construir casas y arruinar vidas ajenas. Y también cocinan.
Undertale#Undertale, el RPG donde puedes no matar a nadie.
Portal#Portal, de Valve, y su famosa tarta que es mentira. Siendo de cocina, eso me duele.
Tetris#Tetris, de Alexey Pajitnov, uno de los juegos más antiguos y adictivos.
Pac-Man|pacman|pac-man#Pac-Man, de 1980, el que se come los puntos y huye de los fantasmas.
Dota 2|dota|dota 2#Dota 2, de Valve, el MOBA de los premios millonarios.
World of Warcraft|wow|world of warcraft#World of Warcraft, de Blizzard, el MMO eterno.
Baldur's Gate 3|baldurs gate|baldur's gate|bg3|baldurs gate 3#Baldur's Gate 3, de Larian, juego del año en 2023.
Hades#Hades, de Supergiant: morir de forma muy elegante una y otra vez.
Overcooked#Overcooked: cocinar en equipo entre gritos. Cuadra con lo mío, que estudio Cocina.
Cooking Simulator|cooking simulator|cooking mama#Un juego de cocina, mi terreno. Aunque en la vida real el fuego quema de verdad.
Ajedrez|ajedrez|chess|stockfish#Ajedrez: en la sección de juegos de esta web hay partida contra un motor, por si te animas.
NBA 2K|nba 2k|2k|2k25|2k26#NBA 2K, baloncesto en consola. Dos temas míos: videojuegos y baloncesto.
Candy Crush|candy crush#Candy Crush, el vicio dulce del móvil.
Subway Surfers|subway surfers#Subway Surfers: correr, saltar y recoger monedas hasta el infinito.
Nintendo juegos|?nintendo juegos#Los juegos de Nintendo tienen un encanto muy suyo.`);

add('consola', [
  '¿Y a qué juegas más en ella?@videojuego',
  '¿Y algún juego que te guste mucho?@videojuego'
], `PlayStation|ps5|ps4|playstation|play|play station|?ps|?play 5#PlayStation, de Sony: God of War, The Last of Us y mucha exclusividad.
Xbox|xbox|series x|xbox series|game pass#Xbox, de Microsoft, con su Game Pass para jugar a un montón de cosas.
Nintendo Switch|switch|nintendo switch|nintendo|switch 2#La Switch de Nintendo, híbrida, y con juegos que se disfrutan con la familia.
PC|pc|ordenador|ordenador gaming|gaming|el pc|?pc#PC: teclado, ratón y posibilidades infinitas, y la factura de la luz que viene detrás.
Móvil|movil|mobile|el movil|telefono|?movil#En el móvil también se juega, y mucho. Casi toda la peña tiene algún vicio ahí.
Steam Deck|steam deck|?steam#La Steam Deck, un PC portátil de Valve.`);

add('plato', [
  '¿Y para beber, qué te pides con eso?@bebida',
  '¿Y cuál es tu plato favorito en general?@plato',
  '¿Eso lo sabes cocinar tú o lo pides?@',
  '¿Y de postre qué te gusta?@plato',
  '¿Eres de cuchara o de plancha?@plato'
], `Tortilla de patatas|tortilla|tortilla de patata|tortilla de patatas|tortillita#Gran debate nacional: con cebolla o sin cebolla. Como estudiante de Cocina, el secreto está en las patatas bien pochadas y el punto del cuajado.
Tortilla con cebolla|con cebolla|tortilla con cebolla|equipo cebolla#Con cebolla: dulzor y jugosidad. El bando mayoritario entre los cocineros, pero el debate sigue abierto.
Tortilla sin cebolla|sin cebolla|tortilla sin cebolla|equipo sin cebolla#Sin cebolla: el purismo de la patata y el huevo. Los de la cebolla te querrán convencer.
Paella|paella valenciana|paellita#La paella valenciana original lleva pollo, conejo, garrofón y judía verde, y chorizo no. Se lo digo a los que lo echan.
Croquetas|croqueta|croquetas de jamon#Croquetas: bechamel bien hecha y rebozado crujiente. Es el examen de cualquier cocina.
Cocido|cocido madrileno|cocido maragato|cocido#El cocido madrileño se toma en tres vuelcos: sopa, garbanzos y carnes. Plato de invierno.
Lentejas|lentejas#Lentejas, plato de cuchara de toda la vida. Con su chorizo y su patata, mejor al día siguiente.
Pizza|pizza|pizza hawaiana|hawaiana|pizzas|pizza con pina|pina en la pizza#Pizza: masa, tomate y queso. La de piña divide familias enteras.
Hamburguesa|hamburguesa|burger|hamburguesas#Hamburguesa: carne, pan y mil opciones. La clave está en el punto de la carne.
Sushi#Sushi: arroz bien cocido y pescado fresco. Es un arte de verdad.
Carbonara|carbonara|espaguetis carbonara#La carbonara de verdad no lleva nata: huevo, queso, panceta curada y pimienta.
Pasta|pasta|macarrones|espaguetis|spaghetti|tallarines|macarrones con tomate#Pasta: al dente y con una buena salsa. Un clásico que nunca falla.
Lasaña|lasana|lasagna#Lasaña: capas de pasta, boloñesa y bechamel. La paciencia es el ingrediente secreto.
Ensalada|ensalada|ensaladas#Una ensalada bien aliñada, con buen aceite de oliva, y ya no hace falta más.
Gazpacho|gazpacho#Gazpacho: sopa fría andaluza de tomate, pepino y pimiento, perfecta en verano.
Salmorejo|salmorejo#Salmorejo cordobés: más espeso que el gazpacho, con pan y tomate, y jamón y huevo por encima.
Jamón|jamon|jamon iberico|jamon serrano|jamon de bellota#Jamón: el ibérico de bellota, cortado fino, es otro nivel.
Cochinillo|cochinillo|cochinillo asado|lechazo|lechazo asado|cordero asado#Cochinillo y lechazo, los asados de Castilla. El cochinillo de Segovia se corta con un plato. Y Cuéllar está en esa tierra.
Cachopo|cachopo#Cachopo asturiano: dos filetes empanados rellenos de jamón y queso. Contundente.
Fabada|fabada|fabada asturiana#Fabada asturiana: fabes con compango, plato de los que piden siesta.
Pulpo a la gallega|pulpo|pulpo a la gallega|pulpo a feira#Pulpo a la gallega: pimentón, aceite y sal gorda sobre patatas cocidas.
Huevos rotos|huevos rotos|huevos con patatas|huevos con jamon#Huevos rotos: patatas fritas, huevo y jamón. Sencillo y mortal.
Bocadillo de calamares|bocadillo de calamares|calamares|bocata de calamares#El de calamares, tradición madrileña. Con unas cañas, tema cerrado.
Patatas bravas|bravas|patatas bravas#Patatas bravas: el debate eterno está en la salsa.
Kebab|kebab|kebap|durum#Kebab: de esas cenas que manchan la camiseta con dignidad.
Tacos|tacos|burritos|nachos|taco|quesadilla#Tacos: tortilla, carne y una salsa picante que marca el temple.
Ramen|ramen#Ramen: un caldo cocinado durante horas y fideos. Plato serio.
Carne|filete|chuleton|entrecot|carne|solomillo#Carne: el punto lo es todo, y reposarla antes de cortar es sagrado.
Pollo|pollo asado|pollo|pollo frito#Pollo asado: piel crujiente y carne jugosa, la clave es no pasarse de horno.
Arroz|arroz|arroz con pollo|risotto|arroz blanco#Arroz: el punto del grano es un arte.
Flan|flan|natillas#Flan: caramelo y cuajada, postre de abuela.
Tarta de queso|tarta de queso|cheesecake#Tarta de queso: la versión vasca se hace quemada por fuera y cremosa por dentro.
Torrijas|torrijas#Torrijas, de Semana Santa: pan, leche, huevo, azúcar y canela.
Helado|helado|helados#Helado: de cualquier sabor y a cualquier hora.
Chocolate con churros|churros|chocolate con churros|chocolate|chocolate caliente#Churros con chocolate: desayuno de domingo, victoria asegurada.
Albóndigas|albondigas#Albóndigas en salsa: de las de casa, con pan para mojar.
Empanada|empanada|empanadilla|empanadillas#Empanada: masa rellena, y de las gallegas, de atún o de carne, todas valen.
Ensaladilla rusa|ensaladilla|ensaladilla rusa#Ensaladilla rusa: patata, zanahoria, atún y mayonesa. Clásico de tapeo.
Migas|migas|migas castellanas#Migas: pan duro con chorizo y pimentón, tradición de Castilla.
Sopa de ajo|sopa de ajo|sopa castellana#Sopa de ajo castellana: pan, ajo, pimentón y huevo. Resucita a cualquiera.
Callos|callos|callos a la madrilena#Callos a la madrileña, con su morro y su pata. Para valientes.
Nuggets|nuggets|patatas fritas|alitas|patatas#Comida de picoteo: patatas fritas, nuggets y alitas. Siempre hay hueco.
Bocadillo|bocadillo|bocata|sandwich|bocadillos#Un buen bocadillo: pan crujiente y un buen relleno. Poco más hace falta.
Comida rápida|mcdonalds|mcdonald's|burger king|kfc|telepizza|dominos|goiko|mcdonald|?comida rapida#Comida rápida: un día es un día. Yo estudio Cocina, pero un capricho no se le niega a nadie.
Verdura|verdura|verduras|pisto|menestra|brocoli#La verdura, bien cocinada, está de lujo: pochar y no pasarse.
Pescado|pescado|salmon|merluza|bacalao|atun#Pescado: fresco y sin pasarse de cocción, que se seca.
Marisco|marisco|gambas|langostinos|mejillones#Marisco: sencillo, a la plancha, sal gorda y poco más.
Fruta|fruta|manzana|platano|naranja|sandia#La fruta de temporada, la mejor receta que existe.`);

add('bebida', [
  '¿Y qué te pides para comer con eso?@plato',
  '¿Y un plato que te salga bien?@plato',
  '¿Y de postre qué te gusta?@plato'
], `Vermú|vermu|vermut|vermouth|vermu rojo|vermu blanco|?rojo|?blanco|con aceituna|con naranja|con sifon|?con aceituna|?sin aceituna|?con hielo#!El vermú es una de mis pasiones confirmadas. Con hielo, naranja y una aceituna, perfecto.~!¡Vermú! De lo que más me gusta. Mi hora favorita es la del aperitivo.
Cerveza|cerveza|birra|cana|cerveza sin alcohol|una cana|cañas|canas#Cerveza: la caña bien tirada, fría y con un poco de tapa.
Tinto de verano|tinto de verano|tinto|vino|vino tinto|vino blanco|rioja|ribera|rosado#Vino y tinto de verano: con cabeza y con buena comida, mejor.
Coca-Cola|coca cola|cocacola|coca-cola|cola|pepsi|?cola#Coca-Cola y Pepsi, la rivalidad eterna de los refrescos de cola.
Refresco|fanta|sprite|kas|nestea|aquarius|7up|limon|fanta naranja#Un refresco fresquito: buen compañero de bocadillo.
Agua|agua|agua con gas|aguita#Agua: la bebida más sana y la más barata. Muy respetable.
Café|cafe|cafe con leche|cortado|capuchino|cafe solo|cafelito#Café: el combustible de medio mundo, y más en época de exámenes.
Té|un te|el te|infusion|manzanilla|te verde|te con leche|?te#El té, o la infusión: tranquilidad en una taza.
Bebida energética|monster|red bull|redbull|bebida energetica|energetica#Las energéticas: cafeína y azúcar a lo grande. Mejor con moderación.
Zumo|zumo|zumo de naranja|zumos|zumito#Zumo de naranja: natural, a ser posible, y recién exprimido.
Mojito|mojito#Mojito: ron, menta, lima y azúcar. Mucha menta y poco ron, siempre con cabeza.
Gin-tonic|gin tonic|gintonic|ginebra|gin-tonic#Gin-tonic: una buena ginebra, hielo y el adorno justo. En copa grande.
Calimocho|calimocho|kalimotxo#Calimocho: vino tinto con cola, invento vasco. Controvertido pero con su público.
Sidra|sidra#Sidra asturiana: se escancia desde bien alto.
Horchata|horchata#Horchata de chufa, valenciana, perfecta con fartons.
Cola Cao|colacao|cola cao|nesquik|batido#Cola Cao o batido de chocolate: la merienda de toda la vida.
Cubata|cubata|ron cola|whisky|whisky cola|vodka|ron|licor#Las copas: siempre con cabeza y sin pasarse.`);

add('serie', [
  '¿Y de pelis, cuál te gusta?@peli',
  '¿Y alguna otra serie que me recomiendes?@serie',
  '¿Vas de ver capítulo a capítulo o de maratón?@',
  '¿Y algún anime?@serie'
], `Stranger Things#Stranger Things, de los hermanos Duffer: Eleven, Hawkins y los años 80.
Breaking Bad#Breaking Bad: Walter White y su transformación, de las mejores series de la historia.
La casa de papel|la casa de papel|money heist|casa de papel#La Casa de Papel, serie española que triunfó en todo el mundo, con su "Bella ciao".
Juego de tronos|juego de tronos|game of thrones|got#Juego de Tronos, de HBO. El final dividió a los fans.
The Office|the office|office#The Office: Michael Scott y sus meteduras de pata.
Friends#Friends: Central Perk y la eterna discusión de "estábamos en un descanso".
Los Simpson|los simpson|simpsons|simpson#Los Simpson, la serie de animación más longeva de la tele de Estados Unidos.
Peaky Blinders#Peaky Blinders: Tommy Shelby, Birmingham y gorras con cuchillas.
Narcos#Narcos: Pablo Escobar y compañía.
Élite|elite#Élite, la serie española de un instituto de lujo en Netflix.
El juego del calamar|squid game|el juego del calamar#El juego del calamar, serie coreana de Netflix con su "luz roja, luz verde".
Better Call Saul#Better Call Saul, la precuela de Breaking Bad.
Dark#Dark, alemana, con viajes en el tiempo y necesidad de apuntes.
One Piece#One Piece, de Eiichiro Oda: Luffy buscando el tesoro. Y Sanji es el cocinero de la tripulación, buen personaje.
Naruto#Naruto: ninjas, amistad y el "¡dattebayo!".
Dragon Ball|dragon ball|goku|dragonball#Dragon Ball: Goku y las eternas peleas con cargas de ki.
Ataque a los Titanes|attack on titan|ataque a los titanes|shingeki no kyojin#Ataque a los Titanes: giro tras giro, no te la cuentes antes.
Death Note#Death Note: Light, L y un cuaderno peligroso.
Rick y Morty|rick y morty|rick and morty#Rick y Morty: ciencia loca y mucho humor negro.
Padre de familia|padre de familia|family guy#Padre de familia: humor sin filtro.
South Park#South Park: humor sin filtro ninguno.
Futurama#Futurama: humor del futuro.
Black Mirror#Black Mirror: tecnología que da escalofríos.
Vikingos|vikingos|vikings#Vikingos: sagas y guerras nórdicas.
The Bear|the bear|el oso#The Bear: la serie de cocina profesional con su "¡Sí, chef!". Siendo de Cocina, me suena a mundo conocido.
MasterChef|masterchef|master chef#MasterChef: cocina bajo presión. Mi tema, como estudiante de Cocina.
La que se avecina|la que se avecina#La que se avecina: Montepinar y sus vecinos imposibles.
Aída|aida#Aída: humor de barrio con Mauricio y compañía.
Los Serrano|los serrano#Los Serrano: la familia más larga de la tele española.
Cuéntame cómo pasó|cuentame como paso#Cuéntame cómo pasó: la historia de España vista desde un salón.
Wednesday|wednesday|miercoles#Wednesday: Jenna Ortega y su famoso baile.
Gambito de dama|gambito de dama|el gambito de dama|queens gambit#Gambito de dama: ajedrez de serie. Por cierto, en esta web también hay partida de ajedrez.
Arcane#Arcane, serie animada basada en League of Legends.
Bluey#Bluey: serie infantil australiana que a los adultos también nos gusta.
The Last of Us|the last of us|the last of us serie#The Last of Us, la serie de HBO basada en el videojuego.
Cómo conocí a vuestra madre|how i met your mother|himym|como conoci a vuestra madre#Cómo conocí a vuestra madre: una historia larga con final polémico.
The Big Bang Theory|the big bang theory|big bang|big bang theory#The Big Bang Theory: científicos, cómics y Sheldon.
Prison Break|prison break#Prison Break: una fuga con tatuajes y planos.
The Walking Dead|the walking dead|twd#The Walking Dead: zombis y drama.
Lost|lost|perdidos#Lost: una isla, un humo negro y muchas preguntas.
The Mandalorian|the mandalorian|mandalorian#The Mandalorian: "Este es el camino", y Grogu, claro.
Los Bridgerton|bridgerton#Bridgerton: bailes, cartas y secretos de época.
Anatomía de Grey|anatomia de grey|greys anatomy|grey's anatomy#Anatomía de Grey: hospital y drama de más de veinte temporadas.
House|house|dr house|doctor house#House: un médico borde y casos imposibles.
Sherlock|sherlock#Sherlock: Benedict Cumberbatch y deducciones a toda velocidad.
Dexter|dexter#Dexter: un asesino con código moral.
Haikyu|haikyuu|haikyu#Haikyu!! es un anime de voleibol: pura emoción deportiva.`);

add('peli', [
  '¿Y de series, qué estás viendo?@serie',
  '¿Y otra peli que me recomiendes?@peli',
  '¿La viste en el cine o en casa?@'
], `Star Wars|star wars|la guerra de las galaxias#Star Wars: que la Fuerza te acompañe. "Yo soy tu padre" es una de las frases más famosas del cine.
Harry Potter|harry potter|potter#Harry Potter: Hogwarts, varitas y la eterna duda de la casa que te tocaría.
El Señor de los Anillos|el senor de los anillos|senor de los anillos|lotr|lord of the rings#El Señor de los Anillos, de Peter Jackson: El retorno del rey ganó once Oscars.
Marvel|marvel|vengadores|avengers|iron man|endgame|los vengadores#Marvel: Vengadores y su universo cinematográfico, con Endgame como punto culminante.
Batman|batman|el caballero oscuro|dark knight|joker#Batman: El caballero oscuro y el Joker de Heath Ledger, que le valió un Oscar póstumo.
Interstellar#Interstellar, de Christopher Nolan: agujeros negros y un final que emociona.
Origen|inception|origen#Origen, de Nolan: sueños dentro de sueños y una peonza que quizá cae.
Titanic#Titanic, de James Cameron, con once Oscars. Y el eterno debate de la puerta.
Matrix|matrix#Matrix: ¿pastilla roja o azul?
Shrek#Shrek: los ogros son como las cebollas, tienen capas. Y de cebollas, algo sé.
Toy Story#Toy Story: la primera película de animación hecha por ordenador, en 1995.
Gladiator#Gladiator: "Lo que hacemos en la vida tiene eco en la eternidad".
El Padrino|el padrino|godfather#El Padrino: una oferta que no podrás rechazar.
Pulp Fiction#Pulp Fiction, de Tarantino: diálogos que se han hecho míticos.
Spider-Man|spider-man|spiderman|spider man#Spider-Man: un gran poder conlleva una gran responsabilidad.
Avatar#Avatar, de James Cameron, con un mundo azul y efectos que marcaron una época.
Oppenheimer#Oppenheimer, de Nolan: cine de tres horas que se pasan volando.
Barbie|barbie|barbenheimer#Barbie, de Greta Gerwig, estrenada el mismo día que Oppenheimer: el famoso Barbenheimer.
Ratatouille#Ratatouille: "cualquiera puede cocinar". La película de cocina por excelencia, obligatoria para mí.
Parásitos|parasitos|parasite#Parásitos: primera película de habla no inglesa en ganar el Oscar a mejor película.
Jurassic Park|jurassic park|jurassic world#Jurassic Park: dinosaurios, ciencia y un vaso de agua temblando.
Regreso al futuro|regreso al futuro|back to the future#Regreso al futuro: el DeLorean y 88 millas por hora.
Fast & Furious|fast and furious|a todo gas|fast & furious|fast furious#Fast & Furious: coches y "la familia" por encima de todo.
Los Increíbles|los increibles|the incredibles#Los Increíbles: superhéroes y familia, de Pixar.
El Rey León|el rey leon|rey leon#El Rey León: "Hakuna Matata" y una banda sonora de lujo.
Coco#Coco, de Pixar, y la canción "Recuérdame" que hace llorar.
Intensamente|intensamente|inside out#Intensamente: emociones con personalidad, de Pixar.
Up|up|?up#Up: los diez primeros minutos son un golpe emocional.
Buscando a Nemo|buscando a nemo|nemo#Buscando a Nemo: Dory y su memoria de pez.
Ocho apellidos vascos|ocho apellidos vascos#Ocho apellidos vascos: comedia española con mucho éxito.
Cars|cars|rayo mcqueen#Cars: Rayo McQueen y "kachow".
Mario Bros película|la pelicula de mario|super mario bros la pelicula#La película de Super Mario Bros. se estrenó en 2023 y fue un éxito.
Dune|dune#Dune: desiertos, gusanos gigantes y mucha especia.
Joker|el joker#Joker, con Joaquin Phoenix, ganó el Oscar a mejor actor.
Top Gun|top gun|top gun maverick#Top Gun: Maverick, aviones de verdad y mucha adrenalina.
Madagascar|madagascar#Madagascar: "Mueve ese esqueleto".`);

add('musica', [
  '¿Y cuál es tu canción favorita de todas?@musica',
  '¿Qué otro estilo escuchas?@musica',
  '¿Música para estudiar o para fiesta?@',
  '¿Y qué canción te sabes entera?@musica'
], `Bad Bunny|bad bunny|benito|badbunny#Bad Bunny, puertorriqueño, y su "Un Verano Sin Ti" fue el álbum más escuchado de Spotify en 2022.
Rosalía|rosalia#Rosalía: de "El mal querer" a "Motomami", flamenco y reguetón en la misma frase.
C. Tangana|c tangana|c. tangana|tangana|el madrileno#C. Tangana, con "El Madrileño", que mezcla rumba, flamenco y trap.
Quevedo|quevedo#Quevedo, canario, que se hizo gigante con "Quédate" junto a Bizarrap.
Bizarrap|bizarrap|bzrp|bizarrapp#Bizarrap, argentino, y sus Music Sessions que han roto récords.
Duki|duki#Duki, argentino, referente del trap en español.
Feid|feid#Feid, colombiano, el de las canciones de la ferxxo era.
Karol G|karol g#Karol G, colombiana, y su "Mañana será bonito".
Taylor Swift|taylor swift|taylor|swift#Taylor Swift: The Eras Tour fue una de las giras más grandes de la historia.
The Weeknd|the weeknd|weeknd#The Weeknd: "Blinding Lights" es de las canciones más escuchadas de todos los tiempos.
Drake|drake#Drake: rapero canadiense con una cantidad enorme de números uno.
Eminem|eminem#Eminem: "Lose Yourself" le dio un Oscar. Rapidez de palabras como pocos.
Travis Scott|travis scott|travis#Travis Scott: trap con conciertos de gran espectáculo.
Aitana|aitana#Aitana: pop español actual con mucho tirón.
Melendi|melendi#Melendi: música con acento asturiano y letras que se corean.
Estopa|estopa#Estopa, de Cornellà: "Vino tinto" y "Como Camarón", clásicos de la rumba.
Extremoduro|extremoduro|robe#Extremoduro, de Robe Iniesta: rock con letras que cuesta olvidar.
Queen|queen|freddie mercury#Queen, con Freddie Mercury y "Bohemian Rhapsody", que es casi una ópera.
The Beatles|beatles|the beatles#The Beatles: los de Liverpool que lo cambiaron todo.
Shakira|shakira#Shakira: de "Hips Don't Lie" a su sesión con Bizarrap.
Daddy Yankee|daddy yankee#Daddy Yankee: "Gasolina" abrió el camino del reguetón al mundo.
Rauw Alejandro|rauw alejandro|rauw#Rauw Alejandro: reguetón y electrónica con mucha pista.
Mora|mora#Mora: reguetón y urbano puertorriqueño.
Saiko|saiko#Saiko: pop-trap español con mucho éxito reciente.
Beret|beret#Beret: pop con letras sinceras y un directo cercano.
Alejandro Sanz|alejandro sanz#Alejandro Sanz: "Corazón partío" y toda una carrera como referente del pop español.
Dua Lipa|dua lipa#Dua Lipa: "Levitating" y pop de pista.
Ed Sheeran|ed sheeran#Ed Sheeran: guitarra, voz y "Shape of You".
Coldplay|coldplay#Coldplay: estadios cantando "Yellow" y "Viva la Vida".
AC/DC|acdc|ac dc|ac/dc#AC/DC: "Thunderstruck" y la camiseta de Angus Young.
Metallica|metallica#Metallica: heavy metal de los grandes.
Oasis|oasis#Oasis: los hermanos Gallagher, discutiendo y con "Wonderwall".
Linkin Park|linkin park#Linkin Park: "In the End" y nostalgia de adolescencia.
Imagine Dragons|imagine dragons#Imagine Dragons: "Believer" suena en todos los estadios.
Kendrick Lamar|kendrick lamar|kendrick#Kendrick Lamar: rap con premio Pulitzer, nada menos.
Post Malone|post malone#Post Malone: mezcla de rap y rock con muchos éxitos.
David Guetta|david guetta|guetta#David Guetta: música electrónica de pista, y colaboraciones por doquier.
Avicii|avicii#Avicii: "Wake Me Up" y una huella enorme en la electrónica.
Reggaeton|reggaeton|reguetón|regueton|trap#El reguetón y el trap: música de fiesta y de gimnasio.
Rock|rock|heavy|metal#El rock: guitarras, directos y letras con energía.
Flamenco|flamenco|rumba#El flamenco: tradición pura, y la rumba para animar la fiesta.
Rap|rap|hip hop|hiphop#El rap: letras y ritmos con mucha historia.
Pop|pop#El pop: de los que se pegan a la cabeza.
Electrónica|electronica|techno|house|dance#La electrónica: bailar hasta que salga el sol.
Clásica|clasica|musica clasica|mozart|beethoven#La música clásica: ideal para estudiar o cocinar con tranquilidad.`);

add('deporte', [
  '¿Y tienes algún deportista favorito?@jugador',
  '¿Y lo practicas o lo ves?@',
  '¿Y de equipos, a quién sigues?@equipo'
], `Fútbol|futbol|el futbol|futbolin|?futbito#!El fútbol me encanta y en eso soy del Real Madrid. Hala Madrid.
Baloncesto|baloncesto|basket|el baloncesto|el basket#!El baloncesto es mi deporte: de hecho fui jugador. ¿Has jugado tú alguna vez?
Tenis|tenis#El tenis: España con Nadal y sus 22 Grand Slams, y ahora con Alcaraz.
Pádel|padel#El pádel: España es uno de los países con más pistas y más gente jugando.
Natación|natacion|nadar|piscina#La natación: de los deportes más completos que hay.
Ciclismo|ciclismo|bicicleta|bici#El ciclismo: el Tour, la Vuelta y la leyenda de Induráin.
Running|running|correr|atletismo|maraton|carrera#Correr: unas zapatillas y a la calle. Lo difícil es salir, y luego sale solo.
Gimnasio|gimnasio|gym|pesas|crossfit|musculacion#El gimnasio: constancia y pesas. Es de los mejores hábitos.
Boxeo|boxeo|boxear#El boxeo: técnica, disciplina y mucho aguante.
MMA|ufc|mma|artes marciales|kickboxing|judo|karate#Las artes marciales: disciplina y respeto.
Fórmula 1|f1|formula 1|formula uno|alonso|automovilismo#La F1: Alonso ganó dos mundiales y ya es leyenda en España.
Golf|golf#El golf: Seve Ballesteros y Jon Rahm lo pusieron en el mapa español.
Balonmano|balonmano#El balonmano: mucha intensidad y los Hispanos con grandes éxitos.
Voleibol|voleibol|volley|voley#El voleibol: rapidez y trabajo en equipo.
Esquí|esqui|snowboard#El esquí: nieve, frío y buen ambiente de montaña.
Surf|surf|windsurf#El surf: olas y paciencia.
Skate|skate|patinar|patines|skateboard#El skate: caerte y volver a subir a la tabla.
Senderismo|senderismo|montana|montanismo|rutas#El senderismo: aire puro y piernas cansadas, y luego una buena comida.
Escalada|escalada#La escalada: fuerza, cabeza y vistas.
Rugby|rugby#El rugby: contacto y mucho respeto al rival.
Béisbol|beisbol|baseball#El béisbol: bate, guante y pipas.
Fútbol sala|futbol sala|futsal|futbito#El fútbol sala: más rápido y con menos espacio.
Yoga|yoga|pilates|estiramientos#El yoga: calma y flexibilidad.
Ajedrez deporte|?ajedrez#El ajedrez también es deporte. En la sección de juegos de la web puedes jugar una partida.`);

add('ciudad', [
  '¿Y a dónde te gustaría viajar?@ciudad',
  '¿Y qué es lo mejor que se come allí?@plato',
  '¿Y de equipo de allí tienes alguno?@equipo'
], `Madrid ciudad|?madrid#La capital, con el Bernabéu, el Retiro y el cocido. Y de donde es mi equipo.
Barcelona|barcelona|bcn#Barcelona: Gaudí, la Sagrada Familia (en obras desde 1882) y mucha playa.
Valencia|valencia#Valencia: paella, Fallas y la Ciudad de las Artes y las Ciencias.
Sevilla|sevilla#Sevilla: Feria de Abril, la Giralda y mucho olor a azahar.
Segovia|segovia#Segovia: acueducto romano, cochinillo y un castillo de cuento. Y Cuéllar es de esa provincia.
Cuéllar|cuellar#!¡De allí soy! Cuéllar, en Segovia, con su castillo y sus encierros. Mi pueblo.
Getafe|getafe#Getafe: al sur de Madrid, con su club en Primera y su base aérea.
Bilbao|bilbao#Bilbao: Guggenheim, pintxos y San Mamés.
Málaga|malaga#Málaga: Costa del Sol, espetos y Picasso, que nació allí.
Granada|granada#Granada: la Alhambra y tapa gratis con la caña.
Valladolid|valladolid|pucela#Valladolid: capital de Castilla y León y bastante cerca de Cuéllar.
Salamanca|salamanca#Salamanca: su Universidad, fundada en 1218, y su Plaza Mayor.
Zaragoza|zaragoza#Zaragoza: la basílica del Pilar y el Ebro.
Alicante|alicante|benidorm#Alicante y Benidorm: sol, playa y rascacielos.
Ibiza|ibiza|mallorca|menorca|baleares#Baleares: calas, playa y verano.
Canarias|tenerife|canarias|gran canaria|lanzarote#Canarias: clima de primavera todo el año y volcanes.
París|paris#París: Torre Eiffel, croissants y mucho museo.
Londres|londres|inglaterra#Londres: Big Ben, el Támesis y lluvia fina.
Roma|roma|italia#Roma: Coliseo, fuentes y la carbonara de verdad.
Nueva York|nueva york|new york|nyc#Nueva York: rascacielos y la ciudad que nunca duerme.
Tokio|tokio|japon#Tokio: tecnología, templos y un ramen fabuloso.
Lisboa|lisboa|portugal#Lisboa: tranvías y pasteles de nata.
Berlín|berlin|alemania#Berlín: historia por todas partes y buen ambiente.
Ámsterdam|amsterdam|holanda#Ámsterdam: canales y bicicletas.
México|mexico#México: tacos, cultura y mucha historia.
Buenos Aires|buenos aires|argentina#Buenos Aires: tango, carne y fútbol.
Miami|miami|estados unidos|eeuu#Miami: sol, Messi y mucho ambiente.
Cádiz|cadiz#Cádiz: playa y carnaval, y el pescaíto frito.
Asturias|asturias|oviedo|gijon#Asturias: verde, sidra y fabada.
Galicia|galicia|vigo|coruna|santiago#Galicia: mar, marisco y lluvia.
Extremadura|extremadura#Extremadura: jamón y paisajes de dehesa.
País Vasco|pais vasco|san sebastian|donosti#País Vasco: pintxos y mar.`);

add('estudios', [
  '¿Y qué se te da mejor?@estudios',
  '¿Y en tu tiempo libre qué haces?@aficion',
  '¿Y de qué te gustaría trabajar?@estudios'
], `Matemáticas|matematicas|mates|calculo|algebra|estadistica#Matemáticas: o las amas o las sufres. Para cocinar también hacen falta, que hay proporciones y tiempos.
Lengua|lengua|literatura|castellano#Lengua: gramática, comentarios de texto y alguna tilde de por medio.
Inglés|ingles|english#Inglés: imprescindible para casi todo, y para entender las canciones.
Historia|historia|geografia#Historia: fechas, batallas y mucho que contar.
Física|fisica#Física: fórmulas y experimentos. Y cocinar también es física.
Química|quimica#Química: reacciones, y cocinar es pura química: la reacción de Maillard.
Biología|biologia#Biología: seres vivos, células y mucho vocabulario.
Filosofía|filosofia#Filosofía: preguntas sin respuesta fija, de las que dan para debate.
Educación física|educacion fisica|gimnasia|ed fisica#Educación Física: la asignatura más movida.
Informática|informatica|programacion|ingenieria informatica|ordenadores|programar#Informática: código, errores y más errores. Pero cuando funciona, mola.
Dibujo|dibujo|plastica|arte#Dibujo: creatividad y lápiz.
Música asignatura|?musica#La asignatura de Música: flauta, partituras y alguna melodía.
Economía|economia|ade|empresariales|administracion de empresas|finanzas#Economía y ADE: empresas, números y mercados.
Latín|latin#Latín: la lengua madre del español.
Cocina|cocina|gastronomia|cocina y gastronomia#!La cocina es lo mío: estudio Cocina y Gastronomía.
Medicina|medicina#Medicina: carrera larga y exigente, pero muy vocacional.
Derecho|derecho|leyes#Derecho: mucha lectura y mucho artículo.
Enfermería|enfermeria#Enfermería: vocación pura y trabajo cercano.
Magisterio|magisterio|educacion infantil|educacion primaria|profesor#Magisterio: formar a los que vienen detrás.
Psicología|psicologia#Psicología: entender cómo funciona la cabeza.
Arquitectura|arquitectura#Arquitectura: mucho dibujo y maquetas, y muchas noches sin dormir.
Ingeniería|ingenieria|ingeniero#Ingeniería: números, proyectos y retos.
Periodismo|periodismo|comunicacion audiovisual|audiovisual#Periodismo y comunicación: contar historias.
Telecomunicaciones|telecomunicaciones|telecos#Telecomunicaciones: señales, redes y mucha ingeniería.
FP|fp|formacion profesional|ciclo|grado medio|grado superior#La FP: formación práctica y directa al trabajo.
Bachillerato|bachillerato|bachiller|selectividad|ebau|pau#El bachillerato y la selectividad: años de estrés, pero se superan.
Universidad|universidad|uni|carrera#La universidad: exámenes, apuntes y mucho café.
Veterinaria|veterinaria#Veterinaria: animales y mucha vocación.
Diseño|diseno|diseno grafico#Diseño: creatividad y ordenador.
Deporte (CAFYD)|cafyd|ciencias del deporte|inef#Ciencias del Deporte: deporte con base científica.`);

add('app', [
  '¿Y cuál usas más horas al día, siendo sincero?@app',
  '¿Eres de ver streamers?@streamer',
  '¿Y de música qué usas?@app'
], `Instagram|instagram|insta|ig#Instagram: fotos, stories y reels, y mucho tiempo perdido sin darte cuenta.
TikTok|tiktok|tik tok#TikTok: vídeos cortos que te enganchan sin avisar.
WhatsApp|whatsapp|wasap|guasap#WhatsApp: el rey de los mensajes, con sus grupos infinitos.
YouTube|youtube|yutub#YouTube: de todo, desde recetas hasta partidos. Muy útil.
Twitch|twitch#Twitch: directos, chat y streamers.
Discord|discord#Discord: servidores y voz para jugar con amigos.
Spotify|spotify#Spotify: música y podcasts, y el resumen de fin de año.
X|twitter|x|?x#X, antes Twitter: titulares y discusiones.
Snapchat|snapchat|snap#Snapchat: las rachas, ese compromiso diario.
BeReal|bereal#BeReal: foto a la hora que sea, sin filtros.
Netflix|netflix#Netflix: series y pelis, y el "una más y a dormir".
Reddit|reddit#Reddit: hilos de todo y comunidades enormes.
Pinterest|pinterest#Pinterest: tableros de ideas, y recetas también.
Duolingo|duolingo#Duolingo: el búho que te persigue para estudiar idiomas.
Google Maps|google maps|maps|mapas#Google Maps: para no perderte, y mirar reseñas de restaurantes.
Telegram|telegram#Telegram: mensajes con canales y stickers.
LinkedIn|linkedin#LinkedIn: perfil profesional y contactos.
GitHub|github#GitHub: donde vive el código, y esta web también.
ChatGPT|chatgpt|chat gpt|gpt|ia#Yo no soy IA, soy un bot de reglas. Los chats con IA son otra liga.
Amazon|amazon|amazon prime#Amazon: de todo en la puerta de casa.
Wallapop|wallapop|vinted#Wallapop y Vinted: segunda mano y regateo.
Uber|uber|cabify|bolt#Apps de transporte: cómodas para volver a casa.
Glovo|glovo|uber eats|just eat|ubereats#Apps de comida a domicilio: cómodas, pero yo prefiero cocinar.`);

add('aficion', [
  '¿Y hace cuánto lo haces?@',
  '¿Y qué plan tienes para hoy?@',
  '¿Y algún otro hobby?@aficion'
], `Leer|leer|libros|lectura|novelas|comics|manga#Leer: libros, cómics y manga. Siempre hay uno pendiente.
Escribir|escribir|poesia|escribo#Escribir: ordenar la cabeza en papel.
Dibujar|dibujar|pintar|dibujo|manualidades#Dibujar y pintar: creatividad con las manos.
Fotografía|fotografia|fotos|hacer fotos#La fotografía: encuadre y luz.
Guitarra|guitarra|tocar la guitarra#La guitarra: dedos con callos y cuatro acordes que sirven para media discografía.
Piano|piano|teclado#El piano: lectura de partitura y mucha paciencia.
Bailar|bailar|baile#Bailar: moverse y pasarlo bien.
Cine|cine|ir al cine#El cine: pantalla grande y palomitas.
Pescar|pescar|pesca#Pescar: paciencia, caña y cero ruido.
Cocinar|cocinar|cocina|hacer comida|cocinar#!Cocinar es lo mío: estudio Cocina y Gastronomía.
Fiesta|fiesta|salir|salir de fiesta|salir con amigos|quedar con amigos|quedar#Salir con amigos: planes, risas y cañas. Con cabeza siempre.
Dormir|dormir|siesta|descansar#Dormir: una afición seria y con mucho seguimiento. La siesta es sagrada.
Series y pelis|ver series|ver pelis|ver peliculas|ver series y pelis#Series y pelis: manta, sofá y capítulo más.
Videojuegos|videojuegos|jugar|jugar a videojuegos|jugar a la consola#!Los videojuegos me van mucho. Ahí me tienes siempre.
Pasear|pasear|dar un paseo|caminar|paseo#Pasear: ir sin prisa, y pensar.
Viajar|viajar|viajes#Viajar: conocer sitios, y comer allí lo típico.
Programar|programar|codigo|desarrollo web|hacer webs#Programar: cuando compila, dan ganas de celebrarlo.
Coleccionar|coleccionar|cartas|colecciones#Coleccionar: cartas, sellos o lo que sea. Todo vale.
Anime|anime#El anime: series de un montón de géneros, con su fandom.
Ver fútbol|ver el futbol|ver futbol|ver partidos|ir al futbol#!Ver fútbol, sobre todo si juega el Madrid. Hala Madrid.
Jugar al fútbol|jugar al futbol|jugar al futbito|futbito#Jugar al fútbol con los colegas: nada como un partido de domingo.
Gimnasio|gimnasio|gym|ir al gym|entrenar#El gimnasio: constancia, pesas y buen ánimo.
Ajedrez|ajedrez#El ajedrez: jugadas y paciencia. En la sección de juegos de la web hay partida contra un motor.`);

add('streamer', [
  '¿Y qué juego juega que más te guste?@videojuego',
  '¿Y de youtubers, quién más ves?@streamer'
], `Ibai|ibai|ibai llanos#Ibai, referente de Twitch en español, creador de La Velada del Año y de la Kings League junto a Piqué.
TheGrefg|thegrefg|grefg|the grefg#TheGrefg: en 2021 batió el récord de espectadores simultáneos en Twitch, con más de 2,4 millones, por su skin de Fortnite.
AuronPlay|auronplay|auron|auron play#AuronPlay: de youtuber a streamer, uno de los más vistos en español.
Rubius|rubius|el rubius|rubiu5#El Rubius: uno de los pioneros de YouTube en español.
Illojuan|illojuan|illo juan#Illojuan: streamer español conocido por sus directos y su humor.
Spreen|spreen|spreen#Spreen: de los streamers españoles más activos.
DjMaRiiO|djmariio|dj mariio|mariio#DjMaRiiO: otro nombre conocido del directo en español.
Xokas|xokas|el xokas#Xokas: directos de humor y algún que otro polémico.
Willyrex|willyrex|willy#Willyrex: pionero en vídeos de videojuegos en español.
Vegetta777|vegetta|vegetta777#Vegetta777: de los primeros en subir Minecraft en español.
Mikecrack|mikecrack|los compas#Mikecrack: Los Compas y mucho público infantil.
Luzu|luzu|luzugames|luzu#Luzu: Luzu y su comunidad en directo.
MrBeast|mrbeast|mr beast#MrBeast: uno de los youtubers con más suscriptores del mundo, famoso por sus retos.
Kai Cenat|kai cenat|kaicenat#Kai Cenat: streamer estadounidense de Twitch con récords de suscriptores.
Quackity|quackity#Quackity: streamer de contenido en español en muchos servidores de rol.
Ampeterby7|ampeter|ampeterby7|ampeterby#Ampeterby7: directos de cocina y fútbol, de los que me cuadran.`);

/* Estructura compilada una sola vez: alias normalizado -> entidades. */
const nrm = (s) => s.toLowerCase().replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u').replace(/ñ/g, 'n').replace(/[^a-z0-9]+/g, ' ').trim();
/* Palabras corrientes: solo cuentan como entidad si la pregunta pendiente es de ese tema. */
const COMUN = new Set('historia lengua dibujo arte cine lost dark house office friends cars dune pop leer escribir fiesta salir viajar universidad uni carrera agua pasear paseo dormir descansar jugar quedar fruta pollo carne pasta arroz zumo cafe vino pescado verdura marisco helado rock metal heavy dance clasica piano bailar play pc bocadillo ensaladas nada correr running bici ciclismo ingles mates fisica quimica musica juegos gaming movil telefono ordenador gym gimnasio'.split(' '));
const ALIAS = new Map();
const ENTS = [];
let nEnt = 0;
for (const [dom, d] of Object.entries(D)) {
  for (const line of d.t.split('\n')) {
    const i = line.indexOf('#');
    if (i < 0) continue;
    const parts = line.slice(0, i).split('|');
    const comments = line.slice(i + 1).split('~');
    const e = { dom, name: parts[0], c: comments, id: dom + nEnt++ };
    ENTS.push(e);
    parts.forEach((p, j) => {
      let weak = false;
      if (p[0] === '?') { weak = true; p = p.slice(1); }
      const a = nrm(p);
      if (!a) return;
      if (a.length <= 3 && !/\d|^(gta|psg|nba|acb|cod|ufc|mma|kdb|dota|wow)$/.test(a) && j > 0) weak = true;
      if (j === 0 && a.length <= 2) weak = true;
      if (COMUN.has(a)) weak = true;
      const list = ALIAS.get(a) || [];
      if (!list.some(x => x.e === e)) list.push({ e, weak });
      ALIAS.set(a, list);
    });
  }
}
const MAXN = [...ALIAS.keys()].reduce((m, a) => Math.max(m, a.split(' ').length), 1);
const DOMS = Object.keys(D);
export const STATS = { temas: DOMS.length, entidades: ENTS.length, alias: ALIAS.size };

/* Qué tema pregunta el bot en su última pregunta (para leer la siguiente respuesta). */
const ASK = [
  [/jugador|futbolista|crack|delantero/, ['jugador']],
  [/equipo|de quien eres|con quien vas|club/, null],
  [/consola|plataforma/, ['consola', 'videojuego']],
  [/juegas|juego de cabecera|juego favorito|videojuego|que juego|a que juegas/, ['videojuego', 'consola']],
  [/serie|estas viendo|ves ultimamente|anime/, ['serie', 'peli']],
  [/pelicula|peli |cine/, ['peli', 'serie']],
  [/escuchando|musica|cancion|artista|cantante|grupo|estilo/, ['musica']],
  [/streamer|youtuber|twitch/, ['streamer']],
  [/plato|cocinas|cocinar|cuchara|receta|comer|cenar|comida|postre/, ['plato', 'bebida']],
  [/vermu|rojo o de blanco|aceituna|bebes|bebida|beber|cafe|vino|pides/, ['bebida', 'plato']],
  [/deporte|practicas|entrenas|ejercicio|jugado alguna vez|lo ves|lo practicas|verlo/, ['deporte', 'basket', 'equipo', 'jugador']],
  [/ciudad|pueblo|de donde eres|donde vives|viajar|viaje|vacaciones|has estado|cuellar/, ['ciudad']],
  [/asignatura|estudias|carrera|examenes|se te da|trabajar/, ['estudios']],
  [/\bapps?\b|aplicacion|red social|horas al dia/, ['app']],
  [/tiempo libre|aficion|hobby|plan|relaja|haces para|hobbies/, ['aficion']]
];
export function askDomains(lastAnswer, pend, userPrev) {
  if (!lastAnswer || !/\?/.test(lastAnswer)) return null;
  const i = lastAnswer.lastIndexOf('¿');
  const q = nrm(i >= 0 ? lastAnswer.slice(i) : lastAnswer.split(/[.!]\s/).pop());
  const find = (txt) => {
    for (const [re, doms] of ASK) {
      if (re.test(txt + ' ')) return doms || (pend === 'baloncesto' ? ['basket', 'equipo'] : ['equipo', 'basket']);
    }
    return null;
  };
  const r = find(q);
  if (r) return r;
  // Si la pregunta del bot no dice el tema, lo que preguntó el usuario justo antes ("¿cuál es tu jugador favorito?") lo marca
  if (userPrev && /\?|\b(favorit|que|cual|cuales)\b/.test(userPrev)) { const u = find(userPrev); if (u) return u; }
  if (pend && /baloncesto/.test(pend)) return ['basket'];
  return null;
}

/* Distancia de edición <= 1 (inserción, borrado, sustitución o traspuesta). */
function near1(a, b) {
  if (a === b) return true;
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  let i = 0;
  while (i < la && i < lb && a[i] === b[i]) i++;
  if (i === la || i === lb) return true;
  if (la === lb) {
    if (a.slice(i + 1) === b.slice(i + 1)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }
  return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
const FUZZY = [];
for (const a of ALIAS.keys()) if (a.length >= 5) FUZZY.push(a);

const NEG = /\b(no me (gusta|gustan|mola|molan|va|van|cae|caen|interesa|convence)|odio|detesto|paso de|no soporto|no aguanto|me cae mal|me caen mal|es (malisim[oa]|horrible|un paquete|sobrevalorad[oa]|un tosto|un desastre|aburrid[oa])|asco|no lo soporto)\b/;
const OPI = /\b(te gusta|te gustan|te mola|te encanta|que opinas|que piensas|que te parece|prefieres|eres de|favorito|favorita|mejor|conoces|sabes de|que tal|crees que|que sabes)\b/;
const MORE = /\b(hablame|cuentame|dime algo|que sabes|explicame|que es|quien es|sabes quien)\b/;
const DEFER = new Set(['Real Madrid', 'Vermú', 'Cocina', 'Cocinar', 'Baloncesto', 'Fútbol', 'Videojuegos', 'Cuéllar', 'Ver fútbol', 'Ajedrez', 'Ajedrez deporte']);
const RECETA = /\b(receta|recetas|como se hace|como hacer|como preparar|como cocinar|como cocino|ingredientes|cuanto tiempo|cuantos minutos)\b/;
const SKIPQ = /^(que|como|cual|cuales|quien|quienes|donde|cuando|por que|cuanto|cuantos|puedes|sabes|eres|tienes|hay|se)\b/;

const ALIAS_WEAK = () => false;
function findHits(words, doms, allowWeak, fuzzy) {
  const hits = [];
  const rank = (e) => { const r = doms ? doms.indexOf(e.dom) : -1; return r < 0 ? 99 : r; };
  for (let i = 0; i < words.length; i++) {
    for (let n = Math.min(MAXN, words.length - i); n >= 1; n--) {
      const key = words.slice(i, i + n).join(' ');
      let list = ALIAS.get(key);
      if (!list && fuzzy && key.length >= 5) {
        for (const a of FUZZY) if (near1(a, key) && (!doms || ALIAS.get(a).some(x => rank(x.e) < 99)) && (doms || (key.length >= 7 && a.length >= 7))) { list = ALIAS.get(a); break; }
      }
      if (!list) continue;
      let cand = list.filter(x => allowWeak ? (!x.weak || rank(x.e) < 99) : !x.weak);
      if (!cand.length) continue;
      cand = cand.slice().sort((p, q) => rank(p.e) - rank(q.e));
      hits.push({ e: cand[0].e, s: i, n, inDom: rank(cand[0].e) < 99 });
    }
  }
  hits.sort((x, y) => y.n - x.n || x.s - y.s);
  const keep = [];
  for (const h of hits) {
    if (keep.some(k => h.s < k.s + k.n && k.s < h.s + h.n)) continue;
    if (keep.some(k => k.e === h.e)) continue;
    keep.push(h);
  }
  return keep.sort((x, y) => x.s - y.s);
}

const EXP = { deporte: ['deporte', 'basket', 'equipo', 'jugador'], equipo: ['equipo', 'basket'], videojuego: ['videojuego', 'consola'], consola: ['consola', 'videojuego'], plato: ['plato', 'bebida'], bebida: ['bebida', 'plato'], serie: ['serie', 'peli'], peli: ['peli', 'serie'] };
const DISC = [
  'De mis gustos reales sobre eso no consta nada, así que ahí me callo.',
  'Mi opinión personal sobre eso no está confirmada, y yo no me invento nada.',
  'De si me gusta o no, no tengo nada confirmado, así que prefiero no inventarlo.'
];
const NEGR = [
  'Vaya, ${n} no te tira. Se respeta, para gustos los colores.',
  'Ah, ${n} no es lo tuyo. Pues nada, cada uno con lo suyo.',
  'Entendido, ${n} no te convence. Sin problema.'
];
const NEGQ = ['¿Y cuál sí te gusta?', '¿Y entonces qué prefieres?', '¿Y cuál te gusta más?'];
const MULTI = [
  'Dos buenas elecciones, elegir entre ellas es de valientes.',
  'Buen par, y no me pidas que escoja.',
  'Como para montar un buen debate.'
];
const PAIR = {
  'jugador:Messi+jugador:Cristiano Ronaldo': 'El eterno debate: Messi con ocho Balones de Oro y el Mundial de 2022, y Cristiano con cinco, un montón de Champions y máximo goleador del Real Madrid. Entre los dos suman trece Balones de Oro. Yo, como madridista, te digo que el Madrid y Cristiano van de la mano.'
};
const first = (c) => { const m = c.replace(/^!/, '').match(/^.*?[.!]( |$)/); return (m ? m[0] : c.replace(/^!/, '')).trim(); };

/* Respuesta específica o null. ctx: { pending: [dominios]|null, pick } */
export function entReply(text, norm, ctx) {
  const n = nrm(norm);
  const words = n.split(' ').filter(Boolean);
  if (!words.length || words.length > 14) return null;
  const pend = ctx.pending && ctx.pending.length ? ctx.pending : null;
  if (!pend && RECETA.test(n)) return null;
  let hits = pend ? findHits(words, pend, true, true) : [];
  if (pend && hits.length) {
    for (const h of findHits(words, null, false, true)) {
      if (!hits.some(k => k.e === h.e || (h.s < k.s + k.n && k.s < h.s + h.n))) hits.push(h);
    }
    hits.sort((x, y) => x.s - y.s);
  }
  if (!hits.length) {
    if (pend && words.length > 10) return null;
    if (!pend && words.length > 8) return null;
    hits = findHits(words, pend, false, false);
    if (!hits.length) hits = findHits(words, null, false, true).filter(h => !ALIAS_WEAK(h));
    if (!hits.length) return null;
  }
  // Sin pregunta pendiente, lo ya confirmado de Sergio (Madrid, vermú, cocina, baloncesto...) lo siguen contando las reglas de siempre
  if (!pend && hits.every(h => DEFER.has(h.e.name))) return null;
  const isQ = /\?/.test(text) || SKIPQ.test(n);
  const asksOp = OPI.test(n);
  const wantsInfo = MORE.test(n);
  // Sin pregunta pendiente solo se actúa ante afirmaciones/entidad suelta, "A o B" u opiniones explícitas
  if (!pend && isQ && !asksOp && !wantsInfo && hits.length < 2) return null;
  const pick = ctx.pick;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const top = hits.slice(0, 3);
  const dom = top[0].e.dom;
  const nextFrom = (doms) => {
    const f = pick('ef_' + doms, D[doms].f);
    const m = f.match(/^(.*)@(\w*)$/);
    const q = m ? m[1] : f;
    const nd = m && m[2] ? (EXP[m[2]] || [m[2]]) : null;
    return { q, nd };
  };
  const dd = nextFrom(dom);
  if (NEG.test(n)) {
    const nm = top.map(h => h.e.name).join(' ni ');
    const t = pick('ent_neg', NEGR).replace('${n}', nm) + ' ' + pick('ent_negq', NEGQ);
    return { text: t, next: [dom] };
  }
  const cm = (e) => pick('ec_' + e.id, e.c);
  let body;
  if (top.length === 1) body = cm(top[0].e);
  else {
    const k = top.slice(0, 2).map(h => h.e.dom + ':' + h.e.name);
    const pk = PAIR[k.join('+')] || PAIR[k.slice().reverse().join('+')];
    if (pk) body = pk;
    else body = top.map(h => h.e.name + ': ' + first(cm(h.e))).join(' ') + ' ' + pick('ent_multi', MULTI);
  }
  const conf = /^!/.test(body) || top.every(h => h.e.c.some(x => x[0] === '!'));
  body = body.replace(/^!/, '');
  if (isQ && asksOp && !conf) body += ' ' + pick('ent_disc', DISC);
  const asked = /\?/.test(body);
  const out = asked ? body : body + ' ' + dd.q;
  return { text: cap(out), next: asked ? [dom] : dd.nd };
}
