# Unit economics: Guia do Hóspede (nome de trabalho), Brasil, plano Anfitrião (até 3 imóveis) a R$ 39 por mês, em US$ com R$ 5,00 por dólar

Every number below comes from the input file. Nothing is looked up or guessed.

## Nota do CFO

Leitura: a unidade é o cliente-mês (`days_per_month: 1`), então onde a tabela diz "a day" leia "clientes pagantes no
mês". Valores em dólar, com R$ 5,00 por dólar (Suno, cotação de 2026-10-07; o dossiê usava R$ 5,30 sem fonte).

- **Margem:** cada cliente do plano Anfitrião (R$ 39, US$ 7,80) deixa US$ 7,36 por mês (94%) depois da Stripe e do
  Firebase. Com 40 clientes no mês 12, a margem é de 88%.
- **Equilíbrio:** 3 clientes pagantes cobrem a infra fixa de US$ 21 por mês. Se todos ficassem no plano Essencial
  (R$ 19, US$ 3,80), seriam 7 (`--price 3.80`).
- **A linha que mais pesa:** a rampa de clientes. Com 20% menos clientes, o lucro do ano cai de US$ 1.389 para
  US$ 1.061; com preço 10% menor, para US$ 1.215. A infra quase não mexe no resultado (custos +15%: US$ 1.375).
- **Caixa:** US$ 18 antes de se pagar, no mês 3. O custo real é o tempo de construção, que não entra aqui.
- **Três jeitos de melhorar:** (1) mais clientes no plano Anfitrião que no Essencial: cada troca soma US$ 3,80 por
  mês; (2) plano anual com dois meses de desconto, que corta 11 tarifas fixas da Stripe por cliente (R$ 4,29 por
  ano) e segura o cliente; (3) plano Gestor, em que um cliente vale US$ 19,80 por mês com o mesmo custo de infra.
- **Condições do conselho:** as de dinheiro não se aplicam (nenhum voto pediu margem); as três condições do
  `board.md` são de prova (porteiro aceitar, lista de espera com preço, hóspede que não preenche) e continuam abertas.
- A rampa (2 clientes no mês 1, 40 no mês 12) é estimativa: o painel teve 4% de compra, só no grupo de 2 ou 3
  imóveis, e o canal é grupo de anfitriões e rodapé, sem anúncio. Um contador deve conferir impostos (Simples
  Nacional) antes de cobrar; a conta aqui é antes de imposto.

## One client-month

| line | per client-month |
| --- | ---: |
| Price | $7.80 |
| Stripe, cartão nacional: 3,99% + R$ 0,39 sobre R$ 39 (R$ 1,95) | -$0.39 |
| Firebase Blaze: Firestore e Storage por cliente, estimativa (documento só quando o prédio exige, apagado depois da estadia) | -$0.05 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$7.36** (94%) |

## The margin that matters

Fixed costs: $21 a month (Vercel Pro (uso comercial) $20, Domínio .com, US$ 12 por ano rateado (estimativa) $1, Resend, plano grátis (3.000 e-mails por mês, 100 por dia) $0).

- **Break-even: 3 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (40 a day): **88%** of every sale, after every cost.

## Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $12 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 2 | $16 | -$6 | -$18 |
| 2 | 4 | $31 | $8 | -$10 |
| 3 | 6 | $47 | $23 | $13 |
| 4 | 9 | $70 | $45 | $59 |
| 5 | 12 | $94 | $67 | $126 |
| 6 | 15 | $117 | $89 | $215 |
| 7 | 19 | $148 | $119 | $334 |
| 8 | 23 | $179 | $148 | $482 |
| 9 | 27 | $211 | $178 | $660 |
| 10 | 31 | $242 | $207 | $867 |
| 11 | 35 | $273 | $237 | $1,104 |
| 12 | 40 | $312 | $273 | $1,377 |

- **Year 1 operating profit: $1,389** on $1,739 of revenue.
- After the $12 startup spend: $1,377.
- Startup money earned back: month 3.
- Cash you need before it pays for itself: **$18**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 88% | 3 | $1,389 |
| Price -10% | 86% | 4 | $1,215 |
| Volume -20% | 86% | 3 | $1,061 |
| Unit costs +15% | 87% | 3 | $1,375 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
