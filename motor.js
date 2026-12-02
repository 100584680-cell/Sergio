/* Sergio-bot: chat de reglas estilo ELIZA. Sin modelo, sin API.
   Solo afirma de Sergio lo confirmado: 18 años, de Cuéllar, estudia (y estudió) Cocina y Gastronomía,
   videojuegos, vermú, antiguo jugador de baloncesto, feminista, ~1,85 m, compresas gratis, en fútbol es del Madrid.
   Nada de trabajo actual. Todo lo demás son bromas sobre el propio bot. */
import { strip, reflect, clean } from './texto.js';
import { ALLX, IMANOL, IMANOL_ADIOS, TRISTE, TRISTE_IMANOL, CURA, FELIZ_GREET, FELIZ_ABRE, FELIZ_CIERRA, TRISTE_GREET, RULES, PRIORITY,
  FALLBACK, REPEAT, EMPTY, LONG, MEMORY, NONSENSE, SELF, HOOKS, AMIGOS, AMIGO_OP, AMIGO_RE, UTIL, CATCH, GENERIC, opina,
  TEMAS_CLAVE, NOMBRE_TEMA, TEMAS_ALTERNATIVA, NEG_EVITA, NEG_CARECE, NEG_CARECE_COMER, NEG_DUDA_BOT, NEG_DUDA, SERGIO_SIN_DATO, REF_SIN_ANTECEDENTE, RECETA_SIN_PLATO, RECETARIO,
  FOLLOW, NEGACK, YESACK, MAYBEACK, FALLBACK_Q, FALLBACK_S, POSACK, EMPACK, REACT_POS, REACT_EMP, REACT_NEU, TRIVIAL_Q, CENAS, BOLA8 } from './guion.js';
import { tokens, nPal, claveDeTema, negadoAntes, clausulas, negacion, referencia, construirLexico, corregirErratas, RE_RECETA, buscarReceta } from './entender.js';
import { analyze, respond, followUp, keywordReply, statementReply, keywords } from './eliza-comprende.js';
import { personaReply, AMIGOS_YO } from './eliza-persona.js';
import { pairReply } from './eliza-doble.js';
/* Cuadrícula tema x entidades (eliza-entidades.js): se registra bajo demanda para no engordar la carga inicial. */
let ENT = null;
export function setEntidades(m) { ENT = m; }
/* Banco de ejemplos (banco.js + banco-ejemplos.js), también bajo demanda: setBanco(crearBanco(datos)). Sin él, el pipeline funciona igual. */
let BANCO = null;
export function setBanco(b) { BANCO = b; }
/* Umbral de confianza: cuanto más fuerte es la mejor regla específica (cov 0..1), más parecido exige el banco. */
export const BANCO_MIN = 0.5, BANCO_ALTO = 0.8, BANCO_MAX = 0.98, BANCO_REGLA_FUERTE = 0.6, BANCO_CLAVES_COB = 0.5;

/* "Dile / saluda / escribe / habla a Sergio": el bot no pasa recados; el visitante puede hablarle
   directamente. El Instagram es el mismo que muestran las tarjetas de contacto de la página. */
const CONTACTO_SERGIO = [
  'Eso díselo tú, que llega el doble de bien: su Instagram es @sergio_magdaleno_08 (https://www.instagram.com/sergio_magdaleno_08/). Yo soy un bot de reglas y los recados no son lo mío.',
  'Yo no paso recados, pero puedes hablarle tú directamente: @sergio_magdaleno_08 en Instagram (https://www.instagram.com/sergio_magdaleno_08/). Salúdale bien, que se lo merece.',
  'Para hablar con el Sergio de verdad: Instagram, @sergio_magdaleno_08 (https://www.instagram.com/sergio_magdaleno_08/). Yo solo soy su copia de broma.',
  'Mejor en primera persona: escríbele a @sergio_magdaleno_08 en Instagram (https://www.instagram.com/sergio_magdaleno_08/) y dile lo que quieras. Seguro que le hace ilusión.'
];

/* "Instagram de Sergio" -> su Instagram; "TikTok de Sergio" -> no está en la base de datos, y de paso su Instagram. Solo esas dos redes. */
const INSTAGRAM_SERGIO = [
  'Su Instagram es @sergio_magdaleno_08 (https://www.instagram.com/sergio_magdaleno_08/). Ahí lo tienes.',
  'Instagram de Sergio: @sergio_magdaleno_08 (https://www.instagram.com/sergio_magdaleno_08/). Dale un follow, que se lo merece.',
  'Aquí lo tienes: @sergio_magdaleno_08 en Instagram (https://www.instagram.com/sergio_magdaleno_08/).'
];
const TIKTOK_SERGIO = [
  'El TikTok de Sergio no lo tengo en mi base de datos, y no pienso inventarlo. Pero aquí tienes su Instagram: @sergio_magdaleno_08 (https://www.instagram.com/sergio_magdaleno_08/).',
  'Su TikTok no figura en mi base de datos. Lo que sí tengo es su Instagram: @sergio_magdaleno_08 (https://www.instagram.com/sergio_magdaleno_08/).',
  'De TikTok no tengo nada de Sergio en la base de datos. Te dejo su Instagram, que sí lo tengo: @sergio_magdaleno_08 (https://www.instagram.com/sergio_magdaleno_08/).'
];

/* Cada regla: { k: tema, re: regex sobre texto sin tildes, a: respuestas, f: seguimientos del tema }.
   $1 / $2 se rellenan con lo capturado (reflejado). */
function rankX(norm) {
  const out = [];
  for (let i = 0; i < ALLX.length; i++) {
    const r = ALLX[i], m = norm.match(r.re);
    if (m) out.push([r, m, m[0].trim().length + (r.re.source.charAt(0) === '^' ? 0.5 : 0) - (GENERIC.has(r.k) ? 100 : 0), i]);
  }
  out.sort((a, b) => b[2] - a[2] || a[3] - b[3]);
  return out.map(x => [x[0], x[1]]);
}

/* Tolerancia a erratas: palabras desconocidas a distancia de edición 1 de una palabra clave de las reglas (ver entender.js). */
let LEX = null;
function fixTypos(norm) {
  if (!LEX) {
    const textos = [];
    for (const r of [...RULES, ...PRIORITY, ...ALLX]) if (r.a) textos.push(...r.a);
    for (const h of Object.values(HOOKS)) textos.push(...h);
    LEX = construirLexico([...RULES, ...PRIORITY, ...ALLX], textos);
  }
  return corregirErratas(norm, LEX);
}

function convertUnit(valStr, u1Raw, u2Raw) {
  const v = parseFloat(valStr.replace(',', '.'));
  const normU = (u) => {
    if (/^(c|celsius|centigrados)$/.test(u)) return ['temp', 'c', '°C'];
    if (/^(f|fahrenheit)$/.test(u)) return ['temp', 'f', '°F'];
    if (/^tazas?$/.test(u)) return ['vol', 240, 'tazas'];
    if (/^cucharadas?$/.test(u)) return ['vol', 15, 'cucharadas'];
    if (/^cucharaditas?$/.test(u)) return ['vol', 5, 'cucharaditas'];
    if (/^(l|litros?)$/.test(u)) return ['vol', 1000, 'l'];
    if (/^ml$/.test(u)) return ['vol', 1, 'ml'];
    if (/^(kg|kilos?)$/.test(u)) return ['mass', 1000, 'kg'];
    if (/^(g|gramos?)$/.test(u)) return ['mass', 1, 'g'];
    if (/^(lb|libras?)$/.test(u)) return ['mass', 453.592, 'lb'];
    if (/^(oz|onzas?)$/.test(u)) return ['mass', 28.3495, 'oz'];
    if (/^(km|kilometros?)$/.test(u)) return ['len', 1000, 'km'];
    if (/^millas?$/.test(u)) return ['len', 1609.34, 'millas'];
    if (/^(m|metros?)$/.test(u)) return ['len', 1, 'm'];
    if (/^cm$/.test(u)) return ['len', 0.01, 'cm'];
    if (/^pulgadas?$/.test(u)) return ['len', 0.0254, 'pulgadas'];
    return null;
  };
  const a = normU(u1Raw), b = normU(u2Raw);
  if (!a || !b || a[0] !== b[0]) return 'Esas dos unidades no son del mismo tipo, ni la calculadora de bolsillo hace magia.';
  let res;
  if (a[0] === 'temp') {
    if (a[1] === b[1]) res = v;
    else res = a[1] === 'c' ? (v * 9) / 5 + 32 : ((v - 32) * 5) / 9;
  } else {
    res = (v * a[1]) / b[1];
  }
  const fmt = String(Math.round(res * 100) / 100).replace('.', ',');
  return `${valStr} ${a[2]} son aproximadamente ${fmt} ${b[2]}.`;
}


/* Fuerza de la regla existente: fracción del mensaje que cubre la mejor coincidencia (0 si es genérica o comodín). */
function strength(norm) {
  const n = Math.max(norm.length, 1);
  for (const r of PRIORITY) { if (r.k === 'tu_solo') continue; if (r.re.test(norm)) return { cov: 1, key: 'P:' + r.k }; }
  let best = { cov: 0, key: '', catchall: false };
  const x = rankX(norm);
  if (x.length) {
    const [r, m] = x[0];
    const c = (GENERIC.has(r.k) || r.k === 'absurdos') ? 0 : (UTIL.has(r.k) ? 1 : m[0].trim().length / n);
    best = { cov: c, key: 'X:' + r.k, catchall: false };
  }
  if (!x.length) for (const r of RULES) {
    const m = norm.match(r.re);
    if (!m) continue;
    const catchall = CATCH.has(r.k);
    const c = (catchall || r.k === 'porque_q') ? 0 : m[0].trim().length / n;
    best = { cov: c, key: 'R:' + r.k, catchall };
    break;
  }
  return best;
}

const FALLBACK_SET = new Set([...FALLBACK, ...FALLBACK_Q, ...FALLBACK_S]);

