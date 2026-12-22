/* © Dott. Salvatore Trono — Avviso su cookie e dati, mostrato alla prima apertura.
   Il sito non usa cookie e non invia dati: la sola chiusura dell'avviso resta salvata nel browser. */
(function () {
  "use strict";
  var K = "trono-avviso-privacy-ok";
  try { if (localStorage.getItem(K)) return; } catch (e) {}
  function mostra() {
    var b = document.createElement("div");
    b.className = "tp-av";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Informativa su cookie e dati");
    b.innerHTML =
      '<div class="tp-in"><p><b>🍪 Niente cookie, nessun dato raccolto</b>' +
      'Questo sito non usa cookie e non raccoglie dati personali: niente profilazione, statistiche o pubblicità, e le risposte ai test non vengono inviate a nessuno. ' +
      'Nel tuo browser restano solo le schede che segni come studiate e la chiusura di questo avviso: puoi cancellarle quando vuoi dalle impostazioni del browser. ' +
      'Le pagine sono ospitate da GitHub, che come ogni hosting può registrare dati tecnici di connessione per motivi di sicurezza.</p>' +
      '<button type="button" class="tq-btn">Ho capito</button></div>';
    var st = document.createElement("style");
    st.textContent =
      ".tp-av{position:fixed;left:0;right:0;bottom:0;z-index:9999;padding:10px;background:rgba(0,0,0,.35)}" +
      ".tp-in{max-width:760px;margin:0 auto;background:var(--card,#fff);color:var(--ink,#1d1d1f);border-radius:16px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.25);display:flex;gap:14px;align-items:center}" +
      ".tp-in p{margin:0;font-size:14px;line-height:1.45}.tp-in p b{display:block;font-size:15px;margin-bottom:4px}" +
      ".tp-in .tq-btn{flex:0 0 auto;width:auto;min-width:140px;margin:0}" +
      "@media(max-width:600px){.tp-in{flex-direction:column;align-items:stretch}.tp-in .tq-btn{width:100%}.tp-in p{font-size:13.5px}}" +
      "@media(prefers-color-scheme:dark){.tp-in{background:#1f2326;color:#eceff1}}" +
      "@media print{.tp-av{display:none}}";
    document.head.appendChild(st);
    document.body.appendChild(b);
    b.querySelector("button").addEventListener("click", function () {
      try { localStorage.setItem(K, "1"); } catch (e) {}
      b.remove();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostra); else mostra();
})();
