---
etapa: monetize
veredito: continue
data: 2026-12-22
resumo: "Aprovada: R$ 49 por mês (US$ 8,49), com 30 dias grátis, ou R$ 490 por ano. Cada corretor deixa US$ 7,37 por mês e 6 pagantes cobrem a infra. O primeiro ano rende US$ 93 no mensal. A nota segue 25 de 35 (mínimo 25), sem folga."
---

# Monetização: Datas dos Clientes

> **Etapa:** Monetização (`/monetize`) · **Resultado:** Aprovada · 2026-12-22
>
> Aprovada: R$ 49 por mês (US$ 8,49), com 30 dias grátis, ou R$ 490 por ano. Cada corretor deixa US$ 7,37 por mês e 6 pagantes cobrem a infra. O primeiro ano rende US$ 93 no mensal. A nota segue 25 de 35 (mínimo 25), sem folga.
>
> **Próximo passo:** o `/seo` calcula o custo máximo para conquistar um cliente com estes números: US$ 7,37 por mês no mensal e US$ 6,18 no anual.

## Modelo de cobrança

**Escolhido no board em 2026-12-22:** assinatura de R$ 49 por mês, com 30 dias grátis, e a opção de pagar o ano à vista por R$ 490 (dois meses de desconto). Quem paga é o corretor, no cartão pela Stripe.

O teste pede o cartão no checkout, e a primeira cobrança sai no dia 31. A versão anterior deste arquivo dizia "sem cartão", mas o core não cobre isso (`core/docs/PAYMENTS.md`). Pedir o cartão pode afastar parte de quem quer só experimentar; o painel não foi perguntado sobre isso.

Por que essa e não outra:

- A renovação cai o ano inteiro, então o aviso sai toda semana. Quem para de pagar deixa de ter o aviso e o registro, e isso combina com cobrança recorrente.
- 26 dos 50 compradores do painel do Brasil pedem teste grátis antes de pagar. O core já tem teste por plano (`trial_period_days`, `core/docs/PAYMENTS.md`).
- Baixar o preço não muda muito a compra: só 8 dos 48 que não comprariam citam preço; 31 citam hábito (planilha e WhatsApp à mão). Os dois que comprariam acharam R$ 49 barato perto do risco de responder por uma renovação esquecida.
- O plano anual troca doze taxas de cartão por uma e segura o corretor que cancelaria em janeiro. O painel não foi perguntado sobre ele; é hipótese a medir. O teste grátis fica só no mensal: quem quer experimentar começa por ele.

## Modelos comparados

