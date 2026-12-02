/* Palabras clave del Sergio-bot (datos). Se leen en banco.js y ponderan, ademas del parecido, cada intencion del banco.
   Por intencion hay dos niveles de aportacion (1, 2) de palabras sueltas ("1:", "2:") y de duos ("d1:", "d2:"; un nivel 3 se probo y no mejoro nada, asi que se quito).
   Un duo son dos o mas palabras que deben aparecer en la frase en cualquier orden y sin tener que ir juntas; se separan con "|".
   Todo va en minusculas y sin tildes. Una palabra repetida en muchas intenciones pesa menos (se reparte). No contiene hechos de Sergio. */
export const CLAVES = `
# saludo
1: hola buenas buenos wenas ey hey saludos hello ola holi epa buen
2: dias tardes noches buenisimas quillo tio hombre colega chavales
d1: buen dia|buenas tardes|buenas noches|que tal|que hay|que onda|que pasa
d2: hola bot|hey bot|buenas bot|hola que|hola buenas|que hay nuevo|que se cuenta|como andamos

# como_estas
1: estas andas llevas sientes encuentras trata va vas bien mal
2: dia hoy semana jornada animo cuerpo vida ratito
d1: como estas|como andas|como te va|que tal estas|que tal vas|como llevas|como te sientes
d2: tal llevas|tal jornada|tal dia|como encuentras|tal semana|va vida|llevas dia|llevas jornada

# que_haces
1: haces haciendo ocupado ocupada entretenido planes
2: ahora mismo momento rato tardes
d1: que haces|que estas haciendo|en que estas|que andas haciendo|que cuentas|estas haciendo
d2: haces ahora|haciendo ahora|estas ahora|andas ahora|estas ocupado|haces ahi

# aburrido
1: aburro aburrido aburrida aburrimiento aburre tostada plomo pereza asco muerto
2: entretenme entretenerme entretener distraeme distraer diviertas divertido hacer tarde nada rollo sosa
d1: me aburro|estoy aburrido|estoy aburrida|muerto asco|entretenme rato
d2: aburro mucho|tarde aburrida|aburro monton|hacer tarde|hacer finde|sacame aqui|aburrimiento total

# despedida
1: adios chao ciao hasta luego pronto piro marcho voy vemos cuidate agur bye
2: mañana manana tarde noche dentro tengo ir
d1: hasta luego|hasta pronto|hasta mañana|nos vemos|me voy|me tengo que ir|me piro|me marcho|cuidate mucho
d2: tengo ir|voy ya|pues nada|hasta otra|nos vemos pronto|hasta la proxima

# gracias
1: gracias agradezco agradecido agradecida agradecimiento grazie thanks genial perfecto
2: mil muchas ayuda ayudarme favor detalle amable majo
d1: muchas gracias|mil gracias|te agradezco|gracias por|gracias bot|te lo agradezco|gracias de verdad
d2: gracias ayuda|gracias todo|gracias mucho|agradezco ayuda|gracias tiempo|muy amable|eres amable

# insulto
1: tonto inutil idiota imbecil estupido gilipollas pesado basura malo cansino
2: remate asco horrible aburres odio cutre fatal
d1: eres tonto|eres inutil|eres idiota|eres malo|eres pesado|que malo eres|vaya mierda|no sirves
d2: eres basura|no vales|que asco|eres cutre|das pena|vaya inutil|tonto remate

# piropo
1: guapo guapa majo simpatico genial crack grande campeon gracioso encantador increible
2: bot listo inteligente lindo maravilloso bueno divertido
d1: que guapo|que majo|que simpatico|eres genial|eres guapo|eres crack|eres el mejor|me caes bien|me encantas
d2: guapo bot|eres listo|eres gracioso|eres divertido|eres majo|que bueno|bot genial|me gustas

# risa
1: jaja jajaja jajajaja jeje jiji lol xd haha risa gracioso gracia mato muerto muero
2: partir partido descojono troncho matado
d1: me has matado|me parto|me troncho|me muero de risa|me descojono|que gracia|que risa
d2: jaja matado|jaja bueno|jaja gracioso|me has partido|has hecho reir|jaja buena|me rio

# chiste
1: chiste chistes broma bromas reir risa gracioso humor chascarrillo cuento
2: malo bueno cuentame suelta cuenta dime sorprendeme anecdota gracia
d1: cuentame un chiste|dime un chiste|otro chiste|un chiste|hazme reir|algo gracioso|haz un chiste
d2: chiste malo|chiste bueno|suelta chiste|cuenta chiste|haz reir|algo reir|dime algo gracioso|cuentame algo gracioso

# que_puedes
1: puedes sabes sirves ayudar hacer capaz funciones capacidades temas
2: cosas ayuda utilidad servicio hablar tratar
d1: que puedes hacer|que sabes hacer|para que sirves|en que me puedes ayudar|que cosas sabes|de que sabes|que ofreces
d2: sabes hacer|puedes ayudarme|sirves para|cosas sabes|que temas|de que hablas|de que puedes hablar

# eres_bot
1: bot robot maquina persona humano real programa automata
2: hablo hablando eres vivo
d1: eres un bot|eres un robot|eres una persona|eres humano|eres real|hablo con un bot|hablo con una persona|hablo con una maquina
d2: persona maquina|bot persona|eres maquina|estoy hablando|eres de verdad|bot real

# eres_ia
1: ia inteligencia artificial chatgpt gpt openai modelo llm gemini claude algoritmo api
2: usas utilizas funcionas tecnologia neuronal aprendizaje
d1: eres una ia|usas ia|inteligencia artificial|como chatgpt|eres chatgpt|usas chatgpt|usas gpt|eres gpt|tienes ia
d2: ia chatgpt|usas inteligencia|usas api|usas modelo|con ia|sin ia|eres modelo|modelo lenguaje

# como_funcionas
1: funcionas funcionamiento funciona programado programada codigo reglas mecanismo
2: sistema hecho hacen construido arquitectura tripas
d1: como funcionas|como estas programado|como estas hecho|como te han hecho|por dentro|como eres por dentro|como va esto
d2: funcionas dentro|funcionas manera|funcionas reglas|que hay dentro|funciona esto|como respondes

# creador
1: creador creo crea hizo programo programador autor desarrollador quien dueño
2: creaste construyo invento diseño inventor
d1: quien te hizo|quien te creo|quien te programo|tu creador|quien es tu creador|quien te ha hecho|quien esta detras
d2: te hizo|te creo|te programo|quien hizo|detras bot|tu autor|tu dueño|quien te invento

# memoria_bot
1: acuerdas recuerdas memoria recuerdo olvidas olvido recordar guardas antes anterior
2: dijimos hablamos dicho dije mencione conversacion hilo
d1: te acuerdas|recuerdas lo|tienes memoria|te acuerdas de|recuerdas mi|se te olvida|has olvidado|lo que hablamos
d2: acuerdas antes|acuerdas hablamos|recuerdas dije|recuerdas nombre|memoria bot|antes dicho|hablamos antes|dije antes

# privacidad
1: privacidad privado datos servidor guardas guardado espia espiar internet nube cookies secreto seguro
2: mensajes conversaciones lees leer envias ves almacenas
d1: guardas mis mensajes|guardas mis datos|eres privado|es privado|me espias|va a un servidor|donde van mis mensajes|lo que escribo
d2: datos servidor|mensajes servidor|guardas servidor|escribo servidor|leen mensajes|alguien lee|quien lee

# nombre_bot
1: nombre llamas llamo apodo significa porque bautizado
2: asi bot origen apellido
d1: como te llamas|por que te llamas|cual es tu nombre|tu nombre|por que te llamas sergio|por que sergio bot|que nombre
d2: llamas asi|nombre sergio|porque llamas|llamas sergio|llamas bot|te llaman|nombre tienes

# sentimientos
1: sientes sentimientos emociones feliz triste alegre enfadado siente corazon amor miedo
2: sentir emocion pena solo soledad alma consciencia vivo
d1: sientes algo|tienes sentimientos|tienes emociones|eres feliz|estas triste|te sientes solo|tienes corazon|tienes alma
d2: sientes cuando|sientes hablas|sientes conmigo|sentimientos bot|feliz bot|solo bot|te da pena|te pones triste

# vida_bot
1: duermes comes bebes casa familia cumpleaños cumples nacimiento edad años hermanos mascota
2: dormir comer cuantos tienes nacido nacer apagas apagar
d1: tu edad|cuantos años tienes|donde vives|cuando naciste|tienes familia|tienes hermanos|tienes mascota|tu cumpleaños
d2: duermes noche|vives donde|comes algo|bebes algo|años tienes|tienes casa|vives ordenador|apagas noche

# idiomas_bot
1: idiomas idioma ingles frances aleman catalan lengua hablas habla italiano portugues
2: español castellano traducir traduces multilingue
d1: hablas ingles|hablas idiomas|que idiomas hablas|hablas español|hablas catalan|en que idioma|hablas frances
d2: idiomas hablas|solo español|ingles bot|idioma bot|traduces ingles|hablas aleman|lengua hablas|hablas otros

# sergio_quien
1: sergio quien persona chaval chico tio personaje conoces conoce presentame
2: dime cuentame hablame sobre acerca tal ese esa
d1: quien es sergio|quien es ese sergio|hablame de sergio|cuentame de sergio|dime de sergio|que sabes de sergio|conoces a sergio|sobre sergio
d2: quien sergio|dime sergio|cuentame sergio|ese sergio|tal sergio|descripcion sergio

# sergio_edad
1: edad años cumple cumpleaños naciste nacio nacimiento mayor menor joven viejo
2: sergio tiene cuantos cumplio fecha
d1: cuantos años tiene sergio|edad de sergio|que edad tiene sergio|cuando cumple sergio|sergio tiene años|es mayor sergio|es joven sergio
d2: años sergio|edad sergio|sergio cumpleaños|sergio nacio|sergio cuantos|sergio nacimiento

# sergio_origen
1: origen pueblo ciudad nacio natal procedencia segovia cuellar castilla vive donde
2: sergio es viene sale hogar tierra
d1: de donde es sergio|de que pueblo es sergio|donde vive sergio|donde nacio sergio|de que ciudad es sergio|es de cuellar|es de segovia
d2: pueblo sergio|sergio ciudad|sergio donde|sergio segovia|sergio cuellar|sergio pueblo

# sergio_estudios
1: estudia estudios estudiado carrera grado cocina gastronomia universidad facultad ciclo formacion
2: sergio estudiando cursa curso titulo escuela
d1: que estudia sergio|que carrera hace sergio|estudia sergio|que estudia|que carrera|que ha estudiado sergio|que estudios tiene sergio
d2: carrera sergio|sergio estudia|sergio estudios|sergio cocina|estudia cocina|sergio universidad|sergio curso

# sergio_gustos
1: gusta gustan gustos aficiones aficion hobbies hobby disfruta pasa favorito favoritos molan flipa
2: sergio libre ocio hace cosas
d1: que le gusta a sergio|que hobbies tiene sergio|que aficiones tiene sergio|que hace sergio en su tiempo libre|que le mola|le gusta sergio
d2: gusta sergio|sergio hobbies|sergio aficiones|sergio tiempo libre|sergio molan|sergio favorito|sergio disfruta

# sergio_equipo
1: equipo madrid atleti barça barcelona futbol hincha seguidor aficionado merengue colchonero
2: sergio va club liga
d1: de que equipo es sergio|de que equipo va sergio|es del madrid|sergio es del madrid|que equipo sigue sergio|es hincha de|sergio es madridista
d2: equipo sergio|sergio madrid|sergio futbol|sergio hincha|sergio aficionado|madrid sergio|sergio atleti

# sergio_altura
1: altura mide alto alta bajo estatura metro centimetros cm medida talla
2: sergio cuanto grande pequeño
d1: cuanto mide sergio|es alto sergio|que altura tiene sergio|que estatura tiene sergio|mide mucho|es bajo sergio|cuanto mide
d2: altura sergio|sergio mide|sergio alto|sergio estatura|sergio metro|sergio bajo|sergio talla

# sergio_pareja
1: pareja novia novio ligar liga soltero soltera casado relacion enamorado saliendo ligue
2: sergio tiene alguien amor
d1: tiene novia sergio|esta soltero sergio|sergio tiene pareja|sergio esta con alguien|esta saliendo con alguien|tiene novio sergio
d2: sergio novia|novia sergio|sergio pareja|sergio soltero|sergio relacion|sergio ligue|sergio enamorado|sergio amor

# sergio_trabajo
1: trabajo trabaja trabajar curro empleo empleado ocupacion profesion oficio dedica sueldo
2: sergio donde jefe empresa
d1: en que trabaja sergio|a que se dedica sergio|trabaja sergio|tiene trabajo sergio|donde trabaja sergio|que hace sergio|de que trabaja
d2: trabajo sergio|sergio trabajo|sergio curro|sergio empleo|sergio dedica|sergio profesion|sergio empresa

# sergio_feminista
1: feminista feminismo feminismos igualdad machismo mujeres derechos
2: sergio es cree apoya defiende
d1: es feminista sergio|sergio es feminista|que opina sergio del feminismo|sergio feminismo|defiende la igualdad|es machista sergio
d2: feminista sergio|sergio igualdad|sergio mujeres|sergio machista|sergio derechos

# edad_yo
1: tengo edad años cumplo nacido nací naci joven viejo
2: yo mi soy cumpleaños
d1: tengo años|mi edad|tengo 18|tengo 20|tengo 25|tengo 30|cumplo años|soy mayor
d2: tengo edad|yo años|mi cumpleaños|soy joven|tengo muchos|yo edad|naci en|nacido en

# edad_usuario
1: edad años echas calculas aparento digo adivina adivinas mayor joven
2: tengo mi cuantos yo
d1: cuantos años tengo|cuantos años me echas|que edad tengo|adivina mi edad|adivinas mi edad|cuantos años crees|que edad crees
d2: años echas|años tengo|edad adivina|tengo adivina|cuantos tengo|me echas|edad mia|aparento años

# origen_yo
1: soy vivo vengo nacido naci pueblo ciudad barrio origen madrid valencia sevilla barcelona
2: mi tierra zona region provincia
d1: soy de|vivo en|vengo de|naci en|soy del pueblo|soy de madrid|soy de valencia|soy de sevilla|soy de barcelona
d2: soy valencia|soy madrid|soy sevilla|vivo madrid|vivo ciudad|vengo pueblo|mi pueblo|mi ciudad

# estudios_yo
1: estudio estudiando carrera grado universidad facultad instituto cole colegio ciclo master oposiciones
2: yo mi soy curso ingenieria medicina derecho informatica
d1: yo estudio|estoy estudiando|mi carrera|estudio en|estudio ingenieria|estudio medicina|estudio derecho|voy a la universidad
d2: estudio carrera|estudio universidad|estudio grado|estudio instituto|voy instituto|voy cole|mi cole|mi universidad

# gustos_yo
1: gusta gustan encanta flipa molan mola favorito adoro amo disfruto aficion aficiones hobby
2: me mi yo mis cosas
d1: me gusta|me encanta|me flipa|me mola|mis aficiones|mis gustos|mi hobby|mi favorito|me gustan
d2: me gusta mucho|encanta hacer|gusta hacer|mis cosas|gusta mas|me apasiona|me chifla

# vermu_gusto
1: vermu vermut vermouth aperitivo copa copita sifon aceituna
2: me gusta encanta tomo bebo pido disfruto
d1: me gusta el vermu|me encanta el vermu|tomo vermu|bebo vermu|amo el vermu|soy de vermu|me flipa el vermu|me mola el vermu
d2: vermu gusta|vermu encanta|vermu tomo|vermu bebo|vermu fan|vermu amante

# videojuegos_gusto
1: videojuegos videojuego juegos juego jugar consola gamer jugador pc steam
2: me gusta mucho encanta
d1: me gustan los videojuegos|juego videojuegos|soy gamer|me encantan los videojuegos|juego mucho|juego a|juego en
d2: videojuegos gusto|videojuegos me|gamer yo|juego pc|juego consola|juego online

# baloncesto_gusto
1: baloncesto basket nba canasta balon liga encesto jugador triples
2: me gusta juego jugaba
d1: me gusta el baloncesto|juego al baloncesto|juego baloncesto|me flipa el baloncesto|me encanta el basket|juego al basket|veo baloncesto
d2: baloncesto gusto|baloncesto me|basket me|baloncesto yo|baloncesto desde|baloncesto jugador

# equipo_yo
1: equipo madrid atleti barça barcelona betis sevilla valencia athletic hincha seguidor aficionado
2: soy yo mi desde pequeño futbol
d1: soy del|soy del madrid|soy del atleti|soy del barça|soy del betis|soy hincha|mi equipo|voy con el|soy de un equipo
d2: soy madrid|soy atleti|soy barça|equipo yo|mi equipo es|hincha desde|del atleti|del madrid

# altura_yo
1: mido altura alto alta bajo baja estatura metro centimetros cm talla
2: yo mi soy
d1: yo mido|mi altura|soy alto|soy bajo|mi estatura|soy muy alto|soy muy bajo
d2: mido metro|mido cm|soy alta|soy baja|altura yo|altura mi|mi talla|mido casi

# feminismo_yo
1: feminista feminismo igualdad machismo mujeres derechos soy yo
2: me mi creo opino pienso
d1: soy feminista|yo soy feminista|me parece bien el feminismo|creo en la igualdad|apoyo el feminismo|defiendo la igualdad
d2: feminista yo|yo feminismo|feminismo me|igualdad me|opino feminismo|pienso feminismo|apoyo mujeres|igualdad creo

# pareja_yo
1: novia novio pareja soltero soltera casado casada relacion ligar ligue enamorado enamorada
2: tengo yo mi estoy soy
d1: tengo novia|tengo novio|tengo pareja|estoy soltero|estoy soltera|estoy casado|no tengo novia|no tengo pareja|mi novia
d2: tengo pareja|novia yo|novio yo|estoy enamorado|estoy con alguien|mi pareja|mi novio|estoy saliendo

# familia_yo
1: familia padres madre padre hermano hermana hermanos abuelo abuela primo tio tia hijo hija
2: tengo mi mis yo vivo
d1: tengo hermanos|mi familia|mis padres|mi madre|mi padre|mi hermano|mi hermana|tengo un hermano|mis abuelos
d2: familia yo|tengo familia|vivo padres|mis hermanos|mis primos|mi abuela|mi abuelo|mi tio

# favoritos_yo
1: favorito favorita favoritos preferido preferida mejor top
2: mi mis cual cuales
d1: mi favorito|mi favorita|mi plato favorito|mi pelicula favorita|mi cancion favorita|mi comida favorita|cual es mi favorito
d2: favorito mi|favorita mi|mis favoritos|mi preferido|mi preferida|mi mejor|mi top

# trabajo_yo
1: trabajo curro empleo jefe empresa oficina sueldo turno practicas
2: yo mi tengo estoy
d1: trabajo en|yo trabajo|mi trabajo|tengo trabajo|trabajo de|mi curro|mi jefe|trabajo como|busco trabajo
d2: trabajo yo|mi empresa|mi oficina|mi sueldo|mi turno|mis practicas|curro en|curro de

# cuellar
1: cuellar segovia castilla pueblo encierros castillo mudejar
2: hablemos hablame cuentame sabes conoces
d1: hablemos de cuellar|que sabes de cuellar|conoces cuellar|cuellar segovia|el pueblo de sergio|cuellar pueblo|cuentame de cuellar
d2: cuellar sabes|cuellar conoces|cuellar cuentame|cuellar encierros|cuellar castillo|cuellar fiestas|segovia pueblo

# cocina_gusto
1: guisar guiso fogones chef platos
2: gusta encanta domingos casa hago preparo hacer
d1: me gusta cocinar|me encanta cocinar|cocino mucho|me gusta la cocina|me va la cocina|me flipa cocinar|cocino en casa
d2: cocinar gusta|cocinar encanta|cocinar domingos|cocino domingos|cocino casa|cocinar mucho|cocina mucho|cocina gusto

# receta_facil
1: receta recetas facil rapida rapido sencilla sencillo cocinar plato preparar cena comida
2: dame dime recomienda algo idea noche hoy minutos
d1: receta facil|receta rapida|dame una receta|dime una receta|algo facil de cocinar|que cocino|receta sencilla|plato facil
d2: receta noche|receta hoy|receta minutos|cocinar rapido|cocinar facil|plato rapido|plato sencillo|idea cena

# consejo_pasta
1: pasta espaguetis macarrones tallarines fideos cocer hervir agua sal dente salsa
2: pega pegue pegan truco consejo punto minutos
d1: como cocer la pasta|pasta no se pegue|pasta al dente|punto de la pasta|como hacer pasta|cuanto tiempo la pasta|pasta se pega
d2: pasta pega|pasta truco|pasta sal|pasta agua|pasta punto|espaguetis agua|macarrones punto|cocer macarrones

# consejo_huevo
1: huevo huevos frito fritos cocido duro pasado agua revuelto escalfado punto clara yema
2: truco consejo salga perfecto hacer cocer
d1: huevo frito|huevo cocido|huevo duro|huevo perfecto|como hacer un huevo|cuanto tiempo el huevo|huevos revueltos|huevo escalfado
d2: huevo truco|huevo consejo|huevo punto|huevos cocer|huevo salga|huevo pasado|huevos puntos

# consejo_arroz
1: arroz grano caldo agua suelto pasado blanco socarrat cocer pegado
2: cuanta cuanto echo hago punto truco
d1: cuanta agua arroz|como hacer arroz|arroz suelto|arroz blanco|punto del arroz|arroz pasado|arroz se pega|cuanto arroz
d2: arroz agua|arroz truco|arroz punto|arroz cocer|arroz caldo|arroz tiempo|arroz medida

# consejo_cebolla
1: cebolla cebollas llorar lloro picar cortar lagrimas ojos pochar caramelizar
2: truco evitar sin hago
d1: cebolla llorar|no llorar cebolla|cortar cebolla|picar cebolla|llorar cortando|cebolla ojos|pochar cebolla|caramelizar cebolla
d2: cebolla truco|cebolla evitar|cebolla lagrimas|cebolla cortar|cebolla picar|cebolla pochar|cortando cebolla|cebolla sin

# consejo_cuchillos
1: cuchillo cuchillos cuchilla filo afilar afilado comprar cocina chef acero
2: que cual mejor recomiendas compro
d1: que cuchillo|que cuchillo compro|cuchillo cocina|cuchillo chef|afilar cuchillo|cuchillos buenos|comprar cuchillo|mejor cuchillo
d2: cuchillo comprar|cuchillo mejor|cuchillo recomiendas|cuchillo afilar|cuchillo filo|cuchillos cocina|cuchillos recomendados

# que_cenar
1: cenar cena cenamos ceno cenas noche comer comida plan menu
2: hoy ayuda idea sugerencia
d1: que ceno|que cenar|que cenamos|no se que cenar|que cenar hoy|idea para cenar|que hago de cenar|que cocino esta noche
d2: cenar hoy|cenar noche|cenar ayuda|cenar idea|cena hoy|cena noche|cena idea|cena ayuda

# tortilla_debate
1: tortilla patata cebolla huevo jugosa cuajada debate patatas con sin
2: cebolla sin con jugosa cuajada
d1: con cebolla o sin cebolla|tortilla con cebolla|tortilla sin cebolla|tortilla jugosa|tortilla cuajada|tortilla de patata
d2: tortilla cebolla|tortilla patata|tortilla jugosa|tortilla cuajada|tortilla debate|tortilla sin|tortilla con|cebolla tortilla

# pizza_pina
1: pizza pina hawaiana crimen herejia ananas queso jamon
2: opinas sobre crimen pecado ultraje
d1: pizza con pina|pina pizza|pizza hawaiana|pina en la pizza|crimen pizza|pizza herejia|opinas pizza pina
d2: pina crimen|pizza crimen|pizza opinas|pizza opinion|hawaiana opinas|pina herejia|pina queso|pizza jamon

# cafe
1: cafe cafes cafeina cortado leche cappuccino expreso taza descafeinado
2: tomas bebes mañana desayuno madrugada
d1: te gusta el cafe|tomas cafe|cafe por las mañanas|cafe con leche|cafe solo|cafe cortado|bebes cafe|tomas un cafe
d2: cafe tomas|cafe gusta|cafe mañana|cafe desayuno|cafe leche|cafe bebes

# paella
1: paella arroz valenciana valencia chorizo pollo conejo socarrat mariscos
2: lleva herejia receta hacer bien
d1: paella chorizo|paella valenciana|como hacer paella|la paella lleva|paella con chorizo|paella herejia|buena paella|paella de marisco
d2: paella lleva|paella receta|paella hacer|paella arroz|paella pollo|paella conejo|paella marisco

# vermu_que
1: vermu vermut vermouth que es significa aperitivo bebida licor vino
2: explicame definicion consiste
d1: que es el vermu|que es vermu|que significa vermu|que es el vermut|que es eso del vermu|vermu que es|vermu explicame|vermu definicion
d2: vermu que|vermu significa|vermu bebida|vermu licor|vermu vino|vermu aperitivo|vermu consiste

# vermu_consejo
1: vermu vermut vermouth servir sirve beber tomar hielo naranja aceituna sifon rodaja bien
2: como se sirve preparar prepara mejor
d1: como se sirve vermu|como se toma vermu|como se bebe vermu|vermu con hielo|vermu con naranja|vermu con aceituna|vermu bien servido|como servir vermu
d2: vermu servir|vermu hielo|vermu naranja|vermu aceituna|vermu sifon|vermu preparar|vermu mejor|vermu rodaja

# vermu_hora
1: vermu vermut vermouth hora cuando toca momento mediodia domingo aperitivo antes comer
2: que a temprano tarde
d1: a que hora vermu|cuando toca vermu|hora del vermu|que hora vermu|cuando se toma vermu|vermu a mediodia|vermu domingo|vermu antes de comer
d2: vermu hora|vermu toca|vermu cuando|vermu mediodia|vermu momento|vermu antes

# plan_finde
1: plan planes finde fin semana sabado domingo viernes salir hacer recomiendas ideas
2: que algo hacemos hago opciones sugerencia
d1: plan finde|plan para el finde|que hacemos el finde|que hago el finde|plan fin de semana|que plan|idea para el finde|plan sabado
d2: plan sabado|plan domingo|plan viernes|plan semana|finde ideas|finde recomiendas|finde hacemos|finde hago

# baloncesto_nba
1: baloncesto basket nba liga acb lakers celtics playoffs final campeon mvp partido jugador
2: gana ganara año temporada crees
d1: quien gana la nba|quien ganara la nba|liga de baloncesto|partido de la nba|quien gana la liga|nba este año|mvp de la nba|campeon de la nba
d2: nba gana|nba ganara|nba campeon|nba mvp|nba temporada|baloncesto liga|baloncesto gana|baloncesto partido

# futbol_resultados
1: futbol resultado resultados partido quedo marcador gol goles liga ayer gano perdio empate jornada
2: como quedo madrid atleti barça barcelona champions
d1: como quedo el partido|como quedo el madrid|como quedo el atleti|resultado del partido|resultado de ayer|quien gano ayer|quien gano el partido|cuanto quedo
d2: partido ayer|partido quedo|resultado madrid|resultado atleti|resultado barça|partido gano|marcador partido|goles partido

# futbol_debate
1: futbol messi cristiano ronaldo mbappe vinicius mejor jugador debate cabra balon oro
2: quien es mejor
d1: messi o cristiano|cristiano o messi|quien es mejor messi|mejor jugador del mundo|el mejor del mundo|el cabra|messi cristiano|quien es mejor
d2: messi mejor|cristiano mejor|mejor jugador|mejor futbolista|mejor delantero|futbol debate|messi ronaldo

# deporte_gym
1: gimnasio gym ejercicio ejercicios entrenar entreno entrenamiento pesas rutina musculos correr fitness
2: aconsejas recomiendas empezar mejor para hacer
d1: ejercicios gimnasio|que ejercicios hago|rutina de gimnasio|rutina gym|empezar gimnasio|empezar a entrenar|como entrenar|ejercicio para
d2: gimnasio rutina|gimnasio empezar|gym rutina|gym ejercicios|entrenar musculos|entrenar pesas|correr consejo

# videojuegos_reco
1: videojuego videojuegos juego juegos recomiendas recomienda recomendacion jugar bueno mejor nuevo steam
2: algo dame dime aconsejas
d1: recomiendame un videojuego|que videojuego me recomiendas|recomiendas un juego|juego bueno|que juego|mejor videojuego|juego para jugar|dame un juego
d2: juego recomiendas|juego nuevo|videojuego recomendacion|videojuego bueno|juegos recomendados|jugar algo|juego steam

# consola_debate
1: consola playstation ps5 ps4 xbox nintendo switch pc mejor debate steam
2: cual elegir comprar
d1: playstation o xbox|ps5 o xbox|xbox o playstation|switch o ps5|consola o pc|que consola|mejor consola|que consola compro
d2: playstation xbox|ps5 xbox|switch ps5|consola mejor|consola comprar|consola elegir|pc consola|nintendo sony

# jugamos
1: jugamos jugar juego partida echamos echar jugando juguemos reto desafio
2: algo quiero vamos
d1: jugamos a algo|echamos una partida|jugamos|quieres jugar|vamos a jugar|jugamos algo|echamos algo|una partida
d2: jugar algo|jugar contigo|partida contigo|echamos partida|echamos juego|juego contigo|quiero jugar|jugamos ahora

# web_tres_raya
1: tres raya tablero cruces circulos ficha minimax imposible ganar
2: jugar quiero partida contigo
d1: tres en raya|jugar al tres en raya|quiero jugar al tres en raya|3 en raya|jugar tres en raya|tres en raya contigo|partida tres en raya
d2: tres raya jugar|tres raya partida|tres raya contigo|tres raya ganar|tres raya imposible|tres raya quiero|tres raya web

# web_ajedrez
1: ajedrez chess tablero piezas stockfish peon torre alfil caballo jaque mate
2: jugar partida quiero puedo
d1: jugar al ajedrez|jugamos al ajedrez|quiero jugar ajedrez|ajedrez contigo|partida de ajedrez|puedo jugar al ajedrez|ajedrez aqui|ajedrez web
d2: ajedrez jugar|ajedrez partida|ajedrez contra|ajedrez puedo|ajedrez stockfish|ajedrez nivel|ajedrez quiero

# web_futbol
1: penaltis penalti faltas barrera portero gol tanda chutar disparo muerte subita futbol minijuego
2: web pagina donde esta juego tiro
d1: penaltis de la web|donde estan los penaltis|jugar penaltis|tirar penaltis|jugar a las faltas|futbol de la web|minijuego de futbol|juego de futbol
d2: penaltis web|penaltis donde|penaltis jugar|faltas barrera|faltas jugar|portero aprende|futbol minijuego|futbol web

# web_match
1: match tarjetas tarjeta swipe deslizar desliza deslizo modo like gustar descartar
2: como funciona web pagina
d1: modo match|como funciona el match|deslizar tarjetas|como deslizo|swipe tarjetas|lo de deslizar|modo match funciona|que es el match
d2: match funciona|match tarjetas|match deslizar|tarjetas deslizar|tarjetas swipe|tarjetas funciona|swipe funciona

# web_compatibilidad
1: compatibilidad test porcentaje nombre compatible afinidad resultado calcula pareja
2: sale como cuanto soy yo mi
d1: test de compatibilidad|cuanto soy compatible|compatibilidad con sergio|porcentaje de compatibilidad|como sale el test|calcular compatibilidad|resultado del test
d2: compatibilidad porcentaje|compatibilidad nombre|compatibilidad test|compatibilidad resultado|test porcentaje|test nombre|test sale|test calcula

# web_tema
1: tema oscuro claro modo noche dia brillo colores apariencia luz
2: poner cambiar activar quitar pagina web
d1: modo oscuro|modo claro|tema oscuro|tema claro|poner modo oscuro|cambiar tema|activar modo oscuro|quitar modo oscuro
d2: oscuro pagina|oscuro web|oscuro poner|claro poner|tema cambiar|tema poner|modo noche|modo dia

# web_galeria
1: fotos foto galeria imagenes imagen fotografias album collage carrusel ver visor
2: donde veo web pagina hay sergio
d1: ver las fotos|donde veo las fotos|galeria de fotos|fotos de sergio|fotos de la web|donde estan las fotos|hay fotos|ver fotos
d2: fotos donde|fotos web|fotos pagina|fotos ver|galeria donde|galeria ver|galeria web|imagenes web

# web_que_es
1: web pagina sitio proposito sirve esto para que hay contenido hacer aqui
2: sirve es esta
d1: para que sirve esta pagina|para que sirve la web|que es esta pagina|que es esta web|que hay aqui|que se hace aqui|de que va esta web|que es esto
d2: pagina sirve|web sirve|pagina que|web que|pagina para|web para|sitio para|esto para

# estudiar_consejo
1: estudiar estudio estudiando examenes examen apuntes memorizar concentrar concentracion tecnicas metodo repasar repaso
2: como mejor consejo truco aprender
d1: como estudiar|como estudio mejor|consejos para estudiar|truco para estudiar|estudiar mejor|como estudio para|tecnicas de estudio|como memorizar
d2: estudiar mejor|estudiar consejo|estudiar truco|estudiar tecnica|estudiar metodo|estudiar examenes|apuntes repasar|concentrarme estudiar

# examen_nervios
1: examen examenes nervios nervioso nerviosa histerico miedo suspender suspenso ansiedad agobiado agobio
2: mañana manana tengo estoy hoy semana
d1: tengo un examen|examen mañana|estoy nervioso|estoy histerico|me da miedo el examen|examen manana|miedo a suspender|tengo examenes
d2: examen nervios|examen miedo|examen ansiedad|examen agobio|examen histerico|nervios examen|suspender miedo|examen estoy

# procrastinar
1: procrastino procrastinar procrastinacion posponer pereza vago vaga dejando dejo tarde gandulear
2: sin hacer nada semana estudiar trabajo
d1: procrastino|procrastinar|dejo todo para ultimo momento|no hago nada|no me pongo|me da pereza|llevo sin hacer nada|todo para mañana
d2: procrastino semana|procrastino sin|pereza estudiar|pereza trabajo|dejo para luego|no empiezo|no empiezo nunca

# cansado_estres
1: cansado cansada estres estresado estresada agotado agotada reventado reventada saturado quemado agobiado fundido
2: estoy muy mucho trabajo dia semana
d1: estoy cansado|estoy estresado|estoy agotado|estoy reventado|estoy quemado|estoy agobiado|estoy fundido|estoy saturado
d2: cansado trabajo|cansado dia|estres trabajo|estres mucho|agotado semana|reventado trabajo|agobiado trabajo|quemado trabajo

# contento
1: contento contenta feliz alegre alegria emocionado emocionada genial bien noticia noticias buenas
2: estoy hoy super muy mucho
d1: estoy contento|estoy feliz|estoy emocionado|buenas noticias|tengo buenas noticias|estoy muy contento|estoy super contento|hoy estoy genial
d2: contento hoy|feliz hoy|feliz mucho|noticias buenas|emocionado hoy|alegre hoy|contento noticias|feliz noticia

# hambre_tu
1: hambre comes comer apetito hambriento sed cenar desayunar comida entra tienes
2: bot alguna vez tu ti
d1: tienes hambre|te entra hambre|comes algo|tu comes|te da hambre|tu tienes hambre|que comes|que te gusta comer
d2: hambre bot|hambre alguna|hambre tu|comes bot|comes alguna|entra hambre|da hambre|hambre vez

# sueno_tu
1: duermes dormir sueño sueno cama sueñas suenas descansas descansar siesta cansado
2: bot ti noche
d1: tu duermes|duermes alguna vez|tienes sueño|duermes bot|descansas alguna vez|duermes de noche|sueñas|tu sueñas
d2: duermes tu|duermes noche|sueño bot|sueño tu|descansas bot|siesta bot|cama bot|duermes o

# buenas_noches
1: noches dormir cama acostar acuesto duermo sueños descansa descansar nocturno buenas
2: voy me ya hasta mañana
d1: buenas noches|me voy a dormir|me voy a la cama|a dormir|que descanses|dulces sueños|me acuesto|hasta mañana buenas noches
d2: noches dormir|dormir ya|cama ya|voy dormir|voy cama|me acuesto ya|descansa noches|sueños noches

# sentido_vida
1: sentido vida existencia universo proposito filosofia estamos mundo existir
2: cual entonces
d1: sentido de la vida|cual es el sentido|sentido de la existencia|para que estamos aqui|por que existimos|que sentido tiene|proposito de la vida|para que vivimos
d2: sentido vida|sentido existencia|sentido universo|vida proposito|vida para que|existencia sentido|vida filosofia|universo sentido

# absurdo_animal
1: animal animales perro gato leon tigre elefante pelear lucharias ganaria duelo bestia
2: contra vs mejor mas fuerte
d1: pelear contra un|lucharias contra|quien ganaria|animal mas fuerte|perro o gato|leon o tigre|elefante o|tiburon o
d2: animal pelear|animal ganaria|animal fuerte|pelear animal|animal contra|animal duelo|leon tigre|perro gato

# absurdo_apocalipsis
1: apocalipsis zombi zombis fin mundo sobrevivir supervivencia invasion alienigenas meteorito
2: harias haces pasaria
d1: apocalipsis zombi|que harias en un apocalipsis|fin del mundo|sobrevivir al apocalipsis|invasion zombi|invasion alienigena|si hubiera apocalipsis|zombis
d2: apocalipsis harias|apocalipsis sobrevivir|zombi harias|zombi sobrevivir|fin mundo harias|fin mundo sobrevivir|invasion harias|meteorito harias

# absurdo_amor
1: amor enamorarse enamoras queres querer amar corazon cita romantico romance besar beso
2: puedes podrias bot tu conmigo
d1: te puedes enamorar|enamorarte de mi|te enamoras|puedes amar|me quieres|me amas|casate conmigo|sales conmigo
d2: amor bot|amor tu|enamorar bot|enamorar tu|querer bot|cita bot|cita conmigo|beso bot

# absurdo_oso_gorila
1: oso gorila pelear pelea lucha vs contra ganaria animal fuerza peleas
2: prefieres con entre quien
d1: oso o gorila|pelear con un oso|pelear con un gorila|oso contra gorila|gorila contra oso|oso vs gorila|prefieres pelear|quien gana oso gorila
d2: oso gorila|oso pelear|gorila pelear|oso ganaria|gorila ganaria|oso fuerza|gorila fuerza|oso pelea

# dato_curioso
1: dato datos curioso curiosidad curiosidades sabias cultura interesante trivia anecdota
2: dime cuentame cuenta suelta dame algo
d1: dato curioso|dime un dato|dime una curiosidad|cuentame una curiosidad|dame un dato|algo curioso|curiosidad del mundo|dato interesante
d2: dato dime|dato cuentame|dato dame|curiosidad dime|curiosidad cuentame|curiosidad algo|dato mundo

# consejo
1: consejo consejos aconsejas aconsejar recomiendas ayuda orientacion opinion sugerencia consultar vida
2: necesito dame pide dime mi
d1: necesito un consejo|dame un consejo|un consejo|consejo para mi vida|que me aconsejas|que me recomiendas|me puedes aconsejar|pedirte un consejo
d2: consejo necesito|consejo dame|consejo vida|consejos vida|aconsejas vida|aconsejas hacer|consejo dime|consejo ayuda

# motivacion
1: animo animos motivacion motivado desmotivado moral animame animar fuerzas empuje apoyo
2: dame necesito ando estoy bajo
d1: dame animos|necesito animos|animame|ando bajo de moral|estoy desmotivado|necesito motivacion|dame motivacion|me falta motivacion
d2: animos dame|animos necesito|moral bajo|motivacion necesito|motivacion dame|desmotivado estoy|animar necesito|apoyo necesito

# musica_gusto
1: musica canciones cancion cantante grupo banda rap rock pop reggaeton escuchas escucho playlist concierto
2: tipo gustos favorita
d1: que musica escuchas|que musica te gusta|que cancion te gusta|musica favorita|que escuchas|cantante favorito|grupo favorito|que escuchas normalmente
d2: musica escuchas|musica gusta|musica favorita|cancion gusta|cancion favorita|grupo gusta|cantante gusta|musica tipo

# pelis_series
1: peliculas pelicula series serie netflix cine ver recomienda maraton documental hbo
2: recomiendas dame
d1: que serie me recomiendas|que pelicula me recomiendas|recomiendame una serie|recomiendame una pelicula|que ver|que serie ver|que pelicula ver|serie buena
d2: serie recomiendas|serie ver|pelicula recomiendas|pelicula ver|series recomiendas|peliculas recomiendas|netflix recomiendas|cine recomiendas

# tiempo_clima
1: tiempo clima calor frio lluvia llueve sol nieve temperatura grados viento tormenta nublado
2: hace hoy mañana ahi aqui esta
d1: que tiempo hace|hace calor|hace frio|esta lloviendo|va a llover|que tiempo hace hoy|como esta el tiempo|temperatura hoy
d2: tiempo hoy|tiempo hace|calor ahi|frio ahi|lluvia hoy|llueve ahi|sol ahi|temperatura ahi

# noticias
1: noticias noticia actualidad periodico prensa titulares ultima hora informacion sucede pasa mundo
2: que hay hoy sabes
d1: que noticias hay|ultimas noticias|que pasa en el mundo|que ha pasado hoy|alguna noticia|noticias de hoy|que noticias|ultima hora
d2: noticias hoy|noticias hay|noticias sabes|noticias mundo|actualidad hoy|actualidad mundo|prensa hoy|titulares hoy

# politica_religion
1: politica politico politicos gobierno elecciones partido votar voto religion dios iglesia ateo creencias
2: opinas piensas hablemos
d1: de politica|hablemos de politica|que opinas de politica|a quien votas|eres de izquierdas|eres de derechas|crees en dios|de religion
d2: politica opinas|politica hablemos|politica votas|politica gobierno|religion opinas|religion dios|dios crees|elecciones votas

# dinero
1: dinero pasta euros pobre ahorro ahorrar gastar sueldo cartera banco duro economia deuda
2: tengo falta mes
d1: no tengo dinero|no tengo un duro|estoy sin blanca|fin de mes|me falta dinero|como ahorrar|ahorrar dinero|estoy pobre
d2: dinero no|dinero falta|dinero ahorrar|dinero gastar|dinero mes|duro mes|sueldo mes|ahorro consejo

# usuario_nombre
1: llamo nombre soy mi llamas presentarme encantado
2: me yo
d1: me llamo|mi nombre es|mi nombre|yo me llamo|puedes llamarme|llamame|encantado soy
d2: llamo yo|nombre mi|llamame asi|me llaman|todos me llaman|mi apodo

# opinion_pedir
1: opinas opinion piensas crees parece opinar valoras valoracion perspectiva
2: sobre
d1: que opinas|que piensas|tu opinion|que opinas de|que te parece|que piensas de|que crees|dime tu opinion
d2: opinas sobre|opinion sobre|piensas sobre|parece sobre|crees sobre|opinion tu|piensas tu

# sorpresa
1: sorpresa sorprendido sorprendente alucino alucinante flipo increible anda vaya guau wow hostia madre
2: que grande mas menuda
d1: que sorpresa|vaya sorpresa|no me lo esperaba|anda ya|no me lo creo|vaya vaya|que fuerte|alucino
d2: sorpresa grande|sorpresa vaya|vaya fuerte|vaya increible|que increible|que alucinante|vaya cosa|menuda sorpresa

# ok_corto
1: vale ok okey bien perfecto entendido claro listo hecho venga dale guay
2: si sip ya ahi
d1: vale vale|ok ok|ya veo|entiendo|esta bien|de acuerdo|venga vale|muy bien
d2: vale gracias|ok gracias|bien gracias|entendido gracias|perfecto gracias|claro vale|guay vale|dale vale

# desacuerdo
1: desacuerdo discrepo falso equivocas equivocado mentira imposible nunca jamas contrario
2: no estoy acuerdo contigo
d1: no estoy de acuerdo|no me parece|no creo|eso no es verdad|te equivocas|estas equivocado|no tienes razon|discrepo
d2: acuerdo no|razon no|equivocas tu|verdad no|creo no|parece no

# acuerdo
1: acuerdo razon cierto verdad exacto efectivamente asi sin duda correcto totalmente tienes
2: estoy contigo
d1: estoy de acuerdo|tienes razon|totalmente de acuerdo|eso es verdad|eso es cierto|sin duda|exacto|completamente de acuerdo
d2: acuerdo contigo|acuerdo totalmente|acuerdo eso|razon tienes|razon toda|cierto eso|verdad eso|exacto eso

# repetir
1: repite repetir repites repetirme otra vez nuevo dijiste dices ultimo anterior puedes
2: lo que
d1: repite|puedes repetir|me puedes repetir|repite lo ultimo|dilo otra vez|repitelo|dime de nuevo
d2: repetir ultimo|repetir dicho|repetir dijiste|repite ultimo|repite dijiste|repite otra|ultimo dijiste|ultimo has dicho

# no_entiendo
1: entiendo entendido entiendes entendi confundido confuso perdido raro raras extrañas
2: no nada me has que
d1: no entiendo|no te entiendo|no he entendido|no me has entendido|no entiendo nada|no tiene sentido|que quieres decir|no me entiendes
d2: entiendo nada|entendido no|entiendes no|sentido no|decir quieres

# bot_ayuda_error
1: error fallo falla roto bug problema ayuda ayudame arreglar mal funciona raro cuelga
2: algo no ha va
d1: algo falla|no funciona|hay un error|hay un bug|esta roto|no va|ayuda error|te has roto
d2: error ayuda|fallo ayuda|bug ayuda|falla algo|falla bot|bot error|bot fallo|bot roto

# sergio_amigos_general
1: amigos amigo amistades colegas colega gente solitario social grupo pandilla companeros cuadrilla
2: sergio tiene hay
d1: tiene amigos sergio|sergio tiene amigos|amigos de sergio|quienes son los amigos de sergio|es solitario sergio|sergio es social|tiene colegas sergio|con quien sale sergio
d2: amigos sergio|sergio colegas|sergio pandilla|sergio gente|sergio cuadrilla|sergio social|sergio solitario

# futuro_plan
1: futuro planes plan proyectos proyecto meta metas sueño sueños objetivos ambicion ambiciones mañana
2: tienes que tu bot
d1: que planes tienes|planes de futuro|que quieres hacer|que quieres ser|tus planes|tu futuro|que proyectos tienes|tienes planes
d2: futuro bot|futuro tu|planes bot|planes tu|metas bot|sueños bot|objetivos bot|proyectos bot

# viaje
1: viaje viajar viajes viajado vacaciones destino turismo escapada ciudad pais visitar conocer playa
2: donde recomiendas ir mejor
d1: a donde viajar|a donde me recomiendas ir|donde ir de viaje|destino de vacaciones|viaje recomiendas|vacaciones recomiendas|viajar a|donde viajo
d2: viaje donde|viaje destino|vacaciones donde|vacaciones destino|ir viaje|ir vacaciones
`;
