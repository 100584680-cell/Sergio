/* Uso: node tests/ciega3.run.mjs [-v]. Mide el set ciego del 2 dic: top-1 del banco, respuesta del bot completo con/sin banco y falsos positivos. */
import { createBot, setEntidades, setBanco } from '../eliza.js';
import * as ent from '../eliza-entidades.js';
import { crearBanco } from '../banco.js';
import { BANCO } from '../banco-ejemplos.js';
import { CLAVES } from '../banco-claves.js';
import { CIEGA3 as C3, NEG3 as N3, CIEGA4, NEG4 } from './ciega3.mjs';
setEntidades(ent);
const SET = process.argv.includes('--c4') ? [CIEGA4, NEG4] : [C3, N3]; const [CIEGA3, NEG3] = SET;
const v = process.argv.includes('-v');
const banco = crearBanco(BANCO, CLAVES, +(process.env.KB ?? 0));
let top1 = 0; const fallos = [];
for (const [f, id] of CIEGA3) { const r = banco.buscar(f)[0]; if (r && r.id === id) top1++; else fallos.push(`${f} -> esperado ${id}, dio ${r && r.id} (${r && r.sim.toFixed(2)})`); }
console.log(`ciega3 top-1: ${top1}/${CIEGA3.length}`);
if (v) fallos.forEach(x => console.log('  fallo:', x));
function seed(s) { let a = 0x9e3779b9 ^ s; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const resp = (f, con) => { seed(3 + f.length); setBanco(con ? banco : null); return createBot().reply(f); };
const resp_de = (id) => banco.intenciones.find(i => i.id === id).a;
let sin = 0, con = 0;
for (const [f, id] of CIEGA3) { const as = resp_de(id); const ok = (r) => as.some(a => r.includes(a.slice(0, 25))); if (ok(resp(f, false))) sin++; if (ok(resp(f, true))) con++; }
console.log(`bot completo responde con una respuesta de la intención correcta: sin banco ${sin}/${CIEGA3.length}, con banco ${con}/${CIEGA3.length}`);
const todas = new Set(banco.intenciones.flatMap(i => i.a)); let fp = 0;
for (const f of NEG3) { seed(5); setBanco(banco); const r = createBot().reply(f); if ([...todas].some(a => r.startsWith(a))) { fp++; if (v) console.log('  falso positivo:', f, '=>', r); } }
console.log(`falsos positivos en ${NEG3.length} frases fuera de dominio: ${fp}`);
