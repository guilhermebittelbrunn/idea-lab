# Unit economics: Roteiro do Cerimonial, Brasil: assinatura mensal da cerimonialista a R$ 79 (US$ 1 = R$ 5,77 em 2026-12-16), pausável pelo portal da Stripe

## Nota do CFO

O script fala em "a day", mas aqui `days_per_month` é 1: cada linha conta clientes pagantes no mês, não por dia.

- **Margem:** cada mês pago a R$ 79 deixa US$ 11,87 (87%) depois da Stripe, do imposto estimado e do reembolso. Com 18 clientes pagando no 12º mês, a margem de lucro é 78%.
- **O que mais mexe:** o preço. Com 10% a menos, o lucro do ano 1 cai de US$ 873 para US$ 743; com 20% menos clientes, para US$ 647; com custo 15% maior, para US$ 847. O ritmo de clientes é estimativa, porque o painel só dá teto (4 de 100).
- **Caixa:** US$ 46 (cerca de R$ 265) antes de se pagar, de volta no 5º mês. O equilíbrio vem com 2 clientes pagando no mês.
- **Três jeitos de melhorar:** (1) cobrar R$ 89, ainda abaixo da mediana de "caro, mas compraria" (R$ 90): a contribuição sobe cerca de US$ 1,50 por mês; (2) Pix Automático a 1,19% no lugar do cartão, se a Stripe liberar a conta: cerca de US$ 0,45 a mais por mês; (3) limitar a pausa a 3 meses por ano, que sustenta os 8 meses pagos da conta de receita.
- **Condições do conselho:** a margem por venda é positiva com a Vercel Pro paga só por este app, que é o que a checagem da Decisão pede.

Não é parecer contábil: um contador precisa confirmar a faixa do Simples Nacional e o tratamento da receita do México.


Every number below comes from the input file. Nothing is looked up or guessed.

## One cliente-mês pago

| line | per cliente-mês pago |
| --- | ---: |
| Price | $13.69 |
| Stripe, cartão nacional: 3,99% + R$ 0,39 (R$ 3,54) | -$0.61 |
| Stripe Billing, assinatura: 0,7% do valor cobrado | -$0.10 |
| Simples Nacional, faixa inicial (estimativa de 6% da receita) | -$0.82 |
| Reembolso pelo arrependimento de 7 dias (CDC, art. 49; estimativa: 2% da receita) | -$0.27 |
| Firebase: leituras do painel e dos links de fornecedor de um mês (estimativa) | -$0.02 |
| **Contribution** (what each cliente-mês pago leaves to pay the fixed costs) | **$11.87** (87%) |

## The margin that matters

Fixed costs: $21 a month (Vercel Pro (uso comercial) $20, Domínio .com (cerca de US$ 15 por ano, estimativa) $1).

- **Break-even: 2 cliente-mês pagos a day.** Below that you lose money every month.
- **Profit margin at your plan** (18 a day): **78%** of every sale, after every cost.

## Year 1, month by month

| month | cliente-mês pagos a day | revenue | profit | cumulative (after $15 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$21 | -$36 |
| 2 | 1 | $14 | -$9 | -$46 |
| 3 | 2 | $27 | $2 | -$43 |
| 4 | 3 | $41 | $14 | -$29 |
| 5 | 5 | $68 | $38 | $9 |
| 6 | 6 | $82 | $50 | $59 |
| 7 | 8 | $110 | $74 | $133 |
| 8 | 10 | $137 | $97 | $230 |
| 9 | 12 | $164 | $121 | $352 |
| 10 | 14 | $192 | $145 | $497 |
| 11 | 16 | $219 | $169 | $665 |
| 12 | 18 | $246 | $192 | $858 |

- **Year 1 operating profit: $873** on $1,301 of revenue.
- After the $15 startup spend: $858.
- Startup money earned back: month 5.
- Cash you need before it pays for itself: **$46**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 78% | 2 | $873 |
| Price -10% | 76% | 3 | $743 |
| Volume -20% | 76% | 2 | $647 |
| Unit costs +15% | 76% | 2 | $847 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
