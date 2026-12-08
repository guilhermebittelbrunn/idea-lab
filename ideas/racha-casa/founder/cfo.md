# Nota do CFO: Racha Casa

Leitura do relatório abaixo. O script imprime "$", mas todos os valores estão em reais. A unidade é uma casa pagante num mês e o arquivo usa `days_per_month: 1`, então onde o relatório diz "a day", leia "por mês".

- **A margem:** cada casa pagante deixa R$ 9,05 dos R$ 9,90 (91%) depois da taxa da Stripe. Com 32 casas pagantes no mês 12, a margem depois da infra é de 59%.
- **A linha que manda:** o volume, não o preço nem o custo. Com metade das casas da rampa (`--volume 0.5`), o ano 1 vira prejuízo de R$ 387,51; com 20% a menos, o lucro cai de R$ 467 para R$ 125. A rampa é estimativa: o painel completo teve 0 compradores em 100.
- **Caixa:** R$ 304 antes de se pagar, quase todo ele a Vercel Pro dos primeiros cinco meses.
- **Três jeitos de melhorar a margem:** preço de R$ 12,90 leva o ano 1 a R$ 1.034,33 e o equilíbrio a 9 casas (`--price 12.90`), mas passa do "caro demais" do painel se o morador olhar o preço cheio; dividir a Vercel Pro com um segundo app do portfólio corta o custo fixo pela metade (R$ 50 por mês, cerca de R$ 600 no ano); o anual da casa, como opção ao lado do mensal, tira a taxa fixa de R$ 0,39 de onze cobranças por ano.
- **Condições do conselho sobre dinheiro:** a triagem pediu que a cobrança sustentasse margem com a infra do portfólio. Sustenta, com 12 casas pagantes; o que não está provado é que 12 casas paguem.

Não é parecer contábil nem fiscal: um contador confere a estrutura (MEI ou ME), o imposto sobre a receita e a emissão de nota antes de cobrar.

---

# Unit economics: Racha Casa: plano da casa, R$ 9,90 por mes, rachado no rateio

Every number below comes from the input file. Nothing is looked up or guessed.

## One casa pagante no mes

| line | per casa pagante no mes |
| --- | ---: |
| Price | $9.90 |
| Stripe cartao nacional (3,99% + R$ 0,39) | -$0.79 |
| Stripe Billing (0,7%) | -$0.07 |
| **Contribution** (what each casa pagante no mes leaves to pay the fixed costs) | **$9.05** (91%) |

## The margin that matters

Fixed costs: $104 a month (Vercel Pro (US$ 20 x R$ 5,01) $100, Dominio .com.br (R$ 40 por ano / 12) $3, Firebase Spark $0, Resend gratis (3.000 e-mails/mes) $0).

- **Break-even: 12 casa pagante no mess a day.** Below that you lose money every month.
- **Profit margin at your plan** (32 a day): **59%** of every sale, after every cost.

## Year 1, month by month

| month | casa pagante no mess a day | revenue | profit | cumulative (after $40 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $10 | -$94 | -$134 |
| 2 | 3 | $30 | -$76 | -$211 |
| 3 | 5 | $50 | -$58 | -$269 |
| 4 | 8 | $79 | -$31 | -$300 |
| 5 | 11 | $109 | -$4 | -$304 |
| 6 | 14 | $139 | $23 | -$281 |
| 7 | 17 | $168 | $50 | -$231 |
| 8 | 20 | $198 | $77 | -$154 |
| 9 | 23 | $228 | $105 | -$49 |
| 10 | 26 | $257 | $132 | $83 |
| 11 | 29 | $287 | $159 | $241 |
| 12 | 32 | $317 | $186 | $427 |

- **Year 1 operating profit: $467** on $1,871 of revenue.
- After the $40 startup spend: $427.
- Startup money earned back: month 10.
- Cash you need before it pays for itself: **$304**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 59% | 12 | $467 |
| Price -10% | 54% | 13 | $280 |
| Volume -20% | 51% | 12 | $125 |
| Unit costs +15% | 57% | 12 | $443 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
