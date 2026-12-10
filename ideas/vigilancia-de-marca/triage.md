---
etapa: triage
veredito: kill
nota: 21
data: 2026-12-10
motivo: Pelo menos seis serviços brasileiros já vigiam a RPI, um deles grátis e os outros de R$ 7,90 a R$ 29,90 para uma marca; a R$ 39 a ideia fica acima de todos, e nenhuma das quatro variantes chegou a 25.
resumo: Nota 21/35, abaixo do corte de 25. Radar INPI grátis (1 marca), ConsultaMarca R$ 29 e outros quatro já fazem a vigilância; o painel de 20 compradores deu 10% de compra a R$ 39 e a melhor variante (escritório) fez 23.
---

# Triagem: Marca Vigiada

> **Etapa:** Triagem (`/triage`) · **Veredito:** kill · 2026-12-10
>
> Nota 21/35, abaixo do corte de 25. Radar INPI grátis (1 marca), ConsultaMarca R$ 29 e outros quatro já fazem a vigilância; o painel de 20 compradores deu 10% de compra a R$ 39 e a melhor variante (escritório) fez 23.
>
> **Próximo passo:** o board pergunta se descarta, segue mesmo assim ou segue com a variante `escritorio` (23/35, conselho com maioria PASS).

## Veredito

`kill`: o problema é real e tem prazo legal, mas o mercado brasileiro já tem pelo menos seis serviços de vigilância da RPI, um deles grátis, e a ideia entra mais cara que todos os que atendem o dono de uma marca. Quatro variantes foram testadas e a melhor (escritório) fez 23.

## Scorecard

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Sinais indiretos, todos com fonte: 505 mil pedidos de marca em 2025 (LexLegal/Agência Brasil), prazo legal de 60 dias sem aviso do INPI (Âmbito Jurídico, Migalhas), pesquisa do INPI com usuários que sentem falta do alerta, e seis ferramentas surgidas para atender (Radar INPI declara +2.400 marcas, Wallip +4.200, ambos autodeclarados). Sem volume de busca com fonte. Consulta em 2026-12-10. |
| Disposição a pagar | 2 | Há concorrente cobrando, mas o teste do substituto grátis (política, seção 1) falha: o Radar INPI dá 1 marca grátis para sempre, com alerta semanal e "IA fonética", e a consulta do INPI é grátis. O produto não faz nada que eles não façam. Painel: 18 de 20 não compram; mediana de "caro" R$ 25, de "caro demais" perto de R$ 40; os que passam pedem grátis ou R$ 10 a R$ 15. |
| Aquisição barata | 2 | Canais nomeados (busca, página grátis de checagem, contadores), mas a primeira página dos termos do problema é de quem já vende (Radar INPI, Nicio, Wallip têm página própria) e o contador/despachante é concorrente natural. Nenhum volume de busca com fonte; sem loop mostrado. |
| Tamanho do MVP | 3 | Conta da `core-stack.md`: importar a RPI semanal 3 dias + busca por semelhança 3 + tarefa agendada 2,5 + e-mails de alerta 1 + página pública 1,5 + despachos do processo 1 = 12 dias, nota 3. Sem item fora do core. |
| Encaixe no portfólio | 4 | Stack do core, pt-br do core, cobrança por Stripe (cartão, Pix) no Brasil; nenhum app do portfólio no ar neste mercado. |
| Potencial de receita | 3 | R$ 390 por ano = cerca de US$ 72 por cliente (câmbio do `idea.md`). Com a pressão de preço (mediana de mercado R$ 20/mês, ou R$ 240 por ano, cerca de US$ 44) fica na faixa de US$ 30 a US$ 80. Expansão com evidência: plano de escritório (R$ 59 a R$ 129 por mês nos concorrentes, ou US$ 130 a US$ 280 por ano). |
| Operação enxuta | 4 | Com 100 clientes: cerca de 2 a 3 horas por semana (conferir a importação da RPI e ajustar falsos alertas, suporte por e-mail). Pagamento e envio automáticos. Passos manuais: corrigir o importador quando o INPI muda o XML; afinar a comparação. |
| **Total** | **21/35** | Corte 25; nenhum critério com 1. |

## Gate A

- [x] Conselho não votou "pass": 3 FUND IF, média 4,7/10 (`founder/board.md`).
- [x] Concorrente cobrando: ConsultaMarca R$ 29/mês por marca, Nicio, Wallip, Monitor Brasil e Radar INPI (`founder/competitors.md`).
- [x] MVP cabe no core em até 3 semanas: 12 dias de "Construir" (3 + 3 + 2,5 + 1 + 1,5 + 1).
- [x] Área regulada: permitida com as condições abaixo (ver "Área regulada").
- [ ] **Nota 25 ou mais:** 21. É o que reprova o gate.

