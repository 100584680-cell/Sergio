/* Minijuegos extra de Sergio: tres en raya imposible y ajedrez contra Sergio (nivel simulado).
   Motor de ajedrez libre (GPL-3.0) en /stockfish, chess.js (BSD-2) en /vendor, piezas cburnett (GPLv2+) en /piezas. */
/* chess.js, la cadena del bot y las damas se importan bajo demanda al abrir cada juego,
   para no cargar cientos de KB en la carga inicial de juegos.html. */
let Chess = null;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const load = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (_) { return {}; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { } };

/* ---------- Récords en la tabla ---------- */
function renderExtraRecords() {
  const t = load('sm_ttt'), c = load('sm_chess'), dm = load('sm_damas');
  const tbl = $('#recTable');
  if (!tbl) return;
  tbl.querySelectorAll('tr[data-x]').forEach(r => r.remove());
  const rows = [];
  if (t.games) rows.push(['Tres en raya (empates)', `${t.draws || 0} de ${t.games}`]);
  if (c.games) rows.push(['Ajedrez (tablas)', `${c.draws || 0} de ${c.games}`]);
  if (dm.games) rows.push(['Damas (tablas)', `${dm.draws || 0} de ${dm.games}`]);
  rows.forEach(r => {
    const tr = document.createElement('tr');
    tr.dataset.x = '1';
    tr.innerHTML = `<th scope="row">${r[0]}</th><td>${r[1]}</td>`;
    tbl.appendChild(tr);
  });
  if (rows.length) { const e = $('#recEmpty'); if (e) e.hidden = true; }
}
function openDlg(d) {
  root.style.overflow = 'hidden';
  root.classList.add('modal-open');
  d.showModal();
}
function wireDlg(d, onClose) {
  d.addEventListener('close', () => {
    root.style.overflow = ''; root.classList.remove('modal-open');
    onClose && onClose();
    renderExtraRecords();
  });
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  $('.x', d).addEventListener('click', () => d.close());
}
$$('.soccer-dlg').forEach(d => d.addEventListener('close', () => setTimeout(renderExtraRecords, 0)));
setTimeout(renderExtraRecords, 0);

/* =====================================================================
   TRES EN RAYA (imposible ganar: Sergio juega con minimax perfecto)
   ===================================================================== */
