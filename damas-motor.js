/* Damas españolas 8x8: reglas completas + motor alfa-beta.
   Sin dependencias. Funciona como Web Worker (recibe {board, turn, timeMs, level})
   y como script normal (expone Damas) para que la interfaz valide jugadas.
   Tablero: Array(64), fila 0 arriba (negras, Sergio), fila 7 abajo (blancas, tú).
   Valores: 1 peón blanco, 2 dama blanca, -1 peón negro, -2 dama negra, 0 vacío.
   Turno: 1 blancas, -1 negras. Solo se juega en casillas oscuras ((f+c) impar). */
(function (root) {
  'use strict';
  var DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  var MATE = 100000;

  function initialBoard() {
    var b = new Array(64).fill(0);
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      if ((r + c) % 2 !== 1) continue;
      if (r < 3) b[r * 8 + c] = -1;
      else if (r > 4) b[r * 8 + c] = 1;
    }
    return b;
  }
  var inside = function (r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; };
  var sign = function (p) { return p > 0 ? 1 : -1; };
  var isKing = function (p) { return Math.abs(p) === 2; };

  /* Capturas desde una casilla, con la pieza ya colocada en board[pos].
     captured: objeto {casilla:true} de piezas ya comidas en esta secuencia:
     siguen ocupando su casilla (bloquean) y no pueden comerse dos veces. */
  function capturesFrom(board, pos, captured, path, caps, out) {
    var piece = board[pos], turn = sign(piece);
    var r = (pos / 8) | 0, c = pos % 8, extended = false;
    // Captura obligatoria y cadena completa: no se puede parar a mitad.
    // Solo se emite la jugada cuando ya no queda captura desde aquí.
    for (var d = 0; d < 4; d++) {
      var dr = DIRS[d][0], dc = DIRS[d][1];
      if (!isKing(piece)) {
        // Damas españolas: el peón mueve y captura SOLO hacia adelante
        if (dr !== (turn === 1 ? -1 : 1)) continue;
        var r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (!inside(r2, c2)) continue;
        var mid = r1 * 8 + c1, land = r2 * 8 + c2;
        if (board[mid] && sign(board[mid]) !== turn && !captured[mid] && !board[land]) {
          extended = true;
          board[pos] = 0; board[land] = piece; captured[mid] = true;
          path.push(land); caps.push(mid);
          // Si corona en mitad de la cadena, la jugada termina ahí
          if (r2 === (turn === 1 ? 0 : 7)) out.push({ from: path[0], path: path.slice(), captures: caps.slice() });
          else capturesFrom(board, land, captured, path, caps, out);
          path.pop(); caps.pop(); delete captured[mid];
          board[land] = 0; board[pos] = piece;
        }
      } else {
        // Dama volante: avanza hasta la primera pieza; si es rival, aterriza en cualquier casilla libre tras ella
        var rr = r + dr, cc = c + dc;
        while (inside(rr, cc) && !board[rr * 8 + cc]) { rr += dr; cc += dc; }
        if (!inside(rr, cc)) continue;
        var victim = rr * 8 + cc;
        if (sign(board[victim]) === turn || captured[victim]) continue;
        var lr = rr + dr, lc = cc + dc;
        while (inside(lr, lc) && !board[lr * 8 + lc]) {
          var lpos = lr * 8 + lc;
          extended = true;
          board[pos] = 0; board[lpos] = piece; captured[victim] = true;
          path.push(lpos); caps.push(victim);
          capturesFrom(board, lpos, captured, path, caps, out);
          path.pop(); caps.pop(); delete captured[victim];
          board[lpos] = 0; board[pos] = piece;
          lr += dr; lc += dc;
        }
      }
    }
    if (caps.length && !extended)
      out.push({ from: path[0], path: path.slice(), captures: caps.slice() });
  }

  function legalMoves(board, turn) {
    var caps = [], quiet = [], i, r, c, p;
    for (i = 0; i < 64; i++) {
      p = board[i];
      if (!p || sign(p) !== turn) continue;
      capturesFrom(board, i, {}, [i], [], caps);
    }
    // Captura OBLIGATORIA (Daniel, 25 dic 2026): si hay captura, solo valen
    // capturas. Sin ley de la cantidad ni de la calidad: entre varias
    // capturas se puede elegir cualquiera, no la que más come.
    if (caps.length) return caps;
    for (i = 0; i < 64; i++) {
      p = board[i];
      if (!p || sign(p) !== turn) continue;
      r = (i / 8) | 0; c = i % 8;
      if (!isKing(p)) {
        var dr = turn === 1 ? -1 : 1;
        [-1, 1].forEach(function (dc) {
          var nr = r + dr, nc = c + dc;
          if (inside(nr, nc) && !board[nr * 8 + nc])
            quiet.push({ from: i, path: [i, nr * 8 + nc], captures: [] });
        });
      } else {
        DIRS.forEach(function (d) {
          var nr = r + d[0], nc = c + d[1];
          while (inside(nr, nc) && !board[nr * 8 + nc]) {
            quiet.push({ from: i, path: [i, nr * 8 + nc], captures: [] });
            nr += d[0]; nc += d[1];
          }
        });
      }
    }
    return caps.concat(quiet);
  }

  function applyMove(board, move) {
    var b = board.slice();
    var piece = b[move.from];
    b[move.from] = 0;
    move.captures.forEach(function (s) { b[s] = 0; });
    var end = move.path[move.path.length - 1];
    var endRow = (end / 8) | 0;
    // Corona solo si la jugada TERMINA en la última fila
    if (!isKing(piece) && ((piece > 0 && endRow === 0) || (piece < 0 && endRow === 7)))
      piece = sign(piece) * 2;
    b[end] = piece;
    return b;
  }

  /* ---------- Evaluación (centipeones, desde blancas) ---------- */
  var PST_MAN = [ // avance y centro, para blancas (fila 0 = coronación)
    0, 0, 0, 0, 0, 0, 0, 0,
    0, 46, 0, 50, 0, 50, 0, 46,
    38, 0, 40, 0, 40, 0, 38, 0,
    0, 26, 0, 34, 0, 34, 0, 26,
    18, 0, 22, 0, 22, 0, 18, 0,
    0, 10, 0, 16, 0, 16, 0, 10,
    6, 0, 8, 0, 8, 0, 6, 0,
    0, 4, 0, 6, 0, 6, 0, 4];
  function evaluate(board) {
    var score = 0, menW = 0, menB = 0, kingsW = 0, kingsB = 0;
    for (var i = 0; i < 64; i++) {
      var p = board[i];
      if (!p) continue;
      var r = (i / 8) | 0, c = i % 8;
      if (p === 1) { menW++; score += 100 + PST_MAN[i]; if (r === 7) score += 6; }
      else if (p === -1) { menB++; score -= 100 + PST_MAN[(7 - r) * 8 + c]; if (r === 0) score -= 6; }
      else if (p === 2) { kingsW++; score += 315 + (3.5 - Math.abs(3.5 - r)) * 2 + (3.5 - Math.abs(3.5 - c)) * 2; }
      else { kingsB++; score -= 315 + (3.5 - Math.abs(3.5 - r)) * 2 + (3.5 - Math.abs(3.5 - c)) * 2; }
    }
    // En finales de damas, cambiar piezas favorece al que va ganando
    var total = menW + menB + kingsW + kingsB;
    if (total <= 8) score += Math.sign(score) * (8 - total) * 2;
    return score;
  }

  /* ---------- Búsqueda: negamax alfa-beta, ID, TT, quiescence de capturas ---------- */
  var TT = new Map();
  var nodes = 0, deadline = 0, aborted = false;
  // Zobrist determinista
  var Z = [], ZT = 0;
  (function () {
    var s = 123456789;
    var rnd = function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return s >>> 0; };
    for (var i = 0; i < 64; i++) { Z.push([0, rnd(), rnd(), rnd(), rnd()]); }
    ZT = rnd();
  })();
  function hash(board, turn) {
    var h = turn === 1 ? ZT : 0;
    for (var i = 0; i < 64; i++) {
      var p = board[i];
      if (p) h ^= Z[i][p + 2];
    }
    return h >>> 0;
  }
  function orderMoves(board, moves, ttMove) {
    moves.forEach(function (m) {
      var s = m.captures.length * 1000;
      m.captures.forEach(function (sq) { if (isKing(board[sq])) s += 400; });
      var end = m.path[m.path.length - 1];
      if (ttMove && m.from === ttMove.from && end === ttMove.path[ttMove.path.length - 1]) s += 100000;
      m._ord = s;
    });
    moves.sort(function (a, b) { return b._ord - a._ord; });
  }
  function qsearch(board, turn, alpha, beta, ply) {
    nodes++;
    if ((nodes & 2047) === 0 && Date.now() > deadline) { aborted = true; return 0; }
    var moves = legalMoves(board, turn);
    if (!moves.length) return -MATE + ply;
    var stand = turn * evaluate(board);
    moves = moves.filter(function (m) { return m.captures.length; });
    if (!moves.length) return stand;
    var best = -Infinity; // captura obligatoria: no hay stand pat, hay que comer
    orderMoves(board, moves, null);
    for (var i = 0; i < moves.length; i++) {
      var v = -qsearch(applyMove(board, moves[i]), -turn, -beta, -alpha, ply + 1);
      if (aborted) return 0;
      if (v > best) best = v;
      if (v > alpha) alpha = v;
      if (alpha >= beta) break;
    }
    return best;
  }
  function search(board, turn, depth, alpha, beta, ply) {
    if (depth <= 0) return qsearch(board, turn, alpha, beta, ply);
    nodes++;
    if ((nodes & 2047) === 0 && Date.now() > deadline) { aborted = true; return 0; }
    var key = hash(board, turn);
    var ent = TT.get(key);
    if (ent && ent.depth >= depth && ply > 0) {
      if (ent.flag === 0) return ent.value;
      if (ent.flag === 1 && ent.value > alpha) alpha = ent.value;
      if (ent.flag === 2 && ent.value < beta) beta = ent.value;
      if (alpha >= beta) return ent.value;
    }
    var moves = legalMoves(board, turn);
    if (!moves.length) return -MATE + ply;
    orderMoves(board, moves, ent && ent.move);
    var best = -Infinity, bestMove = moves[0], a0 = alpha;
    for (var i = 0; i < moves.length; i++) {
      var v = -search(applyMove(board, moves[i]), -turn, depth - 1, -beta, -alpha, ply + 1);
      if (aborted) return 0;
      if (v > best) { best = v; bestMove = moves[i]; }
      if (v > alpha) alpha = v;
      if (alpha >= beta) break;
    }
    if (TT.size > 400000) TT.clear();
    TT.set(key, {
      depth: depth, value: best, move: bestMove,
      flag: best <= a0 ? 2 : (best >= beta ? 1 : 0)
    });
    return best;
  }

  function findBest(board, turn, timeMs, level) {
    var moves = legalMoves(board, turn);
    if (!moves.length) return null;
    if (moves.length === 1) return { move: moves[0], score: 0, depth: 0, nodes: 1 };
    TT.clear();
    nodes = 0; aborted = false;
    deadline = Date.now() + Math.max(30, timeMs || 1000);
    var maxDepth = level === 'facil' ? 4 : level === 'medio' ? 8 : 64;
    var bestMove = moves[0], bestScore = 0, doneDepth = 0;
    var scored = moves.map(function (m) { return { move: m, score: -Infinity }; });
    for (var depth = 1; depth <= maxDepth; depth++) {
      var alpha = -Infinity, cur = [];
      orderMoves(board, moves, bestMove);
      for (var i = 0; i < moves.length; i++) {
        var v = -search(applyMove(board, moves[i]), -turn, depth - 1, -Infinity, -alpha, 1);
        if (aborted) break;
        cur.push({ move: moves[i], score: v });
        if (v > alpha) alpha = v;
      }
      if (aborted) break;
      cur.sort(function (a, b) { return b.score - a.score; });
      scored = cur; bestMove = cur[0].move; bestScore = cur[0].score; doneDepth = depth;
      if (Math.abs(bestScore) > MATE - 1000) break;
      if (Date.now() > deadline) break;
    }
    // Niveles bajos: elige entre jugadas cercanas a la mejor (errores humanos)
    if (level === 'facil' || level === 'medio') {
      var margin = level === 'facil' ? 160 : 45;
      var pool = scored.filter(function (s) { return s.score >= bestScore - margin; });
      var pick = pool[(Math.random() * pool.length) | 0];
      return { move: pick.move, score: pick.score, depth: doneDepth, nodes: nodes };
    }
    return { move: bestMove, score: bestScore, depth: doneDepth, nodes: nodes };
  }

  var Damas = {
    initialBoard: initialBoard, legalMoves: legalMoves, applyMove: applyMove,
    evaluate: evaluate, findBest: findBest
  };
  root.Damas = Damas;
  if (typeof module !== 'undefined' && module.exports) module.exports = Damas;

  // Como Web Worker
  if (typeof WorkerGlobalScope !== 'undefined' && root instanceof WorkerGlobalScope) {
    root.onmessage = function (ev) {
      var d = ev.data || {};
      var res = findBest(d.board, d.turn, d.timeMs, d.level);
      root.postMessage(res ? {
        move: { from: res.move.from, path: res.move.path, captures: res.move.captures },
        score: res.score, depth: res.depth, nodes: res.nodes
      } : null);
    };
  }
})(typeof self !== 'undefined' ? self : this);
