# Unit economics: Lista de presentes de casamento com Pix direto, sem taxa (plano único, pagamento único de R$ 99), valores em US$ a R$ 5,70

Every number below comes from the input file. Nothing is looked up or guessed.

## Nota do CFO

Valores em dólar, convertidos a R$ 5,70 (câmbio de 2026-12-04, fonte em `cfo-sources.md`); o preço cobrado do casal é R$ 99, pagamento único, plano único. Reais entre parênteses.

- **Margem:** cada casal deixa US$ 15,84 (R$ 90,25), 91% do preço, depois de Stripe, imposto e armazenamento. No plano de 2 casais por dia, a margem de lucro é de 89%.
- **Ponto de equilíbrio:** o script arredonda para 1 casal por dia. Em casais por mês, o custo fixo de US$ 21,46 (R$ 122) dividido pela contribuição de US$ 15,84 dá 1,4 casal por mês. Quase todo o custo fixo é a Vercel Pro.
- **A linha a vigiar:** o volume, que depende de SEO de cauda longa e de confiança numa marca nova. Com metade do volume (`--volume 0.5`), o lucro operacional do ano 1 cai de US$ 4.827 (R$ 27.514) para US$ 2.285 (R$ 13.023). Preço -10% custa US$ 557 no ano; custos +15% custam US$ 74.
- **Caixa:** US$ 60 (R$ 340) antes de se pagar (domínio e um teste de pré-venda), recuperados no mês 2. O tempo de construção não entra como caixa.
- **Três jeitos de melhorar a margem:**
  1. Empurrar o Pix no checkout da Stripe: só Pix, a taxa cai de US$ 0,48 para US$ 0,21 por casal.
  2. Vender o upgrade depois do MVP (convite digital, site por mais tempo), que fica na Expansão do `pricing.md`.
  3. Dividir a Vercel Pro com o segundo app do portfólio, quando houver.
- **Condições de dinheiro do conselho (`board.md`):** a margem por venda é positiva e o CAC pode ir até cerca de US$ 15,80 (R$ 90) sem prejuízo por venda. A pré-venda a R$ 99 com casais reais ainda não foi feita.

Não é orientação contábil: um contador deve conferir o enquadramento no Simples, a alíquota e a emissão de nota antes de cobrar.

## One casal

| line | per casal |
| --- | ---: |
| Price | $17.37 |
| Stripe, mistura 50% Pix (1,19%) e 50% cartão nacional (3,99% + R$ 0,39): R$ 2,76 | -$0.48 |
| Imposto, Simples Nacional anexo III, alíquota inicial de 6% (estimativa): R$ 5,94 | -$1.04 |
| Armazenamento das fotos do casal no Firebase Storage (estimativa): R$ 0,05 | -$0.01 |
| **Contribution** (what each casal leaves to pay the fixed costs) | **$15.84** (91%) |

## The margin that matters

Fixed costs: $21 a month (Vercel Pro $20, Domínio .com.br, R$ 40 por ano (estimativa) $1, Firebase Blaze, uso de MVP, R$ 5 por mês (estimativa) $1, Resend, plano grátis (3.000 e-mails por mês) $0).

- **Break-even: 1 casals a day.** Below that you lose money every month.
- **Profit margin at your plan** (2 a day): **89%** of every sale, after every cost.

## Year 1, month by month

| month | casals a day | revenue | profit | cumulative (after $60 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $52 | $26 | -$34 |
| 2 | 0 | $104 | $74 | $40 |
| 3 | 0 | $156 | $121 | $161 |
| 4 | 0 | $208 | $169 | $330 |
| 5 | 0 | $261 | $216 | $546 |
| 6 | 1 | $365 | $311 | $857 |
| 7 | 1 | $469 | $406 | $1,263 |
| 8 | 1 | $573 | $501 | $1,765 |
| 9 | 1 | $677 | $596 | $2,361 |
| 10 | 2 | $782 | $691 | $3,052 |
| 11 | 2 | $886 | $786 | $3,839 |
| 12 | 2 | $1,042 | $929 | $4,767 |

- **Year 1 operating profit: $4,827** on $5,576 of revenue.
- After the $60 startup spend: $4,767.
- Startup money earned back: month 2.
- Cash you need before it pays for itself: **$60**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 89% | 1 | $4,827 |
| Price -10% | 88% | 1 | $4,270 |
| Volume -20% | 89% | 1 | $3,810 |
| Unit costs +15% | 88% | 1 | $4,753 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
