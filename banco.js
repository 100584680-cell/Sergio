/* Banco de ejemplos de Sergio-bot: recuperación por parecido (TF-IDF con coseno), sin modelo y sin red.
   Se carga bajo demanda junto a banco-ejemplos.js (los datos). Aquí solo hay el motor de búsqueda.
   Cada ejemplo es una formulación de una intención; la intención con la formulación más parecida aporta la respuesta.
   Señales: palabras sin tildes (sin stopwords) y trigramas de caracteres (toleran erratas y variaciones de forma).
   Las palabras que el banco no conoce restan parecido, para no contestar con seguridad a frases con mucho contenido nuevo. */

const strip = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u').replace(/ç/g, 'c');

/* Palabras vacías: artículos, preposiciones y conectores. Se conservan no, tu, me, te, mi, yo, sergio y las interrogativas
   porque cambian el sentido ("tu edad" frente a "su edad"). */
const STOP = new Set('el la los las un una unos unas de del al en y e o u a por para con se lo es son que ya pues le les mas muy tan asi eso esto esa este esta'.split(' '));

/* Peso extra de palabras que distinguen de quién se habla (Sergio) o de qué tema, frente a muletillas comunes. */
const REFUERZO = { wsergi: 2.2, wcuell: 1.4, wmi: 1.3, wtu: 1.3 };

