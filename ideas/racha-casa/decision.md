---
etapa: decide
veredito: kill
nota: 23
data: 2026-12-14
motivo: 23/35 abaixo do corte de 25; Disposição a pagar e Potencial de receita ficam em 2 (0 de 100 compras no painel, Tricount grátis, US$ 20,92 por casa no ano 1). O eixo que poderia salvar é "onde vende"/"como cobra", com prova de pagamento real.
resumo: Reprovada: nota 23 de 35 (mínimo 25). A conta fecha (margem de US$ 1,59 por casa), mas 0 de 100 compradores simulados pagam. A lapidação pedida não achou versão acima de 23.
---

# Decisão: Racha Casa

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada: nota 23 de 35 (mínimo 25) · 2026-12-14
>
> Reprovada: nota 23 de 35 (mínimo 25). A conta fecha (margem de US$ 1,59 por casa), mas 0 de 100 compradores simulados pagam. A lapidação pedida não achou versão acima de 23.
>
> **Próximo passo:** descartar a ideia (recomendado) ou seguir mesmo assim para a Graduação.

## Resultado

**Reprovada: nota 23 de 35 (mínimo 25).** A ideia termina as etapas com 23 de 35, abaixo do corte de 25, porque ninguém mostrou que paga por um rateio que o Tricount, a planilha e o WhatsApp já fazem de graça.

A triagem já tinha dado `kill` com 24, e o card seguiu porque foi arrastado. Nenhuma etapa depois trouxe evidência que subisse um critério: o painel completo repetiu o 0 de 20 da triagem com 0 de 100, o preço subiu para R$ 9,90 sem prova de compra, e o MVP cresceu de 10 para 14 dias.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | Nada. O `/market` achou o tamanho do aluguel no Brasil (79,3 milhões de domicílios, alugados com alta de mais de 50% desde 2016, [IBGE](https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/46449-domicilios-alugados-cresceram-mais-de-50-desde-2016.html?lang=pt-BR), consulta em 2026-12-08), mas não o nicho de quem divide casa com não parentes, e o `/seo` não achou volume de busca com fonte. Os sinais continuam os da triagem: 7,5 mil classificações do Splitwise na App Store BR e guias de Mercado Pago, Nubank e QuintoAndar. |
| Disposição a pagar | 2 | 2 | O painel completo deu 0 de 100 compras ([`market.md`](market.md)), e 82 citam o grátis ou o Tricount. Pelo teste do substituto grátis, o plano Casa vende "marcar quem pagou" e o lembrete, mas a marcação é manual e o lembrete é a mesma mensagem de WhatsApp que o organizador já manda; o que 56 respostas pediam (confirmação automática do Pix) exige PSP, fora do core. Continua no máximo 2. |
| Aquisição barata | 4 | 4 | O `/seo` manteve: link da casa como loop dentro da casa e cauda longa em pt-br ("como dividir contas de república"), com Mercado Pago, QuintoAndar e Nubank na primeira página. CAC máximo de US$ 4,75 (R$ 27) por casa pagante ([`seo.md`](seo.md)). Não sobe para 5 porque não há prova de que o morador vira organizador de outra casa. |
| Tamanho do MVP | 4 | 3 | As Telas somaram 14 dias pela [`core-stack.md`](../../.claude/core-stack.md), contra 10 na triagem, porque o plano Casa trouxe marcar pago, lembrete, e-mail e CSV ([`screens-review.md`](screens-review.md)). Cabe nas 3 semanas, mas passa de 1 semana com folga. |
| Encaixe no portfólio | 4 | 4 | Stack do core em pt-br, en e es, cobrança pela Stripe no Brasil, sem app do portfólio no ar: a nota máxima possível hoje (política, seção 1). O Pix pela Stripe é só por convite, mas o plano usa cartão. |
| Potencial de receita | 2 | 2 | Plano Casa a R$ 9,90 por mês no Brasil, o melhor mercado com demanda e canal com fonte: US$ 20,92 (R$ 118,80) por casa no primeiro ano, abaixo de US$ 30 ([`pricing.md`](pricing.md)). A seção "Expansão" não tem evidência de compra: o anual e os grupos de viagem competem com o grátis. Nos EUA, a US$ 3,99, seriam US$ 47,88 por casa (nota 3), mas lá não há diferencial nem canal com fonte. |
| Operação enxuta | 4 | 4 | Pelo fluxo do `kickoff.json`: autoatendimento, cobrança pela Stripe, lembrete disparado pelo próprio organizador e nada a produzir. Com 100 casas, cerca de 2 horas por semana de suporte por e-mail (chave Pix errada, rateio contestado). Não é 5 porque a baixa do Pix é manual, ainda que do lado do cliente. |
| **Total** | **24** | **23/35** | Corte: 25. Nenhum critério com 1. |

## Checagem da Decisão

- [x] founder-plan: Not yet (não é "Incomplete"). A margem e o ano 1 passam; a taxa de compra do painel falha: 0 de 100, contra 25% ([`founder/business-plan.md`](founder/business-plan.md)).
- [x] Margem por venda: US$ 1,59 (R$ 9,05) por casa pagante no mês, 91%, com a Vercel Pro de US$ 20 no custo fixo.
- [ ] Nota: 23/35, abaixo do corte de 25.
- [ ] "Sim" de quem decide: aprovação da coluna Decisão.

## Números

Do [`founder/cfo.md`](founder/cfo.md), mercado Brasil, câmbio de R$ 5,68 por dólar em 7 de dezembro de 2026 ([`founder/cfo-sources.md`](founder/cfo-sources.md)):

