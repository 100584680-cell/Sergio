/* Capa ligera de "dos temas": cuando el mensaje menciona dos temas conocidos (con sinónimos)
   y pide claramente los dos (preferencia, comparación, gustos o listado), responde mencionando
   ambos de forma coherente, en personaje. Solo hechos confirmados de Sergio; lo no confirmado
   va con humor y sin inventar. Las reglas específicas siguen mandando si cubren el mensaje entero;
   esta capa actúa cuando una regla solo cubriría uno de los dos temas. */

const strip = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u');

/* [clave, nombre con artículo, forma con "de", regex sobre texto sin tildes, hecho confirmado (o null)] */
const TOPICS = [
  ['atleti', 'el Atleti', 'del Atleti', /\b(?:atleti|atletico(?: de madrid)?)\b/, null],
  ['barca', 'el Barça', 'del Barça', /\b(?:barca|barcelona)\b/, null],
  ['madrid', 'el Real Madrid', 'del Real Madrid', /\b(?:real madrid|madrid)\b/, 'soy del Real Madrid'],
  ['futbol', 'el fútbol', 'del fútbol', /\b(?:futbol|penaltis?|champions)\b/, 'en fútbol soy del Real Madrid'],
  ['vermu', 'el vermú', 'del vermú', /\bverm(?:u|ut)\b/, 'el vermú me encanta'],
  ['cocina', 'la cocina', 'de la cocina', /\b(?:cocina|cocinar|cocinas|gastronomia)\b/, 'la cocina es lo mío, que estudio Cocina y Gastronomía'],
  ['videojuegos', 'los videojuegos', 'de los videojuegos', /\bvideojuegos?\b/, 'los videojuegos me van mucho'],
  ['baloncesto', 'el baloncesto', 'del baloncesto', /\b(?:baloncesto|basket)\b/, 'el baloncesto es mi deporte'],
  ['musica', 'la música', 'de la música', /\b(?:musica|canciones?)\b/, null]
];

/* Temas distintos del mensaje, en orden de aparición, resolviendo solapes
   ("atlético de madrid" no cuenta también como "madrid"). */
export function detectTopics(norm) {
  const hits = [];
  for (const [key, name, del, re, fact] of TOPICS) {
    const m = norm.match(re);
    if (m) hits.push({ key, name, del, fact, i: m.index, e: m.index + m[0].length });
  }
  hits.sort((x, y) => x.i - y.i || (y.e - y.i) - (x.e - x.i));
  const kept = [];
  for (const h of hits) {
    if (!kept.some(k => h.i < k.e && k.i < h.e)) kept.push(h);
  }
  // "fútbol" + un equipo concreto cuentan como un solo tema (el equipo manda)
  if (kept.some(h => h.key === 'madrid' || h.key === 'atleti' || h.key === 'barca')) {
    return kept.filter(h => h.key !== 'futbol');
  }
  return kept;
}

