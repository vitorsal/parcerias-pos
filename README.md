# Página "Parcerias na Pós-Graduação" (sugestão para pos.ufg.br)

Sugestão de página pública da Coordenação de Parcerias da PRPG, para enviar à Comunicação da
PRPG. O requisito que define o que entra e o que fica de fora é o RF14, no `requisitos.md`
do assistente.

Prévia online: https://vitorsal.github.io/parcerias-pos/ (GitHub Pages, publicada a cada push
na `master`). O `rascunho-completo.html` fica só local (`.gitignore`).

## Estado (12/12/2026)

A página está sendo montada **uma tela por vez**, com a regra de ser minimalista.
O `index.html` tem duas partes:

1. uma tabela única com tipo de parceria, parceiro, instrumento e links dos modelos, sem prazo
   nem antecedência, e com o cabeçalho fixo na rolagem;
2. **Saiba mais**: um bloco por tipo, no estilo da Área do Coordenador, com fluxo, documentos
   (unidade × parceiro) e de 1 a 3 perguntas. O link "Saiba mais ↓" de cada tipo na tabela
   abre o bloco. Estágio e especialização remetem às páginas que já existem (documentos do
   estágio, FAQ e tutoriais da especialização), para não duplicar conteúdo. Todos os tipos
   já passaram pela revisão completa (o último foi mestrado/doutorado, em 13/12/2026), o que
   está anotado num comentário no HTML. A versão anterior, com tudo (blocos por tipo, normas, FAQ e contato), ficou
em `rascunho-completo.html`, para reaproveitar nas próximas telas.

Links: **todos** vêm das pastas `modelos/` e `formularios/` de cada tipo no Drive da
coordenação, abertos para quem tiver o link (conferidos em 12/12/2026: 51 arquivos, nenhum
na lixeira nem privado). Na tabela ficam os modelos do instrumento; nos blocos "Saiba mais",
os formulários (carta de solicitação, declarações, relatórios). **Ficaram de fora de
propósito:** os arquivos "Substituído (não usar)", os "[RASCUNHO]" (Declaração de Não Emprega
Menor e Relatório Final de Acordo, que esperam validação da Procuradoria, RF11) e os PDFs
originais da cotutela, já que as versões editáveis estão lá. Única lacuna: o TED de
mestrado/doutorado, que não tem modelo (pendência do RF4).

POPs (16/12/2026): no fim de cada bloco "Saiba mais", os dois POPs voltados a quem é de
fora: abertura do processo (R4, R10, R16, R13, R19, R7, R27) e atendimento por telefone e
e-mail (R2, R9, R15, R12, R18, R6, R26). Esses 14 Google Docs ficaram "qualquer pessoa com o
link pode ver". Os POPs de análise interna da PRPG (R1, R3, R5, R8, R11, R14, R17, R23–R25) e
os de alterações (R20–22) continuam privados e fora da página.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Prévia completa. Abra no navegador. O conteúdo da página fica entre os comentários `INÍCIO DO CONTEÚDO PARA O CORPO DA PÁGINA NO WEBY` e `FIM DO CONTEÚDO...`. O resto imita o cabeçalho do site e serve só para a prévia. |
| `parcerias.css` | Estilo. Tudo fica preso a `#parcerias-pos`, para não afetar o resto do site. Usa as variáveis de cor do tema do pos.ufg.br (`--main-color` etc.). |
| `acordos.html` | Página de acordos: panorama por ano e lista dos vigentes por aba. **Gerada**, não editar à mão: `python3 scripts/gerar_pagina_acordos.py` na raiz do assistente, depois de cada sincronização da planilha. Usa o mesmo `parcerias.css` e não precisa de JS para as abas. No Weby, vira uma página separada, e os links `acordos.html` passam a apontar para o endereço dela. |
| `acordos.js` | Filtros da página de acordos (unidade, ano de assinatura, ano de encerramento) e paginação das listas, 10 acordos por página. Opcional: sem ele, os seletores ficam ocultos, as listas aparecem inteiras e a página funciona só com as abas. No Weby, vai num componente "HTML / Em branco" no fim do documento da página de acordos. Não faz chamadas de rede. |
| `parcerias.js` | Melhorias opcionais: abrir o bloco pelo link, abrir e fechar todos, lembrar o checklist no navegador, imprimir um tipo e buscar no FAQ. Não faz chamadas de rede. |

## Como montar no Weby (para a Comunicação)

1. Criar a página (sugestão de endereço: `pos.ufg.br/p/parcerias`).
2. No corpo da página, em modo HTML, colar o trecho entre os dois comentários do `index.html`.
3. Colar o `parcerias.css` no campo de estilo do site ou da página. Se o Weby não aceitar CSS
   por página, um `<style>` no início do corpo também funciona.
4. O `parcerias.js` é opcional. Se o editor remover `<script>`, a página continua funcionando:
   os blocos abrem e fecham sozinhos (`<details>`) e o checklist pode ser marcado. Só somem os
   botões "Abrir todos", "Limpar", "Imprimir" e a busca, que ficam escondidos sem o JS.

5. **Cabeçalho da tabela fixo na rolagem:** ele para logo abaixo do menu fixo do site, a
   100px do topo (variável `--pp-topo-fixo` no `parcerias.css`). Se o cabeçalho ficar
   escondido atrás do menu ou longe dele, ajuste esse valor. No celular, a tabela rola para o
   lado e o cabeçalho rola junto.

## Antes de publicar

- Procurar `pp-definir` e `pp-selo` no `index.html`. São as lacunas em amarelo `[A DEFINIR]` e
  os selos "Em revisão". Nada disso pode ir ao ar.
- **Links do Drive:** os modelos do estágio apontam para documentos do Drive da coordenação, os
  mesmos que já vão nas respostas por e-mail. Confirme que estão com "qualquer pessoa com o
  link pode ver". Os demais tipos apontam para a página oficial de modelos
  (`convenios.ufg.br/p/2446-modelos-de-minuta`) até haver decisão sobre os links próprios.
- **Blocos "Em revisão"** (mestrado/doutorado, mobilidade, cotutela, PD&I e alterações): o
  conteúdo saiu dos POPs e do FAQ confirmado, mas o tipo ainda não passou pela revisão
  completa (`docs/prompt_revisao_por_tipo.md`). Quando passar, atualizar o bloco e tirar o selo.

## De onde veio cada parte

- **Estágio:** POP-R1, IN PRPG 15/2022 e FAQ confirmado (est_0002, est_0003, est_0023,
  est_0024).
- **Especialização:** POP-R8, POP-R23 e IN PRPG 20/2025, arts. 79–85 (o art. 80 é a lista de
  documentos da contratante).
- **Mestrado/doutorado:** POP-R14 e FAQ (omd_0003, omd_0007, omd_0015, omd_0016).
- **Mobilidade:** POP-R17 e FAQ (mob_0001, mob_0006).
- **Residência:** POP-R11 e FAQ revisado (res_0001, res_0005, res_0009, res_0014, res_0026–28).
- **Cotutela:** POP-R5.
- **PD&I:** índice de normas do tipo (não há POP).
- **FAQ geral:** ger_0021, ger_0023 e ger_0033, além das respostas acima.
- **Estilo:** tema "alternative" do Weby (Cercomp), lido em 12/12/2026: verde `#43a047`,
  `#358038` no hover, Lato 300, texto `#333`, fundo `#f2f2f2` e botões em pílula, em caixa
  alta.