/* Normaliza: minúsculas, sin tildes, solo letras y números, alarga-letras recortadas ("holaaa" -> "hola"). */
export function normalizar(t) {
  return strip(String(t).toLowerCase()).replace(/([a-z])\1{2,}/g, '$1').replace(/[^a-zñ0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}
/* Raíz ligera: plural y género, para que "videojuegos" y "videojuego" cuenten igual. */
const raiz = (w) => (w.length > 4 ? w.replace(/[aeo]s?$/, '') : w.length > 3 ? w.replace(/s$/, '') : w);
function palabras(norm) { return norm.split(' ').filter(w => w && !STOP.has(w)).map(raiz); }
function trigramas(ws) {
  const out = [];
  for (const w of ws) { const p = '^' + w + '$'; for (let i = 0; i + 3 <= p.length; i++) out.push(p.slice(i, i + 3)); }
  return out;
}
/* Persona gramatical: "me gusta el baloncesto" (el usuario habla de sí) no debe casar con "te gusta el baloncesto" (pregunta al bot). */
const U = /\b(me|mi|mis|yo|soy|estoy|tengo|mio|mia|conmigo)\b/, B = /\b(te|tu|tus|eres|tienes|estas|contigo|ti)\b/;
const persona = (norm) => [U.test(norm), B.test(norm)];
function caracteristicas(norm) {
  const ws = palabras(norm), f = new Map();
  for (const w of ws) f.set('w' + w, (f.get('w' + w) || 0) + 1);
  for (const g of trigramas(ws)) f.set('c' + g, (f.get('c' + g) || 0) + 0.35);
  return f;
}

/* Formato de datos (banco-ejemplos.js):
     # id | gancho(opcional)     cabecera de una intención; gancho = clave de HOOKS, o "-" para no añadir pregunta
     ? formulación               una frase de ejemplo (tantas como se quiera)
     = respuesta                 una respuesta posible (el bot elige una)
   Las intenciones se separan con línea en blanco. Se pueden añadir sin tocar el motor. */
export function leerDatos(txt) {
  const intenciones = [];
  let cur = null;
  for (const raw of String(txt).split('\n')) {
    const l = raw.trim();
    if (!l || l.startsWith('//')) { continue; }
    if (l[0] === '#') {
      const [id, h] = l.slice(1).split('|').map(s => s.trim());
      cur = { id, h: h || '', q: [], a: [] }; intenciones.push(cur);
    } else if (cur && l[0] === '?') cur.q.push(l.slice(1).trim());
    else if (cur && l[0] === '=') cur.a.push(l.slice(1).trim());
  }
  return intenciones.filter(i => i.q.length && i.a.length);
}

/* Ajustes del clasificador: MIN_PAL palabras de contenido conocidas para opinar; P_MIN probabilidad mínima; SIM_MIN parecido mínimo previo; PESO_CLASIF cuánto suma. */
export const MIN_PAL = 2, P_MIN = 0.35, SIM_MIN = 0.42, PESO_CLASIF = 0.9;
/* Palabras clave (banco-claves.js): peso extra por intencion para palabras sueltas y duos (dos o mas palabras en cualquier orden).
   nivel 0 = sin palabras clave; 1 y 2 incluyen ese nivel y los anteriores. Va por indice palabra -> intenciones, asi que no frena la busqueda. */
export const KB_MAX = 0.3, KB_ESC = 2.2, PESO_SOLA = [0, 1, 0.7, 0.5], PESO_DUO = [0, 2, 1.5, 1.2], TOPE_SOLA = 1.2, COB_EXP = 4;
/* Palabras demasiado comunes para valer como clave suelta (sí valen dentro de un duo). */
const VACIAS = new Set('me mi mis yo soy tengo estoy hacer hago haces nada bien mal hoy tarde cosas algo si no ya vez dia dias tu tus te hay va vas'.split(' ').map(w => raiz(w)));
function leerClaves(txt, nivel, ids) {
  const sola = new Map(), duos = []; // sola: raiz -> Map(intencion -> peso); duos: { w: [raices], i, p }
  let cur = -1;
  for (const raw of String(txt).split('\n')) {
    const l = raw.trim();
    if (!l || l.startsWith('/*') || l.startsWith('*') || l.startsWith('export') || l.startsWith('`')) continue;
    if (l[0] === '#') { cur = ids.get(l.slice(1).trim()); if (cur === undefined) cur = -1; continue; }
    const m = l.match(/^(d?)([123]):\s*(.*)$/);
    if (!m || cur < 0 || +m[2] > nivel) continue;
    const t = +m[2];
    if (!m[1]) { for (const w of palabras(normalizar(m[3]))) { if (VACIAS.has(w)) continue; let a = sola.get(w); if (!a) sola.set(w, a = new Map()); a.set(cur, Math.max(a.get(cur) || 0, PESO_SOLA[t])); } }
    else for (const d of m[3].split('|')) { const ws = [...new Set(palabras(normalizar(d)))]; if (ws.length >= 2) duos.push({ w: ws, i: cur, p: PESO_DUO[t] * (ws.length > 2 ? 1.15 : 1) }); }
  }
  const cnt = new Map(); for (const a of sola.values()) for (const i of a.keys()) cnt.set(i, 1);
  const porPal = new Map(); for (const d of duos) for (const w of d.w) { const a = porPal.get(w); if (a) a.push(d); else porPal.set(w, [d]); }
  return { sola, porPal };
}
export function crearBanco(datos, claves, nivel = claves ? 2 : 0) {
  const intenciones = typeof datos === 'string' ? leerDatos(datos) : datos;
  const KW = nivel > 0 && claves ? leerClaves(claves, nivel, new Map(intenciones.map((it, i) => [it.id, i]))) : null;
  /* Bonus por palabras clave de cada intencion para una frase ya normalizada: Map intencion -> bonus 0..KB_MAX. */
  function bonusClaves(norm) {
    const out = new Map(); if (!KW) return out;
    const Q = new Set(palabras(norm)); const sc = new Map(), so = new Map(); // so: aporte de palabras sueltas, con tope (una sola palabra generica no decide)
    for (const w of Q) {
      const a = KW.sola.get(w); if (a) { const f = 1 / Math.sqrt(a.size); for (const [i, p] of a) so.set(i, (so.get(i) || 0) + p * f); }
      const ds = KW.porPal.get(w); if (ds) for (const d of ds) if (d.w[0] === w && d.w.every(x => Q.has(x))) sc.set(d.i, (sc.get(d.i) || 0) + d.p);
    }
    for (const [i, v] of so) sc.set(i, (sc.get(i) || 0) + Math.min(v, TOPE_SOLA));
    /* Cobertura: si la frase trae muchas palabras que el banco no conoce (python, diesel...), las claves pesan menos. */
    const ps = [...Q]; const cov = ps.length ? ps.filter(w => df.has('w' + w)).length / ps.length : 0;
    for (const [i, v] of sc) out.set(i, KB_MAX * (1 - Math.exp(-v / KB_ESC)) * Math.min(1, cov + 0.2) ** COB_EXP);
    return out;
  }
  const docs = []; // { i: índice de intención, f: Map, n: norma }
  const df = new Map();
  intenciones.forEach((it, i) => {
    for (const q of it.q) {
      const f = caracteristicas(normalizar(q));
      if (!f.size) continue;
      docs.push({ i, f, n: 0, p: persona(normalizar(q)) });
      for (const k of f.keys()) df.set(k, (df.get(k) || 0) + 1);
    }
  });
  const N = docs.length;
  const idf = (k) => Math.log((N + 1) / ((df.get(k) || 0) + 0.5)) + 1;
  const IDFMAX = Math.log(N + 1) / 1 + 1;
  const inv = new Map(); // característica -> [[doc, peso]]
  docs.forEach((d, di) => {
    let s = 0;
    for (const [k, tf] of d.f) { const w = (1 + Math.log(tf * 3)) * idf(k) * (REFUERZO[k] || 1); d.f.set(k, w); s += w * w; }
    d.n = Math.sqrt(s) || 1;
    for (const [k, w] of d.f) { const a = inv.get(k); const e = [di, w / d.n]; if (a) a.push(e); else inv.set(k, [e]); }
  });
  /* Buscar: devuelve las mejores intenciones [{ id, sim, ... }] ordenadas. sim en 0..1. */
  function buscar(texto, max = 3) {
    const norm = normalizar(texto);
    if (!norm) return [];
    const q = caracteristicas(norm);
    let qn = 0; const pesos = [];
    for (const [k, tf] of q) {
      const conocido = df.has(k);
      const w = (1 + Math.log(tf * 3)) * (conocido ? idf(k) * (REFUERZO[k] || 1) : IDFMAX);
      qn += w * w; if (conocido) pesos.push([k, w]);
    }
    qn = Math.sqrt(qn) || 1;
    const [pu, pb] = persona(norm);
    const acc = new Map();
    for (const [k, w] of pesos) for (const [di, dw] of inv.get(k)) acc.set(di, (acc.get(di) || 0) + w * dw);
    const mejor = new Map(); // intención -> mejor sim
    for (const [di, s] of acc) { const d = docs[di]; let sim = s / qn; const it = d.i;
      if ((pu && !pb && d.p[1] && !d.p[0]) || (pb && !pu && d.p[0] && !d.p[1])) sim *= 0.7; // persona gramatical distinta
      if (!mejor.has(it) || mejor.get(it) < sim) mejor.set(it, sim); }
    /* Fusión con el clasificador: la confianza de cada intención sube con su probabilidad (si ambos coinciden, la frase se entiende mejor
       que por parecido solo) y el orden final sale de esa suma. sim0 conserva el parecido puro. */
    const pr = clasificar(norm), pmax = Math.max(...pr);
    const kb = bonusClaves(norm); for (const i of kb.keys()) if (!mejor.has(i)) mejor.set(i, 0);
    return [...mejor].map(([i, sim0]) => ({ i, sim0, kb: kb.get(i) || 0, p: pr[i], sim: Math.min(1, sim0 + (kb.get(i) || 0) + (pr[i] >= P_MIN && sim0 >= SIM_MIN && pr[i] === pmax ? PESO_CLASIF * pr[i] : 0)) })).sort((a, b) => b.sim - a.sim).slice(0, max)
      .map(({ i, sim0, kb, p, sim }) => ({ id: intenciones[i].id, sim, sim0, kb, p, intencion: intenciones[i] }));
  }
  /* Clasificador de intención: Naive Bayes multinomial entrenado al cargar con las propias formulaciones del banco (sin datos nuevos,
     sin modelo externo). Usa las mismas señales (palabras y trigramas), prior uniforme y suavizado de Laplace. Da una probabilidad por
     intención, y generaliza mejor que el vecino más parecido cuando la frase mezcla palabras de varias intenciones. */
  const ALFA = 0.05, T = 0.35;
  const modelo = intenciones.map(() => ({ m: new Map(), tot: 0 }));
  const vocab = new Set();
  intenciones.forEach((it, i) => { for (const q of it.q) for (const [k, v] of caracteristicas(normalizar(q))) { const c = modelo[i]; c.m.set(k, (c.m.get(k) || 0) + v); c.tot += v; vocab.add(k); } });
  const V = vocab.size;
  function clasificar(texto) {
    const f = caracteristicas(normalizar(texto)); let nf = 0, total = 0, pal = 0;
    for (const [k, v] of f) { total += v; if (vocab.has(k)) { nf += v; if (k[0] === 'w') pal++; } }
    const conf = pal >= MIN_PAL ? (nf / (total || 1)) ** 2 : 0; // con una sola palabra de contenido conocida, o con mucho contenido nuevo, el clasificador no opina
    nf = 0;
    const ll = modelo.map(c => { let s = 0; nf = 0; for (const [k, v] of f) { if (!vocab.has(k)) continue; s += v * Math.log(((c.m.get(k) || 0) + ALFA) / (c.tot + ALFA * V)); nf += v; } return s; });
    if (!nf) return new Array(intenciones.length).fill(0);
    const z = ll.map(s => s / nf / T), mx = Math.max(...z), e = z.map(x => Math.exp(x - mx)), sum = e.reduce((a, b) => a + b, 0);
    return e.map(x => (x / sum) * conf); // probabilidad de cada intención, atenuada por conf
  }
  return { buscar, clasificar, intenciones, docs: N, rasgos: inv.size };
}
