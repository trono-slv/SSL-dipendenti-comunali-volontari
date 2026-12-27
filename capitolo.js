/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   test.html?u=N → test di autovalutazione del capitolo N: 30 domande a caso solo da quel capitolo.
   Senza ?u → verifica finale su tutto il corso (impostazioni di domande.js). */
(function () {
  "use strict";
  var C = window.QUIZ;
  if (!C || !C.domande) return;
  C.home = "index.html";
  var m = /[?&]u=(\d+)/.exec(location.search);
  if (!m) return;
  var u = parseInt(m[1], 10), U = C.unita || [];
  if (!U[u - 1]) return;
  var pool = C.domande.filter(function (q) { return q.u === u; });
  if (!pool.length) return;
  C.domande = pool;
  C.numeroDomande = 30;
  C.minuti = 40;
  C.soglia = 70;
  C.titolo = "Test · Capitolo " + u + " · " + U[u - 1];
  C.sottotitolo = "30 domande a caso su questo capitolo";
  C.gara = { chiave: "test-cap-" + u, soloPunti: true };
  C.nota = "Test di autovalutazione del capitolo " + u + " di " + U.length + ": 30 domande estratte a caso tra quelle del capitolo, " +
    "4 risposte ciascuna e una sola corretta. Obiettivo: almeno 21 risposte corrette (70%). " +
    "Alla fine puoi rifare lo stesso test o farne uno nuovo.";
  C.teoria = "index.html#cap" + u;
})();