export function createBot() {
  let negRun = 0, negIdx = 0, last = '', topic = '', turn = 0, lastKey = '', lastAnswer = '', pend = 'default';
  const hist = []; // memoria de corto plazo: últimos 3 turnos {u: mensaje normalizado, a: respuesta}
  let entPend = null, entLast = '', entUser = '';
  let guess = null, trivia = null, uctx = null, uprev = null, addrAsked = false, addrPrev = false, friendsCtx = false;
  const rps = { u: 0, b: 0 }, triviaScore = { ok: 0, total: 0 };
  const user = { name: '', city: '', age: '', team: '', likes: [], dislikes: [] };
  const capName = (s) => s.replace(/(^|\s)([a-zñ])/g, (_, a, b) => a + b.toUpperCase());
  const remember = (arr, v) => { if (v && v.length <= 32 && !arr.includes(v)) { arr.push(v); if (arr.length > 4) arr.shift(); } };
  const used = {};
  let redo = false;
  const mem = { ent: '', tema: '', evitar: new Set(), preguntas: new Set() };
  let seenY = false, seenGreet = false, fuzzy = false, wrapped = '';
  const NEG_TOPICS = ['cocina', 'videojuegos', 'vermu', 'futbol', 'musica', 'plan', 'baloncesto', 'trabajo', 'amor'];
  const pick = (key, arr) => {
    const u = used[key] || (used[key] = new Set());
    if (u.size >= arr.length) { u.clear(); if (arr.length > 1) wrapped = key; }
    let tries = 0, i;
    do { i = Math.floor(Math.random() * arr.length); tries++; } while ((u.has(i) || arr[i] === lastAnswer) && tries < 40);
    u.add(i);
    return arr[i];
  };
  const finish = (s, allowName = false) => {
    s = s.charAt(0).toUpperCase() + s.slice(1);
    if (allowName && user.name && turn > 2 && Math.random() < .14 && !s.includes(user.name)) {
      s = user.name + ', ' + s.charAt(0).toLowerCase() + s.slice(1);
    }
    lastAnswer = s;
    const q = s.match(/(¿[^?¿]*\?)\s*$/);
    if (q) mem.preguntas.add(q[1]);
    return s;
  };
  /* Elige entre varias preguntas sin repetir una que el bot ya hizo en esta charla (si todas se hicieron, reutiliza) */
  const pickQ = (key, arr) => {
    const fresh = arr.filter(h => !mem.preguntas.has(h));
    return fresh.length && fresh.length < arr.length ? pick(key + '#' + fresh.length, fresh) : pick(key, arr);
  };
  const hookFor = (key) => { if (mem.evitar.has(key)) key = 'default'; return pickQ('h_' + key, HOOKS[key] || HOOKS.default); };
  const reentrar = (t) => { const prev = redo; redo = true; try { return bot.reply(t); } finally { redo = prev; } };
  const withHook = (ans, key) => ans.includes('?') ? ans : ans + ' ' + hookFor(key);
  const ACK = ['Ya veo.', 'Anda, mira.', 'Vale, vale.', 'Qué bien.', 'Te sigo.', 'Entendido.', 'Mola.'];
  const NO_HOOK = new Set(['ok_cierre', 'callate', 'adios', 'buenasnoches', 'otrotema']);
  const UTILITY = new Set(['mates', 'porcentaje', 'raiz', 'aleatorio', 'moneda', 'horafecha', 'diafecha', 'elige', 'que_ceno', 'bola8', 'conversor', 'secreto', 'sorprendeme', 'adivina']);
  const CATCHALL = new Set(['soy', 'estoy', 'siento', 'necesito', 'quiero', 'nopuedo', 'creo', 'tengo', 'porque', 'gusta', 'odio', 'pregunta']);
  const learnFrom = (text, norm) => {
    let m;
    if ((m = norm.match(/\b(?:me llamo|mi nombre es|puedes llamarme|llamame|me dicen|mi apodo es) ([a-zñ]{2,20})\b/))) user.name = capName(m[1]);
    else if ((m = text.match(/\bsoy ([A-ZÁÉÍÓÚÑ][a-zñáéíóú]{2,18})\b/)) && !/^(De|Del|El|La|Un|Una|Muy|Tan|Bastante|Español|Española|Madridista|Culé)$/i.test(m[1])) user.name = m[1];
    if ((m = norm.match(/\b(?:tengo|cumplo) (\d{1,2}) (?:anos|años)\b/))) user.age = m[1];
    if ((m = norm.match(/\b(?:soy de|vivo en) ([a-zñ]+(?: [a-zñ]+)?)(?=\s+(?:y|pero|aunque|desde|hace)\b|[.,!?]|$)/))) {
      if (!/^(el|la|los|las|un|una|madridista|barca|atleti|futbol|eso|aqui|alli)$/.test(m[1])) user.city = capName(m[1]);
    }
    if ((m = norm.match(/\b(?:soy del|voy con el|mi equipo es el?) (real madrid|madrid|barca|barcelona|atleti|atletico(?: de madrid)?)\b/))) {
      user.team = /madrid/.test(m[1]) && !/atletico/.test(m[1]) ? 'Real Madrid' : /barc/.test(m[1]) ? 'Barça' : 'Atleti';
    }
    if ((m = norm.match(/\bno me (?:gusta|gustan|mola|molan|interesa|apetece) (?:nada |mucho )?(?:el |la |los |las )?([a-zñ ]{3,28})(?=[.,!?]|$)/))) {
      const idx = norm.indexOf(m[1], m.index);
      remember(user.dislikes, clean(text.slice(idx, idx + m[1].length)));
    } else if ((m = norm.match(/\bme (?:gusta|gustan|encanta|encantan|flipa|mola) (?:mucho )?(?:el |la |los |las )?([a-zñ ]{3,28})(?=[.,!?]|$)/))) {
      const idx = norm.indexOf(m[1], m.index);
      remember(user.likes, clean(text.slice(idx, idx + m[1].length)));
    }
  };
  /* Etapa entrada: Mensaje vacío o demasiado largo */
  const etapa_entrada = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        if (!text) return finish(pick('empty', EMPTY));
        if (text.length > 280) return finish(pick('long', LONG));
  };
  /* Etapa fijas: Reglas fijas: Imanol (racha 3), modo triste y cura de Dani, seguridad 024/112, repetición */
  const etapa_fijas = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        if (top) {
          bot.imanolStreak = mentionsImanol ? bot.imanolStreak + 1 : 0;
          if (mentionsImanol && bot.imanolStreak >= 3 && !bot.sad) {
            bot.imanolStreak = 0; bot.farewell = true;
            return IMANOL_ADIOS[Math.floor(Math.random() * IMANOL_ADIOS.length)];
          }
          if (bot.sad) {
            bot.daniStreak = /\bdani\b/.test(norm) ? bot.daniStreak + 1 : 0;
            if (bot.daniStreak >= 3) {
              bot.daniStreak = 0; bot.sad = false; bot.cured = true;
              return CURA[Math.floor(Math.random() * CURA.length)];
            }
          }
          if (bot.sad) return (mentionsImanol ? TRISTE_IMANOL : TRISTE)[Math.floor(Math.random() * (mentionsImanol ? TRISTE_IMANOL : TRISTE).length)];
        }
        // Regla fija: cualquier mención de Imanol (antes de repeticiones y minijuegos). Respuesta literal, sin finish().
        if (mentionsImanol) { lastAnswer = IMANOL; lastKey = 'imanol'; return IMANOL; }
        // Seguridad: ideas de suicidio o autolesión. Respuesta seria con recursos (024 en España, 112 si es urgente).
        if (/\b(me quiero (morir|matar|suicidar)|quiero (morirme|matarme|suicidarme|morir|desaparecer para siempre|acabar con mi vida|acabar con todo)|voy a (suicidarme|matarme)|pienso en (suicidarme|matarme|suicidio)|quitarme la vida|hacerme da[nñ]o|hacerme algo malo|cortarme las venas|autolesion|no quiero vivir|ya no quiero vivir|me quiero hacer da[nñ]o|suicidio)\b/.test(norm) && !/\b(no quiero morirme|que es el suicidio)\b/.test(norm)) {
          return finish(pick('crisis', [
            'Lo siento mucho, de verdad. Soy solo un bot de reglas y no puedo ayudarte como mereces, pero no tienes que pasar esto solo. Si estás en España, puedes llamar al 024 (línea de atención a la conducta suicida, gratuita y 24 horas) o al 112 si es una urgencia. Y cuéntaselo hoy mismo a alguien de confianza.',
            'Me importa que estés bien, aunque yo sea un bot. Esto es más grande que yo: llama al 024 (atención a la conducta suicida, gratis y a cualquier hora) o al 112 si estás en peligro ahora. Y habla con alguien cercano, por favor.'
          ]));
        }
        if (top) {
          const allowRepeat = /^\W*(piedra|papel|tijeras?|trivial|otra|otra pregunta|dado|cara o cruz)\W*$/.test(norm);
          if (!allowRepeat && norm === last) return finish(pick('repeat', REPEAT));
          last = norm;
        }
  };
  /* Etapa ruido: Ruido: letras al azar, solo símbolos */
  const etapa_ruido = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        if (norm.length <= 24) norm = c.norm = norm.replace(/([aeiouys])\1{2,}/g, '$1');
        if (!/[aeiou]/.test(norm) && norm.length > 5) return finish(pick('nonsense', NONSENSE));
        if (/^[^a-zñ0-9]+$/.test(norm)) return finish(pick('fallback', FALLBACK));
        if (norm.split(/\s+/).some(w => /[^aeiouy\s\d]{5,}/.test(w.replace(/[^a-zñ]/g, '')) && w.length >= 5)) return finish(pick('nonsense', NONSENSE));
        c.norm = norm;
  };
  /* Etapa aprende: Memoria del usuario: nombre, edad, ciudad, equipo, gustos */
  const etapa_aprende = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        if (top) learnFrom(text, norm);
  };
  /* Etapa minijuegos: Minijuegos del chat: adivina el número, trivial, piedra papel tijera */
  const etapa_minijuegos = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Minijuego activo: Adivina el número (1-20)
        if (guess) {
          if (/^\W*(me rindo|salir|parar|cancelar|basta|dime cual era)\W*$/.test(norm)) {
            const n = guess.n; guess = null;
            return finish(`Era el ${n}. Otra vez será.`);
          }
          const mn = norm.match(/^\W*(\d{1,2})\W*$/);
          if (mn) {
            const g = +mn[1];
            guess.tries++;
            if (g < 1 || g > 20) return finish('Tiene que ser un número entre 1 y 20.');
            if (g === guess.n) {
              const tr = guess.tries; guess = null;
              return finish(`¡Bingo! Era el ${g}, lo has sacado en ${tr} ${tr === 1 ? 'intento' : 'intentos'}.`);
            }
            return finish(g < guess.n ? 'Más alto. Prueba otro número.' : 'Más bajo. Prueba otro número.');
          }
          guess = null; // si cambia de tema, salimos del juego sin estorbar
        }
  
        // Minijuego activo: Trivial rápido
        if (trivia) {
          const ma = norm.match(/^\W*(?:la )?([abc])\W*$/);
          if (ma) {
            const pickOpt = ma[1];
            const q = trivia; trivia = null;
            triviaScore.total++;
            lastKey = 'trivial';
            if (pickOpt === q.ok) {
              triviaScore.ok++;
              return finish(`¡Correcto! ${q.exp} (Llevas ${triviaScore.ok}/${triviaScore.total}). Di "otra" si quieres una más.`);
            }
            return finish(`Casi, era la ${q.ok.toUpperCase()}: ${q.exp} (Llevas ${triviaScore.ok}/${triviaScore.total}). Di "otra" si quieres revancha.`);
          }
          trivia = null;
        }
  
        // Lanzar minijuegos del chat
        if (/\b(adivina(?:r)? (?:un |el )?numero|piensa un numero|jugamos a adivinar)\b/.test(norm)) {
          guess = { n: 1 + Math.floor(Math.random() * 20), tries: 0 };
          return finish('He pensado un número del 1 al 20. Suelta un número y te digo si es más alto o más bajo (o di "me rindo").');
        }
        if (/\b(trivial|trivia|hazme una pregunta de trivial|pregunta de trivial|otra de trivial)\b/.test(norm) || (lastKey === 'trivial' && /^\W*(otra|otra pregunta|una mas|mas|siguiente|si|vale|venga|revancha)\W*$/.test(norm))) {
          const q = pick('trivial', TRIVIAL_Q);
          trivia = q;
          lastKey = 'trivial';
          return finish(`Trivial: ${q.q} ${q.opts} (Responde a, b o c)`);
        }
        if (/\b(piedra papel (?:o )?tijera|jugamos a piedra)\b/.test(norm)) {
          return finish('¡Hecho! Escribe "piedra", "papel" o "tijera" y jugamos.');
        }
        {
          const mrps = norm.match(/^\W*(piedra|papel|tijeras?)\W*$/);
          if (mrps) {
            const u = mrps[1].startsWith('tijera') ? 'tijera' : mrps[1];
            const opts = ['piedra', 'papel', 'tijera'];
            const b = opts[Math.floor(Math.random() * 3)];
            if (u === b) return finish(`Yo también saqué ${b}: empate. Marcador: Tú ${rps.u} - ${rps.b} Bot.`);
            const win = (u === 'piedra' && b === 'tijera') || (u === 'papel' && b === 'piedra') || (u === 'tijera' && b === 'papel');
            if (win) rps.u++; else rps.b++;
            return finish(`Yo saqué ${b}: ${win ? 'ganas tú' : 'gano yo'}. Marcador: Tú ${rps.u} - ${rps.b} Bot.`);
          }
        }
  };
  /* Etapa saludo: Saludo compuesto: saluda y atiende el resto */
  const etapa_saludo = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Saludo compuesto ("hola, ¿cómo se hace la tortilla?"): atiende el mensaje real y saluda
        if (!seenGreet && !seenY && !fuzzy) {
          const rest = text.replace(/^[¡!\s]*(?:h+o+l+a+|b+u+e+n+a+s+(?!\s+noches\b)|buenos\s+d[ií]as|buenas\s+tardes|h+e+y+|e+y+|w+e+n+a+s+|o+l+a+)\b[!,.:;\s]+/i, '').trim();
          if (rest !== text && rest.length >= 4 && rest.split(/\s+/).length >= 2) {
            seenGreet = true;
            try {
              const rG = bot.reply(rest);
              seenGreet = false;
              if (!/^(ey|hola|buenas|¡buenas|¡hombre)/i.test(rG)) return finish('¡Buenas! ' + rG);
              return rG;
            } catch (e) { seenGreet = false; }
          }
        }
  };
  /* Etapa direccion: Dirección solo si preguntan explícitamente */
  const etapa_direccion = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Dirección exacta de Sergio: solo ante preguntas explícitas (dirección exacta, calle, número)
        {
          const nA = norm.replace(/[¿?¡!]/g, ' ');
          const calle = /\b(direccion|calle|domicilio)\b/.test(nA) && /\b(sergio|vive|vives|viven|esta|es|cual|cuál|dime|dame|pasame|sabes|tienes|tiene|exacta|exacto)\b/.test(nA) && !/\b(correo|email|mail|ip|web|pagina|url|enlace|link|instagram|twitter|github|telefono|movil|whatsapp)\b/.test(nA) && !/\bmi (direccion|calle|casa|domicilio)\b/.test(nA) && !/\b(tu|vuestra) (direccion|calle)\b/.test(nA);
          const numero = (addrPrev && /^\W*(?:y )?(?:el |en que |que |cual es el |cual es su )?(?:numero|portal|n[uú]mero)\b.{0,25}$/.test(nA)) || /\b(?:en que numero|que numero|numero de (?:la )?(?:calle|casa|portal)|numero de su (?:casa|calle)|numero exacto)\b.*\b(sergio|vive|calle|casa|direccion)\b|\b(sergio|vive|calle|direccion)\b.*\b(?:en que numero|que numero|numero exacto|numero de (?:la )?(?:calle|casa|portal))\b/.test(nA);
          if (numero && (calle || addrPrev || /\bsergio\b|\bvive\b/.test(nA))) { addrAsked = true; return finish(pick('addr_n', ['Calle Hirijuelas, número 2.', 'El número 2, en la calle Hirijuelas.', 'Número 2, calle Hirijuelas.'])); }
          if (calle && /\bsergio\b|\bvive\b|\bsu\b|\bexact/.test(nA)) { addrAsked = true; return finish(pick('addr', ['Calle Hirijuelas.', 'Vive en la calle Hirijuelas.', 'La calle es calle Hirijuelas.'])); }
        }
  };
  /* Etapa contacto: "dile/saluda/escribe/habla a Sergio" -> el visitante puede hablarle directamente; su Instagram */
  const etapa_contacto = (c) => {
    const norm = c.norm.replace(/[¿?¡!.,;:()"']/g, ' ').replace(/\s+/g, ' ').trim();
    if (!/\bsergio\b/.test(norm)) return;
    if (!/\b(?:mi|mis|tu|tus)\s+(?:instagram|insta|tiktok|tik tok)\b/.test(norm)) {
      if (/\b(?:tiktok|tik tok)\b/.test(norm)) return finish(pick('tiktok_sergio', TIKTOK_SERGIO));
      if (/\b(?:instagram|insta)\b/.test(norm)) return finish(pick('instagram_sergio', INSTAGRAM_SERGIO));
    }
    const relleno = '(?:oye|venga|anda|vale|bueno|porfa|por favor|y|hola|buenas|eh)\\s+';
    const imp = '(?:dile|di|digas|cuentale|comentale|avisale|recuerdale|preguntale|escribe|escribele|manda|mandale|envia|enviale|saluda|saludale|habla|hablale)';
    const inf = '(?:decir|decirle|contarle|escribir|escribirle|saludar|saludarle|hablar|hablarle|charlar|chatear|contactar|contacto|mandar|enviar)';
    const entre = '(?:\\s+[a-zñ]{1,15}){0,4}';
    if (new RegExp(`^(?:${relleno})?${imp}${entre}\\s+a\\s+sergio\\b`).test(norm)
      || new RegExp(`\\b${inf}${entre}\\s+(?:a|con)\\s+sergio\\b`).test(norm)
      || /\b(?:pasame|ponme|conectame|juntame)\s+con\s+sergio\b/.test(norm)
      || /\b(?:quiero|puedo|puedes|podria|podrias|como|dejame|deja|necesito|me gustaria|quisiera|se puede|hay forma)\b.{0,24}\b(?:hablo|hablar|escribo|escribir|contacto|contactar|digo|decir|mando|mandar|saludo|saludar)\b(?:\s+[a-zñ]{1,15}){0,3}\s+(?:a|con)\s+sergio\b/.test(norm)
      || /\b(?:un\s+)?saludos?\s+(?:a|para)\s+sergio\b/.test(norm)) {
      return finish(pick('contacto_sergio', CONTACTO_SERGIO));
    }
  };
  /* Etapa pares: Dos temas en un mensaje */
  const etapa_pares = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Dos temas distintos en un mismo mensaje que pide claramente ambos (preferencia, comparación, gustos o listado).
        // Va antes de las reglas de un solo tema para no responder solo a la mitad; lo que no es de dos temas sigue su curso.
        {
          const pr2 = pairReply(norm, pick);
          if (pr2) { pend = 'default'; lastKey = ''; return finish(pr2); }
        }
  };
  /* Etapa amigos: Amigos de Sergio */
  const etapa_amigos = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Grupo de amigos de Sergio (humor, pedido por Daniel): lista solo de nombres; opinión de uno concreto bajo petición
        {
          const nA = norm.replace(/[¿?¡!]/g, ' ');
          const names = [...new Set((nA.match(AMIGO_RE) || []).map(x => /rallado/.test(x) ? 'rallado' : x))];
          const askOp = /\b(opinion|opinas|opina|piensas|piensa|dices|te parece|que tal es|que tal|como es|que sabes|que me cuentas|que me dices|hablame|cuentame|quien es|dime algo|de que va|que onda|que rollo)\b/.test(nA);
          const saysMe = /\b(me llamo|mi nombre|soy|se llama|llamo)\b/.test(nA);
          const soloNombres = names.length > 0 && !nA.replace(AMIGO_RE, ' ').replace(/\b(y|e|de|el|la|que|tal|tambien|con)\b/g, ' ').replace(/[^a-zñ]+/g, '').length;
          // Opinión de un amigo: no necesita contexto previo ("que opinas de yeray", "que opina sergio de yeray")
          if (names.length && (askOp || soloNombres) && !saysMe) {
            friendsCtx = true;
            mem.ent = names[names.length - 1]; mem.entTurno = turn;
            const outs = names.slice(0, 3).map(n => pick('amigo_' + n, AMIGO_OP[n]));
            return finish(outs.join(' '));
          }
          // "tus/mis amigos", "tu grupo", "tu panda", "con quién sales": el bot habla en primera persona
          if (/\b(?:tus|tu) (?:amigos|amigas|colegas|panda|pandilla|cuadrilla|grupo(?: de amigos)?|gente|colegas)\b|\b(?:con quien (?:sales|quedas|sueles salir|vas de fiesta|te juntas|andas|vas)|tienes (?:amigos|colegas|panda|pandilla)|quienes son tus)\b|\b(?:tu|tus) amig/.test(nA) && !/\b(mis amigos|mi grupo|mi panda)\b/.test(nA)) {
            friendsCtx = true;
            return finish(pick('amigos_yo', AMIGOS_YO));
          }
          if (/\b(amigos|amigas|colegas|panda|pandilla|cuadrilla|grupo de amigos|gente de sergio)\b/.test(nA) && /\bsergio\b/.test(nA)) {
            friendsCtx = true;
            return finish(pick('amigos', AMIGOS));
          }
        }
  };
  /* Etapa entidades: Cuadrícula tema x entidades y pregunta pendiente */
  const etapa_entidades = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Cuadrícula tema x entidades: reconoce lo concreto (jugador, juego, plato...) y lo que respondes a la pregunta pendiente
        if (ENT && !seenY) {
          const pending = (entPend && lastAnswer === entLast) ? entPend : ENT.askDomains(lastAnswer, pend, entUser);
          const er = ENT.entReply(text, norm, { pending, pick });
          entUser = norm;
          if (er) {
            entPend = er.next; pend = 'default'; lastKey = ''; uctx = null;
            const o = finish(er.text);
            entLast = lastAnswer;
            return o;
          }
        }
  };
  /* Etapa persona: Sergio-bot en primera persona con datos confirmados */
  const etapa_persona = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Sergio-bot en personaje: preguntas en 2ª persona sobre su vida se contestan en 1ª persona, solo con datos confirmados
        {
          const pr = personaReply(norm, pick);
          if (pr) {
            if (pr.calle) {
              addrAsked = true;
              return finish(pick('addr_yo', ['Vivo en la calle Hirijuelas.', 'Mi calle es Hirijuelas.', 'En la calle Hirijuelas.']));
            }
            pend = 'default'; lastKey = '';
            return finish(pr.text);
          }
        }
  };
  /* Etapa seguimiento: Seguimiento de una respuesta comprendida */
  const etapa_seguimiento = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Seguimientos de una respuesta comprendida ("y por qué", "y tú", "en serio", "cuéntame más")
        if (uprev) { const fu = followUp(norm, uprev, pick); if (fu) { uctx = uprev; return finish(fu); } }
  };
  /* Etapa memoriaUsuario: Qué recuerda el bot del usuario */
  const etapa_memoriaUsuario = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Preguntas sobre lo que el bot recuerda del usuario en esta conversación
        if (/\b(como me llamo|como me llamaba|como me dijiste que me llamo|como te dije que me llamo|cual es mi nombre|cual era mi nombre|dime mi nombre|te acuerdas de mi nombre|sabes como me llamo|recuerdas mi nombre|recuerdas como me llamo|sabes quien soy|quien soy yo)\b/.test(norm)) {
          return finish(user.name
            ? `Te llamas ${user.name}. Mira que sí tengo memoria mientras no cierres la ventana.`
            : 'Todavía no me has dicho cómo te llamas. Dime "me llamo..." y me lo apunto.');
        }
        if (/\b(que sabes de mi|que recuerdas de mi|te acuerdas de mi|que te he contado|que datos tienes de mi)\b/.test(norm)) {
          const parts = [];
          if (user.name) parts.push(`te llamas ${user.name}`);
          if (user.age) parts.push(`tienes ${user.age} años`);
          if (user.city) parts.push(`eres de ${user.city}`);
          if (user.team) parts.push(`eres del ${user.team}`);
          if (user.likes.length) parts.push(`te gusta ${user.likes.join(', ')}`);
          if (user.dislikes.length) parts.push(`no te va ${user.dislikes.join(', ')}`);
          return finish(parts.length
            ? `De esta charla me acuerdo de esto: ${parts.join('; ')}. Cuando cierres la ventana se borra todo.`
            : 'Todavía casi nada: si me cuentas cómo te llamas, de dónde eres o qué te gusta, me lo apunto para esta charla.');
        }
  };
  /* Etapa reacciones: y tú, reacciones cortas, y + tema, sí/no/depende a una pregunta */
  const etapa_reacciones = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // "yo poco, tú?" / "y tú?" tras una pregunta del bot: devuelve algo propio y engancha
        const tuEnd = /(^|\W)(y )?tu\W*$/.test(norm.replace(/[¿?]/g, ''));
        const hCheck = /^\W*(bien|mal|regular|normal|genial|fatal|tirando|muy bien|asi asi)\b/.test(norm);
        if (tuEnd && hCheck) return finish(withHook(pick('self_default', SELF.default), 'default'));
        if (tuEnd && norm.length < 40 && !/\b(que|como|donde|cuando)\b.*\btu\b/.test(norm)) {
          const ans = pick('self_' + pend, SELF[pend] || SELF.default);
          const out = withHook(ans, pend);
          return finish(out);
        }
        if (norm.split(/\s+/).length <= 4) {
          const wq = /\?\s*$/.test(lastAnswer);
          const hk = () => (wq ? pickQ('fo_' + pend, FOLLOW[pend] || FOLLOW.default) : hookFor(pend));
          if (REACT_POS.test(norm)) { negRun = 0; return finish(pick('posack', POSACK) + ' ' + hk()); }
          if (REACT_EMP.test(norm)) { negRun = 0; return finish(pick('empack', EMPACK) + ' ' + hk()); }
          if (REACT_NEU.test(norm)) { negRun = 0; return finish(pick('ack', ACK) + ' ' + hk()); }
        }
        {
          const mY = norm.match(/^\W*(?:y|y que|y entonces|y si|pues) (?:de |del |con |en |sobre |respecto a |a )?([a-zñ ]{3,24})\W*$/);
          if (mY && !/^(tu|tu que|que tal|eso|como)\b/.test(mY[1]) && mY[1].split(' ').length <= 3 && !seenY) {
            seenY = true; try { const r2 = bot.reply('hablame de ' + mY[1]); seenY = false; return r2; } catch (e) { seenY = false; }
          }
        }
        if (/\?\s*$/.test(lastAnswer) && norm.split(/\s+/).length <= 6) {
          const YES = /^\W*(si+|sip|claro|vale|ok|aja|por supuesto|obvio|pues si|mucho|bastante|a veces|siempre|a menudo|cada dia|de vez en cuando|alguna vez|bueno si|si,? (?:si|claro|mucho|bastante|un poco|por supuesto|a veces)|claro que si|pues claro|claro claro|un poco)\W*$/;
          const NOR = /^\W*(no+|nop|nope|nah|ninguna?|ninguno|nada|ni uno|ni una|para nada|nunca|jamas|tampoco|no tengo|no mucho|no me gusta( nada| eso)?|no se|ni idea|no lo se|que va|casi nunca|pues no|pues nada)\W*$|^\W*no (juego|veo|hago|tengo|suelo|bebo|como|cocino|fumo|salgo|leo|practico|escucho|bailo|me interesa|me llama|me apetece|conozco|he)\b.{0,25}$/;
          const MAY = /^\W*(depende|igual|quizas|tal vez|a lo mejor|puede|segun|ni fu ni fa|mas o menos|no estoy seguro|no estoy segura|puede ser)\W*$/;
          if (NOR.test(norm)) {
            negRun++;
            if (negRun >= 3) { negRun = 0; pend = 'default'; return finish('Veo que hoy no hay ganas de preguntas, y está bien. Si quieres, echa un tres en raya o una partida de ajedrez, o suelta tú el tema que quieras.'); }
            let nt; do { nt = NEG_TOPICS[negIdx++ % NEG_TOPICS.length]; } while (nt === pend);
            pend = nt;
            return finish(pick('negack', NEGACK) + ' ' + hookFor(nt));
          }
          if (YES.test(norm)) { negRun = 0; return finish(pick('yesack', YESACK) + ' ' + pickQ('fo_' + pend, FOLLOW[pend] || FOLLOW.default)); }
          if (MAY.test(norm)) { negRun = 0; return finish(pick('mayack', MAYBEACK) + ' ' + pickQ('fo_' + pend, FOLLOW[pend] || FOLLOW.default)); }
        }
  };
  /* Etapa continuacion: Cuéntame más / por qué sobre la última regla */
  const etapa_continuacion = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        negRun = 0;
        if (lastKey && /^(y )?(cuentame mas|dime mas|mas|y eso|eso|sigue|sigue contando|por que|porque|explicame(lo)?|a que te refieres|en que sentido|como asi|y entonces)\W*$/.test(norm)) {
          const rr = [...ALLX, ...RULES].find(x => x.k === lastKey && x.a && x.a.every(t => !/\$/.test(t)));
          if (rr) { const a2 = pick(rr.k, rr.a); return finish(withHook(a2, rr.h || (typeof rr.hook === 'string' ? rr.hook : pend))); }
        }
  };
  /* Etapa erratasReceta: Errata en un plato */
  const etapa_erratasReceta = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Si pide receta y hay una errata en el plato (p.ej. "receta de tortila"), corrige antes de rankX
        if (!fuzzy && /\b(receta|como se hace|como hacer|como preparar|como cocinar)\b/.test(norm)) {
          const fx = fixTypos(norm);
          if (fx !== norm) { fuzzy = true; try { const rRec = bot.reply(fx); fuzzy = false; return rRec; } catch (e) { fuzzy = false; } }
        }
  };
  /* Etapa comprension: Capa de comprensión (tipo de frase, reflejo) */
  const etapa_comprension = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Comprensión: preguntas inusuales o afirmaciones largas que ninguna regla específica cubre bien
        if (!fuzzy) {
          const an = analyze(text);
          if (an) {
            const st = strength(norm);
            const isQ = an.kind !== 'afirmacion' && an.kind !== 'emocion';
            const TH = { sergio: 0.15, peticion: 0.2, quien_es: 0.3, definicion: 0.3 };
            const ok = (an.kind === 'eleccion' && st.key === 'X:elige') ? true : isQ ? st.cov < (TH[an.kind] || 0.5) : (st.cov < 0.4 && !st.catchall);
            if (ok && an.kind === 'opinion') {
              const oa = opina(an.c);
              if (!/\$1/.test(oa[0])) { pend = 'default'; return finish(withHook(pick('opina' + an.c, oa), 'default')); }
            }
            if (ok) {
              const u = respond(an, pick);
              if (u && u.text) { uctx = { topic: u.topic, stance: u.stance, self: u.self }; lastKey = ''; return finish(u.text, true); }
            }
          }
        }
  };
  /* Etapa candidatos: reglas prioritarias (P), de tema (X) y base (R). Cada regla que casa es un candidato con puntuación:
     capa + cobertura del mensaje + continuidad con el tema en curso - repetición reciente - afirmar algo que el usuario niega.
     Gana la puntuación más alta (a igualdad, el orden de siempre); si construir la respuesta falla, pasa al siguiente. */
  const recientes = [];
  const sinNegar = (r) => /\bno\b/.test(r.re.source);
  const puntuar = (cd, norm, n) => {
    const r = cd.r, len = cd.m[0].trim().length;
    /* Las reglas comodín ("me gusta X", "quiero X") capturan casi todo el mensaje: su cobertura no cuenta, como en strength() */
    const comodin = (cd.capa === 'R' && (CATCH.has(r.k) || r.k === 'porque_q')) || (cd.capa === 'X' && (GENERIC.has(r.k) || r.k === 'absurdos'));
    let s = (cd.capa === 'P' ? 1.0 : cd.capa === 'X' ? 0.8 : 0.2) + (comodin ? 0 : Math.min(1, len / n) * 0.5) - (comodin ? (cd.capa === 'X' ? 0.1 : 0.3) : 0);
    const dom = r.h || (typeof r.hook === 'string' ? r.hook : null);
    if (dom && pend !== 'default' && dom === pend) s += 0.15;
    if (!UTIL.has(r.k) && recientes.slice(-2).includes(r.k)) s -= 0.25;
    if (negadoAntes(norm, cd.m.index) && !sinNegar(r)) s -= 0.3;
    return s;
  };
  const construirP = (r, m, c) => {
    const { text } = c; const norm = c.norm;
          if (r.short) {
            return finish(pick('ack', ACK) + ' ' + hookFor(pend === 'default' ? 'default' : pend));
          }
          if (r.fn) {
            const caps = m.slice(1).map(c => c ? clean(text.slice(norm.indexOf(c, m.index), norm.indexOf(c, m.index) + c.length)) : '');
            if (r.k === 'yo_hago' && caps[0]) remember(user.likes, caps[0]);
            const arr = r.fn(caps);
            let ans = pick((r.plain ? 'yh' : 'opina') + (caps[0] || ''), arr).replace(/\$1/g, caps[0] || 'eso');
            if (r.plain) { ans = ans.charAt(0).toUpperCase() + ans.slice(1); return finish(withHook(ans, pend)); }
            const key = /vermu/.test(norm) ? 'vermu' : /cocin|comer|gastron/.test(norm) ? 'cocina' : /basket|baloncesto/.test(norm) ? 'baloncesto' : /videojuego|jugar/.test(norm) ? 'videojuegos' : /futbol|madrid|barca|atleti/.test(norm) ? 'futbol' : /musica|cancion/.test(norm) ? 'musica' : /amor|pareja|novi/.test(norm) ? 'amor' : 'default';
            pend = key; lastKey = key;
            return finish(withHook(ans, key));
          }
          let ans = pick(r.k, r.a);
          if (r.hook === false) { pend = 'default'; return finish(ans); }
          const hk = typeof r.hook === 'string' ? r.hook : 'default';
          pend = hk; lastKey = r.k;
          return finish(withHook(ans, hk));
          };
  const construirX = (r, m, c) => {
    const { text } = c; const norm = c.norm;
          const caps = [];
          for (let i = 1; i < m.length; i++) {
            if (m[i] == null) { caps.push(''); continue; }
            const idx = norm.indexOf(m[i], m.index);
            caps.push(clean(reflect(text.slice(idx, idx + m[i].length))));
          }
          let ans = pick(r.k, r.a);
          if (ans === '$R6') ans = 'Dado lanzado: ha salido un ' + (1 + Math.floor(Math.random() * 6)) + '.';
          else if (ans === '$MONEDA') ans = Math.random() < .5 ? 'Cara.' : 'Cruz.';
          else if (ans === '$HORA') ans = 'Según tu dispositivo, son las ' + new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) + '. Yo no tengo reloj, uso el tuyo.';
          else if (ans === '$FECHA') ans = 'Hoy es ' + new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }) + ', según tu dispositivo.';
          else if (ans === '$PCT') { const a = parseFloat(m[1].replace(',', '.')), b = parseFloat(m[2].replace(',', '.')); const v = Math.round(a * b) / 100; ans = a + '% de ' + b + ' es ' + String(v).replace('.', ',') + '. Regla de tres y listo.'; }
          else if (ans === '$RAIZ') { const v = Math.sqrt(+m[1]); ans = 'La raíz cuadrada de ' + m[1] + ' es ' + String(Math.round(v * 1000) / 1000).replace('.', ',') + '.'; }
          else if (ans === '$CENA') ans = pick('cenas', CENAS);
          else if (ans === '$BOLA8') ans = 'Bola 8 dice: ' + pick('bola8', BOLA8);
          else if (ans === '$CONV') ans = convertUnit(m[1], m[2], m[3]);
          else if (ans === '$MATES') {
            const a = parseFloat(m[1].replace(',', '.')), b = parseFloat(m[3].replace(',', '.')), o = m[2];
            if (/^(\/|entre|dividido(?: entre)?)$/.test(o)) {
              ans = b === 0 ? 'Dividir entre cero rompe hasta a un bot. Prueba con otro número.' : m[1] + ' / ' + m[3] + ' = ' + String(Math.round((a / b) * 1000) / 1000).replace('.', ',') + '. Calculadora de bolsillo, a tu servicio.';
            } else {
              const v = /^(\+|mas)$/.test(o) ? a + b : /^(-|menos)$/.test(o) ? a - b : a * b;
              const rv = Math.round(v * 1000) / 1000;
              ans = m[1] + ' ' + (/^(\+|mas)$/.test(o) ? '+' : /^(-|menos)$/.test(o) ? '-' : 'x') + ' ' + m[3] + ' = ' + String(rv).replace('.', ',') + '. Calculadora de bolsillo, a tu servicio.';
            }
          } else if (/\$\d/.test(ans)) {
            const ans0 = ans;
            ans = ans.replace(/\$(\d)/g, (_, n) => { const cc = caps[+n - 1] || ''; return ['vivo_en', 'soy_de', 'me_llamo2'].includes(r.k) ? capName(cc) : cc; });
            if (/\$\d|\s{2}/.test(ans) || /\s[.,?!]/.test(ans) || (ans0.match(/\$\d/g) || []).some(x => !caps[+x[1] - 1])) return null;
          }
          if (wrapped === r.k) { ans = 'Ya habíamos hablado de esto, pero te lo digo de otra forma: ' + ans.charAt(0).toLowerCase() + ans.slice(1); wrapped = ''; }
          const hk = r.h || 'default';
          if (UTILITY.has(r.k)) {
            return finish(ans, false);
          }
          pend = r.h ? hk : pend; lastKey = r.k;
          if (!NO_HOOK.has(r.k)) {
            if (r.h) ans = withHook(ans, hk);
            else if (pend !== 'default' && Math.random() < .35) ans = withHook(ans, pend);
          } else {
            pend = 'default';
          }
          return finish(ans, !NO_HOOK.has(r.k));
          };
  const construirR = (r, m, c) => {
    const { text } = c; const norm = c.norm;
          // Antes de caer en una regla genérica tipo "me gusta X", corrige erratas (ej. "ftbol" -> "futbol")
          if (!fuzzy && CATCHALL.has(r.k)) {
            const fx = fixTypos(norm);
            if (fx !== norm) { fuzzy = true; try { const rFx = bot.reply(fx); fuzzy = false; return rFx; } catch (e) { fuzzy = false; } }
          }
          const caps = [];
          for (let i = 1; i < m.length; i++) {
            if (m[i] == null) { caps.push(''); continue; }
            const idx = norm.indexOf(m[i], m.index);
            caps.push(clean(reflect(text.slice(idx, idx + m[i].length))));
          }
          let ans = pick(r.k, r.a);
          if (/\$\d/.test(ans)) {
            ans = ans.replace(/\$(\d)/g, (_, n) => caps[+n - 1] || caps.find(Boolean) || '');
            if (/\$\d|\s{2}/.test(ans) || /\s[.,?!]/.test(ans)) { ans = pick('fallback', FALLBACK); }
          }
          const hookKey = HOOKS[{ cocina: 'cocina', vermu: 'vermu', videojuegos: 'videojuegos', baloncesto: 'baloncesto', estudios: 'estudios', cuellar: 'cuellar', plan: 'plan', musica: 'musica', trabajo: 'trabajo' }[r.k]] ? r.k : null;
          if (hookKey) {
            pend = hookKey;
            ans = withHook(ans, hookKey);
          } else if (['si', 'no', 'nose', 'bien', 'bromas', 'pregunta'].includes(r.k)) {
            if (pend !== 'default' || Math.random() < .5) ans = withHook(ans, pend);
          } else if (['hola', 'tu', 'saludo2'].includes(r.k)) {
            pend = 'default'; ans = withHook(ans, 'default');
          }
          lastKey = r.k;
          if (text.length > 14 && !['hola', 'adios', 'gracias', 'si', 'no', 'pregunta'].includes(r.k)) topic = text;
          return finish(ans, !NO_HOOK.has(r.k));
          };
  const CONSTRUIR = { P: construirP, X: construirX, R: construirR };
  const etapa_candidatos = (c) => {
    const norm = c.norm, n = Math.max(norm.length, 1), cands = [];
    for (const r of PRIORITY) { if (r.k === 'tu_solo') continue; const m = norm.match(r.re); if (m) cands.push({ capa: 'P', r, m }); }
    for (const [r, m] of rankX(norm)) cands.push({ capa: 'X', r, m });
    for (const r of RULES) { const m = norm.match(r.re); if (m) cands.push({ capa: 'R', r, m }); }
    cands.forEach((cd, i) => { cd.orden = i; cd.score = puntuar(cd, norm, n); });
    cands.sort((a, b) => b.score - a.score || a.orden - b.orden);
    for (const cd of cands) {
      const out = CONSTRUIR[cd.capa](cd.r, cd.m, c);
      if (out != null) { recientes.push(cd.r.k); if (recientes.length > 4) recientes.shift(); return out; }
    }
  };
  /* Etapa erratas: Corrección de erratas y reintento */
  const etapa_erratas = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // Antes de caer en respuesta genérica, intenta corregir erratas de 1 letra
        if (!fuzzy) { const fx = fixTypos(norm); if (fx !== norm) { fuzzy = true; try { const r3 = bot.reply(fx); fuzzy = false; return r3; } catch (e) { fuzzy = false; } } }
  };
  /* Etapa entiendeLibre: Comprensión libre, hilo y fallback */
  const etapa_entiendeLibre = (c) => {
    const { text, top, mentionsImanol } = c; let norm = c.norm;
        // sin regla: intenta entender la frase (reflejo estilo ELIZA) antes de recurrir al hilo o a un fallback
        {
          const an2 = analyze(text);
          if (an2) { const u2 = respond(an2, pick); if (u2 && u2.text) { uctx = { topic: u2.topic, stance: u2.stance, self: u2.self }; lastKey = ''; return finish(u2.text, true); } }
        }
        if (uprev && norm.split(/\s+/).length >= 2 && norm.split(/\s+/).length <= 14 && !/\?/.test(text)) {
          const u3 = statementReply(text, pick);
          if (u3 && u3.text) { uctx = { topic: uprev.topic, stance: uprev.stance, self: null }; return finish(u3.text, true); }
        }
        if (norm.split(/\s+/).length <= 7 && pend !== 'default' && !uprev) {
          return finish(pick('ack', ACK) + ' ' + hookFor(pend));
        }
        if (topic && turn > 3 && Math.random() < .3) { const t = topic; topic = ''; return finish(pick('memory', MEMORY).replace('$1', t.length > 60 ? t.slice(0, 57) + '...' : t)); }
        lastKey = '';
        if (/\bsergio\b/.test(norm)) return finish(pick('sergio_sin_dato', SERGIO_SIN_DATO));
        if (nPal(norm) >= 3 || Math.random() < .6) { const kr = keywordReply(text, pick); if (kr && kr.text) { uctx = { topic: kr.topic, stance: kr.stance, self: null }; return finish(kr.text, true); } }
        const isQ = /\?/.test(text) || /^(que|como|cual|cuales|cuando|donde|por que|quien|quienes|cuanto|cuantos|puedes|sabes|eres|tienes|hay|se )\b/.test(norm);
        const f = isQ ? pick('fallbackq', FALLBACK_Q) : pick('fallback', FALLBACK_S.concat(FALLBACK));
      return finish(f);
  };

  /* Etapa negacion: "no quiero hablar de X", "no tengo hambre", "no creo que seas un bot" (tema evitado, no se responde en positivo) */
  const etapa_negacion = (c) => {
    const { text, norm } = c;
    if (clausulas(norm).length > 1) return; // lo gestiona la etapa compuesto
    const ng = negacion(norm);
    if (!ng) return;
    const orig = (t) => { const i = norm.indexOf(t); return i >= 0 ? clean(text.slice(i, i + t.length)) : t; };
    if (ng.tipo === 'evita') {
      const key = claveDeTema(ng.tema, TEMAS_CLAVE);
      if (key) { mem.evitar.add(key); if (pend === key) pend = 'default'; }
      const alt = TEMAS_ALTERNATIVA.find(k => !mem.evitar.has(k)) || 'default';
      pend = alt; lastKey = '';
      const ans = /^(eso|esto|ello)$/.test(ng.tema) ? pick('neg_eso', ['Vale, lo dejamos ahí.', 'Entendido, cambiamos de tema.']) : pick('neg_evita', NEG_EVITA).replace('$T', NOMBRE_TEMA[key] || orig(ng.tema));
      return finish(ans + ' ' + hookFor(alt));
    }
    if (ng.tipo === 'carece' && /^(hambre|sed|sueno|ganas|prisa|tiempo|dinero|novia|novio|hermanos|mascota|plan|planes|nada que hacer)$/.test(ng.tema)) {
      if (ng.tema === 'hambre') return finish(pick('neg_comer', NEG_CARECE_COMER));
      return finish(pick('neg_carece', NEG_CARECE).replace('$T', orig(ng.tema)));
    }
    if (ng.tipo === 'duda') {
      if (/\b(seas|eres|es) (un |una )?(bot|robot|ia|maquina|programa)\b/.test(ng.tema)) return finish(pick('neg_duda_bot', NEG_DUDA_BOT));
      if (nPal(ng.tema) <= 8 && !/\bsergio\b/.test(ng.tema)) return finish(pick('neg_duda', NEG_DUDA));
    }
  };
  /* Etapa referencias: "y él", "qué opinas de ella" se resuelven con la última entidad nombrada */
  const etapa_referencias = (c) => {
    const ref = referencia(c.norm);
    if (!ref) return;
    const reciente = mem.ent && turn - mem.entTurno <= 3;
    if (ref.tipo === 'persona' && reciente) return reentrar('que opinas de ' + mem.ent);
    if (ref.tipo === 'cosa' && /\b(opinas|piensas|sabes|dices|parece|cuentas|de|sobre)\b/.test(c.norm)) {
      if (reciente) return reentrar('que opinas de ' + mem.ent);
      if (mem.tema) return reentrar('hablame de ' + mem.tema);
    }
  };
  /* Etapa contexto: memoria de corto plazo (los últimos 3 mensajes del usuario y las respuestas del bot, solo en esta pestaña).
     Resuelve seguimientos sin tema propio: "vuelve a lo primero", "cuál prefieres" entre dos cosas de las que se habló,
     "y tú" tras un gusto del usuario, "otro/otra", "por qué" tras una respuesta suelta y "y qué hace" sobre Sergio.
     Va después de las reglas fijas, el modo triste, los minijuegos y las referencias, y solo actúa con frases cortas de seguimiento. */
  const SENSIBLE = /\b(imanol|dani|suicid|matar|morir)\b|\b(me quiero|quiero morirme)\b/;
  const util = (h) => h && !SENSIBLE.test(h.u) && h.u.split(' ').length >= 3;
  let ctxHit = false;
  const etapa_contexto = (c) => { const r = etapa_contexto0(c); if (r != null) ctxHit = true; return r; };
  const etapa_contexto0 = (c) => {
    if (!c.top || redo || seenY || bot.sad || !hist.length) return;
    ctxHit = false;
    const norm = c.norm.replace(/[¿?¡!.,]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!norm || norm.split(' ').length > 6) return;
    const prev = hist[hist.length - 1];
    // 1. Volver a un tema anterior de esta charla
    let m;
    if ((m = norm.match(/^(?:y )?(?:vuelve|volvamos|volvemos|retomemos|retoma|sigamos|seguimos) (?:a|con) (lo primero|lo primero de todo|lo primero que (?:dije|te dije|hablamos)|lo de antes|lo anterior|el principio|lo de al principio|el tema anterior|el tema de antes|eso de antes)$/))) {
      const alPrincipio = /primero|principio/.test(m[1]);
      const cand = alPrincipio ? hist.find(util) : [...hist].reverse().find((h, i) => util(h) && (i > 0 || hist.length === 1));
      if (cand && cand !== prev || (cand && hist.length === 1)) return finish('Vuelvo a lo de antes. ' + reentrar(cand.u));
      return finish('De esta charla solo recuerdo los últimos tres mensajes, y no veo ahí un tema anterior al que volver. Dime cuál y seguimos.');
    }
    // 2. Elegir entre dos cosas de las que se acaba de hablar
    if (/^(?:y )?(?:cual (?:de los dos|de las dos|de ellos|de ellas|prefieres|es mejor|te gusta mas|eliges|elegirias|escoges|te quedas)|con cual te quedas|quien es mejor|cual es mejor|cual te gusta mas|te quedas con alguno)$/.test(norm) && hist.length >= 2) {
      const a = hist[hist.length - 2], b = prev;
      const ka = keywords(a.u)[0], kb = keywords(b.u)[0];
      if (ka && kb && ka !== kb) {
        return finish(pick('ctx_elegir', [
          `Entre ${ka} y ${kb} no me quiero inventar gustos que Sergio no ha dicho. Dime tú primero cuál te gusta más y lo comentamos.`,
          `${ka[0].toUpperCase() + ka.slice(1)} o ${kb}, eh. Yo no voy a decidir por Sergio algo que no sé. ¿Tú con cuál te quedas?`
        ]));
      }
    }
    // 3. "y tú / y a ti" después de que el usuario dijera un gusto
    if (/^(?:y )?(?:tu|a ti|y a ti|tu que|a ti que|y tu que|y a ti que)(?: tambien)?$/.test(norm)) {
      const liked = [...hist].reverse().map(h => h.u.match(/\bme (?:gusta|gustan|encanta|encantan|flipa|mola|molan) (?:mucho |bastante )?((?:el|la|los|las) [a-zñ ]{3,28}|[a-zñ ]{3,28})$/)).find(Boolean);
      if (liked) return finish(reentrar('a ti te gusta ' + liked[1] + ' que opinas'));
    }
    // 4. "otro / otra / otra vez": repite la pregunta anterior para sacar otra respuesta
    if (/^(?:dame |dime |pon |venga )?(?:otro|otra|otros|otras|otra mas|otro mas|otra vez|de nuevo|otra respuesta|otra distinta|otro distinto)$/.test(norm) && util(prev)) {
      const r = reentrar(prev.u);
      return finish(r);
    }
    // 5. "por qué" tras una respuesta de elección entre dos cosas: explica que no se inventa el gusto de Sergio
    if (!lastKey && !uprev && /^(?:y )?(?:por que|porque|y eso|eso|como asi|en que sentido|a que te refieres|por que dices eso|y eso por que)$/.test(norm) && prev.a) {
      if (prev.c) return finish('Porque no sé cuál prefiere Sergio y no me lo quiero inventar. Dime cuál te gusta a ti y seguimos desde ahí.');
      return;
    }
    // 6. Preguntas con "y ..." sobre Sergio cuando se estaba hablando de Sergio
    if ((m = norm.match(/^y ((?:que|donde|cuando|cuanto|cuantos|cuantas|como|quien|con quien|de que|a que) [a-zñ ]{2,24})$/)) && !/\bsergio\b/.test(norm) && /\bsergio\b/.test(prev.u + ' ' + (prev.a || '')) && !/\b(yo|me|mi|tu|te)\b/.test(m[1])) {
      return finish(reentrar(m[1] + ' sergio'));
    }
  };
  /* Etapa dialogo: sigue el hilo de la conversación. Recuerda la última pregunta que hizo el bot (en esta pestaña) y
     responde a "sí / no / vale" según lo que se preguntó (oferta, elegir entre dos cosas o pregunta abierta); reconoce quejas o
     confusión sobre su última respuesta ("no entiendo", "cómo vas a coincidir", "por qué dices eso") y aclara en vez de tratarlas como tema
     nuevo; "qué más" tras un tema y "y qué hago" tras "estoy cansado". Solo actúa con frases cortas y nunca sobre temas sensibles. */
  const AFIRMA = /^(?:pues |bueno |hombre )?(?:si|sii+|sip|claro|vale|vale vale|ok|okey|okay|venga|dale|por supuesto|obvio|va|perfecto|de acuerdo|si claro|si quiero|si por favor|me apetece|vamos|adelante|claro que si|porfa|a ver)$/;
  const NIEGA = /^(?:pues |bueno |hombre )?(?:no|nop|nope|no gracias|paso|ahora no|no quiero|que va|mejor no|no me apetece|nah|ni de broma|para nada)$/;
  const OFERTA = /\b(?:quieres (?:probar|jugar|que te|oir|escuchar|saber|ver|hacer|algo|un |una |otro|otra|que)|te apetece|te cuento|probamos|jugamos|te animas|te hago|te propongo|prefieres que|probar algo|otra cosa|quieras preguntarme|quieres que profundice|seguimos|cambiamos de tema)\b/;
  const MENU = ['Vamos allá. Puedo contarte un chiste, jugar a piedra, papel o tijera, lanzarte un trivial, probar un número secreto o darte una receta. También puedes preguntarme por Sergio. ¿Qué eliges?', 'Hecho. Tú eliges: un chiste, piedra papel o tijera, un trivial, adivinar un número, una receta o hablar de Sergio. ¿Cuál te apetece?'];
  const SIN_OFERTA = ['Sin problema. Dime tú de qué quieres hablar y lo seguimos.', 'Vale, no insisto. Cuando quieras, dime un tema: Sergio, cocina, vermú, videojuegos o lo que te apetezca.'];
  const trozo = (t, n) => { t = (t || '').replace(/\s+/g, ' ').trim(); const f = (t.match(/^[^.!?¿]+[.!?]?/) || [t])[0].trim(); return f.length > n ? f.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : f; };
  let dlgHit = false;
  const dlg = (r) => finish(r), dlgM = (r) => { dlgHit = true; return finish(r); };
  const etapa_dialogo = (c) => {
    dlgHit = false;
    if (!c.top || redo || seenY || bot.sad || !hist.length || guess || trivia) return;
    const norm = c.norm.replace(/[¿?¡!.,;:]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!norm) return;
    const nw = norm.split(' ').length;
    const prev = hist[hist.length - 1];
    if (SENSIBLE.test(prev.u) || SENSIBLE.test(norm) || /\b(024|112|imanol)\b/.test(prev.a || '') || (prev.a || '') === IMANOL) return;
    const qm = (prev.a || '').match(/(¿[^?¿]*\?)\s*$/);
    const Q = qm ? qm[1] : '';
    const Qn = strip(Q.toLowerCase());
    const afirma = AFIRMA.test(norm), niega = NIEGA.test(norm);
    // 1. "sí / no" enlazados a la última pregunta del bot
    const WH = /^¿(?:y )?(?:que|cual|cuales|como|donde|cuando|quien|quienes|cuanto|cuantos|cuantas|con que|con quien|de que|a que|por que|para que)\b/.test(Qn);
    if ((afirma || niega) && Q) {
      if ((!WH || /quieres saber/.test(Qn)) && OFERTA.test(Qn)) return dlgM(afirma ? pick('dlg_menu', MENU) : pick('dlg_sinoferta', SIN_OFERTA));
      if (/ o /.test(Qn) && !/^¿(?:quieres|te apetece|has|eres|tienes|vas|puedes|sabes)\b/.test(Qn)) {
        return dlgM(pick('dlg_elegir', [
          `Esa era de elegir, no de sí o no. ${Q.replace(/^¿(?:y )?/, '¿').replace(/^¿(.)/, (_, a) => '¿' + a.toUpperCase())} Dime cuál.`,
          `Me quedé con ganas de saber cuál de las dos. ${Q}`
        ]));
      }
      if (WH && niega && /^(?:pues )?no$/.test(norm)) return dlgM(pick('dlg_noabierta', ['Vale, entendido. Si prefieres no contarlo, cambiamos: dime tú de qué quieres hablar.', 'Sin problema, no hace falta contarlo. Dime tú de qué te apetece hablar.']));
      if (WH && afirma && /^(?:si|sii+|sip)$/.test(norm)) {
        return dlgM(pick('dlg_abierta', [
          `Esa pregunta pedía que me contaras algo, no un sí o un no. ${Q} Cuéntame, que te sigo.`,
          `Con un "${norm}" me quedo a medias, que mi pregunta era de las de contar. ${Q}`
        ]));
      }
    }
    if (afirma && prev.d && !Q) return dlgM(pick('dlg_vale', ['Vale. Dime tú de qué quieres hablar y seguimos.', 'Perfecto. Cuando quieras, dime un tema o pregúntame algo.']));
    if (afirma && prev.d && Q && !/^(?:si|sii+|sip)$/.test(norm)) return dlgM(`Vale. Cuando quieras, dime lo que necesites. ${Q}`);
    // 2. Quejas o confusión sobre la última respuesta del bot
    if (nw <= 9 && prev.a && !prev.c) {
      const contradice = /^(?:pero |no pero |ya pero )?(?:como (?:vas|voy|va|puedes|puede) a|como que|que (?:dices|dice|me dices)|eso no (?:tiene|tenia) (?:sentido|nada que ver)|no tiene (?:sentido|nada que ver)|no (?:me )?(?:has|ha) (?:entendido|contestado|respondido)|no (?:te|se) (?:enteras|entera|has enterado)|no era eso|no te (?:he )?pregunt(?:ado|e) eso|eso no (?:es lo que|era lo que) (?:te )?(?:he )?(?:pregunt|dich)|eso no (?:me )?(?:cuadra|encaja|va)|de que hablas|que dices)\b/.test(norm);
      const confuso = /^(?:pero |es que )?(?:no (?:te |lo |lo que dices |eso |nada )?(?:entiendo|entendi|he entendido|comprendo|capto|pillo)(?: nada| eso| lo que dices| lo que (?:has )?dicho)?|que (?:has dicho|quieres decir|significa(?: eso)?|es eso|es)|eso que es|eso (?:que )?(?:significa|quiere decir)|a que te refieres|que (?:quieres|querias) decir|como asi|como|eh|que|que\?|perdona|no te sigo|no me suena|no se (?:que es|a que te refieres)|por que (?:dices|has dicho) eso|por que (?:me )?(?:dices|has dicho) eso|y eso (?:que es|por que)|por que|porque|en que sentido)$/.test(norm);
      if (contradice || confuso) {
        if (confuso && !contradice && /^(?:por que|porque)$/.test(norm) && !prev.c) return;
        if (/^(?:que|eh|como)$/.test(norm) && nw === 1 && !/\?/.test(c.text) && prev.u.split(' ').length > 8) return;
        const dije = trozo(prev.a, 110).replace(/[.…]+$/, ''), tu = prev.u.length > 70 ? prev.u.slice(0, 69).replace(/\s+\S*$/, '') + '…' : prev.u;
        const de = prev.u.split(' ').length >= 3 ? ` a lo de "${tu}"` : '';
        let opts;
        if (prev.d) opts = [Q ? `Perdona, lo digo más claro. ${Q}` : 'Perdona, lo digo más claro: dime con tus palabras qué quieres y lo intento.', 'Perdona, me lie yo solo. Escríbeme lo que quieras con una frase completa y te sigo.'];
        else if (contradice) opts = [
          `Tienes razón, "${dije}" no encajaba${de}. Soy un bot de reglas y a veces engancho mal con una palabra. Dímelo con otras palabras y lo intento de nuevo.`,
          `Visto así, "${dije}" no venía a cuento${de}. Me lie con las palabras clave. ¿Me lo cuentas otra vez, con otras palabras?`
        ]; else opts = [
          `Perdona, me expliqué fatal. Quería decir: "${dije}". Si no te encaja, dímelo con otras palabras y lo intento.`,
          `A ver si lo aclaro: te dije "${dije}"${de}, y puede que se me fuera. Soy un bot de reglas, a veces pillo una palabra y me lío. ¿Qué querías saber exactamente?`
        ];
        return dlgM(pick(prev.d ? 'dlg_cd' : contradice ? 'dlg_contradice' : 'dlg_confuso', opts));
      }
    }
    // 3. "qué más / sigue / algo más" sobre el tema en curso
    if (/^(?:y )?(?:que mas|algo mas|alguna cosa mas|cuentame mas|dime mas|sigue|continua|y luego|y despues|y ya|cuentame algo mas|y que mas)$/.test(norm)) {
      const MAS = /^(?:y )?(?:que mas|algo mas|cuentame mas|dime mas|sigue|continua|y luego|y despues|y ya)$/;
      const k = [...hist].reverse().filter(h => !MAS.test(h.u) && !h.d).map(h => keywords(h.u)[0]).find(Boolean);
      if (k && !/\bsergio\b/i.test(hist.map(h => h.u + ' ' + h.a).join(' '))) {
        const r = reentrar('hablame de ' + k);
        if (r && !FALLBACK_SET.has(r) && r !== prev.a) return dlg(r);
      }
      if (/\bsergio\b/i.test(hist.map(h => h.u + ' ' + h.a).join(' '))) return dlg(reentrar(pick('dlg_sergio_mas', ['y que mas hace sergio', 'cuentame mas de sergio', 'que le gusta a sergio', 'que estudia sergio'])));
      if (Q) return dlg(`De eso no tengo mucho más. Pero me debes una: ${Q}`);
      return dlg('De ese tema no me sé mucho más. Pregúntame algo concreto o cambia de tema: Sergio, cocina, vermú, videojuegos, baloncesto.');
    }
    // 4. "y qué hago / qué puedo hacer" tras decir cómo se siente el usuario
    if (/^(?:y )?(?:que hago|que puedo hacer|que hago yo|que me recomiendas|que me aconsejas|algun consejo|me das (?:un )?consejo|dame (?:un )?consejo|y ahora que|que hacemos|y que hago ahora|que puedo hacer entonces|y que puedo hacer|que me sugieres)$/.test(norm)) {
      const est = [...hist].reverse().find(h => /\b(?:estoy|me siento|ando|voy) (?:muy |bastante |un poco |algo )?(?:cansad[oa]|agotad[oa]|triste|mal|estresad[oa]|agobiad[oa]|aburrid[oa]|nervios[oa]|ansios[oa]|desmotivad[oa]|sin ganas|saturad[oa]|enfadad[oa]|cabread[oa]|solo|sola|preocupad[oa])\b|\btengo (?:mucho )?(?:sueno|estres|hambre|nervios|ansiedad|pereza)\b/.test(h.u));
      if (est) {
        const k = (est.u.match(/cansad|agotad|sueno|saturad/) || est.u.match(/estres|agobi|ansi|nervios|preocup/) || est.u.match(/aburrid|pereza|sin ganas|desmotiv/) || est.u.match(/triste|mal\b|solo|sola/) || est.u.match(/enfad|cabread/) || est.u.match(/hambre/) || [''])[0];
        const G = { cansad: 0, agotad: 0, sueno: 0, saturad: 0, estres: 1, agobi: 1, ansi: 1, nervios: 1, preocup: 1, aburrid: 2, pereza: 2, 'sin ganas': 2, desmotiv: 2, triste: 3, mal: 3, solo: 3, sola: 3, enfad: 4, cabread: 4, hambre: 5 };
        const A = [
          ['Lo primero, para un rato: agua, aire y diez minutos sin pantalla. Si es sueño de verdad, mejor acostarte pronto que arrastrarte hasta tarde.', 'Hoy toca modo ahorro: agua, algo de comer y cama pronto. Lo importante de mañana se hace mejor descansado.'],
          ['Respira hondo, apunta en una lista lo que toca y tacha primero lo más fácil. Lo grande se trocea en cosas pequeñas.', 'Una cosa cada vez. Haz una lista corta, empieza por lo fácil y date un descanso al acabar cada una.'],
          ['Elige algo pequeño y concreto: cocinar algo rico, un videojuego un rato o salir a dar una vuelta. Empezar es lo difícil, luego tira solo.', 'Prueba con un plan mínimo de diez minutos: un juego, una receta o un paseo. Si no te apetece nada, empieza por lo menos pesado.'],
          ['Habla con alguien de confianza o sal un rato a que te dé el aire. A veces con eso baja bastante.', 'Un paseo, algo que te guste y hablar con alguien cercano suelen ayudar. Y aquí me tienes para charlar de lo que quieras.'],
          ['Aléjate un momento, respira y luego lo hablas con la cabeza fría. Dormir encima de un enfado casi siempre ayuda.', 'Cuenta hasta diez, bebe agua y sal un rato. Con la cabeza fría se arregla todo mejor.'],
          ['Tira de algo rápido: un bocata, una tortilla francesa o pasta. Si quieres receta, dime cuál.', 'Un buen plato hace mucho. Pídeme una receta fácil y te la cuento.']
        ];
        if (k) return dlg(pick('dlg_adv' + G[k], A[G[k]]));
      }
    }
  };
  /* Etapa compuesto: varias frases ("hola, cuéntame de Sergio pero no me digas...", "me gusta X pero no Y").
     Solo actúa si al menos dos trozos casan con una regla fuerte; responde a esos trozos y une las respuestas. */
  const etapa_compuesto = (c) => {
    if (!c.top) return;
    const cl = clausulas(c.norm);
    if (cl.length < 2) return;
    const fuertes = cl.filter(p => { if (negacion(p)) return true; const st = strength(p); return st.cov >= 0.45 && !st.catchall; });
    if (fuertes.length < 2) return;
    const outs = [];
    for (const p of fuertes.slice(0, 2)) {
      const r = reentrar(p);
      if (r && !FALLBACK_SET.has(r)) outs.push(r);
    }
    if (outs.length < 2) return outs[0] ? finish(outs[0]) : undefined;
    const a = outs[0].replace(/\s*¿[^?¿]*\?\s*$/, '').trim() || outs[0];
    return finish(a + ' ' + outs[1]);
  };
  /* Etapa recetas: "cómo se hace la tortilla" encuentra el plato por parecido de nombre; si no hay receta, lo dice y ofrece las que sí hay */
  const etapa_recetas = (c) => {
    const { norm } = c;
    if (!RE_RECETA.test(norm)) return;
    const x = rankX(norm);
    if (x.length && /^rec5?_/.test(x[0][0].k)) return;
    const r = buscarReceta(norm, RECETARIO);
    if (r) { pend = 'comida'; lastKey = ''; return finish(withHook(pick('receta_' + r.alts[0], [r.text]), 'comida'), true); }
    if (/\b(receta|recetas)\b/.test(norm) || (tokens(norm).length >= 4 && strength(norm).cov < 0.5)) {
      const paso = Math.max(1, Math.floor(RECETARIO.length / 7));
      const lista = RECETARIO.filter((_, i) => i % paso === 0).slice(0, 7).map(q => q.alts[0]).join(', ');
      lastKey = '';
      return finish(pick('receta_sin', RECETA_SIN_PLATO).replace('$L', lista));
    }
  };
  /* Etapa banco: recuperación por parecido sobre el banco de ejemplos. Compite con la mejor regla específica: responde solo si
     el parecido supera un umbral que sube con la fuerza de esa regla (reglas P/X fuertes ganan; reglas comodín y silencio, no).
     Va dos veces: "banco_alto" antes de la cuadrícula de entidades (solo parecido casi exacto, para que una palabra suelta como
     "escribo" no secuestre la frase) y "banco" después de las reglas de tema y recetas (umbral normal). */
  const CONTEXTUALES = new Set(['ok_corto', 'acuerdo', 'desacuerdo', 'repetir', 'no_entiendo', 'risa', 'gracias', 'despedida', 'buenas_noches', 'saludo', 'usuario_nombre', 'piropo', 'insulto', 'sentimientos']);
  const bancoDe = (alto) => (c) => {
    if (!BANCO || redo || seenY) return;
    const norm = c.norm;
    if (!norm || norm.length < 2) return;
    const b = BANCO.buscar(norm, 1)[0];
    /* Frases muy cortas o que empiezan por "y"/"pero" suelen ser seguimientos del hilo: exigen más parecido (y no los contextuales). */
    const nw = norm.split(' ').length, corta = nw <= 2, seguim = /^(y|pero|entonces|pues|o sea|a que|y eso)\b/.test(norm);
    /* El clasificador (banco.js) suma confianza a la intención que ya gana por parecido; en frases cortas o de seguimiento solo vale el parecido puro. */
    if (b && (alto || corta || seguim || nw <= 3)) b.sim = b.sim0; // la etapa temprana (banco_alto) tampoco usa el clasificador: solo parecido casi exacto
    const min = Math.max(alto ? BANCO_ALTO : BANCO_MIN, corta ? 0.85 : nw === 3 ? 0.62 : 0, seguim ? 0.9 : 0);
    if (!b || b.sim < min) return;
    if ((corta || seguim || (nw <= 4 && b.sim < 0.9)) && CONTEXTUALES.has(b.id)) return;
    if (alto && (CONTEXTUALES.has(b.id) || (/\?\s*$/.test(lastAnswer) && b.sim < 0.9))) return;
    if (alto && personaReply(norm, (k, a) => a[0])) return; // preguntas en 2ª persona con regla de persona: gana la regla
    const st = strength(norm);
    if (st.cov >= BANCO_REGLA_FUERTE) return; // regla específica fuerte: gana la regla
    const need = min + (BANCO_MAX - min) * (st.cov / BANCO_REGLA_FUERTE);
    /* Las palabras clave del banco no se imponen a una regla con algo de cobertura: ahi solo cuenta el parecido y el clasificador. */
    if (st.cov >= BANCO_CLAVES_COB) b.sim = Math.max(b.sim0, b.sim - (b.kb || 0));
    const simEf = st.cov >= 0.4 ? Math.min(b.sim, b.sim0 + 0.2) : b.sim; // con una regla específica con cobertura, el clasificador solo suma un poco
    if (simEf < need) return;
    const it = b.intencion;
    const hk = it.h === '-' ? null : (it.h || 'default');
    let ans = pick('bx_' + it.id, it.a);
    if (hk) { ans = withHook(ans, hk); pend = hk; } else pend = 'default';
    lastKey = ''; uctx = null;
    return finish(ans, true);
  };
  const etapa_banco_alto = bancoDe(true), etapa_banco = bancoDe(false);
  /* Pipeline: cada etapa devuelve una respuesta o nada (pasa a la siguiente). El orden es la prioridad. */
  const ETAPAS = [etapa_entrada, etapa_fijas, etapa_ruido, etapa_aprende, etapa_minijuegos, etapa_saludo, etapa_direccion, etapa_contacto, etapa_pares, etapa_amigos, etapa_negacion, etapa_referencias, etapa_dialogo, etapa_contexto, etapa_compuesto, etapa_memoriaUsuario, etapa_banco_alto, etapa_entidades, etapa_persona, etapa_seguimiento, etapa_reacciones, etapa_continuacion, etapa_recetas, etapa_banco, etapa_erratasReceta, etapa_comprension, etapa_candidatos, etapa_erratas, etapa_entiendeLibre];
  const bot = {
    imanolStreak: 0,
    daniStreak: 0,
    sad: false,
    happy: false,
    cured: false,
    energize(r) {
      if (!this.happy || /\b024\b|\b112\b/.test(r) || r === IMANOL) return r;
      const a = FELIZ_ABRE[Math.floor(Math.random() * FELIZ_ABRE.length)], c = FELIZ_CIERRA[Math.floor(Math.random() * FELIZ_CIERRA.length)];
      return a + ' ' + r.replace(/\.(\s|$)/g, '!$1') + ' ' + c;
    },
    greet() { if (this.happy) return FELIZ_GREET; if (this.sad) return TRISTE_GREET; return 'Ey, soy Sergio-bot: un chat hecho solo con reglas, sin IA. Pregúntame lo que quieras de Sergio, de cocina, vermú, videojuegos, baloncesto o lo que te apetezca. Escribe frases completas y con contexto y te entiendo mejor.'; },
    reply(raw) {
      const top = !seenY && !seenGreet && !fuzzy && !redo;
      if (top) { turn++; uprev = uctx; uctx = null; addrPrev = addrAsked; addrAsked = false; }
      const text = (raw || '').trim();
      const norm = strip(text.toLowerCase());
      const c = { raw, text, top, norm, mentionsImanol: /\bi+m+a+n+o+l+\b/.test(norm) };
      let r = null;
      for (const etapa of ETAPAS) { r = etapa(c); if (r != null) break; }
      if (r == null) r = finish(pick('fallback', FALLBACK));
      if (top) { hist.push({ u: norm.replace(/[¿?¡!.,]/g, ' ').replace(/\s+/g, ' ').trim(), a: r, c: ctxHit, d: dlgHit }); dlgHit = false; if (hist.length > 3) hist.shift(); }
      if (top && !referencia(norm)) { const k = keywords(text)[0]; if (k) mem.tema = k; }
      return r;
    }
  };
  return bot;
}
/* Solo para pruebas: qué regla gana para un texto (mismo orden que reply). */
export function _which(text) {
  const norm = strip((text || '').toLowerCase());
  for (const r of PRIORITY) { if (r.k === 'tu_solo') continue; if (r.re.test(norm)) return 'P:' + r.k; }
  { const x = rankX(norm); if (x.length) return 'X:' + x[0][0].k; }
  for (const r of RULES) { if (r.re.test(norm)) return 'R:' + r.k; }
  return null;
}
export const _RULES = RULES, _PRIORITY = PRIORITY;

