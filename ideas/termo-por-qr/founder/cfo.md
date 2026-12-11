## Nota do CFO (Brasil, lançamento)

Os números abaixo saem do `numbers.json`. A unidade é um cliente pagante num mês; como `days_per_month` vale 1, onde
o relatório diz "a day" leia "por mês". O preço é a média de 60% no plano Estúdio (R$ 39) e 40% no Solo (R$ 29),
R$ 35 ou US$ 6,15.

- **Margem:** cada cliente-mês deixa US$ 5,75 (94%) depois da Stripe e do Firebase. Com 100 estúdios pagando, a
  margem é de 87%.
- **O que mais pesa:** o ritmo de entrada de clientes. Com metade do ritmo previsto (`--volume 0.5`), o ano 1 cai
  de US$ 746 para US$ 133 e o dinheiro inicial só volta no mês 11. O preço pesa menos: com 10% a menos, o ano 1
  fica em US$ 615.
- **Caixa:** US$ 88 antes de se pagar (US$ 139 com metade do ritmo). O equilíbrio é de 7 clientes pagantes.
- **Três jeitos de melhorar a margem:** (1) todo cliente no plano Estúdio (US$ 6,85): ano 1 de US$ 895, mais
  US$ 149; (2) trocar o Resend Pro pelo plano grátis enquanto a cópia ao cliente cabe em 3.000 e-mails: menos
  US$ 20 por mês de custo fixo, equilíbrio em 4 clientes; (3) plano anual com dois meses de desconto, que
  antecipa o caixa sem mudar a margem.
- **Condições do conselho (`board.md`):** a de preço foi testada: o Solo fecha a R$ 29 (todo cliente no Solo, ano 1
  de US$ 520, dinheiro de volta no mês 8), então "se o solo só paga abaixo de R$ 30, a conta não fecha" não se
  confirma com estes custos. A de 3 em 10 donos pagando ou reservando segue aberta; ela não sai de conta.

Isto não é aconselhamento financeiro, contábil ou fiscal. Um contador deve conferir o regime (MEI ou Simples), o
imposto sobre a receita e a taxa da Stripe antes de qualquer dinheiro entrar.

# Unit economics: Termo por QR, Brasil (lançamento). Valores em US$; câmbio PTAX de 04/12/2026, US$ 1 = R$ 5,6934

Every number below comes from the input file. Nothing is looked up or guessed.

## One client-month

| line | per client-month |
| --- | ---: |
| Price | $6.15 |
| Stripe, cartão nacional: 3,99% + R$ 0,50 sobre R$ 35 (R$ 1,90) | -$0.33 |
| Stripe Billing: 0,7% sobre R$ 35 (R$ 0,25) | -$0.04 |
| Firebase Blaze: Firestore e Storage de ~120 fichas em PDF por mês (estimativa) | -$0.02 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$5.75** (94%) |

## The margin that matters

Fixed costs: $40 a month (Vercel Pro (uso comercial) $20, Resend Pro (cópia da ficha ao cliente passa do limite grátis de 3.000 e-mails) $20).

- **Break-even: 7 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (100 a day): **87%** of every sale, after every cost.

## Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $20 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $6 | -$34 | -$54 |
| 2 | 3 | $18 | -$23 | -$77 |
| 3 | 5 | $31 | -$11 | -$88 |
| 4 | 8 | $49 | $6 | -$82 |
| 5 | 11 | $68 | $23 | -$59 |
| 6 | 14 | $86 | $41 | -$18 |
| 7 | 18 | $111 | $64 | $45 |
| 8 | 22 | $135 | $87 | $132 |
| 9 | 26 | $160 | $110 | $241 |
| 10 | 30 | $184 | $133 | $374 |
| 11 | 35 | $215 | $161 | $535 |
| 12 | 40 | $246 | $190 | $726 |

- **Year 1 operating profit: $746** on $1,310 of revenue.
- After the $20 startup spend: $726.
- Startup money earned back: month 7.
- Cash you need before it pays for itself: **$88**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 87% | 7 | $746 |
| Price -10% | 86% | 8 | $615 |
| Volume -20% | 85% | 7 | $500 |
| Unit costs +15% | 86% | 8 | $733 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
