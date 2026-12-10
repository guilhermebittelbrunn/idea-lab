---
etapa: monetize
veredito: continue
data: 2026-12-10
resumo: Aprovada. Presente de R$ 219 (US$ 38,56) pago uma vez, depois da 3ª resposta do pai; cada venda deixa US$ 31,38 (81%) e a infra de US$ 42/mês se paga com 1,34 vendas no mês. Falta escolher o modelo de cobrança.
---

# Monetização: Livro de Memórias

> **Etapa:** Monetização (`/monetize`) · **Resultado:** Aprovada · 2026-12-10
>
> Aprovada. Presente de R$ 219 (US$ 38,56) pago uma vez, depois da 3ª resposta do pai; cada venda deixa US$ 31,38 (81%) e a infra de US$ 42/mês se paga com 1,34 vendas no mês. Falta escolher o modelo de cobrança.
>
> **Próximo passo:** pergunta no board sobre o modelo de cobrança (recomendado: pagamento único anual depois da 3ª resposta). Com a resposta, esta etapa fecha os planos e o `/seo` usa o preço e a margem para o custo máximo por cliente.

O trabalho é sobre a versão vigente da ideia, a variante `teste-3-respostas`: o comprador cadastra o contador sem pagar, as três primeiras perguntas são grátis, a cobrança abre depois da terceira resposta, e o reembolso é proporcional até a semana 12. O lançamento é só no Brasil (`market.md`).

## Modelo de cobrança

**Recomendado: pagamento único de R$ 219 por um ano de perguntas, cobrado depois da terceira resposta**, pelo Stripe Checkout em modo de pagamento avulso, com cartão (e Pix, se a Stripe liberar a conta). A escolha final é a pergunta desta etapa no board.

Os números que sustentam a recomendação:

