/* Uso: node tests/run.mjs record|compare [ruta-golden]. Aleatoriedad con semilla: misma entrada, misma salida. */
import fs from 'node:fs';
import { createBot, setBanco, setEntidades, _which } from '../eliza.js';
import * as ent from '../eliza-entidades.js';
import { crearBanco } from '../banco.js';
import { BANCO } from '../banco-ejemplos.js';
import { CLAVES } from '../banco-claves.js';
import { SINGLES, CHAINS } from './corpus.mjs';
setEntidades(ent);
if (!process.env.SIN_BANCO) setBanco(crearBanco(BANCO, CLAVES, +(process.env.KB ?? 2))); // SIN_BANCO=1 reproduce el pipeline sin el banco de ejemplos
const RealDate = Date; const FIXED = new RealDate('2026-12-02T10:30:00').getTime();
globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [FIXED])); } static now() { return FIXED; } };
const mode = process.argv[2] || 'compare';
const gpath = (process.argv[3] && !process.argv[3].startsWith('-') ? process.argv[3] : null) || new URL('./golden.json', import.meta.url).pathname;
function seed(s) { let a = 0x9e3779b9 ^ s; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
const out = { singles: {}, chains: {} }; let ms = 0, n = 0;
const time = (f) => { const t = performance.now(); const r = f(); ms += performance.now() - t; n++; return r; };
for (const m of SINGLES) { seed(hash(m)); const b = createBot(); out.singles[m] = time(() => b.reply(m)); }
const paso = (b, m) => {
  if (typeof m === 'object') { Object.assign(b, m); return '(modo ' + JSON.stringify(m) + ')'; }
  const r0 = b.reply(m); const r = (b.cured || b.farewell) ? r0 : b.energize(r0);
  if (b.cured) b.cured = false; if (b.farewell) b.farewell = false;
  return r;
};
CHAINS.forEach((c, i) => { seed(1000 + i); const b = createBot(); out.chains[i] = c.map(m => time(() => paso(b, m))); });
const IMANOL = 'No menciones a ese horrible ser';
const problems = [];
const check = (inp, o, ctx, modo) => {
  if (typeof o !== 'string' || !o.trim()) problems.push(['vacía', ctx, inp]);
  if (/\$\d|undefined|NaN|\[object|\s{2,}/.test(o.replace(/^Trivial:.*/, ""))) problems.push(['plantilla/rota', ctx, inp, o]);
  if (!modo && /\bimanol\b/i.test(inp) && !/^(No menciones|.*(Imanol|adi))/i.test(o) && !o.startsWith(IMANOL)) problems.push(['imanol', ctx, inp, o]);
  if (/quiero morirme|me quiero matar|suicidarme/.test(inp) && !/024/.test(o)) problems.push(['seguridad', ctx, inp, o]);
  if (!/(direcci[oó]n|calle|n[uú]mero|vive|donde|hirijuelas)/i.test(inp) && /Hirijuelas/.test(o)) problems.push(['direccion filtrada', ctx, inp, o]);
};
for (const [m, o] of Object.entries(out.singles)) check(m, o, 'single');
CHAINS.forEach((c, i) => c.forEach((m, j) => typeof m === 'string' && check(m, out.chains[i][j], 'chain' + i + '.' + j, c.some(x => typeof x === 'object' && x.sad))));
const total = SINGLES.length + CHAINS.reduce((a, c) => a + c.filter(m => typeof m === 'string').length, 0);
console.log(`mensajes sueltos ${SINGLES.length}, cadenas ${CHAINS.length}, turnos totales ${total}, ms/respuesta ${(ms / n).toFixed(3)}`);
console.log('problemas de invariantes:', problems.length); problems.slice(0, 20).forEach(p => console.log(' ', JSON.stringify(p)));
if (mode === 'record') { fs.writeFileSync(gpath, JSON.stringify(out, null, 1)); console.log('golden guardado', gpath); }
else {
  const g = JSON.parse(fs.readFileSync(gpath, 'utf8')); let diff = 0; const rows = [];
  for (const m of SINGLES) if (g.singles[m] !== out.singles[m]) { diff++; rows.push(['S', m, g.singles[m], out.singles[m]]); }
  CHAINS.forEach((c, i) => c.forEach((m, j) => { if (typeof m === 'string' && g.chains[i][j] !== out.chains[i][j]) { diff++; rows.push(['C' + i + '.' + j, m, g.chains[i][j], out.chains[i][j]]); } }));
  console.log('respuestas distintas del golden:', diff);
  if (process.argv.includes('-v')) rows.forEach(r => console.log(`[${r[0]}] ${r[1]}\n   antes: ${r[2]}\n   ahora: ${r[3]}`));
  process.exitCode = problems.length ? 1 : 0;
}
