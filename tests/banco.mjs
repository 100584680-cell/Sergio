/* Uso: node tests/banco.mjs [-v]. Mide el banco de ejemplos: intención correcta, falsos positivos y antes/después con el bot completo. */
import fs from 'node:fs';
import zlib from 'node:zlib';
import { createBot, setEntidades, setBanco } from '../eliza.js';
import * as ent from '../eliza-entidades.js';
import { crearBanco } from '../banco.js';
import { BANCO } from '../banco-ejemplos.js';
import { CLAVES } from '../banco-claves.js';
import { PARAFRASIS as P1, VALIDACION, CIEGA, NUEVA, NUEVA2, NEGATIVOS3, NEGATIVOS as NEG1, NEGATIVOS2 } from './parafrasis.mjs';
setEntidades(ent);
const PARAFRASIS = process.argv.includes('--nueva2') ? NUEVA2 : process.argv.includes('--nueva') ? NUEVA : process.argv.includes('--ciega') ? CIEGA : process.argv.includes('--validacion') ? VALIDACION : P1;
const NEGATIVOS = [...NEG1, ...NEGATIVOS2, ...NEGATIVOS3];
const v = process.argv.includes('-v');
const t0 = performance.now(); const banco = crearBanco(BANCO, CLAVES, +(process.env.KB ?? 0)); const tCarga = performance.now() - t0;
const bytes = (f) => { const b = fs.readFileSync(new URL('../' + f, import.meta.url)); return [b.length, zlib.gzipSync(b, { level: 9 }).length]; };
const [d1, d2] = [bytes('banco-ejemplos.js'), bytes('banco.js')];
console.log(`banco: ${banco.intenciones.length} intenciones, ${banco.docs} formulaciones, ${banco.rasgos} rasgos; índice en ${tCarga.toFixed(1)} ms`);
console.log(`peso: banco-ejemplos.js ${d1[0]} B (gzip ${d1[1]}), banco.js ${d2[0]} B (gzip ${d2[1]}); total gzip ${d1[1] + d2[1]} B`);
let ms = 0, n = 0; for (const [f] of PARAFRASIS) { const t = performance.now(); banco.buscar(f); ms += performance.now() - t; n++; }
console.log(`búsqueda: ${(ms / n).toFixed(3)} ms por frase`);
/* 1) intención correcta (sin umbral) y similitud */
let top1 = 0; const fallos = [];
for (const [f, id] of PARAFRASIS) { const r = banco.buscar(f)[0]; if (r && r.id === id) top1++; else fallos.push([f, id, r && r.id, r && r.sim.toFixed(2)]); }
console.log(`intención correcta (top-1): ${top1}/${PARAFRASIS.length}`);
if (v) fallos.forEach(x => console.log('  fallo', JSON.stringify(x)));
const sims = PARAFRASIS.map(([f, id]) => { const r = banco.buscar(f)[0]; return r && r.id === id ? r.sim : 0; });
console.log('negativos (sim máxima):', NEGATIVOS.map(f => (banco.buscar(f)[0] || { sim: 0 }).sim.toFixed(2)).join(' '));
/* 2) bot completo, antes y después */
function seed(s) { let a = 0x9e3779b9 ^ s; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const run = (f, con) => { const res = []; for (let s = 0; s < 3; s++) { seed(s * 7 + f.length); setBanco(con ? banco : null); res.push(createBot().reply(f)); } return res; };
let antes = 0, despues = 0; const mejoras = [], empeoras = [];
for (const [f, id, re] of PARAFRASIS) {
  const a = run(f, false), d = run(f, true);
  const oka = a.every(x => re.test(x)), okd = d.every(x => re.test(x));
  antes += oka; despues += okd;
  if (!oka && okd) mejoras.push([f, a[0], d[0]]); if (oka && !okd) empeoras.push([f, a[0], d[0]]);
  if (v && !okd) console.log('  sigue mal:', f, '=>', d[0]);
}
console.log(`respuesta adecuada (regex): antes ${antes}/${PARAFRASIS.length}, ahora ${despues}/${PARAFRASIS.length}`);
console.log(`mejoran ${mejoras.length}, empeoran ${empeoras.length}`);
if (v) { mejoras.slice(0, 40).forEach(m => console.log(`[+] ${m[0]}\n    antes: ${m[1]}\n    ahora: ${m[2]}`)); empeoras.forEach(m => console.log(`[-] ${m[0]}\n    antes: ${m[1]}\n    ahora: ${m[2]}`)); }
/* 3) negativos: el banco no debe haber contestado (la respuesta no sale de ningún bloque de respuestas del banco) */
const todas = new Set(banco.intenciones.flatMap(i => i.a));
let falsos = 0;
for (const f of NEGATIVOS) { seed(5); setBanco(banco); const r = createBot().reply(f); if ([...todas].some(a => r.startsWith(a))) { falsos++; console.log('  falso positivo:', f, '=>', r); } }
console.log(`falsos positivos en frases fuera de dominio: ${falsos}/${NEGATIVOS.length}`);
process.exitCode = falsos || (top1 / PARAFRASIS.length < 0.8) ? 1 : 0;