(function ttt() {
  const dlg = $('#tttDlg');
  if (!dlg) return;
  const board = $('#tttBoard'), msg = $('#tttMsg'), sub = $('#tttSub');
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  const O = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.2"/></svg>';
  let b, over, busy, firstMe = true;
  const winner = (s) => { for (const l of LINES) if (s[l[0]] && s[l[0]] === s[l[1]] && s[l[0]] === s[l[2]]) return s[l[0]]; return s.every(Boolean) ? 'd' : null; };
  function minimax(s, turn, depth) {
    const w = winner(s);
    if (w === 'O') return 10 - depth;
    if (w === 'X') return depth - 10;
    if (w === 'd') return 0;
    let best = turn === 'O' ? -99 : 99;
    for (let i = 0; i < 9; i++) if (!s[i]) {
      s[i] = turn;
      const v = minimax(s, turn === 'O' ? 'X' : 'O', depth + 1);
      s[i] = null;
      best = turn === 'O' ? Math.max(best, v) : Math.min(best, v);
    }
    return best;
  }
  function sergioMove() {
    let bestV = -99, mv = [];
    for (let i = 0; i < 9; i++) if (!b[i]) {
      b[i] = 'O'; const v = minimax(b, 'X', 1); b[i] = null;
      if (v > bestV) { bestV = v; mv = [i]; } else if (v === bestV) mv.push(i);
    }
    return rnd(mv);
  }
  const OPEN = ['Empiezas tú. Va, intenta ganar.', 'Tu turno. Spoiler: no se puede.', 'Marca una casilla. Sergio ya sabe lo que vas a hacer.'];
  const DRAW = ['Empate. Es lo máximo que se puede sacar contra Sergio.', 'Tablas. Respeta el resultado, es el mejor posible.', 'Empate. Hoy no ganas, pero tampoco pierdes.'];
  const LOSE = ['Ha ganado Sergio. Estaba escrito.', 'Perdiste. Contra Sergio es lo normal.', 'Sergio gana. Aquí ganar es opcional solo para él.'];
  function draw() {
    const w = winner(b);
    const wl = w && w !== 'd' ? LINES.find(l => b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) : null;
    board.innerHTML = b.map((v, i) => `<button type="button" class="ttt-cell${wl && wl.includes(i) ? ' win' : ''}${v ? ' ' + v : ''}" data-i="${i}" aria-label="Casilla ${i + 1}${v ? ': ' + (v === 'X' ? 'tú' : 'Sergio') : ''}"${v || over ? ' disabled' : ''}>${v === 'X' ? X : v === 'O' ? O : ''}</button>`).join('');
  }
  function finish() {
    const w = winner(b);
    if (!w) return false;
    over = true;
    const s = load('sm_ttt');
    s.games = (s.games || 0) + 1;
    if (w === 'd') { s.draws = (s.draws || 0) + 1; msg.textContent = rnd(DRAW); }
    else { s.losses = (s.losses || 0) + 1; msg.textContent = rnd(LOSE); }
    s.wins = 0;
    save('sm_ttt', s);
    sub.textContent = `Partidas: ${s.games} · Empates: ${s.draws || 0} · Victorias tuyas: 0`;
    draw();
    $('#tttAgain').hidden = false;
    return true;
  }
  function start() {
    b = Array(9).fill(null); over = false; busy = false;
    $('#tttAgain').hidden = true;
    const s = load('sm_ttt');
    sub.textContent = s.games ? `Partidas: ${s.games} · Empates: ${s.draws || 0} · Victorias tuyas: 0` : 'Victorias posibles: 0.';
    if (!firstMe) { b[sergioMove()] = 'O'; msg.textContent = 'Empieza Sergio. Era lo justo.'; } else msg.textContent = rnd(OPEN);
    firstMe = !firstMe;
    draw();
  }
  board.addEventListener('click', (e) => {
    const c = e.target.closest('.ttt-cell');
    if (!c || over || busy) return;
    const i = +c.dataset.i;
    if (b[i]) return;
    b[i] = 'X'; draw();
    if (finish()) return;
    busy = true; msg.textContent = 'Sergio piensa (mucho menos que tú)...';
    setTimeout(() => {
      b[sergioMove()] = 'O'; busy = false;
      if (!finish()) { msg.textContent = 'Tu turno.'; draw(); }
    }, 420);
  });
  $('#tttAgain').addEventListener('click', start);
  wireDlg(dlg);
  $$('[data-open-ttt]').forEach(btn => btn.addEventListener('click', () => { start(); openDlg(dlg); }));
})();

/* =====================================================================
   AJEDREZ contra Sergio (nivel simulado, máxima fuerza)
   ===================================================================== */
