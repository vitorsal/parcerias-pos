/*
 * Página "Parcerias na Pós-Graduação": melhorias opcionais.
 *
 * Tudo aqui é opcional. Sem este arquivo, a página continua funcionando: os
 * blocos usam <details> nativo e as caixas do checklist podem ser marcadas.
 * O script só acrescenta conforto:
 *   - abre o bloco certo quando se chega por um link (#estagio, #residencia...);
 *   - botões "Abrir todos" e "Fechar todos";
 *   - guarda no navegador da pessoa o que ela já marcou no checklist;
 *   - imprime só o bloco de um tipo;
 *   - filtra as perguntas frequentes pelo que a pessoa digita.
 *
 * Nada sai do navegador: não há chamadas de rede nem cookies.
 */
(function () {
  "use strict";

  var raiz = document.getElementById("parcerias-pos");
  if (!raiz) return;
  raiz.classList.add("pp-js");

  var CHAVE = "pp-checklist-v1";

  function blocos() {
    return raiz.querySelectorAll("details.pp-tipo");
  }

  /* ---------- Abrir o bloco indicado no endereço ---------- */

  function abrirPeloEndereco() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    if (!id) return;
    var alvo = document.getElementById(id);
    if (!alvo || !raiz.contains(alvo)) return;
    var det = alvo.closest("details");
    if (det) det.open = true;
    alvo.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", abrirPeloEndereco);
  abrirPeloEndereco();

  // Links internos (sumário e guia rápido) abrem o bloco mesmo se o
  // endereço já for o mesmo (hashchange não dispara nesse caso).
  raiz.addEventListener("click", function (ev) {
    var a = ev.target.closest('a[href^="#"]');
    if (!a) return;
    var alvo = document.getElementById(a.getAttribute("href").slice(1));
    var det = alvo && alvo.closest("details");
    if (det) det.open = true;
  });

  /* ---------- Abrir/fechar todos ---------- */

  raiz.querySelectorAll("[data-pp-todos]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var abrir = btn.getAttribute("data-pp-todos") === "abrir";
      blocos().forEach(function (d) { d.open = abrir; });
    });
  });

  /* ---------- Checklist que lembra o que foi marcado ---------- */

  function lerMarcados() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; }
    catch (e) { return {}; }
  }
  function gravarMarcados(m) {
    try { localStorage.setItem(CHAVE, JSON.stringify(m)); } catch (e) { /* modo privado */ }
  }

  var marcados = lerMarcados();
  raiz.querySelectorAll('.pp-checklist input[type="checkbox"][id]').forEach(function (cx) {
    if (marcados[cx.id]) cx.checked = true;
    cx.addEventListener("change", function () {
      if (cx.checked) marcados[cx.id] = 1; else delete marcados[cx.id];
      gravarMarcados(marcados);
    });
  });

  raiz.querySelectorAll("[data-pp-limpar]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var bloco = btn.closest("details.pp-tipo");
      if (!bloco) return;
      bloco.querySelectorAll('.pp-checklist input[type="checkbox"]').forEach(function (cx) {
        cx.checked = false;
        delete marcados[cx.id];
      });
      gravarMarcados(marcados);
    });
  });

  /* ---------- Imprimir só um tipo ---------- */

  raiz.querySelectorAll("[data-pp-imprimir]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var bloco = btn.closest("details.pp-tipo");
      if (!bloco) return;
      bloco.open = true;
      bloco.classList.add("pp-imprimir");
      raiz.classList.add("pp-imprimindo-um");
      window.print();
    });
  });
  window.addEventListener("afterprint", function () {
    raiz.classList.remove("pp-imprimindo-um");
    raiz.querySelectorAll(".pp-imprimir").forEach(function (b) { b.classList.remove("pp-imprimir"); });
  });

  /* ---------- Busca nas perguntas frequentes ---------- */

  function semAcento(t) {
    return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  var busca = raiz.querySelector(".pp-busca");
  if (busca) {
    var perguntas = raiz.querySelectorAll("#pp-faq-lista details.pp-mini");
    var aviso = raiz.querySelector(".pp-sem-resultado");
    busca.addEventListener("input", function () {
      var termo = semAcento(busca.value.trim());
      var visiveis = 0;
      perguntas.forEach(function (p) {
        var bate = !termo || semAcento(p.textContent).indexOf(termo) !== -1;
        p.hidden = !bate;
        if (bate) visiveis++;
      });
      if (aviso) aviso.style.display = visiveis ? "none" : "block";
    });
  }
})();
