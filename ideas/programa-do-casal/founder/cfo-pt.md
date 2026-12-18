# Unit economics: Programa do Casal (versão para noivos), Portugal, compra única por casal a € 39 (€ 1 = R$ 6,15 e US$ 1 = R$ 5,77 em 2026-12-16); custo fixo já contado no Brasil

## Nota do CFO (Portugal, € 39 por casal)

O custo fixo é zero aqui porque a mesma infra já está na conta do Brasil (`cfo.md`). Cada casal deixa US$ 33,52
(€ 31,45) depois da Stripe (cartão internacional numa conta brasileira, mais conversão estimada), imposto e reembolso
estimados: 81% do preço. O MB Way não entra: a Stripe só o oferece a empresas na Europa, nos EUA e em alguns outros
países, e o Brasil não está na lista ([Stripe](https://docs.stripe.com/payments/mb-way/accept-a-payment?payment-ui=checkout),
consulta em 2026-12-18). O ritmo de Portugal é um quinto do Brasil, na proporção dos compradores do painel e do
volume de casamentos.


Every number below comes from the input file. Nothing is looked up or guessed.

## One casal

| line | per casal |
| --- | ---: |
| Price | $41.57 |
| Stripe Brasil, cartão internacional: 3,99% + 2% + R$ 0,39 | -$2.56 |
| Conversão de euro para real na Stripe (estimativa de 2%) | -$0.83 |
| Simples Nacional, faixa inicial (estimativa de 6% da receita) | -$2.49 |
| E-mails do programa: cerca de 170 por casal no Resend Pro | -$0.07 |
| Firebase Blaze por casal (estimativa) | -$0.02 |
| Reembolso pelo direito de livre resolução de 14 dias (estimativa: 5% das vendas) | -$2.08 |
| **Contribution** (what each casal leaves to pay the fixed costs) | **$33.52** (81%) |

## The margin that matters

Fixed costs: $0 a month (Infra já paga pelo Brasil $0).

- **Break-even: 0 casals a day.** Below that you lose money every month.
- **Profit margin at your plan** (0 a day): **81%** of every sale, after every cost.

## Year 1, month by month

| month | casals a day | revenue | profit | cumulative (after $0 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $25 | $20 | $20 |
| 2 | 0 | $37 | $30 | $50 |
| 3 | 0 | $62 | $50 | $101 |
| 4 | 0 | $75 | $60 | $161 |
| 5 | 0 | $100 | $80 | $241 |
| 6 | 0 | $125 | $101 | $342 |
| 7 | 0 | $150 | $121 | $463 |
| 8 | 0 | $175 | $141 | $603 |
| 9 | 0 | $200 | $161 | $764 |
| 10 | 0 | $224 | $181 | $945 |
| 11 | 0 | $249 | $201 | $1,146 |
| 12 | 0 | $249 | $201 | $1,348 |

- **Year 1 operating profit: $1,348** on $1,671 of revenue.
- After the $0 startup spend: $1,348.
- Startup money earned back: month 1.
- Cash you need before it pays for itself: **$0**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 81% | 0 | $1,348 |
| Price -10% | 78% | 0 | $1,180 |
| Volume -20% | 81% | 0 | $1,078 |
| Unit costs +15% | 78% | 0 | $1,299 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
