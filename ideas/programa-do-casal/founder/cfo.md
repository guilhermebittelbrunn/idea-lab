# Unit economics: Programa do Casal (versão para noivos), Brasil, compra única por casal a R$ 199 (US$ 1 = R$ 5,77 em 2026-12-16)

## Nota do CFO (Brasil, R$ 199 por casal)

Valores em dólar, com US$ 1 = R$ 5,77 em 2026-12-16. Os números abaixo vêm da saída do `unit_economics.py`.

- **Margem:** cada casal deixa US$ 29,17 (R$ 168) depois da Stripe, do imposto estimado, dos e-mails e dos reembolsos
  estimados: 85% do preço. Com 1 casal por dia, a margem de lucro é de 81%.
- **Ponto de equilíbrio:** a infra fixa custa US$ 41 por mês, o que pede 1,4 casal por mês, ou seja, 2 vendas
  (o script arredonda para "1 por dia" porque conta em vendas diárias).
- **A linha que mais pesa:** o volume. Com 20% menos casais, o lucro do ano 1 cai de US$ 5.324 para US$ 4.161; com o preço
  10% menor, para US$ 4.636. O custo por casal quase não mexe no resultado (+15% de custo: US$ 5.165).
- **Caixa:** US$ 275 antes de se pagar (revisão do conteúdo por terapeuta e domínio), de volta no 4º mês.
- **Três jeitos de melhorar a margem:** R$ 249 em vez de R$ 199 sobe a contribuição para US$ 37,83 e o lucro do ano 1
  para US$ 7.052; Pix no lugar do cartão (1,19% contra 3,99% + R$ 0,39, só por convite da Stripe) tira cerca de
  US$ 1 por venda; e a semana de teste grátis antes do pagamento deve baixar o reembolso de arrependimento, que hoje
  está estimado em 5% das vendas.
- **Condições do conselho:** a margem por venda é positiva com a infra inteira paga só por este app, o que cumpre o
  gate C. O ritmo de vendas do ano 1 (de 3 casais no 1º mês a 30 no 12º) é estimativa, não sai do painel: o painel deu
  3% de compra a R$ 299, que é teto.
- Isto não é orientação contábil: um contador confere o regime (Simples Nacional, faixa estimada em 6%) e o imposto
  sobre venda a Portugal antes de abrir a empresa.


Every number below comes from the input file. Nothing is looked up or guessed.

## One casal

| line | per casal |
| --- | ---: |
| Price | $34.49 |
| Stripe, cartão nacional: 3,99% + R$ 0,39 (R$ 8,33) | -$1.44 |
| Simples Nacional, faixa inicial (estimativa de 6% da receita) | -$2.07 |
| E-mails do programa: cerca de 170 por casal no Resend Pro (US$ 20 por 50 mil) | -$0.07 |
| Firebase Blaze: leituras, gravações e funções agendadas de um casal (estimativa) | -$0.02 |
| Reembolso pelo direito de arrependimento de 7 dias (CDC, art. 49; estimativa: 5% das vendas) | -$1.72 |
| **Contribution** (what each casal leaves to pay the fixed costs) | **$29.17** (85%) |

## The margin that matters

Fixed costs: $41 a month (Vercel Pro (uso comercial) $20, Resend Pro (o grátis para em 100 e-mails por dia, cerca de 25 casais ativos) $20, Domínio .com (cerca de US$ 15 por ano, estimativa) $1).

- **Break-even: 1 casals a day.** Below that you lose money every month.
- **Profit margin at your plan** (1 a day): **81%** of every sale, after every cost.

## Year 1, month by month

| month | casals a day | revenue | profit | cumulative (after $275 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $103 | $46 | -$229 |
| 2 | 0 | $155 | $90 | -$139 |
| 3 | 0 | $207 | $134 | -$5 |
| 4 | 0 | $310 | $221 | $216 |
| 5 | 0 | $414 | $309 | $525 |
| 6 | 0 | $517 | $396 | $921 |
| 7 | 1 | $621 | $484 | $1,405 |
| 8 | 1 | $724 | $571 | $1,977 |
| 9 | 1 | $828 | $659 | $2,635 |
| 10 | 1 | $931 | $746 | $3,382 |
| 11 | 1 | $1,035 | $834 | $4,216 |
| 12 | 1 | $1,035 | $834 | $5,049 |

- **Year 1 operating profit: $5,324** on $6,881 of revenue.
- After the $275 startup spend: $5,049.
- Startup money earned back: month 4.
- Cash you need before it pays for itself: **$275**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 81% | 1 | $5,324 |
| Price -10% | 78% | 1 | $4,636 |
| Volume -20% | 80% | 1 | $4,161 |
| Unit costs +15% | 78% | 1 | $5,165 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
