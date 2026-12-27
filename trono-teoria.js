/* =========================================================
   Teoria a schede — Trono Formazione
   © Dott. Salvatore Trono — Tutti i diritti riservati.
   Riproduzione vietata (Legge 22 aprile 1941, n. 633).

   Uso: definire prima window.TEORIA = {
     titolo, sottotitolo, area, etichettaArea, qualifica, test: "index.html",
     aree: [ { titolo, icona, schede: [ { titolo, sintesi, html: "<p>...</p>", ricorda: ["..."] } ] } ]
   }
   ========================================================= */
(function () {
  "use strict";
  var T = window.TEORIA;
  if (!T) return;
  var AUTORE = T.autore || "Dott. Salvatore Trono";
  var aree = T.aree || [{ titolo: "Argomenti", icona: "📘", schede: T.capitoli || [] }];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var CHIAVE = "teoria-studiati:" + location.pathname;
  var studiati = {};
  var MEM = window.TronoMemoria || null; /* memoria a scadenza: fino alle 00:00, solo nella scheda aperta */
  if (MEM) studiati = MEM.get(CHIAVE) || {};
  function salva() { if (MEM) MEM.set(CHIAVE, studiati); }

  var totale = 0;
  aree.forEach(function (a) { totale += a.schede.length; });

  document.body.setAttribute("data-area", T.area || "sicurezza");
  document.title = "Teoria — " + T.titolo + " | " + AUTORE;
  var anno = new Date().getFullYear();
  var test = T.test || "index.html";
  var home = T.home || test;

  document.body.innerHTML =
    '<header class="tq-top"><div class="tq-top-in">' +
      '<div class="tq-logo" aria-hidden="true">ST</div>' +
      '<div class="tq-author"><b>' + AUTORE + '</b><span></span></div>' +
      '<div class="tq-area"></div>' +
      '<a class="tq-home" href="' + home + '">🏠 Home</a>' +
    '</div></header>' +
    '<main class="tq-main">' +
      '<div class="tq-card">' +
        '<p class="tt-kicker">📖 Teoria</p><h1 id="tit"></h1><p class="tq-sub" id="sub"></p>' +
        '<div class="tt-stats">' +
          '<div class="tq-chip"><b>' + totale + '</b><span>schede</span></div>' +
          '<div class="tq-chip"><b id="nStud">0</b><span>studiate</span></div>' +
          '<div class="tq-chip"><b id="nPct">0%</b><span>progresso</span></div>' +
        '</div>' +
        '<div class="tq-progress"><i id="pBar"></i></div>' +
        '<div class="tt-tools">' +
          '<button class="tq-btn ghost" id="bApri" type="button">📖 Apri tutte</button>' +
          '<button class="tq-btn ghost" id="bChiudi" type="button">📕 Chiudi tutte</button>' +
          '<button class="tq-btn ghost" id="bStampa" type="button">🖨️ Stampa manuale</button>' +
        '</div>' +
      '</div>' +
      '<div id="aree"></div>' +
      '<div class="tq-card tt-end"><p id="fineTxt"></p><a class="tq-btn" href="' + test + '">✍️ Vai al test</a></div>' +
    '</main>' +
    '<footer class="tq-foot">© ' + anno + ' <b>' + AUTORE + '</b> — Tutti i diritti riservati.<br>' +
    'Riproduzione, diffusione e uso vietati senza autorizzazione scritta dell\'autore (L. 633/1941).</footer>';

  $(".tq-author span").textContent = T.qualifica || "Formatore";
  $(".tq-area").textContent = T.etichettaArea || "";
  $("#tit").textContent = T.titolo;
  $("#sub").textContent = T.sottotitolo || "";

  var box = $("#aree");
  aree.forEach(function (a, ia) {
    var sez = el("section", "tq-card tt-area");
    sez.id = "cap" + (ia + 1);
    var h = el("h2", "tt-area-tit");
    h.appendChild(el("span", "tt-ico", a.icona || "📘"));
    h.appendChild(el("span", "", a.titolo));
    h.appendChild(el("small", "tt-area-cnt"));
    sez.appendChild(h);
    if (a.descrizione) sez.appendChild(el("p", "tt-area-desc", a.descrizione));
    a.schede.forEach(function (s, is) {
      var id = ia + "-" + is;
      var d = el("details", "tt-scheda");
      d.id = "s" + id;
      var sm = el("summary");
      var num = el("span", "tt-num");
      var tx = el("span", "tt-sum-tx");
      tx.appendChild(el("b", "", s.titolo));
      if (s.sintesi) tx.appendChild(el("small", "", s.sintesi));
      sm.appendChild(num); sm.appendChild(tx); sm.appendChild(el("span", "tt-chev", "▾"));
      d.appendChild(sm);
      var body = el("div", "tt-body");
      body.innerHTML = s.html; /* testo scritto dall'autore nel file teoria-dati.js */
      /* tabelle: sul PC normali, sul telefono ogni riga diventa una scheda con il nome della colonna */
      body.querySelectorAll("table").forEach(function (t) {
        var tit = [].map.call(t.querySelectorAll("thead th"), function (h) { return h.textContent.trim(); });
        t.querySelectorAll("tbody tr").forEach(function (r) {
          [].forEach.call(r.children, function (c, k) { if (k && tit[k]) c.setAttribute("data-l", tit[k]); });
        });
        if (!t.closest(".tt-wrap")) { var w = document.createElement("div"); w.className = "tt-wrap"; t.parentNode.insertBefore(w, t); w.appendChild(t); }
      });
      if (s.ricorda && s.ricorda.length) {
        var r = el("div", "tt-box");
        r.appendChild(el("b", "", "📌 Da ricordare"));
        var ul = el("ul");
        s.ricorda.forEach(function (t) { ul.appendChild(el("li", "", t)); });
        r.appendChild(ul); body.appendChild(r);
      }
      var bt = el("button", "tq-btn tt-studia");
      bt.type = "button";
      bt.addEventListener("click", function () {
        studiati[id] = studiati[id] ? 0 : 1;
        if (!studiati[id]) delete studiati[id];
        salva(); aggiorna();
        if (studiati[id]) { d.open = false; d.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
      });
      body.appendChild(bt);
      d.appendChild(body);
      sez.appendChild(d);
    });
    if (a.test) {
      var at = el("a", "tq-btn tt-cap-test", "✍️ Fai il test: 30 domande su questo capitolo");
      at.href = a.test; at.style.marginTop = "14px";
      sez.appendChild(at);
    }
    box.appendChild(sez);
  });

  function aggiorna() {
    var n = 0, prog = 0;
    aree.forEach(function (a, ia) {
      var na = 0;
      a.schede.forEach(function (s, is) {
        var id = ia + "-" + is, ok = !!studiati[id], d = $("#s" + id);
        prog++;
        if (ok) { n++; na++; }
        d.classList.toggle("done", ok);
        $(".tt-num", d).textContent = ok ? "✓" : prog;
        var bt = $(".tt-studia", d);
        bt.textContent = ok ? "↺ Segna come da ripassare" : "✓ Segna come studiata";
        bt.classList.toggle("ghost", ok);
      });
      $(".tt-area-cnt", box.children[ia]).textContent = na + "/" + a.schede.length;
    });
    var pct = totale ? Math.round(n / totale * 100) : 0;
    $("#nStud").textContent = n;
    $("#nPct").textContent = pct + "%";
    $("#pBar").style.width = pct + "%";
    $("#fineTxt").textContent = n === totale
      ? "🎉 Hai studiato tutte le schede: sei pronto per il test!"
      : "Quando hai studiato le schede, mettiti alla prova con il test.";
  }
  aggiorna();

  /* index.html#capN (dal QR o dal test) porta al capitolo e ne apre le schede */
  function vaiCapitolo() {
    var h = location.hash && document.getElementById(location.hash.slice(1));
    if (!h || !h.classList.contains("tt-area")) return;
    h.querySelectorAll(".tt-scheda").forEach(function (d) { d.open = true; });
    setTimeout(function () { h.scrollIntoView({ block: "start" }); }, 50);
  }
  vaiCapitolo();
  window.addEventListener("hashchange", vaiCapitolo);

  function tutte(aperte) { document.querySelectorAll(".tt-scheda").forEach(function (d) { d.open = aperte; }); }
  $("#bApri").addEventListener("click", function () { tutte(true); });
  $("#bChiudi").addEventListener("click", function () { tutte(false); });
  $("#bStampa").addEventListener("click", function () { tutte(true); setTimeout(function () { window.print(); }, 100); });
})();
