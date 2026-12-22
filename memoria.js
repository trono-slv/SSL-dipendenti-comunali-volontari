/* © Dott. Salvatore Trono — Memoria a scadenza.
   Nessun dato esce dal telefono e nulla resta salvato a lungo:
   tutto sta nella sola scheda aperta del browser (sessionStorage), che si svuota quando la si chiude,
   e ogni voce si cancella comunque da sola alle 00:00 del giorno in cui è stata scritta. */
(function () {
  "use strict";
  var PRE = "trono1h:", mem = {}, ss = null;
  try { ss = window.sessionStorage; ss.setItem(PRE + "t", "1"); ss.removeItem(PRE + "t"); } catch (e) { ss = null; }
  function leggiGrezzo(k) { try { return ss ? ss.getItem(PRE + k) : (mem[k] || null); } catch (e) { return null; } }
  function giorno(t) { var d = new Date(t); return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); }
  function scaduta(t) { return !t || giorno(t) !== giorno(Date.now()); } /* scade alle 00:00 */
  function pulisci() {
    var chiavi = [];
    if (ss) { try { for (var i = 0; i < ss.length; i++) { var k = ss.key(i); if (k && k.indexOf(PRE) === 0) chiavi.push(k.slice(PRE.length)); } } catch (e) {} }
    else chiavi = Object.keys(mem);
    chiavi.forEach(function (k) {
      var x = null; try { x = JSON.parse(leggiGrezzo(k)); } catch (e) {}
      if (!x || scaduta(x.t)) togli(k);
    });
    /* elimina anche i dati lasciati da versioni precedenti nel localStorage */
    try { ["teoria-studiati:", "trono-classifica:", "trono-avviso-privacy-ok", "trivia-cap-"].forEach(function (p) {
      for (var j = localStorage.length - 1; j >= 0; j--) { var c = localStorage.key(j); if (c && c.indexOf(p) === 0) localStorage.removeItem(c); }
    }); } catch (e) {}
  }
  function togli(k) { try { if (ss) ss.removeItem(PRE + k); else delete mem[k]; } catch (e) {} }
  window.TronoMemoria = {
    scadenza: "00:00",
    get: function (k) {
      pulisci();
      try { var x = JSON.parse(leggiGrezzo(k)); return x ? x.v : null; } catch (e) { return null; }
    },
    /* t: momento della prima scrittura; una voce non sopravvive mai alla mezzanotte, anche se aggiornata */
    set: function (k, v) {
      var x = null; try { x = JSON.parse(leggiGrezzo(k)); } catch (e) {}
      var t = x && !scaduta(x.t) ? x.t : Date.now();
      var s = JSON.stringify({ t: t, v: v });
      try { if (ss) ss.setItem(PRE + k, s); else mem[k] = s; return true; } catch (e) { return false; }
    },
    pulisci: pulisci
  };
  pulisci();
  setInterval(pulisci, 30000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) pulisci(); });
})();
