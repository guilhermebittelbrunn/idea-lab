# Unit economics: Recepção por QR — Brasil (lançamento 2), assinatura de R$ 149 por sede e mês, em dólar a R$ 5,71

## Nota do CFO

Unidade: uma sede paga por um mês (`days_per_month` 1; "a day" no relatório é "sedes pagantes no mês"). Preço R$ 149 (US$ 26,09 a R$ 5,71). Cada sede deixa US$ 24,30 (93%); equilíbrio em 2 sedes; ano 1 de US$ 1.525 de lucro operacional sobre US$ 2.165 de receita, com rampa até 15 sedes no mês 12. Os custos fixos entram inteiros aqui e no `cfo.md`, então a soma dos dois países conta a infra duas vezes; é uma conta conservadora.


Every number below comes from the input file. Nothing is looked up or guessed.

## One sede-mês

| line | per sede-mês |
| --- | ---: |
| Price | $26.09 |
| Stripe, cartão nacional (3,99% + R$ 0,39) | -$1.11 |
| Stripe Billing (0,7% do valor cobrado) | -$0.18 |
| Resend, ~440 e-mails por sede e mês a US$ 0,90 por mil | -$0.40 |
| Firebase Blaze, leituras, gravações e assinaturas guardadas (estimativa) | -$0.10 |
| **Contribution** (what each sede-mês leaves to pay the fixed costs) | **$24.30** (93%) |

## The margin that matters

Fixed costs: $41 a month (Vercel Pro $20, Resend Pro (50 mil e-mails) $20, Domínio .com (US$ 12 por ano) $1).

- **Break-even: 2 sede-mêss a day.** Below that you lose money every month.
- **Profit margin at your plan** (25 a day): **87%** of every sale, after every cost.

## Year 1, month by month

| month | sede-mêss a day | revenue | profit | cumulative (after $412 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $26 | -$17 | -$429 |
| 2 | 1 | $26 | -$17 | -$445 |
| 3 | 2 | $52 | $8 | -$438 |
| 4 | 3 | $78 | $32 | -$406 |
| 5 | 4 | $104 | $56 | -$350 |
| 6 | 6 | $157 | $105 | -$245 |
| 7 | 7 | $183 | $129 | -$116 |
| 8 | 9 | $235 | $178 | $62 |
| 9 | 10 | $261 | $202 | $264 |
| 10 | 12 | $313 | $251 | $514 |
| 11 | 13 | $339 | $275 | $789 |
| 12 | 15 | $391 | $324 | $1,113 |

- **Year 1 operating profit: $1,525** on $2,165 of revenue.
- After the $412 startup spend: $1,113.
- Startup money earned back: month 8.
- Cash you need before it pays for itself: **$445**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 87% | 2 | $1,525 |
| Price -10% | 85% | 2 | $1,308 |
| Volume -20% | 85% | 2 | $1,122 |
| Unit costs +15% | 86% | 2 | $1,503 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
