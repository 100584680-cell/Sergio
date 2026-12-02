/* Índice del guion: reúne en un solo sitio todos los datos del bot (reglas, respuestas, ganchos, seguimientos).
   Añadir un tema nuevo = añadir una regla a un eliza-temas*.js (o a guion-base.js); el motor lo recoge sin cambios. */
import { EXTRA, HOOKS2 } from './eliza-temas.js';
import { EXTRA2, HOOKS3, SELF3, FOLLOW, NEGACK, YESACK, MAYBEACK, FALLBACK_Q, FALLBACK_S } from './eliza-temas2.js';
import { EXTRA3, HOOKS4, SELF4, FOLLOW2 } from './eliza-temas3.js';
import { EXTRA4, PRIOR4, POSACK, EMPACK, REACT_POS, REACT_EMP, REACT_NEU } from './eliza-temas4.js';
import { EXTRA5, RECIPES5, HOOKS5, SELF5, FOLLOW5, TRIVIAL_Q, CENAS, BOLA8 } from './eliza-temas5.js';
import { REC } from './eliza-temas4.js';
import { REC5 } from './eliza-temas5.js';
import { PRIOR6, EXTRA6 } from './eliza-temas6.js';
import * as B from './guion-base.js';

export * from './guion-base.js';
export * from './eliza-temas6.js';
export { FOLLOW, NEGACK, YESACK, MAYBEACK, FALLBACK_Q, FALLBACK_S, POSACK, EMPACK, REACT_POS, REACT_EMP, REACT_NEU, TRIVIAL_Q, CENAS, BOLA8 };

/* Reglas de tema (de más a menos antiguas en prioridad de empate) */
export const ALLX = [...EXTRA4, ...RECIPES5, ...EXTRA2, ...EXTRA3, ...EXTRA, ...EXTRA5, ...EXTRA6];
B.PRIORITY.unshift(...PRIOR4);
B.PRIORITY.unshift(...PRIOR6);

/* Recetario para el motor: nombres alternativos de cada plato y su texto */
export const RECETARIO = [...REC, ...REC5].map(([alts, text]) => ({ alts: alts.split('|'), text }));
Object.assign(B.HOOKS, HOOKS2, HOOKS3, HOOKS4, HOOKS5);
Object.assign(B.SELF, SELF3, SELF4, SELF5);
Object.assign(FOLLOW, FOLLOW2, FOLLOW5);
B.GENERIC.add('recomienda'); // si hay una regla específica (p. ej. qué cenar), esa gana
