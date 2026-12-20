# Unit economics: Roteiro do Cerimonial, México: assinatura mensal da organizadora de bodas a MXN 290 (US$ 1 = MXN 19,8735, FIX do Banxico de 2026-12-14), cobrada pela conta da Stripe no Brasil

## Nota do CFO

Aqui também `days_per_month` é 1: cada linha conta clientes pagantes no mês. O custo fixo já está no `cfo.md` do Brasil, então este arquivo mostra só o que o México soma.

- **Margem:** cada mês pago a MXN 290 deixa US$ 12,07 (83%). A conta brasileira da Stripe cobra 2% a mais por cartão estrangeiro, mais uma conversão estimada em 2%.
- **O que mais mexe:** o preço (lucro do ano 1 de US$ 555 para US$ 488 com 10% a menos) e o volume (US$ 444 com 20% menos clientes).
- **Cobrança:** só cartão. A Stripe não cobra OXXO em assinatura.


Every number below comes from the input file. Nothing is looked up or guessed.

## One cliente-mês pago

| line | per cliente-mês pago |
| --- | ---: |
| Price | $14.59 |
| Stripe, cartão internacional numa conta brasileira: 3,99% + 2% + R$ 0,39 | -$0.94 |
| Conversão de peso para real (estimativa de 2%) | -$0.29 |
| Stripe Billing, assinatura: 0,7% do valor cobrado | -$0.10 |
| Simples Nacional, faixa inicial (estimativa de 6% da receita) | -$0.88 |
| Reembolso (estimativa: 2% da receita) | -$0.29 |
| Firebase: leituras do painel e dos links de fornecedor de um mês (estimativa) | -$0.02 |
| **Contribution** (what each cliente-mês pago leaves to pay the fixed costs) | **$12.07** (83%) |

## The margin that matters

Fixed costs: $0 a month (none given).

- **Break-even: 0 cliente-mês pagos a day.** Below that you lose money every month.
- **Profit margin at your plan** (9 a day): **83%** of every sale, after every cost.

## Year 1, month by month

| month | cliente-mês pagos a day | revenue | profit | cumulative (after $0 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | $0 | $0 |
| 2 | 0 | $0 | $0 | $0 |
| 3 | 1 | $15 | $12 | $12 |
| 4 | 1 | $15 | $12 | $24 |
| 5 | 2 | $29 | $24 | $48 |
| 6 | 3 | $44 | $36 | $84 |
| 7 | 4 | $58 | $48 | $133 |
| 8 | 5 | $73 | $60 | $193 |
| 9 | 6 | $88 | $72 | $266 |
| 10 | 7 | $102 | $84 | $350 |
| 11 | 8 | $117 | $97 | $447 |
| 12 | 9 | $131 | $109 | $555 |

- **Year 1 operating profit: $555** on $671 of revenue.
- After the $0 startup spend: $555.
- Startup money earned back: month 1.
- Cash you need before it pays for itself: **$0**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 83% | 0 | $555 |
| Price -10% | 81% | 0 | $488 |
| Volume -20% | 83% | 0 | $444 |
| Unit costs +15% | 80% | 0 | $538 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
