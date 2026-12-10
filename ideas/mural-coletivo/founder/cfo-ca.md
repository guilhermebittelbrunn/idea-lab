# Unit economics: Mural Coletivo (nome de trabalho), lançamento no Canadá: mural avulso C$ 9,99, pacote de 5 C$ 34,99 e plano de equipe C$ 209 por ano, convertidos a 1,43 CAD por US$

Every number below comes from the input file. Nothing is looked up or guessed.

## One venda (mix: 75% mural avulso C$ 9,99 = US$ 6,99; 20% pacote C$ 34,99 = US$ 24,47; 5% plano de equipe C$ 209 = US$ 146,15)

| line | per venda (mix: 75% mural avulso C$ 9,99 = US$ 6,99; 20% pacote C$ 34,99 = US$ 24,47; 5% plano de equipe C$ 209 = US$ 146,15) |
| --- | ---: |
| Price | $17.44 |
| Stripe, cartão no Canadá (2,9% + C$ 0,30 ponderado pelo mix, em US$) | -$0.72 |
| Armazenamento de fotos e envio de e-mails por venda (estimativa) | -$0.05 |
| **Contribution** (what each venda (mix: 75% mural avulso C$ 9,99 = US$ 6,99; 20% pacote C$ 34,99 = US$ 24,47; 5% plano de equipe C$ 209 = US$ 146,15) leaves to pay the fixed costs) | **$16.67** (96%) |

## The margin that matters

Fixed costs: $42 a month (Vercel Pro $20, Resend Pro (o grátis trava em 100 e-mails por dia) $20, Firebase Blaze, Storage acima de 5 GB (estimativa) $1, Domínio .com, rateado por mês (estimativa) $1).

- **Break-even: 1 venda (mix: 75% mural avulso C$ 9,99 = US$ 6,99; 20% pacote C$ 34,99 = US$ 24,47; 5% plano de equipe C$ 209 = US$ 146,15)s a day.** Below that you lose money every month.
- **Profit margin at your plan** (0 a day): **69%** of every sale, after every cost.

## Year 1, month by month

| month | venda (mix: 75% mural avulso C$ 9,99 = US$ 6,99; 20% pacote C$ 34,99 = US$ 24,47; 5% plano de equipe C$ 209 = US$ 146,15)s a day | revenue | profit | cumulative (after $12 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $16 | -$27 | -$39 |
| 2 | 0 | $26 | -$17 | -$56 |
| 3 | 0 | $37 | -$7 | -$63 |
| 4 | 0 | $52 | $8 | -$55 |
| 5 | 0 | $63 | $18 | -$37 |
| 6 | 0 | $78 | $33 | -$4 |
| 7 | 0 | $94 | $48 | $44 |
| 8 | 0 | $105 | $58 | $102 |
| 9 | 0 | $115 | $68 | $170 |
| 10 | 0 | $131 | $83 | $253 |
| 11 | 0 | $146 | $98 | $351 |
| 12 | 0 | $157 | $108 | $459 |

- **Year 1 operating profit: $471** on $1,020 of revenue.
- After the $12 startup spend: $459.
- Startup money earned back: month 7.
- Cash you need before it pays for itself: **$63**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 69% | 1 | $471 |
| Price -10% | 65% | 1 | $369 |
| Volume -20% | 62% | 1 | $276 |
| Unit costs +15% | 68% | 1 | $464 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