(function chessGame() {
  const dlg = $('#chessDlg');
  if (!dlg) return;
  const boardEl = $('#chBoard'), statusEl = $('#chStatus'), movesEl = $('#chMoves');
  const evalBar = $('#chEval'), evalFill = $('#chEvalFill'), evalTxt = $('#chEvalTxt');
  const clkMe = $('#chClkMe'), clkSf = $('#chClkSf');
  const FILES = 'abcdefgh';
  let game, sel = null, legal = [], last = null, engine = null, ready = false, thinking = false, over = false;
  let skip = 0, flip = false, evalCp = 0, showEval = false, clocks = { w: 600, b: 600 }, tickT = 0, tickId = 0, myColor = 'w', pending = null;
  const fmt = (s) => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  function ensureEngine() {
    if (engine) return;
    try {
      engine = new Worker('stockfish/stockfish-19-lite-single.js');
    } catch (e) { statusEl.textContent = 'Tu navegador no deja arrancar a Sergio.'; return; }
    engine.onmessage = (ev) => {
      const l = typeof ev.data === 'string' ? ev.data : '';
      if (l === 'uciok') { engine.postMessage('setoption name Skill Level value 20'); engine.postMessage('setoption name Hash value 32'); engine.postMessage('isready'); }
      else if (l === 'readyok') { ready = true; if (pending) { pending(); pending = null; } }
      else if (l.startsWith('info') && / score (cp|mate) /.test(l)) {
        const m = l.match(/score (cp|mate) (-?\d+)/);
        if (m) {
          let v = m[1] === 'cp' ? +m[2] : (+m[2] > 0 ? 10000 : -10000);
          if (game && game.turn() === 'b') v = -v; // a favor de blancas
          evalCp = v; paintEval(m[1] === 'mate' ? +m[2] : null);
        }
      } else if (l.startsWith('bestmove')) {
        const mv = l.split(' ')[1];
        if (skip > 0) { skip--; return; }
        thinking = false;
        if (mv && mv !== '(none)') sergioPlays(mv);
      }
    };
    engine.onerror = () => { statusEl.textContent = 'Sergio no ha podido arrancar. Recarga la página.'; };
    engine.postMessage('uci');
  }
  function cancelThink() { if (thinking && engine) { engine.postMessage('stop'); skip++; } thinking = false; pending = null; }
  function paintEval(mate) {
    const v = Math.max(-1000, Math.min(1000, evalCp));
    const pctWhite = 50 + 50 * (2 / (1 + Math.exp(-v / 260)) - 1);
    evalFill.style.height = pctWhite + '%';
    const sf = evalCp * (myColor === 'w' ? -1 : 1);
    evalTxt.textContent = mate != null ? 'M' + Math.abs(mate) : (Math.abs(evalCp) / 100).toFixed(1);
    evalTxt.title = sf > 0 ? 'Ventaja de Sergio' : 'Ventaja tuya';
  }
  function drawBoard() {
    const bd = game.board();
    const inChk = game.inCheck() ? game.turn() : null;
    let h = '';
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const rr = flip ? 7 - r : r, cc = flip ? 7 - c : c;
      const sq = FILES[cc] + (8 - rr), p = bd[rr][cc];
      const dark = (rr + cc) % 2 === 1;
      const isL = legal.find(m => m.to === sq);
      let cls = 'sq ' + (dark ? 'dk' : 'lt');
      if (last && (last.from === sq || last.to === sq)) cls += ' last';
      if (sel === sq) cls += ' sel';
      if (isL) cls += p || (isL.flags && isL.flags.includes('e')) ? ' mvcap' : ' mvdot';
      if (p && p.type === 'k' && inChk === p.color) cls += ' chk';
      const coord = (c === 0 ? `<i class="rk">${8 - rr}</i>` : '') + (r === 7 ? `<i class="fl">${FILES[cc]}</i>` : '');
      h += `<button type="button" class="${cls}" data-sq="${sq}" aria-label="${sq}${p ? ' ' + (p.color === 'w' ? 'blanca' : 'negra') + ' ' + ({ k: 'rey', q: 'dama', r: 'torre', b: 'alfil', n: 'caballo', p: 'peón' })[p.type] : ''}">${coord}${p ? `<img src="piezas/${p.color}${p.type.toUpperCase()}.svg" alt="" draggable="false">` : ''}</button>`;
    }
    boardEl.innerHTML = h;
  }
  function drawMoves() {
    const hist = game.history();
    let h = '';
    for (let i = 0; i < hist.length; i += 2) h += `<li><span class="n">${i / 2 + 1}.</span><span>${hist[i]}</span><span>${hist[i + 1] || ''}</span></li>`;
    movesEl.innerHTML = h;
    movesEl.scrollTop = movesEl.scrollHeight;
  }
  function paintClocks() {
    const mine = myColor, other = myColor === 'w' ? 'b' : 'w';
    clkMe.textContent = fmt(clocks[mine]); clkSf.textContent = fmt(clocks[other]);
    clkMe.parentElement.classList.toggle('on', !over && game.turn() === mine);
    clkSf.parentElement.classList.toggle('on', !over && game.turn() === other);
  }
  function tick() {
    cancelAnimationFrame(tickId);
    const loop = () => {
      if (over || !dlg.open) return;
      const n = performance.now(), dt = (n - tickT) / 1000; tickT = n;
      clocks[game.turn()] -= dt;
      if (clocks[game.turn()] <= 0) {
        clocks[game.turn()] = 0;
        endGame(game.turn() === myColor ? 'time' : 'timeS');
        return;
      }
      paintClocks();
      tickId = requestAnimationFrame(loop);
    };
    tickT = performance.now(); tickId = requestAnimationFrame(loop);
  }
  const LINES_THINK = ['Sergio está calculando. No se lo tomes a mal.', 'Sergio piensa. Tú puedes rezar.', 'Pensando... bastante más rápido que tú.'];
  const LINES_CHECK = ['Jaque. Sergio no perdona.', 'Jaque. Mira bien tu rey.'];
  const LINES_YOU = ['Tu turno. Intenta no regalar la dama.', 'Te toca. Aún hay partida (poca).', 'Mueve. Sergio ya ha visto tu plan.'];
  function updateStatus() {
    if (over) return;
    if (game.inCheck()) statusEl.textContent = game.turn() === myColor ? 'Estás en jaque.' : rnd(LINES_CHECK);
    else statusEl.textContent = game.turn() === myColor ? rnd(LINES_YOU) : rnd(LINES_THINK);
  }
  function endGame(why) {
    over = true; cancelAnimationFrame(tickId); cancelThink();
    const s = load('sm_chess'); s.games = (s.games || 0) + 1;
    let t;
    if (why === 'resign') { s.losses = (s.losses || 0) + 1; t = 'Te has rendido. Sergio acepta con elegancia.'; }
    else if (why === 'time') { s.losses = (s.losses || 0) + 1; t = 'Te quedaste sin tiempo. Sergio ni lo ha notado.'; }
    else if (why === 'timeS') { s.wins = (s.wins || 0) + 1; t = 'Sergio se quedó sin tiempo.'; }
    else if (game.isCheckmate()) {
      if (game.turn() === myColor) { s.losses = (s.losses || 0) + 1; t = 'Jaque mate. Gana Sergio. Sorpresa, ninguna.'; }
      else { s.wins = (s.wins || 0) + 1; t = 'Jaque mate a Sergio. Revisa el motor, esto no debería pasar.'; }
    } else { s.draws = (s.draws || 0) + 1; t = 'Tablas. Contra Sergio, casi una victoria.'; }
    save('sm_chess', s);
    statusEl.textContent = t;
    $('#chAgain').hidden = false; $('#chResign').hidden = true;
    paintClocks(); renderExtraRecords();
  }
  function afterMove() {
    last = game.history({ verbose: true }).slice(-1)[0] || null;
    sel = null; legal = [];
    drawBoard(); drawMoves();
    if (game.isGameOver()) { endGame('over'); return; }
    updateStatus(); paintClocks();
    if (game.turn() !== myColor) askEngine();
  }
  function askEngine() {
    thinking = true;
    const go = () => {
      engine.postMessage('position fen ' + game.fen());
      engine.postMessage('go movetime ' + (Math.min(2500, 700 + Math.max(0, Math.min(clocks[game.turn()], 600)) * 3)));
    };
    if (ready) go(); else { pending = go; ensureEngine(); }
  }
  function sergioPlays(uci) {
    if (over || !game) return;
    try { game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }); } catch (_) { return; }
    afterMove();
  }
  boardEl.addEventListener('click', (e) => {
    const b = e.target.closest('.sq');
    if (!b || over || thinking || game.turn() !== myColor) return;
    const sq = b.dataset.sq;
    const mv = legal.find(m => m.to === sq);
    if (sel && mv) {
      game.move({ from: sel, to: sq, promotion: 'q' });
      afterMove();
      return;
    }
    const p = game.get(sq);
    if (p && p.color === myColor) { sel = sq; legal = game.moves({ square: sq, verbose: true }); }
    else { sel = null; legal = []; }
    drawBoard();
  });
  function start() {
    cancelThink();
    game = new Chess(); sel = null; legal = []; last = null; over = false; thinking = false; evalCp = 0;
    myColor = 'w'; flip = false; clocks = { w: 600, b: 600 };
    $('#chAgain').hidden = true; $('#chResign').hidden = false;
    evalBar.hidden = !showEval; paintEval(null);
    ensureEngine();
    if (engine) engine.postMessage('ucinewgame');
    drawBoard(); drawMoves(); updateStatus(); paintClocks(); tick();
  }
  $('#chAgain').addEventListener('click', start);
  $('#chResign').addEventListener('click', () => { if (!over) endGame('resign'); });
  $('#chEvalBtn').addEventListener('click', (e) => {
    showEval = !showEval; evalBar.hidden = !showEval; e.currentTarget.setAttribute('aria-pressed', showEval);
  });
  wireDlg(dlg, () => { cancelAnimationFrame(tickId); cancelThink(); });
  $$('[data-open-chess]').forEach(btn => btn.addEventListener('click', async () => {
    openDlg(dlg);
    if (!Chess) {
      statusEl.textContent = 'Sergio está llegando al tablero...';
      try { Chess = (await import('./vendor/chess.js')).Chess; }
      catch (_) { statusEl.textContent = 'No se ha podido cargar el ajedrez. Recarga la página.'; return; }
    }
    start();
  }));
})();