Receita por cliente no primeiro ano sem descontar cancelamento. No modelo escolhido, o mês grátis deixa 11 cobranças no ano. Câmbio R$ 5,77 por US$ 1 ([Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642), 2026-12-16). Mercado de lançamento: só o Brasil (`market.md`).

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| **Assinatura mensal, R$ 49** (escolhido, com teste de 30 dias) | Corretor autônomo | US$ 93 (R$ 539); sem o mês grátis, US$ 102 (R$ 588) | Agendor Pro R$ 59 por usuário; Segfy R$ 187 por mês ([Agendor](https://agendor.com.br/planos-precos); [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros), 2026-12-20) |
| **Assinatura anual à vista, R$ 490** (escolhida, como opção) | Corretor autônomo | US$ 85 (R$ 490) | SeguroLink cobra R$ 105,76 por mês com contrato de 12 meses (idem) |
| Assinatura mensal mais barata, R$ 39, sem teste | Corretor autônomo | US$ 81 (R$ 468) | Mediana de "começa a ficar caro" do painel rápido: R$ 39 (`triage.md`) |
| Pacote por apólice, R$ 1 por apólice por ano | Corretor autônomo | US$ 52 (R$ 300, carteira de 300 apólices) | eCardWidget, US$ 30 por mês com 200 cartões ([eCardWidget](https://ecardwidget.com/?p=242888), 2026-12-20) |
| Licença por equipe, R$ 119 por mês até 3 usuários | Corretora pequena | US$ 247 (R$ 1.428) | Agger ONE, R$ 198 por licença por mês (Hackceleration, 2026-12-20) |

A licença por equipe rende mais por conta, mas o público do lançamento é o autônomo, e organizações no core somam trabalho ao MVP. Vai para a Expansão. O pacote por apólice cobra menos de quem tem carteira pequena e precisa de uns 11 corretores para pagar a infra, contra 6 no mensal. Fica descartado.

**Potencial de receita:** o primeiro ano rende US$ 93 no mensal com teste e US$ 85 no anual, e a nota segue 4 (acima de US$ 80, até US$ 200). A triagem usou US$ 102, sem contar o mês grátis. A régua não desconta cancelamento, mas a folga é pequena: com 20% de cancelamento, o mensal cai para US$ 75. O total continua em 25 de 35, que é o mínimo; se o `/decide` baixar este critério para 3, a ideia reprova com 24.

## Planos

Um plano no lançamento, com duas formas de pagar, fechado com a resposta do board. Os planos saem das objeções do painel (`market.md`).

| Plano | O que inclui | Para quem |
| --- | --- | --- |
| Teste grátis, 30 dias | Tudo do Essencial mensal, com a planilha do próprio corretor; pede o cartão e cobra a partir do dia 31, se não houver cancelamento | Quem pede para ver funcionar antes (26 de 50 no painel) |
| Essencial, R$ 49 por mês | Até 500 apólices e 1 usuário; avisos por e-mail 60, 30 e 7 dias antes; lista do dia com botão do WhatsApp e mensagem pronta; registro de cada aviso (data, hora, abertura do link), exportável; aviso de aniversário; importar planilha de novo e cadastrar apólice avulsa; descadastro e exclusão a pedido (LGPD) | Corretor autônomo sem sistema de gestão, com 100 a 500 apólices |
| Essencial anual, R$ 490 por ano | O mesmo, com dois meses de desconto (R$ 40,83 por mês) | Quem já decidiu e quer pagar uma vez |

O que o texto de venda não promete: que o registro "serve de prova" ou "protege de multa". Sem parecer de advogado ou entidade, a frase é "registro de cada aviso enviado" (`triage.md`, área regulada).

## Preço por mercado

| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Brasil | BRL | R$ 49 por mês; R$ 490 por ano | US$ 8,49; US$ 84,92 | Agendor Pro R$ 59; SeguroLink R$ 105,76; Segfy R$ 187 | Cartão pela Stripe (3,99% + R$ 0,39). Boleto (R$ 3,45) e Pix (1,19%) servem ao anual; Pix aparece como "invite only" para empresa no Brasil ([Stripe](https://stripe.com/br/pricing), 2026-12-20; `core/docs/PAYMENTS.md`) | Lançamento |
| Espanha | EUR | € 9 por mês | US$ 9,80 (a 1,09) | CRMs genéricos de € 35 a € 99 (Zoho Bigin, HubSpot, Clientify); programas de cartera sem preço público (`market.md`) | Cartão e SEPA Debit pela Stripe (`core/docs/PAYMENTS.md`) | Expansão, só se o Brasil provar venda |
| Portugal | EUR | Não definido | n/d | Não pesquisado | Cartão; MB Way não confirmado | Expansão, 2ª |

O preço da Espanha vem do painel de lá: faixa aceita de € 3 a € 15, ponto em que tantos acham barato quanto caro em € 6 (`founder/pricing-curve-es.md`). € 9 fica no meio da faixa, e um preço único convertido (R$ 49 dá € 8,50) cairia perto, mas por acaso. O CFO não rodou para a Espanha porque ela não é mercado de lançamento.

## Faixa de preço

Do painel de 50 corretores do Brasil (`founder/pricing-curve-br.md`): faixa aceita de R$ 15,03 a R$ 59,10, ponto em que tantos acham barato quanto caro em R$ 28,93. Medianas: barato R$ 19, começa a ficar caro R$ 49, caro demais R$ 79. Do painel rápido da triagem: começa a ficar caro em R$ 39 e caro demais em R$ 69,50.

Concorrentes: os sistemas de gestão vão de R$ 105,76 a R$ 198 por mês; o Agendor Pro, que manda e-mail com modelo, custa R$ 59 por usuário.

**Preço escolhido: R$ 49.** Fica dentro da faixa aceita, abaixo do Agendor Pro e a menos da metade do sistema de gestão mais barato. O conselho (Offers) pediu testar R$ 79 a R$ 99; o painel põe o "caro demais" em R$ 59, então R$ 79 fica como teste depois de os primeiros pagantes confirmarem valor. R$ 29, perto do ponto de equilíbrio da curva, reduz o lucro do ano 1 a cerca de US$ 150 e não ataca o motivo principal do "não", que é o hábito.

## Unit economics

Do `founder/cfo.md`, em dólar, mercado Brasil, preço R$ 49 (US$ 8,49):

- **Por corretor por mês:** sobram US$ 7,37 (87%) depois de Stripe (US$ 0,47), Simples Nacional estimado em 6% (US$ 0,51), excedente do Resend (US$ 0,09) e Firebase (US$ 0,05).
- **Ponto de equilíbrio:** 6 corretores pagantes cobrem os US$ 40 fixos por mês.
- **Ano 1:** rampa de 0 a 30 pagantes em 12 meses, receita de US$ 1.367 (R$ 7.888), lucro operacional de US$ 707 (R$ 4.079). Precisa de US$ 91 de caixa e se paga no mês 7.
- **E se:** preço 10% menor, lucro de US$ 570; volume 20% menor, US$ 469; custos 15% maiores, US$ 680. Nenhum cenário fica no prejuízo.
- **A R$ 39 (US$ 6,76):** sobram US$ 5,64 por mês, equilíbrio em 8 pagantes, lucro no ano 1 de US$ 428.

A margem não é o risco. O risco é a rampa: 30 pagantes em 12 meses, com 4% de compra no painel, pedem uns 750 corretores alcançados por um canal que ainda não foi testado.

**Plano anual** (`founder/cfo-anual.md`): R$ 490 equivalem a US$ 7,08 por mês e deixam US$ 6,18, também 87%. Se todos os clientes escolhessem o anual, o equilíbrio seria em 7 pagantes e o lucro do ano 1, US$ 515 (R$ 2.972), com a receita distribuída mês a mês. No caixa, o ano inteiro entra na contratação.

A rampa conta só quem já paga, por isso o mês 1 fica em zero durante o teste grátis.

## Custos da infra

Nenhum app do portfólio está no ar (todos os `ideas/*/outcome.md` com `lancamento: null`), então o custo fixo é todo desta ideia.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês, exigido para uso comercial e para o Cron do aviso agendado | [Vercel](https://vercel.com/pricing), 2026-12-20 |
| Resend Pro | US$ 20 por mês com 50 mil e-mails; o grátis (3 mil por mês, 100 por dia) aguenta uns 25 corretores | [Resend](https://resend.com/pricing), 2026-12-20 |
| Stripe, cartão nacional | 3,99% + R$ 0,39 por cobrança | [Stripe Brasil](https://stripe.com/br/pricing), 2026-12-20 |
| Stripe Billing | 0,7% do volume de assinaturas | [Stripe Brasil](https://stripe.com/br/pricing), 2026-12-20 |
| Stripe, Pix e Boleto | 1,19% por Pix; R$ 3,45 por boleto | [Stripe Brasil](https://stripe.com/br/pricing), 2026-12-20 |
| Firebase Blaze | Perto de zero: Firestore e o logo do corretor no Storage; estimativa de US$ 0,05 por corretor por mês | `.claude/core-stack.md` |
| Imposto | Simples Nacional, estimativa de 6% da receita; conferir com contador | estimativa |
| WhatsApp por API | Fora do MVP: US$ 0,0625 por mensagem de marketing no Brasil | [Wati](https://www.wati.io/pt-br/blog/precos-da-plataforma-do-whatsapp-business/), 2026-12-20 |

Fontes detalhadas em `founder/cfo-sources.md`.

## Expansão

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Aviso direto pelo WhatsApp do segurado, como adicional pago por crédito | Corretor que já assina | 20 de 50 no painel pedem o aviso pelo WhatsApp sem clicar; pacotes de WhatsApp custam a partir de R$ 305 por mês ([RD Station](https://www.rdstation.com/marketing/mensagem-de-whatsapp/), 2026-12-20). Custo de US$ 0,0625 por mensagem, que o crédito precisa cobrir |
| Plano Corretora, até 3 usuários | Corretora pequena com prepostos | Agger cobra R$ 198 por licença; a Resolução CNSP 493/2026 permite até dez prepostos por corretor pessoa física (`triage.md`) |
| Importar direto do sistema de gestão | Corretor que já usa Segfy, Agger ou outro | 25 de 50 reclamam de subir a planilha de novo; o segmento com sistema não compra hoje (0 de 12) |
| Espanha, € 9 por mês | Corredor de seguros | Só se o Brasil provar venda: 0 de 50 compraram no painel de lá (`market.md`) |

## Perguntas em aberto

Nenhuma para quem acompanha o board. O modelo de cobrança foi respondido em 2026-12-22.

- Para o `/decide`: a nota está no mínimo, e o Potencial de receita passa por US$ 13 no mensal e US$ 5 no anual.
- Para o `/decide`: a rampa de 30 pagantes em 12 meses não tem canal testado; o painel dá 4% de compra.
- Para o `/decide`: um parecer curto sobre o valor do registro de aviso continua sendo o que mais moveria a compra.
- Antes de cobrar: enquadramento e imposto com um contador.