- É o único modelo que entrega a receita inteira do ano no momento da compra. Na mensal e na trimestral, cada mês em que o pai para de responder é um cancelamento, e 79 dos 100 compradores do painel completo dizem que esse é o medo principal (`market.md`).
- O comprador é quem dá um presente. Presente se paga uma vez; nos dois painéis, só 8 de 100 pedem pagamento mensal e 5 pedem trimestral para mudar de ideia (contagem por palavra-chave em `founder/panel/answers` e `founder/panel-es/answers`).
- O teste das três respostas já tira o risco que a mensalidade tiraria: o comprador vê o pai responder antes de pagar.
- O Pix da Stripe só aceita pagamento único em reais, e está "invite only" para empresa no Brasil ([Stripe, Pix](https://stripe.com/payment-method/pix), 2026-12-10). Se ele vier, cabe no modelo único e não na assinatura.

## Modelos comparados

Receita do 1º ano por cliente pagante no Brasil, ao câmbio de R$ 5,68 por dólar ([Brasil 61](https://brasil61.com/n/dolar-fecha-em-queda-de-0-43-e-e-cotado-a-r-5-68-bras2617580.amp), 2026-12-07).

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| **Anual único depois da 3ª resposta (recomendado)** | O filho ou neto, uma vez, como presente | R$ 219 = **US$ 38,56**, garantido na compra (menos a reserva de reembolso) | Storyworth cobra US$ 99 por ano, de uma vez, com um livro incluído; MyStories, US$ 99 por ano; Weera, R$ 399,90 por ano (`market.md`) |
| Assinatura mensal de R$ 24,90 depois da 3ª resposta | O filho, todo mês, até cancelar | De R$ 149 (US$ 26,30, se paga 6 meses) a R$ 298,80 (US$ 52,60, se paga 12). Sem dado de permanência; cada parada do pai vira cancelamento. Taxa da Stripe de R$ 1,38 em cada cobrança, 5,5% do valor | Nenhum concorrente da categoria cobra por mês; Weera dá 7 dias grátis e cobra por ano |
| Pacote trimestral de R$ 69 (13 perguntas), renovável | O filho, a cada 3 meses | De R$ 172,50 (US$ 30,40, com 2,5 pacotes) a R$ 276 (US$ 48,60, com 4). Mesmo risco da mensal, em degraus maiores | Nenhum concorrente; 5 de 100 compradores pedem |
| Anual com livro impresso, R$ 449 | O filho, uma vez | R$ 449 = US$ 79, mas a impressão custa cerca de R$ 180 e o frete ainda sem preço; a contribuição fica perto da do anual único, com envio e extravio para atender | Lulu, livro de fotos de 100 páginas a R$ 180 ([Shopify Brasil](https://www.shopify.com/br/blog/impressao-de-livros-sob-demanda), 2026-12-10); a variante `livro-impresso` tirou 21 na triagem pela operação |

**O que isso faz com o Potencial de receita:** o melhor modelo com evidência continua entre US$ 30 e US$ 80 no primeiro ano, então a nota fica em 3. A mensal só passaria disso com 12 meses pagos, que nenhum dado sustenta. O livro impresso soma receita, mas a triagem já mostrou que ele derruba a Operação.

## Planos

Plano único no MVP, a partir da oferta (`founder-offer`) que responde às objeções do painel:

| Plano | O que inclui | Para quem |
| --- | --- | --- |
| Teste (grátis) | Cadastro do contador, as 3 primeiras perguntas, as 3 histórias enviadas aos leitores | Quem quer ver se o pai responde antes de pagar |
| Livro de um ano, R$ 219 | 52 perguntas (as 3 do teste contam), troca da pergunta da semana ou pergunta própria, leitores convidados por link, lembrete quando o pai não responde, PDF do livro a qualquer momento, apagar uma resposta ou tudo, reembolso proporcional até a semana 12, cartão-presente para entregar a data | O filho ou neto que dá o presente (persona Carla, `market.md`) |

Cada item da oferta responde a uma objeção contada no `market.md`: o teste e o reembolso respondem a "o pai não vai responder" (79 de 100); o PDF a qualquer momento responde a "o serviço fecha" (21 de 100); apagar tudo responde à desconfiança com a empresa (9 de 100). Ficam sem resposta no MVP a impressão (27 de 100) e o áudio (25 de 100); os dois estão em Expansão.

## Preço por mercado

| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Brasil | BRL | R$ 219 | US$ 38,56 | MyStories US$ 99 (R$ 562); Weera R$ 399,90; livro de perguntas R$ 49,90 a 89,90 | Cartão (3,99% + R$ 0,39); Pix (1,19%) se a Stripe convidar; Boleto (R$ 3,45) como opção | Lançamento |
| Espanha | EUR | € 37 | cerca de US$ 40,20 (R$ 228) | Storyworth US$ 59 a 199 em dólar; livro "Abuelo, ¿me cuentas tu historia?" € 15,90 | Cartão (1,5% + € 0,25); Bizum a conferir na expansão | Expansão 1 |
| México | MXN | sem preço | sem preço | concorrente local não pesquisado | Cartão; OXXO pede conta com sede no México | Expansão 2 |
| Portugal | EUR | € 35 | cerca de US$ 38 (R$ 216) | livro "Avós, contem-me como foi" € 17,75 | Cartão e MB Way | Expansão 3 |

O euro em dólar é aproximado: cruza a referência do BCE de R$ 6,1748 por euro, de 2026-11-09 ([Rankia](https://www.rankia.pt/trading/forex/euro-para-real-hoje/)), com o dólar de 2026-12-07. O preço de cada expansão é ponto de partida; a etapa que abrir o mercado refaz a conta com o painel e o câmbio do dia.

## Faixa de preço

- **Brasil:** o painel completo (50 compradores, `founder/pricing-curve.md`) aceita de R$ 62 a R$ 321, com o ponto de indiferença em R$ 151 e a mediana de "caro" em R$ 250. O script escreve "$", mas as respostas do painel brasileiro estão em reais. R$ 219 fica dentro da faixa, entre o ponto de indiferença e o "caro", e abaixo de todo concorrente de serviço (o MyStories sai a R$ 562 e o Weera a R$ 399,90). Abaixo de R$ 151 o preço encosta no livro de papel e a receita cai para a nota 2.
- **Espanha:** o painel espanhol (`founder/pricing-curve-es.md`, respostas em euros) aceita de € 15 a € 65, com indiferença em € 35 e "caro" a partir de € 49. € 37 fica logo acima da indiferença, no meio da faixa de teste de € 35 a 39 do `market.md`.

## Unit economics

Do `founder/cfo.md`, mercado do Brasil, em dólar:

- **Margem por venda:** US$ 38,56 de preço, menos US$ 1,61 da Stripe, US$ 3,26 de reserva de reembolso e US$ 2,31 de imposto estimado = **US$ 31,38 de contribuição (81%)**, ou R$ 178.
- **Ponto de equilíbrio:** US$ 42 de infra por mês ÷ US$ 31,38 = **1,34 presentes por mês**. O script arredonda para "1 por dia"; a conta por mês é a que vale.
- **Ano 1:** 88 presentes pagos na rampa, US$ 3.413 de receita (R$ 19.386) e **US$ 2.273 de lucro operacional** (R$ 12.911). Com metade das vendas, o lucro cai para US$ 885 e continua positivo. Com preço 10% menor, US$ 1.932.
- **Caixa:** US$ 15 do domínio. O cartão repassa em 30 dias.

A margem é positiva já contando a Vercel Pro, o que atende ao item de margem da checagem da Decisão. O que esses números não medem é a taxa de pais que respondem três vezes: ela define a rampa, e só um piloto com famílias reais a mostra.

## Custos da infra

Até agora nenhum app do portfólio está no ar (todos os `outcome.md` têm `lancamento: null`), então o custo fixo inteiro fica com esta ideia.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês (exigida para uso comercial e para o Vercel Cron do envio semanal) | [Vercel](https://vercel.com/docs/plans/pro-plan), 2026-12-10 |
| Resend Pro | US$ 20 por mês, 50.000 e-mails; o grátis para em 100 por dia, que o envio semanal estoura com uns 20 clientes | [Resend](https://resend.com/pricing), 2026-12-10 |
| Firebase Blaze | cerca de US$ 2 por mês (estimativa; foto anexada à resposta) | [`core-stack.md`](../../.claude/core-stack.md) |
| Stripe, cartão no Brasil | 3,99% + R$ 0,39 por venda (US$ 1,61 em R$ 219) | [Stripe Brasil](https://stripe.com/br/payments/pricing), 2026-12-10, conferido com [Tecnoblog](https://tecnoblog.net/comunidade/t/stripe-chegou-no-brasil-uma-mudanca-no-mercado-ou-mais-do-mesmo/13148) |
| Stripe, Pix | 1,19% por venda (US$ 0,46), só por convite | [Stripe, Pix](https://stripe.com/payment-method/pix), 2026-12-10 |
| Stripe, cartão na Espanha | 1,5% + € 0,25 por venda | [Stripe Espanha](https://stripe.com/en-es/payments/pricing), 2026-12-10 |
| Domínio | cerca de US$ 15 no primeiro ano (estimativa; nada registrado aqui) | estimativa |

O detalhe de cada fonte e de cada estimativa está em `founder/cfo-sources.md`.

## Expansão

Nada disso entra no MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Livro impresso como extra pago (cerca de R$ 249 sobre o anual) | O comprador que quer um objeto para dar | 22 de 50 brasileiros do painel citam impressão; o MyStories e o Storyworth incluem o livro no preço; impressão a cerca de R$ 180 na Lulu. Falta o frete e uma gráfica brasileira com API |
| Resposta por áudio com transcrição | O pai que só manda áudio | 31 de 100 compradores pedem para mudar de ideia (`market.md`). É mais forte como recurso do produto do que como extra pago; a Decisão pesa a entrada no MVP |
| Renovação por mais 52 perguntas | Família que terminou o primeiro ano | Storyworth e MyStories vendem por ano e renovam; não há dado de quantos renovam. Hipótese |
| Segundo contador (avó e avô) com desconto | Quem tem os dois vivos | Nenhuma menção nos painéis. Hipótese sem evidência |

## Perguntas em aberto

- **Para o board:** qual modelo de cobrança. Recomendado: anual único depois da 3ª resposta.
- **Para o piloto (fora deste repositório):** quantos pais respondem três vezes e quantos compradores pedem reembolso. São os dois números que mudam a rampa e a reserva.
- **Para a Graduação:** pedir o Pix à Stripe assim que a conta do produto existir.
