# Variantes: Racha Casa

Pesquisa de 2026-12-08. Notas na mesma régua da política, seção 1.

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | rateio e Pix grátis; plano de R$ 6,90 com histórico, exportação e lembrete | 24/35 | não |
| cobranca-fechada | o que soma e como cobra | plano de R$ 8,90 que fecha a cobrança: link por morador, marcar quem pagou, aviso por wa.me, recibo | 23/35 | não |
| locador-quartos | quem paga | quem aluga quartos ou kitnets e rateia luz e água entre inquilinos paga por imóvel | 20/35 | não |
| casal-anual | quem paga e como cobra | só casais, assinatura anual de R$ 59,90 | 21/35 | não |
| portugal | onde vende | Portugal, em pt-PT, sem Pix | 17/35 | não |

## cobranca-fechada
Muda o que o plano pago vende. O painel da ideia original (0 de 20 compram) pediu duas coisas: saber quem já pagou e ter o lembrete de cobrança. Confirmar o Pix sozinho exige um PSP, fora do core ([`core-stack.md`](../../.claude/core-stack.md)), então a variante entrega a marcação manual e o aviso por mensagem de WhatsApp pronta. O Nubank recomenda centralizar a cobrança numa pessoa ([blog Nubank](https://blog.nubank.com.br/morar-junto/), consulta em 2026-12-08), e é ela quem pagaria.

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 4 | Igual à original: Splitwise com 7,5 mil classificações na [App Store BR](https://apps.apple.com/br/app/splitwise/id458023433); matérias do [Canaltech](https://canaltech.com.br/apps/4-apps-para-dividir-contas-de-casa-que-voce-precisa-conhecer/) e do [Correio Braziliense](https://www.correiobraziliense.com.br/aqui/?p=14846). Sem volume de busca. |
| Disposição a pagar | 3 | Splitwise Pro e Settle Up (R$ 24,90 por mês) cobram. Substituto grátis: Tricount, planilha, WhatsApp. O que o plano faz a mais: monta o aviso de cobrança com o Pix preenchido e guarda quem pagou, trabalho que o organizador deixa de fazer. Mas o painel da original (12 de 20 por hábito) e o fato de o lembrete ser o que eles queriam no grátis seguram em 3. |
| Aquisição barata | 4 | Link enviado ao grupo da casa, igual à original. Sem prova de que o morador vira organizador. |
| Tamanho do MVP | 3 | 10 dias da original, mais marcar pago (0,5), mensagem wa.me (0,5) e página de recibo (1) = 12 dias, nota 3. |
| Encaixe no portfólio | 4 | Stack do core em pt-br e no Brasil, sem app do portfólio no mercado. |
| Potencial de receita | 2 | R$ 8,90 vezes 12 = R$ 106,80 por ano. Os "caro demais" do painel ficaram entre R$ 8 e R$ 15, mediana R$ 9, então não dá para subir o preço com evidência. Sem expansão comprovada. |
| Operação enxuta | 3 | Cobrança pela Stripe, suporte por e-mail. O passo manual (marcar "pago") fica com o cliente, e a política conta isso contra. |
| **Total** | **23/35** | |

O conselho rodou só para esta variante: 3 FUND IF, média 3,7 ([`founder/variant-cobranca-fechada/board.md`](founder/variant-cobranca-fechada/board.md)). Passaria se o painel mostrasse compra com o plano de cobrança e se o preço aguentasse mais de R$ 15 por mês, o que nada disso sustenta hoje.

## locador-quartos
Quem aluga quartos ou kitnets tem vários contratos e cobranças por mês. Um guia de investimento em kitnet diz que múltiplas unidades significam múltiplas cobranças e reajustes e recomenda um sistema desde o início ([Gera Contratos](https://geracontratos.com.br/recursos/investir-kitnet-alugar-guia), consulta em 2026-12-08). Existem ferramentas de gestão de imóveis (Casita, Rentger), mas não achei preço em nenhuma.

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | O guia acima e a regra de rateio por quarto no [contrato de república](https://geracontratos.com.br/contrato-aluguel-quarto); sem volume de busca. |
| Disposição a pagar | 2 | Existem ferramentas de gestão, mas sem preço lido, e o locador já tem planilha. Não consegui mostrar o que o produto faz que a gestão de imóveis completa não faz. |
| Aquisição barata | 2 | Nenhum canal nomeado e alcançável achado; seria venda direta a locadores. |
| Tamanho do MVP | 3 | Mais que a original: contratos, unidades, reajuste, cerca de 13 dias. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, Brasil. |
| Potencial de receita | 3 | Hipótese: R$ 19,90 por imóvel por mês (referência: a Cumbuca cobrava R$ 19,90 por grupo em 2022, [Showmetech](https://www.showmetech.com.br/?p=466320)), 1 imóvel já dá R$ 238,80 por ano. Sem evidência de preço do segmento. |
| Operação enxuta | 3 | Suporte a locadores, que mexem com contrato e disputa com inquilino. |
| **Total** | **20/35** | |

## casal-anual
Só casais, assinatura anual de R$ 59,90. O painel tem 4 casais e nenhum compra; dois dizem que o grátis basta. A Cumbuca, que cobrava R$ 19,90 por grupo, teria encerrado a divisão de despesas em 2025 (fonte única, [Showmetech](https://www.showmetech.com.br/?p=466320), não confirmada).

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Blogs de [Serasa](https://www.serasa.com.br/score/blog/como-dividir-as-contas-do-casal/) e [PagBank](https://blog.pagbank.com.br/como-dividir-as-contas-do-casal) sobre dividir contas do casal; sem volume. |
| Disposição a pagar | 2 | O app mais próximo que cobrava saiu da divisão de despesas; o grátis (Tricount) serve a dois. |
| Aquisição barata | 2 | Duas pessoas por grupo: o link não chega a ninguém novo. Sem canal nomeado. |
| Tamanho do MVP | 4 | Sem convite por link nem exceção por morador, cerca de 6 dias. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, Brasil. |
| Potencial de receita | 2 | R$ 59,90 por ano. |
| Operação enxuta | 4 | Autoatendimento. |
| **Total** | **21/35** | |

## portugal
O Pix é o diferencial; sem ele, a versão para Portugal compete com o MB Way "Dividir Conta" (grátis, sem acerto de saldos) e com o Tricount, que a App Store anuncia como 100% grátis e para colegas de casa ([4gnews](https://4gnews.pt/milhoes-usam-esta-app-gratis-nas-ferias-pode-poupar-te-dezenas-de-euros/), [Tricount](https://apps.apple.com/br/app/tricount-dividir-contas/id349866256), consultas em 2026-12-08). O core só tem pt-br, en e es; pt-PT e um acerto por MB Way ficam fora do core.

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Imprensa portuguesa lista apps de divisão de despesas; sem volume. |
| Disposição a pagar | 2 | Tudo o que resolve é grátis; só o Splitwise Pro cobra. |
| Aquisição barata | 2 | Nenhum canal nomeado. |
| Tamanho do MVP | 2 | Idioma fora do core, contornável, mais o acerto por MB Way. |
| Encaixe no portfólio | 2 | Idioma e mercado novos. |
| Potencial de receita | 2 | Preço em euros, mesma faixa baixa. |
| Operação enxuta | 4 | Autoatendimento. |
| **Total** | **17/35** | |

## Escolha
Nenhuma passou. A original fez 24 e a melhor variante, `cobranca-fechada`, 23. A de pior nota, `portugal`, perde o Pix, que é o único diferencial. As quatro esbarram no mesmo ponto: o substituto grátis (Tricount, planilha, WhatsApp) cobre o rateio, e o que o painel disse que o faria pagar (confirmar o Pix sozinho, lembrete no grátis) ou cai no gate de "fora do core" ou tira o motivo de cobrar.
