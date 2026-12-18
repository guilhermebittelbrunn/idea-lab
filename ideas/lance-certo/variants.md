---
resumo: "Quatro versões alternativas sobre a ideia lapidada (assessor); a melhor, relatório sem lista, fez 23 de 35 (mínimo 25) e o conselho a reprovou. Nenhuma passou: faltam assessores comprometidos e um motivo para trocar a planilha."
---

# Variantes: Lance Certo

> **Etapa:** Triagem (`/triage`, depois da lapidação) · **Resultado:** Reprovada · 2026-12-18
>
> Quatro versões alternativas sobre a ideia lapidada (assessor); a melhor, relatório sem lista, fez 23 de 35 (mínimo 25) e o conselho a reprovou. Nenhuma passou: faltam assessores comprometidos e um motivo para trocar a planilha.
>
> **Próximo passo:** uma nova rodada só passa com assessores reais comprometidos antes de construir, ou com a conta conferida em editais fechados que mostre um erro que a planilha deles não pega.

As variantes da triagem anterior (comprador, Portugal, passe por imóvel, relatório por imóvel) e as da lapidação estão no `refine.md` e no git (commit `6e91534`).

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | assessor, R$ 99 por mês, alerta, conta, checklist e relatório com marca | 22 de 35 | não |
| por-cliente-ativo | como cobra | R$ 29 por cliente ativo por mês, sem mensalidade | 21 de 35 | não |
| relatorio-sem-lista | o que soma (MVP menor) | só o relatório com a marca, com dados colados pelo assessor, sem lista e sem alerta | 23 de 35 | não |
| portugal-assessor | onde vende | o mesmo produto para assessores de e-leilões e Finanças, em euros | 20 de 35 | não |
| combinada | combinada: como cobra + MVP menor | relatório sem lista, cobrado por cliente ativo | 22 de 35 | não |

| id | Dem | DAP | Aq | MVP | Enc | Rec | Op | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| original | 3 | 3 | 2 | 3 | 4 | 4 | 3 | 22 |
| por-cliente-ativo | 3 | 3 | 2 | 3 | 4 | 3 | 3 | 21 |
| relatorio-sem-lista | 3 | 2 | 2 | 4 | 4 | 4 | 4 | 23 |
| portugal-assessor | 3 | 2 | 2 | 3 | 4 | 3 | 3 | 20 |
| combinada | 3 | 2 | 2 | 4 | 4 | 3 | 4 | 22 |

## por-cliente-ativo
Muda a cobrança: R$ 29 por cliente que tem alerta ou relatório no mês, sem mensalidade. Pelo menos 8 dos 19 compradores simulados que passaram pediram preço por cliente ativo ou por relatório (P002, P004, P005, P008, P009, P014, P017, P019), então o formato responde à objeção mais repetida. Receita 3: três clientes ativos durante quatro meses são R$ 348, cerca de US$ 61 (câmbio R$ 5,71 de 2026-12-09). Disposição a pagar fica em 3 e Aquisição em 2: nada muda no canal. A evidência é o painel, que é simulado; falta um assessor real que diga o preço.

## relatorio-sem-lista
Tira a importação da lista da Caixa, a tarefa agendada e o alerta: o assessor cola os dados do imóvel e recebe a conta, o checklist e o relatório com a marca. MVP 4: conta 2 + checklist 1 + página pública 1,5 + PDF 1,5 + cadastro de cliente 1 = 7 dias pela `core-stack.md`. Operação 4: sem importador a quebrar e sem a dúvida sobre os termos da Caixa. Disposição a pagar cai a 2: o que sobra é o que a planilha com PDF do próprio assessor já entrega, e o painel apontou a planilha como o motivo de 10 dos 19 "não". O conselho, rodado só para esta variante (`founder/variant-relatorio-sem-lista/`), deu 1 investiria com condições (Product, 4) e 2 não investiriam (Offers e Monopoly, 3), média 3,3: reprova na checagem da Triagem.

## portugal-assessor
Muda o mercado: assessores de imóveis penhorados do e-leilões e das Finanças. Sem agregador pago achado em Portugal (2026-12-18), mas também sem preço de assessor, sem volume de busca e com o mercado reduzido a pouco mais de 5 mil imóveis em 2024 ([DN](https://www.dn.pt/economia/número-de-imóveis-leiloados-caiu-para-metade-desde-2019-mas-preço-médio-disparou-para-118-mil-euros)). Aquisição fica em 2 (sem canal nomeado); Receita 3 por estimativa de 9 € por mês, a faixa da Espanha.

## combinada
Junta as duas mudanças que mais ajudaram: cobrança por cliente ativo e MVP sem lista. Fica em 22: Receita cai a 3 pela cobrança por uso e Disposição a pagar fica em 2 pela planilha.

## Escolha
Nenhuma passou. A melhor (`relatorio-sem-lista`, 23 de 35) fica a 2 pontos do corte e reprova no conselho. O limite comum é Aquisição 2 (nenhum assessor comprometido, nenhum canal) e Disposição a pagar de 2 ou 3 (a planilha do assessor entrega o mesmo documento).
