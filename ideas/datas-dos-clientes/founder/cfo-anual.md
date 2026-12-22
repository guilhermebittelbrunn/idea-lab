# Unit economics: Datas dos Clientes (nome de trabalho): plano anual à vista, Brasil, R$ 490 por ano, visto por mês (R$ 40,83, US$ 7,08 a R$ 5,77)

Every number below comes from the input file. Nothing is looked up or guessed.

## One client-month

| line | per client-month |
| --- | ---: |
| Price | $7.08 |
| Stripe, cartão nacional 3,99% + R$ 0,39 sobre R$ 490, dividido por 12 | -$0.29 |
| Stripe Billing 0,7% do volume de assinaturas | -$0.05 |
| Imposto Simples Nacional, estimativa de 6% da receita | -$0.42 |
| Resend, ~100 e-mails por corretor por mês acima da franquia (US$ 0,90 por mil) | -$0.09 |
| Firebase Blaze (Firestore e logo no Storage), estimativa | -$0.05 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$6.18** (87%) |

## The margin that matters

Fixed costs: $40 a month (Vercel Pro (uso comercial e Cron) $20, Resend Pro (50 mil e-mails, sem limite diário) $20).

- **Break-even: 7 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **68%** of every sale, after every cost.

## Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $15 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$40 | -$55 |
| 2 | 2 | $14 | -$28 | -$83 |
| 3 | 4 | $28 | -$15 | -$98 |
| 4 | 6 | $42 | -$3 | -$101 |
| 5 | 8 | $57 | $9 | -$91 |
| 6 | 11 | $78 | $28 | -$63 |
| 7 | 14 | $99 | $47 | -$17 |
| 8 | 17 | $120 | $65 | $48 |
| 9 | 20 | $142 | $84 | $132 |
| 10 | 23 | $163 | $102 | $234 |
| 11 | 26 | $184 | $121 | $355 |
| 12 | 30 | $212 | $145 | $500 |

- **Year 1 operating profit: $515** on $1,140 of revenue.
- After the $15 startup spend: $500.
- Startup money earned back: month 8.
- Cash you need before it pays for itself: **$101**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 68% | 7 | $515 |
| Price -10% | 65% | 8 | $401 |
| Volume -20% | 64% | 7 | $316 |
| Unit costs +15% | 67% | 7 | $493 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
