/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   test.html?u=N → test di autovalutazione del capitolo N: 15 domande a caso solo da quel capitolo.
   Senza ?u → verifica finale su tutto il corso (impostazioni di domande.js). */
(function () {
  "use strict";
  var C = window.QUIZ;
  if (!C || !C.domande) return;
  var m = /[?&]u=(\d+)/.exec(location.search);
  if (!m) return;
  var u = parseInt(m[1], 10), U = C.unita || [];
  if (!U[u - 1]) return;
  var pool = C.domande.filter(function (q) { return q.u === u; });
  if (!pool.length) return;
  C.domande = pool;
  C.numeroDomande = 15;
  C.minuti = 20;
  C.soglia = 70;
  C.titolo = "Trivia · Capitolo " + u + " · " + U[u - 1];
  C.sottotitolo = "15 domande a caso: più rispondi giusto e in fretta, più punti fai";
  C.gara = { chiave: "trivia-cap-" + u, trivia: true };
  C.nota = "Trivia di autovalutazione del capitolo " + u + " di " + U.length + ": 15 domande estratte a caso tra quelle del capitolo, " +
    "4 risposte ciascuna e una sola corretta. Obiettivo: almeno 11 risposte corrette (70%). " +
    "Puoi rigiocare quando vuoi: domande e ordine delle risposte cambiano a ogni partita.";
  C.teoria = "index.html#cap" + u;
})();
