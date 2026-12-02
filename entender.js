/* Comprensión de Sergio-bot: funciones puras (sin estado, sin aleatoriedad) que el motor usa en sus etapas.
   Normalización y tokens, negación, mensajes compuestos, referencias ("eso", "él"), corrección de erratas y recetas.
   No contiene respuestas: los textos están en guion*.js y eliza-temas*.js. */
import { strip } from './texto.js';

export const tokens = (norm) => norm.split(/[^a-zñ0-9]+/).filter(Boolean);
export const nPal = (norm) => tokens(norm).length;

/* ---------- Mensajes compuestos ---------- */
const PREG = '(?:que|como|cual|cuales|cuando|donde|por que|quien|cuanto|cuantos|tienes|eres|sabes|puedes|me |dime|cuentame|hablame|opinas|piensas|juegas|te gusta|vives|estudias|quiero|necesito|puedes|podrias|no me )';
const RE_CORTE = new RegExp('\\s*(?:[.;!?]+\\s+|\\s+pero\\s+|\\s+aunque\\s+|\\s+ademas\\s+|\\s+y luego\\s+|\\s+y despues\\s+|,\\s+(?=' + PREG + ')|\\s+y (?=' + PREG + '))\\s*');
/* Trozos con contenido (>= 2 palabras) de un mensaje ya normalizado. Un solo trozo = no es compuesto. */
export function clausulas(norm) {
  const parts = norm.split(RE_CORTE).map(s => s.replace(/^[\s¿¡,]+|[\s?!.,]+$/g, '')).filter(Boolean);
  if (parts.length < 2) return [norm];
  const ok = parts.filter(p => nPal(p) >= 2);
  return ok.length >= 2 ? ok.slice(0, 3) : [norm];
}

/* ---------- Negación ---------- */
/* Devuelve { tipo, tema } cuando el mensaje es una negación estructurada, o null.
   tipo: evita (no quiero hablar de X), carece (no tengo X), duda (no creo que X), nunca (nunca/jamás + verbo) */
export function negacion(norm) {
  let m;
  if ((m = norm.match(/\bno (?:quiero|me apetece|me interesa|tengo ganas de|me va|hace falta) (?:seguir |ya |mas )?(?:hablar|hablando|charlar|saber|oir|escuchar|ver|jugar)?\s*(?:mas )?(?:de|del|sobre|con|a|al)\s+(?:el |la |los |las )?([a-zñ ]{3,30})$/)))
    return { tipo: 'evita', tema: m[1].trim() };
  if ((m = norm.match(/\bno (?:quiero|me apetece|hables|hablemos|me hables) (?:de |del |sobre )?(?:el |la |los |las )?([a-zñ ]{3,30})$/)) && !/\b(nada|mas|eso|esto)$/.test(m[1]))
    return { tipo: 'evita', tema: m[1].trim() };
  if ((m = norm.match(/\bno (?:me )?(?:digas|cuentes|hables|menciones|nombres|preguntes) (?:nada )?(?:de |del |sobre |la |el |lo |los |las )*([a-zñ ]{3,30})$/)))
    return { tipo: 'evita', tema: m[1].trim() };
  if ((m = norm.match(/\bno (?:tengo|tengo nada de|me queda|hay|me quedan|tenemos) (?:mucho |mucha |nada de |ningun |ninguna )?([a-zñ ]{3,30})$/)))
    return { tipo: 'carece', tema: m[1].trim() };
  if ((m = norm.match(/\bno (?:creo|pienso|opino|diria|me parece|veo) que (.{3,60})$/)))
    return { tipo: 'duda', tema: m[1].trim() };
  return null;
}
/* ¿Hay negación delante de la parte que casó? (para no responder en positivo a algo negado) */
export function negadoAntes(norm, index) {
  return /\b(no|nunca|jamas|tampoco|ni)\s+(?:\w+\s+){0,3}$/.test(norm.slice(0, index));
}

/* ---------- Temas (para memoria y para evitar) ---------- */
export function claveDeTema(texto, TEMAS) {
  for (const [re, key] of TEMAS) if (re.test(texto)) return key;
  return null;
}

