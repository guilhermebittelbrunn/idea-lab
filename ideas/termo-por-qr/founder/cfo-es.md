## Nota do CFO (Espanha, expansão 1)

Unidade: cliente pagante num mês ("a day" = por mês). Preço médio de 60% no Estúdio (€ 19) e 40% no Solo (€ 12),
€ 16,20 ou US$ 17,56, sem o IVA de 21%, que vai por cima. Cada cliente-mês deixa US$ 16,88 (96%); o equilíbrio é
de 3 clientes, e o ano 1 dá US$ 2.120 com o ritmo mais lento que o do Brasil, porque a Espanha ainda não tem
canal com fonte. Um contador deve conferir o IVA e o registro como vendedor estrangeiro antes de abrir o mercado.

# Unit economics: Termo por QR, Espanha (expansão 1). Valores em US$; câmbio PTAX de 04/12/2026, € 1 = US$ 1,0842

Every number below comes from the input file. Nothing is looked up or guessed.

## One client-month

| line | per client-month |
| --- | ---: |
| Price | $17.56 |
| Stripe, cartão padrão do EEE: 1,5% + € 0,25 sobre € 16,20 (€ 0,49) | -$0.54 |
| Stripe Billing: 0,7% sobre € 16,20 (€ 0,11) | -$0.12 |
| Firebase Blaze em região da UE: Firestore e Storage (estimativa) | -$0.02 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$16.88** (96%) |

## The margin that matters

Fixed costs: $40 a month (Vercel Pro (o mesmo time do Brasil) $20, Resend Pro $20).

- **Break-even: 3 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (100 a day): **94%** of every sale, after every cost.

## Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $12 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $18 | -$23 | -$35 |
| 2 | 2 | $35 | -$6 | -$41 |
| 3 | 4 | $70 | $28 | -$14 |
| 4 | 6 | $105 | $61 | $47 |
| 5 | 8 | $140 | $95 | $143 |
| 6 | 10 | $176 | $129 | $271 |
| 7 | 13 | $228 | $179 | $451 |
| 8 | 16 | $281 | $230 | $681 |
| 9 | 19 | $334 | $281 | $962 |
| 10 | 22 | $386 | $331 | $1,293 |
| 11 | 25 | $439 | $382 | $1,675 |
| 12 | 28 | $492 | $433 | $2,108 |

- **Year 1 operating profit: $2,120** on $2,704 of revenue.
- After the $12 startup spend: $2,108.
- Startup money earned back: month 4.
- Cash you need before it pays for itself: **$41**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 94% | 3 | $2,120 |
| Price -10% | 93% | 3 | $1,849 |
| Volume -20% | 93% | 3 | $1,600 |
| Unit costs +15% | 93% | 3 | $2,104 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
