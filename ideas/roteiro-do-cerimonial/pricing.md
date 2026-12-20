---
etapa: monetize
veredito: continue
data: 2026-12-20
resumo: "Aprovada: assinatura mensal de R$ 79 no Brasil (US$ 13,69) e MXN 290 no México (US$ 14,59), pausável e com 1 evento grátis. Cada mês pago deixa US$ 11,87 (87%) e o equilíbrio vem com 2 clientes. Falta escolher o modelo de cobrança."
---

# Monetização: Roteiro do Cerimonial

> **Etapa:** Monetização (`/monetize`) · **Resultado:** Aprovada · 2026-12-20
>
> Aprovada: assinatura mensal de R$ 79 no Brasil (US$ 13,69) e MXN 290 no México (US$ 14,59), pausável e com 1 evento
> grátis. Cada mês pago deixa US$ 11,87 (87%) e o equilíbrio vem com 2 clientes. Falta escolher o modelo de cobrança.
>
> **Próximo passo:** quem acompanha o board escolhe o modelo de cobrança. Com a resposta, a Monetização fecha os planos,
> e o SEO calcula o custo máximo de aquisição sobre US$ 11,87 por mês pago.

Câmbio: US$ 1 = R$ 5,77 em 2026-12-16
([Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)) e
US$ 1 = MXN 19,8735, FIX do Banxico de 2026-12-14
([Banxico](https://www.banxico.org.mx/apps/dao-web/4/52/Fix48.html?fecha=14-12-2026)). O rascunho usava R$ 5,008 e o
`market.md` convertia MXN 290 a cerca de US$ 15,80; os dois câmbios ficaram velhos. As consultas na web são de
2026-12-20.

## Modelo de cobrança

**Recomendado: assinatura mensal da cerimonialista, pausável pelo portal da Stripe, com plano grátis de 1 evento.**

Por que este modelo:

- É o único dos quatro com preço testado no painel. R$ 79 e MXN 290 ficam dentro da faixa aceita nos dois países e
  abaixo da mediana de "caro, mas ainda compraria" (R$ 90 e MXN 350).
- Dá US$ 109,53 por cliente no Brasil e US$ 116,74 no México no primeiro ano, o que mantém Potencial de receita em 4
  (de US$ 30 a US$ 200).
- O core já entrega quase tudo: Checkout de assinatura, portal do cliente e pausa no portal, que a Stripe lançou em
  2026-10-28 ([Stripe](https://docs.stripe.com/customer-management/pause-subscriptions)). Falta meio dia, já contado na Triagem: o core trata
  `paused` como assinatura viva e libera o painel inteiro. Na pausa, a conta fica só leitura e os links dos fornecedores
  continuam abertos.
- Cobrar por evento rende um pouco mais no papel, mas nenhuma compradora do painel respondeu a esse preço, e o core
  deixa de fora créditos e cotas (1,5 dia a construir).

A escolha está em aberto: é a pergunta desta etapa.

## Modelos comparados

Receita do primeiro ano por cliente. A assinatura conta 8 meses pagos, como na Triagem: a cliente entra ao longo do
ano e pausa nos meses sem evento. O "por evento" conta 15 casamentos novos no primeiro ano para quem faz cerca de 20,
porque os que já estão abertos ficam na planilha.

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| **Assinatura mensal pausável, R$ 79 ou MXN 290, até 10 eventos** (recomendado) | a cerimonialista | Brasil: R$ 632 (US$ 109,53). México: MXN 2.320 (US$ 116,74), R$ 674 | Assessoria VIP, US$ 10,99 a US$ 26,99 por mês; Aisle Planner, US$ 54,99 a US$ 74,99 por mês ([App Store](https://apps.apple.com/us/app/id1486018283), [Aisle Planner](https://www.aisleplanner.com/pricing)) |
| Por evento, R$ 49 ou MXN 180 por casamento | a cerimonialista, que pode repassar ao casal | Brasil: R$ 735 (US$ 127,38). México: MXN 2.700 (US$ 135,86), R$ 784 | planning.wedding Premium, US$ 29 por projeto e US$ 9 a partir do terceiro ([planning.wedding](https://planning.wedding/pricing)) |
| Anual pago de uma vez, R$ 790 ou MXN 2.900 | a cerimonialista | Brasil: R$ 790 (US$ 136,92). México: MXN 2.900 (US$ 145,92), R$ 842 | nenhum concorrente com plano anual achado nas páginas lidas |
| Licença de equipe, R$ 149 ou MXN 550 por mês, até 5 pessoas | a dona da assessoria | Brasil: R$ 1.192 (US$ 206,59). México: MXN 4.400 (US$ 221,40), R$ 1.277 | Aisle Planner cobra mais pelo plano com mais projetos; DeskWedding, US$ 29 a US$ 59 por mês ([Capterra](https://www.capterra.com/p/10034835/DeskWedding)) |

O anual rende mais por cliente, mas pede R$ 790 de uma vez a quem o painel diz que tem renda irregular, e briga com a
pausa, que é a resposta à objeção da mensalidade. A licença de equipe dá a maior receita, mas só 15 das 100 compradoras
são equipes (7% de compra), e o MVP não liga organizações. Ela vai para a Expansão. O "por evento" acompanha como a
cerimonialista ganha (ela cobra por casamento), e talvez convença as 15 céticas com mensalidade, que compraram 0%. Mas
não há preço do painel para ele, e quem tem 3 a 8 eventos abertos pagaria vários de uma vez na entrada.

## Planos

Com o modelo recomendado:

| Plano | O que inclui | Para quem |
| --- | --- | --- |
| Grátis | 1 evento ativo com tudo: checklist, fornecedores e parcelas, cronograma, link por fornecedor e aviso pelo WhatsApp. O link mostra "feito com" no rodapé | quem quer testar num casamento real, e a iniciante com poucos eventos |
| Profissional (R$ 79 ou MXN 290 por mês) | Até 10 eventos ativos, a lista de parcelas a vencer de todos os eventos, modelos de checklist e cronograma e pausa de até 3 meses pelo portal, com a conta só leitura e os links abertos | a cerimonialista estabelecida, com 3 a 8 eventos abertos |

A oferta completa, com a objeção que cada item responde, está em [`founder/offer.md`](founder/offer.md).

## Preço por mercado

| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Brasil | BRL | R$ 79 por mês | US$ 13,69 | Assessoria VIP, US$ 10,99 a US$ 26,99 por mês, só iPhone e iPad; planning.wedding grátis | Cartão nacional pela Stripe; Pix Automático só por convite | Lançamento (principal) |
| México | MXN | MXN 290 por mês | US$ 14,59 | planning.wedding grátis em espanhol; nenhuma ferramenta paga para planner com preço publicado (`market.md`) | Só cartão: a Stripe não cobra OXXO em assinatura | Lançamento (segundo) |
| Portugal | EUR | € 15 por mês (a testar) | cerca de US$ 16 | planning.wedding; sem preço de concorrente achado | Cartão; MB Way não conferido para conta brasileira | Expansão, 1º |
| Espanha, Colômbia, Argentina e Chile | moeda local | a definir com painel próprio | — | planning.wedding, Wedinest sem preço publicado | Cartão | Expansão, 2º |

Os preços diferem porque os painéis diferem. No Brasil, a faixa aceita vai de R$ 29 a R$ 110; no México, de MXN 99 a
MXN 350. R$ 79 convertido daria MXN 270; MXN 290 fica mais perto do ponto em que o painel mexicano começa a achar caro.
Portugal não teve painel, e o € 15 é só ponto de partida para o teste.

## Faixa de preço

Van Westendorp sobre o painel completo, separado por país
([`founder/pricing-curve-br.md`](founder/pricing-curve-br.md) e [`founder/pricing-curve-mx.md`](founder/pricing-curve-mx.md)):

| Ponto | Brasil (50 respostas, R$) | México (50 respostas, MXN) |
| --- | --- | --- |
| Barato demais abaixo de | 29 | 99 |
| Menor resistência | 29 | 99 |
| Indiferença | 50 | 190 |
| Caro demais acima de | 110 | 350 |
| Mediana de "começa a ficar caro" | 90 | 350 |
| Mediana de "não compraria" | 149 | 500 |

**Preço escolhido: R$ 79 e MXN 290.** Os dois ficam entre o ponto de indiferença e o limite da faixa, abaixo de onde a
mediana começa a achar caro. O ponto de menor resistência (R$ 29) daria US$ 5,03 por mês e cerca de US$ 40 no ano, e
Potencial de receita cairia para 3; a nota da Triagem, que está no corte, reprovaria. No México, MXN 350 já é o limite
da faixa.

**O que testar com gente real:** duas páginas de preço no Brasil, R$ 79 e R$ 89, medindo quantas cerimonialistas que
terminam o evento grátis assinam. R$ 89 sobe a contribuição em cerca de US$ 1,50 por mês e ainda fica abaixo da mediana
de "caro" (R$ 90). No México, MXN 290 contra MXN 250.

As três objeções de preço que a página precisa responder, nas palavras do painel:

- "Pagar R$ 79 por mês por capacidade de 10 eventos ativos é pagar por uma coisa que eu não uso." (P004)
- "No veo por qué pagar 290 al mes en un mes sin bodas." (P060)
- "Pagar cada mes también me da miedo cuando el ingreso es irregular." (P074)

O painel simula compradoras com um modelo de linguagem: a faixa escolhe o que testar e não prova o preço. Preço não é
a barreira principal: 76 das 96 que não comprariam passaram por hábito.

## Unit economics

Do [`founder/cfo.md`](founder/cfo.md) (Brasil) e do [`founder/cfo-mx.md`](founder/cfo-mx.md) (México), saídos do
`unit_economics.py`. A fonte de cada número está em [`founder/cfo-sources.md`](founder/cfo-sources.md). A unidade é um
mês pago por uma cliente.

| | Brasil, R$ 79 | México, MXN 290 |
| --- | --- | --- |
| Preço | US$ 13,69 | US$ 14,59 |
| Custo por mês pago (Stripe, Stripe Billing, imposto estimado, reembolso estimado, Firebase) | US$ 1,82 | US$ 2,52 |
| Contribuição por mês pago | US$ 11,87 (87%) | US$ 12,07 (83%) |
| Custo fixo por mês | US$ 21 | já contado no Brasil |
| Ponto de equilíbrio | 2 clientes pagando no mês | sem custo fixo próprio |
| Margem de lucro no 12º mês | 78%, com 18 clientes pagando | 83%, com 9 clientes pagando |
| Ano 1 | receita de US$ 1.301 (R$ 7.507), lucro de US$ 873 (R$ 5.037); US$ 858 depois do investimento inicial | receita de US$ 671 (R$ 3.872), lucro de US$ 555 (R$ 3.202) |
| Caixa antes de se pagar | US$ 46 (R$ 265), de volta no 5º mês | nenhum |

O que mais mexe no resultado é o preço: com 10% a menos, o lucro do Brasil no ano 1 cai para US$ 743. Com 20% menos
clientes, fica em US$ 647; com custo 15% maior, em US$ 847. O ritmo de clientes (de 0 no 1º mês a 18 no 12º, no
Brasil) é estimativa, porque o painel só dá teto. A margem por venda é positiva com toda a infra paga por este app, que
é o que a checagem da Decisão pede. O ano 1 é pequeno em dinheiro: a ideia depende de passar de algumas dezenas de
clientes, e isso só o teste com fornecedores reais diz.

## Custos da infra

Nenhum app do portfólio está no ar (todos os `ideas/*/outcome.md` têm `lancamento: null`), então o custo fixo é todo
desta ideia.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês | [Vercel, plano Pro](https://vercel.com/docs/plans/pro-plan) |
| Resend | US$ 0: o grátis dá 3.000 e-mails por mês, e o MVP não tem lembrete agendado (cerca de 10 e-mails por cliente no mês) | [Resend](https://resend.com/blog/new-free-tier) |
| Firebase | plano Spark, sem upload; cerca de US$ 0,02 por cliente no mês, estimado | estimativa, `founder/cfo-sources.md` |
| Stripe, Brasil | 3,99% + R$ 0,39 por cartão nacional; Pix a 1,19%, Pix Automático só por convite | [Stripe Brasil](https://stripe.com/br/payments/pricing), [Studio Ninja](https://help.studioninja.co/en/articles/10269673-stripe-fees-in-different-countries) |
| Stripe, México | cartão internacional numa conta brasileira: +2%, mais conversão estimada em 2%; OXXO não serve para assinatura | [Studio Ninja](https://help.studioninja.co/en/articles/10269673-stripe-fees-in-different-countries), [Stripe OXXO](https://docs.stripe.com/payments/oxxo?locale=es-419) |
| Stripe Billing | 0,7% do valor das assinaturas | [Stripe Billing](https://stripe.com/billing/pricing) |
| Domínio | cerca de US$ 15 por ano | estimativa |

## Expansão

Fora do MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Plano Equipe, R$ 149 ou MXN 550 por mês, até 5 pessoas e eventos sem limite | assessorias com 2 a 5 pessoas | 15 equipes no painel, com 7% de compra; Aisle Planner e DeskWedding cobram mais pelos planos maiores. O core já tem organizações |
| Mais de 10 eventos ativos | cerimonialista com muitos casamentos | 2 compradoras da Triagem estouravam o limite (`triage.md`) |
| Lembretes de parcela por e-mail ou WhatsApp | quem paga o Profissional | as compradoras que compram citam "parcela vencida sem ver" como gatilho (`market.md`); exige tarefa agendada (2 a 3 dias) |
| Perfil pago do fornecedor (DJ, buffet, fotógrafo) que recebe os links | fornecedores de evento | planning.wedding cobra US$ 19 por mês pelo perfil profissional ([planning.wedding](https://planning.wedding/pricing)); nenhum fornecedor do painel |
| Portugal e o resto do espanhol | cerimonialistas fora do lançamento | mesmo produto, sem tradução nova em Portugal; preço por país a conferir |

## Perguntas em aberto

- **Modelo de cobrança** (pergunta no board): assinatura mensal pausável (recomendado), por evento, anual pago de uma
  vez ou licença de equipe.
- **Importação de planilha e "visto por"** (1,5 e 0,5 dia): a conta da Triagem dá 8,5 dias, já com a pausa. A
  importação, que responde à segunda objeção do painel (cerca de 35), leva a 10 dias e mantém a nota 4 de Tamanho. Com o
  "visto por" junto, são 10,5 dias e a nota cai para 3, o que reprova a ideia, que está no corte. Só cabe um dos dois; as
  Telas escolhem. A recomendação desta etapa é a importação, que pesa mais no painel.
- Para a Decisão: se a conta da Stripe no Brasil terá Pix Automático, e a faixa do Simples Nacional, com a receita do
  México, conferida com um contador.
