/* Damas españolas 8x8 contra Sergio. Se carga bajo demanda al abrir el juego.
   Reglas y motor en damas-motor.js (Web Worker, alfa-beta). */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const load = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (_) { return {}; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { } };
const rnd = (a) => a[Math.floor(Math.random() * a.length)];

function loadMotorScript() {
  if (window.Damas) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'damas-motor.js';
    s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });
}

export async function initDamas() {
  const dlg = $('#damasDlg');
  if (!dlg || dlg.dataset.ready) return;
  dlg.dataset.ready = '1';
  await loadMotorScript();
  const D = window.Damas;
  const boardEl = $('#dmBoard'), statusEl = $('#dmStatus'), movesEl = $('#dmMoves');
  const levelEl = $('#dmLevel');
  const FILES = 'abcdefgh';
  const name = (i) => FILES[i % 8] + (8 - ((i / 8) | 0));
  let board, turn, legal, selPath, candidates, last, over, thinking, history, positions, quietPlies, worker, workerOk = true;
  let animating = false;

  function ensureWorker() {
    if (worker || !workerOk) return;
    try { worker = new Worker('damas-motor.js'); }
    catch (_) { workerOk = false; }
  }
  function draw() {
    const nexts = candidates ? [...new Set(candidates.map(m => m.path[selPath.length]))] : [];
    const froms = !selPath.length && turn === 1 && !over ? [...new Set(legal.map(m => m.from))] : [];
    let h = '';
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const i = r * 8 + c, p = board[i], dark = (r + c) % 2 === 1;
      let cls = 'sq ' + (dark ? 'dk' : 'lt');
      if (last && (last.from === i || last.path[last.path.length - 1] === i)) cls += ' last';
      if (selPath.length && selPath[selPath.length - 1] === i) cls += ' sel';
      if (nexts.includes(i)) cls += candidates.some(m => m.path[selPath.length] === i && m.captures.length >= selPath.length) ? ' mvcap' : ' mvdot';
      if (froms.includes(i) && legal.some(m => m.from === i && m.captures.length)) cls += ' cancap';
      const coord = (c === 0 ? `<i class="rk">${8 - r}</i>` : '') + (r === 7 ? `<i class="fl">${FILES[c]}</i>` : '');
      const piece = p ? `<span class="dm-piece ${p > 0 ? 'w' : 'b'}${Math.abs(p) === 2 ? ' king' : ''}" aria-hidden="true">${Math.abs(p) === 2 ? '<svg viewBox="0 0 24 24"><path d="M4 17l-1-9 5 4 4-7 4 7 5-4-1 9zM5 20h14"/></svg>' : ''}</span>` : '';
      h += `<button type="button" class="${cls}" data-i="${i}" aria-label="${name(i)}${p ? (p > 0 ? ' tu ' : ' de Sergio ') + (Math.abs(p) === 2 ? 'dama' : 'peón') : ''}">${coord}${piece}</button>`;
    }
    boardEl.innerHTML = h;
  }
  function drawMoves() {
    let h = '';
    for (let i = 0; i < history.length; i += 2)
      h += `<li><span class="n">${i / 2 + 1}.</span><span>${history[i].txt}</span><span>${history[i + 1] ? history[i + 1].txt : ''}</span></li>`;
    movesEl.innerHTML = h;
    movesEl.scrollTop = movesEl.scrollHeight;
  }
  const notation = (m) => m.path.map(name).join(m.captures.length ? 'x' : '-');
  function status() {
    if (over) return;
    if (thinking) statusEl.textContent = rnd(['Sergio está calculando. No se lo tomes a mal.', 'Sergio piensa. Tú puedes rezar.', 'Pensando... bastante más rápido que tú.']);
    else if (legal.some(m => m.captures.length))
      statusEl.textContent = 'Puedes comer, pero no es obligatorio. Tú eliges.';
    else statusEl.textContent = rnd(['Tu turno. Intenta no regalar la dama.', 'Te toca. Aún hay partida (poca).', 'Mueve. Sergio ya ha visto tu plan.']);
  }
  function record(result) {
    const s = load('sm_damas');
    s.games = (s.games || 0) + 1;
    s[result] = (s[result] || 0) + 1;
    save('sm_damas', s);
    const tbl = $('#recTable');
    if (tbl) {
      let tr = tbl.querySelector('tr[data-damas]');
      if (!tr) { tr = document.createElement('tr'); tr.dataset.damas = '1'; tr.dataset.x = '1'; tbl.appendChild(tr); }
      tr.innerHTML = `<th scope="row">Damas (tablas)</th><td>${s.draws || 0} de ${s.games}</td>`;
      const e = $('#recEmpty'); if (e) e.hidden = true;
    }
  }
  function endGame(text, result) {
    over = true; thinking = false;
    statusEl.textContent = text;
    $('#dmAgain').hidden = false; $('#dmResign').hidden = true;
    record(result);
    draw();
  }
  function afterMove(move) {
    last = move;
    history.push({ txt: notation(move), boardBefore: history._before });
    quietPlies = move.captures.length ? 0 : quietPlies + 1;
    turn = -turn;
    selPath = []; candidates = null;
    legal = D.legalMoves(board, turn);
    const key = board.join(',') + turn;
    positions[key] = (positions[key] || 0) + 1;
    draw(); drawMoves();
    if (!legal.length) {
      if (turn === 1) endGame('Sin jugadas. Gana Sergio. Sorpresa, ninguna.', 'losses');
      else endGame('Sergio se queda sin jugadas. Revisa el motor, esto no debería pasar.', 'wins');
      return;
    }
    if (positions[key] >= 3 || quietPlies >= 80) { endGame('Tablas. Contra Sergio, casi una victoria.', 'draws'); return; }
    status();
    if (turn === -1) askEngine();
  }
  /* Anima la jugada paso a paso (capturas encadenadas incluidas) y la aplica */
  function playAnimated(move, done) {
    animating = true;
    history._before = board.slice();
    const piece = board[move.from];
    let step = 0;
    const shown = board.slice();
    shown[move.from] = 0;
    const tick = () => {
      if (step > 0 && move.captures[step - 1] !== undefined) shown[move.captures[step - 1]] = 0;
      const at = move.path[step];
      const prev = step > 0 ? move.path[step - 1] : null;
      if (prev !== null) shown[prev] = 0;
      shown[at] = piece;
      const keep = board; board = shown.slice(); draw(); board = keep;
      step++;
      if (step < move.path.length) setTimeout(tick, 300);
      else setTimeout(() => {
        board = D.applyMove(board, move);
        animating = false;
        done();
      }, 180);
    };
    tick();
  }
  function askEngine() {
    thinking = true; status(); draw();
    const level = levelEl.value;
    const timeMs = level === 'facil' ? 200 : level === 'medio' ? 700 : 1800;
    const payload = { board: board.slice(), turn, timeMs, level };
    const apply = (res) => {
      thinking = false;
      if (over || !res) { status(); return; }
      const move = legal.find(m => m.from === res.move.from &&
        m.path.join() === res.move.path.join()) || legal[0];
      playAnimated(move, () => afterMove(move));
    };
    ensureWorker();
    if (worker) {
      worker.onmessage = (ev) => apply(ev.data);
      worker.onerror = () => { workerOk = false; worker = null; apply(D.findBest(payload.board, turn, timeMs, level)); };
      worker.postMessage(payload);
    } else {
      setTimeout(() => apply(D.findBest(payload.board, turn, timeMs, level)), 30);
    }
  }
  boardEl.addEventListener('click', (e) => {
    const b = e.target.closest('.sq');
    if (!b || over || thinking || animating || turn !== 1) return;
    const i = +b.dataset.i;
    if (!selPath.length) {
      const mine = legal.filter(m => m.from === i);
      if (!mine.length) return;
      selPath = [i]; candidates = mine;
      draw();
      return;
    }
    if (i === selPath[selPath.length - 1] && selPath.length > 1) {
      const stop = candidates.find(m => m.path.length === selPath.length);
      if (stop) { selPath = []; candidates = null; playAnimated(stop, () => afterMove(stop)); return; }
    }
    const next = candidates.filter(m => m.path[selPath.length] === i);
    if (next.length) {
      selPath.push(i); candidates = next;
      const complete = candidates.find(m => m.path.length === selPath.length);
      const longer = candidates.some(m => m.path.length > selPath.length);
      if (complete && !longer) {
        const move = complete;
        selPath = []; candidates = null;
        playAnimated(move, () => afterMove(move));
      } else {
        // Captura encadenada: muestra el paso intermedio
        const partial = { from: selPath[0], path: selPath.slice(), captures: candidates[0].captures.slice(0, selPath.length - 1) };
        const keep = board;
        board = D.applyMove(board, partial);
        draw(); board = keep;
        statusEl.textContent = complete ? 'Puedes seguir comiendo o tocar tu ficha para parar aquí.' : 'Sigue comiendo, que la captura va encadenada.';
      }
      return;
    }
    const mine = legal.filter(m => m.from === i);
    if (mine.length && selPath.length === 1) { selPath = [i]; candidates = mine; draw(); }
    else if (selPath.length === 1) { selPath = []; candidates = null; draw(); }
  });
  function start() {
    board = D.initialBoard(); turn = 1; last = null; over = false; thinking = false;
    selPath = []; candidates = null; history = []; positions = {}; quietPlies = 0;
    legal = D.legalMoves(board, turn);
    $('#dmAgain').hidden = true; $('#dmResign').hidden = false;
    ensureWorker();
    draw(); drawMoves(); status();
  }
  $('#dmAgain').addEventListener('click', start);
  $('#dmResign').addEventListener('click', () => { if (!over && !animating) endGame('Te has rendido. Sergio acepta con elegancia.', 'losses'); });
  $('#dmUndo').addEventListener('click', () => {
    if (thinking || animating || history.length < 2) return;
    // Deshace la última ronda completa (Sergio + tú)
    const target = history[history.length - 2].boardBefore;
    if (!target) return;
    board = target.slice(); history.length -= 2;
    turn = 1; over = false; last = null; selPath = []; candidates = null;
    positions = {}; quietPlies = 0;
    legal = D.legalMoves(board, turn);
    $('#dmAgain').hidden = true; $('#dmResign').hidden = false;
    draw(); drawMoves(); status();
  });
  levelEl.addEventListener('change', () => { if (!over && turn === -1 && !thinking) askEngine(); });
  dlg.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    document.documentElement.classList.remove('modal-open');
  });
  $('.x', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  start();
}

export function openDamas() {
  const dlg = $('#damasDlg');
  document.documentElement.style.overflow = 'hidden';
  document.documentElement.classList.add('modal-open');
  if (!dlg.open) dlg.showModal();
  initDamas();
}