## Área regulada

Toca direito (OAB) pela proximidade com consultoria sobre oposição. Resultados de busca em 2026-12-10:

- O Provimento OAB 205/2021 (art. 3º e art. 2º, VIII) proíbe a advocacia de fazer captação de clientela. Vale para advogados; se o app **indicasse advogado e cobrasse comissão**, estaria dentro do problema. A fonte lida não analisa plataformas de indicação, então não fico com a leitura favorável: o app não indica advogado nem cobra comissão.
- Pela busca, o INPI admite o depósito direto ou por procurador, e o agente da propriedade industrial precisa de cadastro e mandato para agir por terceiros (parecer da PFE-INPI). Não confirmei se o oponente brasileiro precisa de procurador; fica para checar se a ideia seguir.
- Concorrentes publicam "petição de oposição com IA" (Monitor Brasil) e "risco crítico/alto" (Nicio); isso não diz que a prática é permitida.

O que o produto não pode prometer: "há colidência", "sua oposição será aceita", qualquer chance de sucesso. O que o MVP precisa ter: aviso de que o app mostra dado público e prazo, a decisão de opor é do titular ou de agente ou advogado que ele escolher, e nenhuma indicação paga. Modelo de cobrança (assinatura) e canal (busca, contador) são permitidos.

## Conselho

3 FUND IF. Risco que mais de um levantou: valor só em evento raro (51 semanas de e-mail vazio), comparação não provada, substituto grátis, canal em hipótese. Divergência: Monopoly (4) vê produto sem fosso; Offers e Product (5) aceitam se a medição de alertas por marca e a taxa de acerto vierem antes. O conselho não tinha os preços dos concorrentes.

## Concorrentes

Seis serviços de vigilância da RPI no Brasil, de R$ 0 a R$ 59,90 por mês no plano de entrada (detalhe em `founder/competitors.md`). Radar INPI: grátis para 1 marca, R$ 7,90 a R$ 29,90 pagos. ConsultaMarca R$ 29. Nicio, Wallip e Monitor Brasil, a partir de R$ 59, vendem a escritórios. Reclamações públicas são sobre empresas de registro, não de vigilância.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Radar INPI, ConsultaMarca, Nicio, Wallip, Monitor Brasil | R$ 8 a R$ 30/mês para uma marca (US$ 1,5 a US$ 5,5) | 505 mil pedidos em 2025; prazo de 60 dias | páginas dos serviços, LexLegal, Âmbito Jurídico (2026-12-10) |
| Portugal | pt | Radar Marca (€ 240 + IVA por 10 anos de uma marca) | € 240 por marca, pagamento único | prazo de oposição de 2 meses da publicação no Boletim (material do EUIPO); volume não achado | radarmarca.pt, EUIPO (2026-12-10) |
| México | es | escritórios (Basham oferece vigilância, sem preço público); nenhum SaaS achado | sem preço público | marcas do sistema de Madrid sem procurador local (Basham); Gaceta consultável grátis em siga.impi.gob.mx | basham.com.mx (2026-12-10) |
| Espanha | es | ferramentas por uso (Apify, de US$ 0,01 por marca achada), escritórios sob orçamento; eSearch plus do EUIPO com alertas | de € 49 a € 150 por marca por ano (cifra de um fornecedor, não verificada) | a OEPM recomenda vigilância a PMEs | apify.com, oepm.es (2026-12-10) |
| EUA e Reino Unido | en | serviços estabelecidos | n/c | n/c | o `idea.md` já tirou o idioma do lançamento |

Onde o concorrente brasileiro não atua (Portugal, México, Espanha) não há SaaS de vigilância para pequena empresa nas fontes lidas, mas também não achei sinal de demanda com número, e a Espanha tem alerta gratuito do EUIPO como substituto. Cada país exige uma fonte de dados nova (Boletim, Gaceta, BOPI) que não se confirmou como disponível em formato legível por máquina.

## Painel rápido

2 compram, 18 não (10%, é teto, não previsão). Só compram os dois com marca de maior faturamento (P005, P017). Objeções mais repetidas: preço acima de ferramentas grátis ou de R$ 8 a R$ 30 (7); desconfiança por golpes com o nome do INPI (4); e-mail vazio toda semana (muitos); o aviso não resolve porque a oposição exige advogado e R$ 360 (3); o despachante "já deveria vigiar" (4). O que viraria um não: plano grátis com aviso, preço de R$ 10 a R$ 15, ou cobrança só em mês com alerta.

## Riscos para as próximas etapas

Se a ideia seguir (decisão do board), o `/market` precisa responder primeiro: quem compra a R$ 39 quando existe o plano grátis do Radar INPI; quantos alertas relevantes uma marca recebe por ano; e como o contador chega sem ser concorrente.
