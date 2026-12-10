# Unit economics: Mural Coletivo (nome de trabalho), lançamento nos EUA: mural avulso US$ 7, pacote de 5 murais US$ 25 e plano de equipe US$ 149 por ano

Every number below comes from the input file. Nothing is looked up or guessed.


## Nota do CFO

- **Margem:** cada venda do mix (preço médio de US$ 17,70) deixa US$ 16,84 depois da Stripe e do custo de foto e e-mail. Com uma venda por dia, a margem de lucro é 87%.
- **O que mais mexe no resultado:** o volume, não o preço. Com 30% do volume do plano, o ano 1 ainda fecha com US$ 504 de lucro; com o preço 10% menor, US$ 2.502. O segundo fator é o mix: se ninguém comprar pacote nem plano de equipe e tudo for mural avulso de US$ 7, o ano 1 cai de US$ 2.856 para US$ 721 com o mesmo volume.
- **Caixa:** US$ 12 (o domínio). O custo fixo de US$ 42 por mês se paga com três vendas no mês.
- **Três jeitos de melhorar a margem:** (1) começar no Resend grátis e só subir para o Pro quando passar de 100 e-mails por dia, o que tira US$ 20 do custo fixo; (2) empurrar o pacote de 5 murais, que sobe o preço médio por venda; (3) cobrar o plano de equipe anual à vista, que já é o desenho, para pagar a taxa fixa da Stripe uma vez por ano.
- **Condições do conselho:** a margem positiva com a infra do portfólio está atendida. O comprador do plano de equipe continua sem prova (1 de 50 no painel em inglês), e é esse número que decide se o ano 1 fica perto de US$ 2.856 ou de US$ 721.

Não é orientação contábil nem fiscal: um contador confere imposto sobre venda nos EUA e no Canadá antes de a cobrança ir ao ar.

## One venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149)

| line | per venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149) |
| --- | ---: |
| Price | $17.70 |
| Stripe, cartão nos EUA (2,9% + US$ 0,30 ponderado pelo mix) | -$0.81 |
| Armazenamento de fotos e envio de e-mails por venda (estimativa) | -$0.05 |
| **Contribution** (what each venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149) leaves to pay the fixed costs) | **$16.84** (95%) |

## The margin that matters

Fixed costs: $42 a month (Vercel Pro $20, Resend Pro (o grátis trava em 100 e-mails por dia) $20, Firebase Blaze, Storage acima de 5 GB (estimativa) $1, Domínio .com, rateado por mês (estimativa) $1).

- **Break-even: 1 venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149)s a day.** Below that you lose money every month.
- **Profit margin at your plan** (1 a day): **87%** of every sale, after every cost.

## Year 1, month by month

| month | venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149)s a day | revenue | profit | cumulative (after $12 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $53 | $9 | -$3 |
| 2 | 0 | $80 | $34 | $30 |
| 3 | 0 | $106 | $59 | $89 |
| 4 | 0 | $159 | $110 | $199 |
| 5 | 0 | $212 | $160 | $359 |
| 6 | 0 | $266 | $211 | $570 |
| 7 | 1 | $319 | $261 | $831 |
| 8 | 1 | $372 | $312 | $1,142 |
| 9 | 1 | $425 | $362 | $1,504 |
| 10 | 1 | $478 | $413 | $1,917 |
| 11 | 1 | $531 | $463 | $2,380 |
| 12 | 1 | $531 | $463 | $2,844 |

- **Year 1 operating profit: $2,856** on $3,531 of revenue.
- After the $12 startup spend: $2,844.
- Startup money earned back: month 2.
- Cash you need before it pays for itself: **$12**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 87% | 1 | $2,856 |
| Price -10% | 86% | 1 | $2,502 |
| Volume -20% | 85% | 1 | $2,184 |
| Unit costs +15% | 87% | 1 | $2,830 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
