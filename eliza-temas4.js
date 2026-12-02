/* Sergio-bot, ampliación 4: correcciones del usuario, veracidad, recetas básicas, reacciones cortas, negación.
   Datos de Sergio: solo los confirmados (18 años, de Cuéllar, estudia Cocina y Gastronomía, vermú, videojuegos, ex baloncesto,
   feminista, ~1,85 m, compresas gratis, del Madrid en fútbol). Nada de trabajo actual. */
export const POSACK = ['¡Sí, verdad! Me alegra un montón que te guste.', 'Pues sí, tiene muchísima gracia la verdad.', '¡Qué bien que te mole! Da gusto hablar así.', 'Me alegra que te parezca así, vamos en la misma onda.', 'Eso da gusto oírlo, se nota el buen rollo.'];
export const EMPACK = ['Ya ves, a veces pasa.', 'Qué se le va a hacer. Ánimo.', 'Se pasa, ya verás.', 'Vaya, lo siento. Poco a poco.'];
export const REACT_POS = /^\W*(que )?(guay|bien|chulo|genial|mola|molon|bueno|bonito|flipante|brutal|top|increible|perfecto|estupendo|excelente|bravo|ole|toma ya|buenisimo|me gusta|que mola|bien hecho|que chulada|chulada|jolines|que maravilla|maravilla)\W*$/;
export const REACT_EMP = /^\W*(uf+|buf+|buah+|ay+|jo+|jolin|que pena|que mal|que lastima|que rollo|que faena|ostras|que palo|vaya palo|lastima)\W*$/;
export const REACT_NEU = /^\W*(ah+|oh+|hm+|mm+|aha|ya veo|entiendo|ya entiendo|ahh+|ostia|hostia|anda|toma|ya ya|pues vale|bueno pues)\W*$/;
/* Reglas prioritarias (van antes que las demás) */
export const PRIOR4 = [
  { k: 'correccion', re: /^\W*(mentira|falso|error|incorrecto|no es asi|no es verdad|no es cierto|eso no es asi|eso no es verdad|eso no es cierto|te equivocas|te has equivocado|estas equivocado|estas equivocada|eso es falso|eso es mentira|eso es incorrecto|eso no es correcto|lo que dices no es)\b|\b(corrijo|te corrijo|en realidad no|realmente no|eso es un error|eso esta mal|te lo has inventado|lo has inventado|te lo inventas)\b/, a: [
    'Vaya, gracias por corregirme. Soy un bot y me equivoco; me lo apunto. ¿Cuál es el dato correcto?',
    'Tienes razón en avisarme, gracias. Prefiero quedarme sin decir algo que decirlo mal. ¿Qué es lo cierto?',
    'Anotado y gracias por la corrección. De Sergio solo quiero decir lo confirmado, así que dime qué es lo correcto.',
    'Vale, error mío. Gracias por decírmelo. ¿Me cuentas cómo es de verdad?'], hook: false },
  { k: 'veracidad', re: /\b(veracidad|es verdad eso|es cierto eso|eres fiable|es fiable|fiable|seguro de eso|seguro de lo que dices|es verdad lo que dices|de donde sacas|quien te lo ha dicho|como lo sabes|como sabes eso|tienes pruebas|fuente de eso)\b/, a: [
    'De Sergio solo digo lo que está confirmado: 18 años, de Cuéllar, estudia Cocina y Gastronomía, le gustan el vermú y los videojuegos, jugó al baloncesto y en fútbol es del Madrid. Lo demás son bromas mías. Si algo falla, corrígeme.',
    'Procuro no inventar nada: de Sergio solo hablo de lo confirmado y lo demás son chistes del bot. Si ves un dato que no cuadra, dímelo y lo apunto.',
    'Mi veracidad llega hasta donde llegan mis reglas. Sobre Sergio, solo lo confirmado; el resto es humor. Si algo está mal, corrígeme.'], hook: 'default' },
  { k: 'sergio_guapo', re: /\bsergio (es|esta|parece|sera) (muy |tan |un poco )?(guapo|feo|guapete|atractivo|buenorro|lindo|mono|cachas|fuerte|gordo|delgado|flaco)\b|\b(es guapo sergio|esta bueno sergio|sergio esta bueno|sergio esta cachas)\b/, a: [
    'De guapura no opino, que soy un bot y mis ojos son dos puntos y coma. Lo que sí sé es que mide más o menos 1,85. Para lo demás, mira las fotos de la web y decide tú.',
    'Eso lo decides tú con las fotos de la web. Yo me quedo en lo que sé: 1,85 más o menos y buen gusto para el vermú.',
    'Sin comentarios: soy imparcial y un poco bot. Fotos en la página principal, el jurado eres tú.',
    'Pregunta peliaguda. Yo solo afirmo cosas confirmadas, y la belleza es subjetiva. Eso sí: mide como 1,85.'], hook: 'default' },
  { k: 'sergio_trabajo', re: /\b(sergio (trabaja|curra|es cocinero|es chef|es commis|cocina en)|braseria|donde trabaja sergio|trabaja sergio|en que trabaja sergio|de que trabaja sergio)\b/, a: [
    'De trabajo no te afirmo nada. Lo que sé seguro es que Sergio está estudiando Cocina y Gastronomía. Si tienes otro dato, corrígeme.',
    'Eso no lo tengo confirmado, así que no lo digo. Lo seguro: 18 años, de Cuéllar y estudiando Cocina y Gastronomía.',
    'Prefiero no inventar: sobre su trabajo no sé nada confirmado. Ahora mismo está estudiando Cocina y Gastronomía.'], hook: 'default' },
  { k: 'no_ironia', re: /\b(no era ironia|no iba con ironia|sin ironia|no es ironia|no era sarcasmo|no era broma|iba en serio|lo decia en serio|no lo decia con ironia|hablaba en serio)\b/, a: [
    'Vale, perdona: te lo tomo en serio entonces. Cuéntame más.',
    'Entendido, sin ironía. Me quedo con lo que dices tal cual. ¿Seguimos?',
    'Perdona, a veces me paso de listo con las ironías. Dime, ¿qué querías decir?'], hook: false }
];
/* Recetas básicas: pasos breves y correctos */
const ASK = '(?:como (?:se )?(?:hace|hacen|prepara|preparan|cocina|cocinan|cocino|hago|preparo|haces|hacer|preparar|cocinar|frio|asar|asa)|receta (?:de|para)|hablame de(?: la| el| los| las)?|que sabes de(?: la| el)?|explicame(?: la| el)?|ensename(?: la| el)?|dame la receta de|pasos para (?:hacer|preparar)|me ensenas a (?:hacer|preparar)|como (?:puedo|puedes) (?:hacer|preparar|cocinar))';
export const REC = [
  ['tortilla de patatas|tortilla espanola|tortilla de patata', 'Tortilla de patatas, para 4: pela y corta en láminas finas 500 g de patatas (y media cebolla si quieres). Fríelas a fuego medio-bajo en aceite abundante hasta que estén tiernas, sin dorar. Escúrrelas y mézclalas con 5 huevos batidos y sal. Cuaja en una sartén con un chorrito de aceite unos 3 o 4 minutos por lado, dándole la vuelta con un plato. Más jugosa o más hecha, a tu gusto.'],
  ['tortilla francesa|tortilla de huevo', 'Tortilla francesa: bate 2 o 3 huevos con una pizca de sal. Sartén antiadherente con poco aceite a fuego medio. Echa el huevo, mueve los bordes hacia el centro hasta que cuaje por abajo, dobla y listo en menos de dos minutos.'],
  ['huevos fritos|huevo frito', 'Huevos fritos: aceite abundante bien caliente (sin que humee). Casca el huevo cerca del aceite, échalo y baña la clara con aceite por encima con una cuchara. Sal al final y escúrrelos en papel. Un minuto o dos.'],
  ['huevos duros|huevo duro|huevos cocidos|huevo cocido', 'Huevos duros: agua hirviendo, mete los huevos con cuidado y cuécelos de 10 a 12 minutos. Pásalos a agua fría con hielo para cortar la cocción y que pelen mejor. Si los quieres blandos, de 6 a 7 minutos.'],
  ['huevos revueltos|huevo revuelto|revuelto', 'Revuelto: sartén a fuego bajo con un poco de aceite o mantequilla. Echa los huevos batidos con sal y remueve despacio con una espátula. Retíralos cuando aún estén cremosos, que siguen cuajando con el calor de la sartén.'],
  ['arroz blanco|arroz hervido|arroz cocido|arroz basmati|arroz', 'Arroz blanco: una medida de arroz por dos de agua, sal y un chorrito de aceite. Cuando hierva, baja el fuego al mínimo, tapa y déjalo 15 o 18 minutos sin destapar. Apaga y deja reposar 5 minutos con la tapa puesta. Suelta con un tenedor.'],
  ['paella|arroz con pollo|arroz con verduras|arroz con conejo', 'Paella, en versión básica: sofríe pollo (y conejo si hay) en aceite hasta que dore, añade verduras, tomate rallado y pimentón. Agrega caldo caliente (unas 2,5 o 3 partes por una de arroz, orientativo) con azafrán y sal, echa el arroz y repártelo sin volver a remover. Unos 18 o 20 minutos y 5 de reposo. Cada casa tiene su secreto.'],
  ['macarrones|espaguetis|pasta|pasta con tomate|fideos', 'Pasta: agua abundante con sal (unos 10 g por litro). Cuando hierva a fuego fuerte, echa la pasta y cuécela el tiempo del paquete, mejor un minuto menos. Reserva un vaso de agua de cocción, escurre y mézclala con la salsa en la sartén un minuto para que se integre.'],
  ['carbonara|espaguetis carbonara|pasta carbonara', 'Carbonara sin nata: fríe panceta o guanciale hasta que suelte la grasa. Mezcla yemas con queso rallado (pecorino o parmesano) y pimienta. Escurre la pasta, mézclala con la panceta fuera del fuego y añade la mezcla de yemas con un poco de agua de cocción, removiendo para que quede cremosa sin cuajar el huevo.'],
  ['pollo asado|pollo al horno|pollo entero', 'Pollo asado: horno a 200 grados. Sazona el pollo por dentro y por fuera con sal, ajo y un poco de limón y aceite. Ásalo de 1 hora a 1 hora y cuarto según el tamaño, regándolo con sus jugos. Está listo cuando al pinchar el muslo salen jugos claros. Déjalo reposar 10 minutos.'],
  ['filete|entrecot|solomillo|chuleta de ternera|carne a la plancha', 'Filete: sácalo de la nevera 20 minutos antes. Sartén o plancha muy caliente, sécalo y sazona con sal. Uno o dos minutos por lado según el grosor y el punto que quieras. Déjalo reposar 3 minutos antes de cortar para que no suelte los jugos.'],
  ['patatas fritas|patatas fritas caseras|papas fritas', 'Patatas fritas caseras: córtalas, lávalas y sécalas bien. Primero fríelas a fuego medio (140 o 150 grados) hasta que estén tiernas, escúrrelas, sube el fuego (180 grados) y vuelve a freírlas hasta que doren. Sal al final.'],
  ['croquetas|croqueta', 'Croquetas: haz una bechamel espesa (unos 80 o 100 g de harina por litro de leche, con mantequilla o aceite) y mézclala con el relleno ya cocinado. Enfría la masa en la nevera varias horas. Forma las croquetas, pásalas por huevo y pan rallado y fríelas en aceite a 180 grados hasta que doren.'],
  ['lentejas|lentejas estofadas', 'Lentejas: sofríe cebolla, ajo, zanahoria y pimiento, añade pimentón y las lentejas (no necesitan remojo). Cubre con agua o caldo, añade chorizo si quieres y cuécelas tapadas a fuego suave de 30 a 40 minutos. Sal al final.'],
  ['gazpacho|salmorejo', 'Gazpacho: tritura tomate maduro, un trozo de pepino y de pimiento verde, un diente de ajo, miga de pan, aceite, vinagre y sal. Pasa por un colador si lo quieres fino y sírvelo bien frío. Para el salmorejo, sube el tomate y el pan, y quita el pepino y el pimiento.'],
  ['bizcocho|bizcocho de yogur|bizcocho de yogurt', 'Bizcocho de yogur: usa el vaso del yogur como medida. Mezcla 1 yogur, 2 vasos de azúcar, 3 de harina, 1 de aceite, 3 huevos y un sobre de levadura. Al horno a 180 grados unos 35 a 40 minutos. Está listo cuando un palillo sale limpio.'],
  ['hamburguesa|hamburguesas|burger', 'Hamburguesa: carne picada sin amasar, en bolas de 150 g aplastadas, y sal solo justo antes de cocinarlas. Plancha o sartén muy caliente, 2 o 3 minutos por lado. Tuesta el pan, añade el queso al final para que se funda y monta.'],
  ['sopa de pollo|caldo de pollo|caldo casero|caldo', 'Caldo de pollo: pollo o huesos con zanahoria, puerro, apio y cebolla en agua fría. Llévalo a ebullición, espuma, baja al mínimo y cuece de 1 hora y media a 2 horas sin que hierva fuerte. Cuela y sala al final.'],
  ['cafe|cafe con leche|cafe en cafetera|cortado', 'Café con cafetera italiana (moka): agua hasta la válvula, café molido en el filtro sin apretar, fuego medio y tapa cerrada. Retíralo cuando empiece a borbotear. Para un cortado, añade un chorro de leche caliente.'],
  ['sofrito|sofrito de cebolla', 'Sofrito: cebolla muy fina en aceite a fuego bajo, de 20 a 30 minutos hasta que esté dorada y dulce. Después añade ajo, pimiento o tomate según el plato. La paciencia es el ingrediente.'],
  ['pizza|masa de pizza', 'Masa de pizza: mezcla 500 g de harina, 300 ml de agua tibia, 10 g de sal y unos 3 g de levadura seca. Amasa 10 minutos, deja reposar unas horas (mejor en nevera). Estira, añade salsa de tomate y queso, y hornea lo más caliente que dé tu horno hasta que los bordes doren.']
];
export const EXTRA4 = REC.map(([dish, ans], i) => ({
  k: 'rec_' + i,
  re: new RegExp('\\b' + ASK + '\\b.*\\b(?:' + dish + ')\\b'),
  a: [ans],
  h: 'comida'
})).concat([
  { k: 'no_gusta', re: /\bno me (?:gusta|gustan|mola|interesa|apetece|va)(?:n)? (?:nada |mucho |demasiado )?(?:el |la |los |las |ver |jugar a |jugar |hacer )?([a-zñ ]{3,30})$/, a: [
    'Pues nada, cada uno a lo suyo. ¿Y qué te gusta a ti en lugar de $1?',
    'Vale, $1 no es lo tuyo. ¿Qué prefieres entonces?',
    'Anotado: $1, no. ¿Y qué sí te gusta?'], h: 'default' }
]);
export const RECDISHES = REC.map(r => r[0]);