| Número | Dólar | Reais |
| --- | ---: | ---: |
| Margem por casa pagante no mês | US$ 1,59 (91%) | R$ 9,05 |
| Ponto de equilíbrio | 13 casas por mês | 13 casas por mês |
| Custo fixo mensal | US$ 21 | R$ 117 |
| Ano 1, lucro operacional | US$ 54 | R$ 307 |
| Ano 1, com 20% menos casas | prejuízo de US$ 6 | prejuízo de R$ 35 |
| Caixa até se pagar | US$ 65 | R$ 371 |
| CAC máximo por casa pagante ([`seo.md`](seo.md)) | US$ 4,75 | R$ 27 |

A rampa do ano 1 (1 casa no mês 1, 32 no mês 12) é estimativa: o painel não teve comprador. A tarifa da Stripe saiu de páginas de terceiros e não foi conferida na conta.

## Mercados

Do [`market.md`](market.md) e do [`pricing.md`](pricing.md). Só o Brasil tem preço testado contra o painel; os outros são hipótese.

| Ordem | Mercado | Preço do plano Casa | Receita por casa no ano 1 |
| --- | --- | --- | ---: |
| Lançamento | Brasil (pt-br) | R$ 9,90 por mês | US$ 20,92 (R$ 118,80) |
| Expansão 1 | Espanha (es) | 2,99 € por mês | US$ 39 (R$ 222) |
| Expansão 2 | México (es) | MX$ 49 por mês | US$ 29,79 (R$ 169) |
| Expansão 3 | EUA (en) | US$ 3,99 por mês | US$ 47,88 (R$ 272) |
| Expansão 4 | Reino Unido (en) | sem preço: Monzo e Revolut dividem as contas da casa de graça | n/d |
| Expansão 5 | Portugal (pt-PT, fora do core) | 2,99 € por mês | US$ 39 (R$ 222) |

O Brasil é o lançamento porque é o único mercado onde o app gera o código de pagamento sozinho. Fora dele o produto só rateia, contra o Tricount e o banco.

## Riscos

1. **Ninguém pagar.** 0 de 100 no painel, com o grátis citado em 82 respostas. O que fazer: uma pré-venda real com o plano Casa a R$ 9,90 em grupos de república, antes de qualquer código. Quando: antes de qualquer nova rodada desta ideia.
2. **O diferencial é fácil de copiar.** O Pix copia e cola é um padrão público, e o DivideAe já faz isso para corridas; o Splitwise ou o Tricount podem ligar a função num release. O que fazer: só voltar com algo que se acumule com o uso (histórico da casa, confirmação do Pix por um PSP). Quando: na próxima rodada, como condição de entrada.
3. **A receita por casa é baixa demais para o câmbio.** US$ 1,74 por mês contra um custo fixo em dólar: a alta do dólar de R$ 5,01 para R$ 5,68 cortou um terço do lucro do ano 1. O que fazer: dividir a Vercel Pro com outro app do portfólio ou vender fora do Brasil em dólar ou euro. Quando: só depois de uma venda real no Brasil.

## Se graduar

Só vale se quem decide escolher "Seguir mesmo assim". Repositório sugerido: `racha-casa`. O `/kickoff --specs` do fork recebe o `kickoff.json` (domínio, telas, marca e cobrança), os documentos gerados (`PRODUCT.md`, `DOMAIN.md`, `SCREENS.md`, `DESIGN-PROMPT.md`), as 8 telas em `screens/` e o `founder/` com o plano e os números. A primeira spec deveria ser a landing com pré-venda, antes do MVP.

## Expansão

Os itens da seção "Expansão" do [`pricing.md`](pricing.md) que seguem de pé, em ordem:

1. Plano Casa em euros e dólares (Espanha, México, EUA), cada mercado com o próprio teste de preço numa landing antes de abrir.
2. Plano anual da casa, ao lado do mensal, para casas que já pagaram alguns meses.
3. Plano para quem aluga quartos e rateia luz e água entre inquilinos (variante `locador-quartos`, 20 de 35, sem preço achado).

Os grupos de viagem e eventos saíram da lista: o Tricount faz isso de graça, e não há sinal de que alguém pague.

## Lapidação pedida (2026-12-14)

A resposta à pergunta da Decisão pediu para lapidar a ideia e ver se as mudanças no motor subiam a nota. O detalhe está em [`refine.md`](refine.md).

- **Mudanças no motor:** mudaram o processo (lapidação, versão combinada, de onde vêm as ideias, palavras do board), não a régua do scorecard. A mesma versão dá os mesmos 23 de 35. Pela regra nova da seção 12 da política, que pede Disposição a pagar e Potencial de receita a partir de 3, o Racha Casa nem seria proposto pela descoberta.
- **Versões testadas:** locador por quarto nos EUA (21 de 35: o Avail e o TurboTenant dão cobrança de aluguel de graça), pacote de contas no Reino Unido (17 de 35: exige revender energia e internet, fora do core) e plano Casa em dólar e euro (23 de 35: a receita sobe, mas o diferencial do Pix some e o Tricount continua grátis).
- **Resultado:** nenhuma passou do corte, e a rodada subiu 0 ponto. A nota continua 23 de 35, e o `idea.md` não muda.

## Regra dos 90 dias

Se a ideia graduar e lançar, a data-limite é 90 dias depois do lançamento: sem nenhuma casa pagante até lá, o app congela ou sai do ar, e o motivo vira uma regra nova na política.

## O que salvaria a ideia numa rodada nova

O eixo "onde vende" junto com "como cobra": cobrar em dólar ou euro, onde o Splitwise vende o Pro a US$ 4,99 ou 2,99 €, levaria o Potencial de receita a 3. Só que lá o diferencial do Pix não existe, então a rodada precisa vir com outro diferencial e com uma venda real, não com painel simulado. No Brasil, o eixo "o que soma" salvaria se a confirmação automática do Pix coubesse no core.
