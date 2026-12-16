/*
 * Página de acordos: filtros por unidade, ano de assinatura e ano de encerramento.
 *
 * Também pagina as listas, 10 acordos por página.
 *
 * Opcional. Sem este arquivo a página funciona igual, só com as abas (CSS puro), as listas
 * aparecem inteiras e os seletores continuam ocultos. Com ele, os seletores aparecem e filtram as listas de todas
 * as abas, inclusive os "Ver todos". Nada sai do navegador.
 *
 * Os dados vêm dos atributos de cada <li class="pa-acordo">, gravados pelo gerador
 * (assistente/scripts/gerar_pagina_acordos.py): data-unidades (siglas separadas por "|"),
 * data-ass e data-fim (anos; vazio = não informado) e data-vigente (1 ou 0).
 */
(function () {
  "use strict";

  var raiz = document.getElementById("parcerias-pos");
  if (!raiz) return;

  // ---------- Paginação: 10 acordos por página em cada lista ----------
  // Cada <ul class="pa-lista"> (os vigentes da aba e o "Ver todos") pagina sozinha. Conta
  // só os itens que passam no filtro (li.hidden = fora do filtro); os que passam mas estão
  // em outra página levam a classe pa-fora-pagina. Sem este arquivo, a lista aparece inteira.
  var POR_PAGINA = 10;
  var listas = Array.prototype.slice.call(raiz.querySelectorAll("ul.pa-lista"));

  listas.forEach(function (ul) {
    var nav = document.createElement("nav");
    nav.className = "pa-paginas";
    nav.setAttribute("aria-label", "Páginas da lista");
    nav.innerHTML =
      '<button type="button" class="pa-pag-ant">‹ Anterior</button>' +
      '<span class="pa-pag-info" aria-live="polite"></span>' +
      '<button type="button" class="pa-pag-prox">Próxima ›</button>';
    ul.parentNode.insertBefore(nav, ul.nextSibling);
    ul._pagina = 1;
    ul._nav = nav;
    nav.querySelector(".pa-pag-ant").addEventListener("click", function () { irPara(ul, ul._pagina - 1); });
    nav.querySelector(".pa-pag-prox").addEventListener("click", function () { irPara(ul, ul._pagina + 1); });
  });

  function paginar(ul) {
    var itens = Array.prototype.slice.call(ul.querySelectorAll("li.pa-acordo")).filter(function (li) {
      return !li.hidden;
    });
    var paginas = Math.max(1, Math.ceil(itens.length / POR_PAGINA));
    if (ul._pagina > paginas) ul._pagina = paginas;
    var ini = (ul._pagina - 1) * POR_PAGINA;
    var fim = Math.min(ini + POR_PAGINA, itens.length);
    ul.querySelectorAll("li.pa-acordo").forEach(function (li) { li.classList.remove("pa-fora-pagina"); });
    itens.forEach(function (li, i) {
      if (i < ini || i >= fim) li.classList.add("pa-fora-pagina");
    });
    var nav = ul._nav;
    nav.hidden = paginas <= 1;
    nav.querySelector(".pa-pag-ant").disabled = ul._pagina <= 1;
    nav.querySelector(".pa-pag-prox").disabled = ul._pagina >= paginas;
    nav.querySelector(".pa-pag-info").textContent =
      "Página " + ul._pagina + " de " + paginas + " · " + (ini + 1) + "–" + fim + " de " + itens.length;
  }

  function irPara(ul, pagina) {
    ul._pagina = pagina;
    paginar(ul);
    // Se o topo da lista saiu da tela, volta para ele.
    if (ul.getBoundingClientRect().top < 0) ul.scrollIntoView({ block: "start" });
  }

  function paginarTudo(voltarAoInicio) {
    listas.forEach(function (ul) {
      if (voltarAoInicio) ul._pagina = 1;
      paginar(ul);
    });
  }
  paginarTudo(true);

  // ---------- Filtros ----------
  var form = raiz.querySelector(".pa-filtros");
  if (!form) return;
  form.hidden = false;

  var selects = Array.prototype.slice.call(form.querySelectorAll("select[data-filtro]"));
  var limpar = form.querySelector(".pa-limpar");
  var resumo = form.querySelector(".pa-filtro-resumo");
  var secoes = Array.prototype.slice.call(raiz.querySelectorAll(".pa-aba"));

  // Contagens originais, para voltar a elas quando não houver filtro.
  secoes.forEach(function (sec) {
    sec.querySelectorAll(".pa-n-vig, .pa-n-out").forEach(function (el) {
      el.setAttribute("data-original", el.textContent);
    });
    var det = sec.querySelector("details.pa-todos");
    if (det) det.setAttribute("data-aberto", det.open ? "1" : "0");
  });
  raiz.querySelectorAll(".pa-nav .pa-n-vig").forEach(function (el) {
    el.setAttribute("data-original", el.textContent);
  });

  function atende(li, filtros) {
    return filtros.every(function (f) {
      if (!f.valor) return true;
      var dado = li.getAttribute("data-" + f.campo) || "";
      if (f.valor === "-") return dado === "";
      if (f.campo === "unidades") return dado.split("|").indexOf(f.valor) !== -1;
      return dado === f.valor;
    });
  }

  function aplicar() {
    var filtros = selects.map(function (s) {
      return { campo: s.getAttribute("data-filtro"), valor: s.value };
    });
    var ativo = filtros.some(function (f) { return f.valor; });
    limpar.hidden = !ativo;

    secoes.forEach(function (sec) {
      var vig = 0, out = 0;
      sec.querySelectorAll("li.pa-acordo").forEach(function (li) {
        var ok = !ativo || atende(li, filtros);
        li.hidden = !ok;
        if (!ok) return;
        if (li.getAttribute("data-vigente") === "1") vig += 1; else out += 1;
      });
      var nVig = sec.querySelector("h3 .pa-n-vig");
      var nOut = sec.querySelector(".pa-n-out");
      var det = sec.querySelector("details.pa-todos");
      if (nVig) nVig.textContent = ativo ? vig : nVig.getAttribute("data-original");
      if (nOut) nOut.textContent = ativo ? out : nOut.getAttribute("data-original");
      if (det) {
        det.hidden = ativo && out === 0;
        // Com filtro, abre os encerrados que atendem (ex.: "encerrados em 2024").
        det.open = ativo ? out > 0 : det.getAttribute("data-aberto") === "1";
      }
      var vazio = sec.querySelector(".pa-sem-resultado");
      if (vazio) vazio.hidden = !(ativo && vig + out === 0);

      var link = raiz.querySelector('.pa-nav a[href="#' + sec.id + '"] .pa-n-vig');
      if (link) link.textContent = ativo ? vig + out : link.getAttribute("data-original");
    });

    paginarTudo(true);

    if (!ativo) {
      resumo.textContent = "";
      return;
    }
    var todos = raiz.querySelector("#acordos-todos");
    var total = 0, vigentes = 0;
    if (todos) {
      todos.querySelectorAll("li.pa-acordo").forEach(function (li) {
        if (li.hidden) return;
        total += 1;
        if (li.getAttribute("data-vigente") === "1") vigentes += 1;
      });
    }
    resumo.textContent = total + (total === 1 ? " acordo" : " acordos") + " com estes filtros, " +
      vigentes + (vigentes === 1 ? " vigente." : " vigentes.") + " Os números das abas seguem os filtros.";
  }

  selects.forEach(function (s) { s.addEventListener("change", aplicar); });
  limpar.addEventListener("click", function () {
    selects.forEach(function (s) { s.value = ""; });
    aplicar();
  });
  aplicar();
})();
