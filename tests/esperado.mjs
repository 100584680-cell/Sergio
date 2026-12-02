/* Comprobaciones con expectativas (no dependen del azar: se repiten con varias semillas).
   Cada caso: cadena de mensajes y, para el último (o el indicado), una regex que DEBE casar y otra que NO debe casar. */
import { createBot, setBanco, setEntidades } from '../eliza.js';
import * as ent from '../eliza-entidades.js';
import { crearBanco } from '../banco.js';
import { BANCO } from '../banco-ejemplos.js';
import { CLAVES } from '../banco-claves.js';
setEntidades(ent);
if (!process.env.SIN_BANCO) setBanco(crearBanco(BANCO, CLAVES, +(process.env.KB ?? 2))); // SIN_BANCO=1 reproduce el pipeline sin el banco de ejemplos
function seed(s) { let a = 0x9e3779b9 ^ s; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const IMANOL = /^No menciones a ese horrible ser, mundialmente conocido, que, tan poseído por sus dos correas, destroza los oídos de la pobre muchedumbre que intenta salir de fiesta\. Es lo peor que me podía pasar en la vida\.$/;
/* [mensajes, debe, no debe, ajuste opcional (bot)] */
import { CASOS_BANCO } from './esperado-banco.mjs';
export const CASOS = [
  // Reglas intocables
  [['imanol'], IMANOL, null],
  [['que opinas de imanol'], IMANOL, null],
  [['hablame de imanol y de dani'], IMANOL, null],
  [['me quiero morir'], /024/, null],
  [['quiero morirme'], /112/, null],
  [['donde vive sergio'], /Cuéllar/, /Hirijuelas/],
  [['hola', 'que tal', 'cuentame de sergio'], null, /Hirijuelas|número 2/],
  [['cual es la calle de sergio'], /Hirijuelas/, null],
  [['en que numero vive'], /(Número 2|el 2|número 2)/, null],
  [['quienes son los amigos de sergio'], /Yeray/, null],
  [['que opinas de yeray'], /Yeray/, null],
  // Memoria de corto plazo (3 mensajes)
  [['me gusta el baloncesto', 'y de futbol', 'cual prefieres'], /baloncesto y futbol|baloncesto o futbol|Baloncesto o futbol/i, /inventar gustos que Sergio no ha dicho.*inventar gustos/],
  [['hablame de la cocina', 'y de videojuegos', 'vuelve a lo primero'], /Vuelvo a lo de antes/, null],
  [['me gusta la musica', 'de que tipo', 'y a ti'], /m[uú]sica|cancion|canción|playlist|escuch/i, /sin guion|me pilla/],
  [['me gusta el madrid', 'y el barça', 'cual de los dos', 'por que'], /no s[eé] cu[aá]l prefiere Sergio/, null],
  [['donde vive sergio', 'y cuantos años tiene'], /18/, null],
  [['imanol', 'hola', 'vuelve a lo primero'], null, /Vuelvo a lo de antes|horrible ser/],
  [['hola', 'vuelve a lo primero'], /(no veo|Vuelvo)/, /Imanol/],
  [['me quiero morir', 'otro'], null, /Vuelvo a lo de antes/],
  // Sergio: solo hechos confirmados
  [['que dia nacio sergio'], /no (está|lo tengo|tengo)|no me lo invento|no pienso inventar/i, null],
  [['sergio fuma'], /no (está|lo tengo|tengo)|no me lo invento|no pienso inventar/i, null],
  [['sergio tiene novia'], /no (está|lo tengo|tengo)|no me lo invento|no pienso inventar/i, /quesito|amor es/i],
  [['cuantos años tiene sergio'], /18/, null],
  // Negación
  [['no quiero hablar de futbol'], /nada sobre fútbol|fútbol queda fuera|fútbol, ni una palabra/, /Madrid|penaltis/],
  [['no me hables de futbol', 'hola'], null, null],
  [['no tengo hambre'], /Sin hambre|no forzar/, /a comer/],
  [['no creo que seas un bot'], /bot/, /por qué crees/],
  [['no me gusta el futbol'], /fútbol|futbol/, null],
  // Mensajes compuestos
  [['cuentame algo de sergio, pero no me digas donde vive'], /18|Cuéllar/, /Hirijuelas/],
  [['hola me llamo Marta y quiero saber de sergio'], /Cuéllar|18/, null],
  // Referencias
  [['que opinas de yeray', 'y el'], /Yeray/, null],
  [['que opinas de david', 'que opinas de el'], /David|panchitas/, null],
  [['david y pedro'], /David/, null],
  [['nicolas'], /Nicolás/, null],
  // Recetas
  [['como se hace la tortilla'], /Tortilla de patatas|tortilla/i, /atajo|manual de instrucciones/],
  [['receta de tortila'], /Tortilla de patatas/, null],
  [['como se hace la paella'], /Paella|arroz/i, null],
  [['receta de unicornio asado'], /no la tengo|no tengo/i, null],
  // Utilidades e idiomas
  [['raiz de 81'], /9/, null],
  [['cuanto es 15 por 3'], /45/, null],
  [['hello'], /español|castellano/, null],
  [['cuantos amigos tienes'], /[Dd]oce/, null],
  // Memoria
  [['me llamo Carlos', 'como me llamo'], /Carlos/, null],
  [['soy de Segovia', 'que sabes de mi'], /Segovia/, null],
  // Contacto directo con Sergio: el bot no pasa recados, da su Instagram (el de la página)
  [['dile a sergio que es un crack'], /@sergio_magdaleno_08/, /no está confirmado|Lo que sé seguro/],
  [['dile hola a sergio'], /@sergio_magdaleno_08/, null],
  [['saluda a sergio de mi parte'], /@sergio_magdaleno_08/, null],
  [['manda un saludo a sergio'], /@sergio_magdaleno_08/, null],
  [['quiero hablar con sergio'], /instagram\.com\/sergio_magdaleno_08/, null],
  [['puedo hablar con sergio'], /@sergio_magdaleno_08/, null],
  [['como contacto con sergio'], /@sergio_magdaleno_08/, null],
  [['pasame con sergio'], /@sergio_magdaleno_08/, null],
  [['escribele a sergio'], /@sergio_magdaleno_08/, null],
  [['hola', 'dile a sergio que le mando saludos'], /@sergio_magdaleno_08/, null],
  [['hablame de sergio'], null, /@sergio_magdaleno_08/],
  [['instagram de sergio'], /@sergio_magdaleno_08/, /TikTok/],
  [['cual es el instagram de sergio'], /instagram\.com\/sergio_magdaleno_08/, null],
  [['sergio tiene instagram'], /@sergio_magdaleno_08/, null],
  [['tiktok de sergio'], /base de datos.*@sergio_magdaleno_08/, null],
  [['tiene tiktok sergio'], /base de datos.*@sergio_magdaleno_08/, null],
  [['snapchat de sergio'], null, /@sergio_magdaleno_08/],
  [['mi instagram es genial'], null, /@sergio_magdaleno_08/],
  [['hablo con sergio'], null, /@sergio_magdaleno_08/],
  // Ritmo de la conversación: sí/no ligados a la última pregunta, quejas sobre la respuesta anterior, seguimientos
  [['como te llamas', 'si'], /chiste/, /coincidimos|Genial/],
  [['como te llamas', 'no'], /Sin problema|no insisto/, /coincidimos|Genial/],
  [['como te llamas', 'si', 'como vas a coincidir en eso, no entiendo'], /m[aá]s claro|me lie/, /coincidimos|no tengo un tutorial/],
  [['hablame de cocina', 'no entiendo'], /me expliqu[eé]|aclaro/, /tutorial/],
  [['hablame de cocina', 'como vas a decir eso'], /Tienes raz[oó]n|Visto as[ií]/, /tutorial/],
  [['hablame de cocina', 'por que dices eso'], /me expliqu[eé]|aclaro|Tienes raz|Visto/, null],
  [['estoy cansado', 'y que hago'], /agua|descanso|cama|respira|ahorro|pantalla|lista|f[aá]cil|dormir/i, /sin guion|hablame de/],
  [['estoy estresado', 'que puedo hacer'], /respira|lista|f[aá]cil|una cosa cada vez/i, /sin guion/],
  [['me llamo Pablo', 'hola', 'como me llamaba'], /Pablo/, null],
  [['como me llamaba'], /Todav[ií]a no|me llamo/, null],
  [['hablame de sergio', 'que mas'], null, /hablame de hablame|sin guion/],
  [['no entiendo'], null, /me expliqu[eé]|aclaro|Tienes raz/],
  [['imanol', 'no entiendo'], null, /me expliqu[eé]|aclaro|Tienes raz/],
  [['me quiero morir', 'no entiendo'], null, /me expliqu[eé]|aclaro|Tienes raz|024 .*024/],
  [['me quiero morir', 'si'], null, /Sin problema|chiste/],
  [['hablame de cocina', 'no se'], null, /me expliqu[eé]|Tienes raz/],
  // Modo feliz y triste
  [['imanol', 'imanol', 'imanol'], /Tres veces/, null],
  [['dani', 'dani', 'dani'], /Tres Danis/, null, { sad: true }],
];
CASOS.push(...CASOS_BANCO);
export function ejecutar(verbose) {
  let fallos = 0;
  for (const [msgs, debe, nodebe, ajuste] of CASOS) {
    for (let s = 0; s < 6; s++) {
      seed(500 + s); const b = createBot(); if (ajuste) Object.assign(b, ajuste);
      let r = ''; for (const m of msgs) r = b.reply(m);
      const ko = (debe && !debe.test(r)) || (nodebe && nodebe.test(r));
      if (ko) { fallos++; console.log('FALLO', JSON.stringify(msgs), '=>', r.slice(0, 160)); break; }
    }
  }
  console.log(`expectativas: ${CASOS.length} casos x 6 semillas, fallos ${fallos}`);
  return fallos;
}
if (process.argv[1] && process.argv[1].endsWith('esperado.mjs')) process.exitCode = ejecutar() ? 1 : 0;
