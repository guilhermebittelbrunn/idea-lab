# Unit economics: Documentos da Qualidade — Brasil (expansão 1), assinatura de R$ 149 por empresa e mês, em dólar a R$ 5,71

## Nota do CFO

Unidade: uma empresa paga por um mês; onde o relatório diz "a day" leia "empresas pagantes no mês". O Brasil é o primeiro mercado de expansão, então a rampa é mais lenta que a da Espanha (1 a 10 empresas).

- **Margem:** US$ 17,95 por empresa (69%), com comissão de 25% (US$ 6,52) em todas.
- **Ponto de equilíbrio:** 3 empresas.
- **Ano 1:** US$ 406 de lucro operacional sobre US$ 1.304 de receita; o gasto inicial de US$ 412 não volta no ano. Se o Brasil entra depois da Espanha, a revisão jurídica e o domínio já estão pagos, e o ano fica positivo.
- **Preço:** R$ 149 e não os R$ 223 do rascunho, porque R$ 223 fica acima do ponto em que o painel brasileiro diz "caro demais" (R$ 180, `pricing-curve-br.md`).


Every number below comes from the input file. Nothing is looked up or guessed.

## One empresa-mês

| line | per empresa-mês |
| --- | ---: |
| Price | $26.09 |
| Comissão de 25% ao consultor que indicou (conservador: toda empresa indicada) | -$6.52 |
| Stripe, cartão nacional (3,99% + R$ 0,39) | -$1.11 |
| Stripe Billing (0,7% do valor cobrado) | -$0.18 |
| Resend, ~200 e-mails por empresa e mês a US$ 0,90 por mil | -$0.18 |
| Firebase Blaze, Firestore e Storage de ~2 GB de documentos (estimativa) | -$0.15 |
| **Contribution** (what each empresa-mês leaves to pay the fixed costs) | **$17.95** (69%) |

## The margin that matters

Fixed costs: $41 a month (Vercel Pro $20, Resend Pro (50 mil e-mails) $20, Domínio .com (US$ 12 por ano) $1).

- **Break-even: 3 empresa-mêss a day.** Below that you lose money every month.
- **Profit margin at your plan** (20 a day): **61%** of every sale, after every cost.

## Year 1, month by month

| month | empresa-mêss a day | revenue | profit | cumulative (after $412 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $26 | -$23 | -$435 |
| 2 | 1 | $26 | -$23 | -$458 |
| 3 | 1 | $26 | -$23 | -$481 |
| 4 | 2 | $52 | -$5 | -$486 |
| 5 | 2 | $52 | -$5 | -$491 |
| 6 | 3 | $78 | $13 | -$478 |
| 7 | 4 | $104 | $31 | -$448 |
| 8 | 5 | $130 | $49 | -$399 |
| 9 | 6 | $157 | $67 | -$332 |
| 10 | 7 | $183 | $85 | -$248 |
| 11 | 8 | $209 | $103 | -$145 |
| 12 | 10 | $261 | $138 | -$6 |

- **Year 1 operating profit: $406** on $1,304 of revenue.
- After the $412 startup spend: -$6.
- Startup money earned back: not within year 1.
- Cash you need before it pays for itself: **$491**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 61% | 3 | $406 |
| Price -10% | 57% | 3 | $275 |
| Volume -20% | 59% | 3 | $226 |
| Unit costs +15% | 56% | 3 | $344 |

## Red flags

- The startup spend is not earned back within year 1.