const RE_COMPARA = /\b(?:compara(?:r|me|nos)?|comparacion|diferencias?(?: que hay)? entre|parecidos? entre|diferenci(?:a|as|ar))\b/;
const RE_PREFIERE = /\b(?:prefieres|preferirias|preferis|te (?:gusta|mola|llama|tira|va) mas|elegirias|escogerias|eliges|escoges|te quedas con|(?:cual|que) (?:es|seria|crees que es) (?:mejor|peor)|cual (?:prefieres|elegirias|escogerias))\b/;
const RE_GUSTA = /\b(?:te (?:gusta|gustan|mola|molan|encanta|encantan|flipa|flipan|va|van|interesa|interesan)|eres (?:muy )?de)\b/;
const RE_LISTA = /\b(?:hablame|cuentame|cuentanos|dime(?: algo)?|explicame|describeme|que sabes|que me (?:cuentas|dices)|que opinas|que piensas|que te parece)\b/;

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* Respuesta para un mensaje con dos temas, o null si no procede (el flujo normal sigue). */
export function pairReply(norm, pick) {
  const list = detectTopics(norm);
  if (list.length < 2) return null;
  const a = list[0], b = list[1];
  const mid = norm.slice(a.e, b.i);
  const yEntre = /\b(?:y|e)\b/.test(mid);
  let intent = null;
  if (RE_COMPARA.test(norm)) intent = 'compara';
  else if (RE_PREFIERE.test(norm)) intent = 'prefiere';
  else if (RE_GUSTA.test(norm) && yEntre) intent = 'gustos';
  else if (RE_LISTA.test(norm) && yEntre) intent = 'lista';
  if (!intent) return null;
  const fa = a.fact, fb = b.fact;
  const NA = a.name, NB = b.name, DA = a.del, DB = b.del;
  switch (intent) {
    case 'prefiere': {
      if (fa && !fb) return pick('p2_pref_a', [
        `Entre ${NA} y ${NB}, me quedo con ${NA}: ${fa}. ${cap(DB)} no tengo nada confirmado y no me lo invento. ¿Y tú cuál?`,
        `${cap(NA)}, sin dudarlo mucho: ${fa}. ${cap(DB)} no te puedo decir, que no me lo han confirmado. ¿Y tú?`
      ]);
      if (!fa && fb) return pick('p2_pref_b', [
        `Entre ${NA} y ${NB}, me quedo con ${NB}: ${fb}. ${cap(DA)} no tengo nada confirmado y no me lo invento. ¿Y tú cuál?`
      ]);
      if (fa && fb) {
        const w = Math.random() < .5 ? a : b;
        return pick('p2_pref_ab', [
          `Uf, difícil: ${fa} y además ${fb}. Si me obligas, hoy me quedo con ${w.name}. Mañana igual cambio. ¿Y tú, ${NA} o ${NB}?`,
          `Los dos me van: ${fa} y ${fb}. Pero si tengo que elegir, ${w.name}. Decisión tomada con total seguridad y cero criterio. ¿Y tú?`
        ]);
      }
      return pick('p2_pref_n', [
        `Entre ${NA} y ${NB} no me mojo: de ninguno de los dos tengo nada confirmado. Lo mío seguro es la cocina, el vermú, los videojuegos y el baloncesto. ¿Y tú cuál?`
      ]);
    }
    case 'compara': {
      if (fa && fb) return pick('p2_comp_ab', [
        `Comparar ${NA} con ${NB} tiene truco: ${fa}, y a la vez ${fb}. Cada cosa en lo suyo. ¿Tú con cuál te quedas?`
      ]);
      if (fa || fb) {
        const f = fa ? a : b, o = fa ? b : a;
        return pick('p2_comp_1', [
          `${cap(f.fact)}. ${cap(o.del)} no tengo nada confirmado, así que no comparo, que luego me acusan de inventarme cosas. ¿Y tú qué dices?`
        ]);
      }
      return pick('p2_comp_n', [
        `Comparar ${NA} con ${NB} sin datos confirmados sería inventarme la respuesta, y yo de eso no voy. Pregúntame por cocina, vermú, videojuegos o baloncesto y ahí sí.`
      ]);
    }
    case 'gustos': {
      if (fa && fb) return pick('p2_gust_ab', [
        `Pues sí a las dos cosas: ${fa} y además ${fb}. Buen gusto el tuyo. ¿Y a ti cuál te tira más?`,
        `Las dos: ${fa} y ${fb}. Eso es lo confirmado, y con eso me planto. ¿Y a ti te van las dos?`
      ]);
      if (fa || fb) {
        const f = fa ? a : b, o = fa ? b : a;
        return pick('p2_gust_1', [
          `${cap(f.fact)}, eso sí. ${cap(o.del)} no tengo nada confirmado y no me lo voy a inventar. ¿Y a ti te van los dos?`
        ]);
      }
      return pick('p2_gust_n', [
        `Ni ${NA} ni ${NB} los tengo confirmados como afición mía, y yo no me invento gustos. Lo seguro: cocina, vermú, videojuegos y baloncesto. ¿Y a ti?`
      ]);
    }
    case 'lista': {
      if (fa && fb) return pick('p2_list_ab', [
        `Por partes: ${fa}. Y ${fb}. Eso es lo confirmado de los dos; el resto sería inventarlo. ¿Por cuál seguimos?`
      ]);
      if (fa || fb) {
        const f = fa ? a : b, o = fa ? b : a;
        return pick('p2_list_1', [
          `${cap(f.fact)}, eso te lo confirmo. ${cap(o.del)} no tengo nada, que yo solo cuento lo seguro. ¿Tiramos por ${f.name}?`
        ]);
      }
      return pick('p2_list_n', [
        `Ni ${NA} ni ${NB} los tengo confirmados, así que no te puedo hablar de ellos sin inventar. De lo seguro: cocina, vermú, videojuegos y baloncesto. ¿Cuál?`
      ]);
    }
  }
  return null;
}
