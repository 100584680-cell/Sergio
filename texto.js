/* Utilidades de texto compartidas: quitar tildes, reflejo yo/tú, limpieza de signos. */
export const strip = (s) => s.replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u').replace(/ç/g, 'c');

export const SWAP = {
  yo: 'tú', me: 'te', mi: 'tu', mis: 'tus', mio: 'tuyo', mia: 'tuya', conmigo: 'contigo',
  soy: 'eres', estoy: 'estás', estuve: 'estuviste', tengo: 'tienes', quiero: 'quieres', puedo: 'puedes', voy: 'vas',
  creo: 'crees', siento: 'sientes', necesito: 'necesitas', hago: 'haces', he: 'has', fui: 'fuiste',
  digo: 'dices', vivo: 'vives', trabajo: 'trabajas', estudio: 'estudias', juego: 'juegas', cocino: 'cocinas',
  conozco: 'conoces', pienso: 'piensas', busco: 'buscas', prefiero: 'prefieres',
  tu: 'mi', tus: 'mis', eres: 'soy', estas: 'estoy', estuviste: 'estuve', tienes: 'tengo', quieres: 'quiero',
  puedes: 'puedo', vas: 'voy', tuyo: 'mío', tuya: 'mía', te: 'me', contigo: 'conmigo', haces: 'hago', ti: 'mí'
};
export function reflect(t) {
  return t.split(/\s+/).map(w => {
    if (/^tú$/i.test(w)) return 'yo';
    if (/^mí$/i.test(w)) return 'ti';
    const k = strip(w.toLowerCase());
    if (/(ar|er|ir)me$/.test(k)) return w.replace(/me$/i, 'te');
    if (k === 'te' && w.toLowerCase() !== 'te') return w; // "té" no es el pronombre "te"
    return Object.prototype.hasOwnProperty.call(SWAP, k) ? SWAP[k] : w;
  }).join(' ');
}
export const clean = (s) => s.replace(/[.,;:!¡¿?"]+$/g, '').replace(/^[.,;:!¡¿?"]+/g, '').trim();