/* ---------- Referencias ---------- */
/* "y él", "que opinas de eso", "y de ella": devuelve { tipo, resto } si el mensaje es una referencia pura. */
export function referencia(norm) {
  const n = norm.replace(/[¿?¡!.,]/g, ' ').replace(/\s+/g, ' ').trim();
  let m;
  if ((m = n.match(/^(?:y |y que |pero |entonces )?(?:(?:que )?(?:opinas|piensas|sabes|dices|te parece|me cuentas|cuentas) )?(?:de|sobre|acerca de|con|a)? ?(el|ella|ese tio|ese chaval|ese tipo|este|esa|ese|eso|esto|ello|ese tema|lo de antes|lo anterior)(?: tambien| que tal| entonces)?$/))) {
    const w = m[1];
    return { tipo: /^(el|ella|ese tio|ese chaval|ese tipo|este|esa|ese)$/.test(w) ? 'persona' : 'cosa', forma: w };
  }
  return null;
}

/* ---------- Erratas ---------- */
export function dist1(a, b) {
  if (a === b) return true;
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  let i = 0; while (i < la && i < lb && a[i] === b[i]) i++;
  if (la === lb) {
    if (a.slice(i + 1) === b.slice(i + 1)) return true;                               // sustitución
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); // trasposición
  }
  return la > lb ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);     // inserción / omisión
}
/* Léxico: palabras clave de las reglas (vocab) y palabras que el bot ya conoce porque aparecen en sus textos (conocidas). */
export function construirLexico(reglas, textos) {
  const vocab = new Map(), conocidas = new Set();
  for (const r of reglas) for (const w of (r.re.source.match(/[a-zñ]{4,}/g) || [])) vocab.set(w, (vocab.get(w) || 0) + 1);
  for (const t of textos) for (const w of strip(String(t).toLowerCase()).match(/[a-zñ]{3,}/g) || []) conocidas.add(w);
  return { vocab, conocidas };
}
/* Corrige palabras raras a una palabra clave a distancia 1. No toca lo que el bot ya conoce como palabra válida
   (evita convertir "peras" en "perras"), exige misma letra inicial y, si hay varias, elige la más frecuente. */
export function corregirErratas(norm, lex) {
  let cambios = 0;
  const out = norm.split(/(\s+)/).map(w => {
    const c = w.replace(/[^a-zñ]/g, '');
    if (c.length < 4 || lex.vocab.has(c) || lex.conocidas.has(c)) return w;
    let best = null, bf = 0;
    for (const [v, f] of lex.vocab) if (v[0] === c[0] && dist1(c, v) && (f > bf || (f === bf && v.length > best.length))) { best = v; bf = f; }
    if (best && (c.length >= 5 || bf >= 2)) { cambios++; return w.replace(c, best); }
    return w;
  }).join('');
  return cambios ? out : norm;
}

/* ---------- Recetas ---------- */
export const RE_RECETA = /\b(receta|recetas|como se hace|como hago|como hacer|como preparar|como se prepara|como cocinar|como se cocina|ingredientes|que lleva)\b/;
const VACIAS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'un', 'una', 'al', 'con', 'en', 'a', 'y', 'o']);
/* Busca la receta cuyo nombre se parece más al plato pedido. recetario: [{ alts: [nombre,...], i }] */
const INTENCION = new Set(['receta', 'recetas', 'como', 'se', 'hace', 'hago', 'hacer', 'hacen', 'haces', 'preparar', 'prepara', 'preparo', 'cocinar', 'cocina', 'cocino', 'ingredientes', 'que', 'lleva', 'para', 'quiero', 'dime', 'me', 'puedes', 'una', 'uno', 'su', 'es', 'la', 'el', 'lo', 'las', 'los', 'hola', 'por', 'favor']);
export function buscarReceta(norm, recetario) {
  const toks = new Set(tokens(norm).filter(t => !VACIAS.has(t)));
  const contenido = [...toks].filter(t => !INTENCION.has(t));
  let best = null, bs = 0;
  for (const r of recetario) for (const alt of r.alts) {
    const at = alt.split(/\s+/).filter(t => !VACIAS.has(t));
    if (!at.length) continue;
    const hit = at.filter(t => toks.has(t) || (t.length > 4 && [...toks].some(x => x.length > 4 && dist1(x, t)))).length;
    if (!hit) continue;
    const casa = (x) => at.some(t => t === x || (t.length > 4 && x.length > 4 && dist1(x, t)));
    if (!contenido.every(casa)) continue; // palabras del mensaje que el plato no explica: no es esta receta
    const s = hit / at.length + hit * 0.5 - (at.length - hit) * 0.01;
    if (s > bs) { bs = s; best = r; }
  }
  return best;
}