/* =====================================================================
   CHARLA con Sergio-bot (ELIZA: solo reglas, sin modelo ni API)
   ===================================================================== */
(function chat() {
  const dlg = $('#chatDlg');
  if (!dlg) return;
  const log = $('#chLog'), form = $('#chForm'), inp = $('#chInput');
  let bot = null, busy = false, botMod = null;
  const add = (who, text) => {
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  };
  /* Estado de la despedida/mantenimiento (persiste al recargar) */
  const KEY = 'sbImanol';
  const MAINT_DELAY = 5000, LOCK_MS = 180000, SAD_MS = 600000;
  const CURE_MAINT_MS = 3500, HAPPY_MS = 300000; /* cura: mantenimiento ~3,5 s y 5 min de modo feliz */
  const CURE_TXT = 'Sergio-bot está en mantenimiento rápido: reiniciando el corazón... vuelve en unos segundos.';
  const MAINT_TXT = 'Sergio-bot está en mantenimiento y no se puede usar temporalmente. Vuelve en unos minutos.';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } };
  const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (_) { } };
  let timers = [], maintShown = false;
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const setDisabled = (on) => {
    inp.disabled = on;
    form.querySelector('.chat-send').disabled = on;
    $$('.chat-chip', dlg).forEach(c => { c.disabled = on; });
  };
  function showMaint() {
    if (maintShown) return; maintShown = true;
    const d = add('bot', load().cure ? CURE_TXT : MAINT_TXT); d.classList.add('maint');
  }
  function unlock() {
    const st = load();
    if (!st.lockUntil || Date.now() < st.lockUntil) return;
    clearTimers(); maintShown = false;
    if (st.happyUntil && Date.now() < st.happyUntil) { bot.sad = false; bot.happy = true; }
    else bot.sad = true;
    setDisabled(false);
    add('bot', bot.greet());
  }
  /* Programa los avisos según el estado guardado */
  function applyState(fresh) {
    clearTimers(); maintShown = false;
    const st = load(), now = Date.now();
    if (st.lockUntil && now < st.lockUntil) {
      setDisabled(true);
      const wait = Math.max(0, (st.maintAt || 0) - now);
      if (wait === 0) showMaint(); else timers.push(setTimeout(showMaint, wait));
      timers.push(setTimeout(unlock, st.lockUntil - now + 50));
      return true;
    }
    setDisabled(false);
    if (st.happyUntil && now < st.happyUntil) bot.happy = true;
    else if (st.sadUntil && now < st.sadUntil) bot.sad = true;
    return false;
  }
  function send(text) {
    text = text.trim();
    if (!text || busy) return;
    const st0 = load();
    if (st0.lockUntil && Date.now() < st0.lockUntil) return;
    add('me', text); inp.value = '';
    busy = true;
    const t = add('bot typing', '');
    t.innerHTML = '<i></i><i></i><i></i>';
    t.setAttribute('aria-label', 'Sergio-bot está escribiendo');
    setTimeout(() => {
      t.remove();
      const st1 = load();
      if (bot.happy && !(st1.happyUntil && Date.now() < st1.happyUntil)) bot.happy = false;
      const r0 = bot.reply(text);
      const r = (bot.cured || bot.farewell) ? r0 : bot.energize(r0);
      add('bot', r);
      busy = false;
      if (bot.cured) {
        bot.cured = false;
        const now = Date.now();
        save({ cure: true, maintAt: now + 600, lockUntil: now + CURE_MAINT_MS, happyUntil: now + CURE_MAINT_MS + HAPPY_MS });
        applyState();
        return;
      }
      if (bot.farewell) {
        bot.farewell = false;
        const now = Date.now();
        save({ maintAt: now + MAINT_DELAY, lockUntil: now + LOCK_MS, sadUntil: now + LOCK_MS + SAD_MS });
        applyState();
        return;
      }
      if (!matchMedia('(pointer: coarse)').matches) inp.focus();
    }, 450 + Math.random() * 600);
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); send(inp.value); });
  $$('.chat-chip', dlg).forEach(c => c.addEventListener('click', () => send(c.textContent)));
  wireDlg(dlg);
  $$('[data-open-chat]').forEach(btn => btn.addEventListener('click', async () => {
    openDlg(dlg);
    if (!botMod) {
      try { botMod = await import('./eliza.js'); }
      catch (_) { log.innerHTML = ''; add('bot', 'Sergio-bot no ha podido arrancar. Recarga la página.'); return; }
    }
    bot = botMod.createBot(); log.innerHTML = ''; busy = false;
    import('./eliza-entidades.js').then(botMod.setEntidades).catch(() => {}); // tabla de temas x entidades, bajo demanda
    Promise.all([import('./banco.js'), import('./banco-ejemplos.js'), import('./banco-claves.js')]).then(([m, d, c]) => botMod.setBanco(m.crearBanco(d.BANCO, c.CLAVES))).catch(() => {}); // banco de ejemplos (búsqueda por parecido), bajo demanda; si falla, el bot sigue con sus reglas
    const locked = applyState();
    if (!locked) add('bot', bot.greet());
  }));
})();

/* Entrada directa al Sergio-bot desde el dock de la portada (?bot=1) */
(function autoOpenBot() {
  if (!/[?&]bot=1\b/.test(location.search)) return;
  const go = () => {
    const btn = document.querySelector('[data-open-chat]');
    if (btn) btn.click();
    history.replaceState(null, '', location.pathname);
  };
  if (document.readyState === 'complete') setTimeout(go, 50); else addEventListener('load', () => setTimeout(go, 50));
})();

/* Damas españolas: módulo y motor bajo demanda al abrir el juego */
$$('[data-open-damas]').forEach(btn => btn.addEventListener('click', async () => {
  try { (await import('./damas.js')).openDamas(); }
  catch (_) { btn.querySelector('.game-body span').textContent = 'No se han podido cargar las damas. Recarga la página.'; }
}));
