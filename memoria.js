/* © Dott. Salvatore Trono — Memoria a scadenza.
   Nessun dato esce dal telefono e nulla resta salvato a lungo:
   tutto sta nella sola scheda aperta del browser (sessionStorage), che si svuota quando la si chiude,
   e ogni voce si cancella comunque da sola dopo 1 ora. */
(function () {
  "use strict";
  var DURATA = 60 * 60 * 1000, PRE = "trono1h:", mem = {}, ss = null;
  try { ss = window.sessionStorage; ss.setItem(PRE + "t", "1"); ss.removeItem(PRE + "t"); } catch (e) { ss = null; }
  function leggiGrezzo(k) { try { return ss ? ss.getItem(PRE + k) : (mem[k] || null); } catch (e) { return null; } }
  function pulisci() {
    var ora = Date.now(), chiavi = [];
    if (ss) { try { for (var i = 0; i < ss.length; i++) { var k = ss.key(i); if (k && k.indexOf(PRE) === 0) chiavi.push(k.slice(PRE.length)); } } catch (e) {} }
    else chiavi = Object.keys(mem);
    chiavi.forEach(function (k) {
      var x = null; try { x = JSON.parse(leggiGrezzo(k)); } catch (e) {}
      if (!x || !x.t || ora - x.t > DURATA) togli(k);
    });
    /* elimina anche i dati lasciati da versioni precedenti nel localStorage */
    try { ["teoria-studiati:", "trono-classifica:", "trono-avviso-privacy-ok", "trivia-cap-"].forEach(function (p) {
      for (var j = localStorage.length - 1; j >= 0; j--) { var c = localStorage.key(j); if (c && c.indexOf(p) === 0) localStorage.removeItem(c); }
    }); } catch (e) {}
  }
  function togli(k) { try { if (ss) ss.removeItem(PRE + k); else delete mem[k]; } catch (e) {} }
  window.TronoMemoria = {
    durataMinuti: 60,
    get: function (k) {
      pulisci();
      try { var x = JSON.parse(leggiGrezzo(k)); return x ? x.v : null; } catch (e) { return null; }
    },
    /* t: momento della prima scrittura; una voce non vive mai più di 1 ora, anche se aggiornata */
    set: function (k, v) {
      var x = null; try { x = JSON.parse(leggiGrezzo(k)); } catch (e) {}
      var t = x && x.t && Date.now() - x.t <= DURATA ? x.t : Date.now();
      var s = JSON.stringify({ t: t, v: v });
      try { if (ss) ss.setItem(PRE + k, s); else mem[k] = s; return true; } catch (e) { return false; }
    },
    pulisci: pulisci
  };
  pulisci();
  setInterval(pulisci, 30000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) pulisci(); });
})();
