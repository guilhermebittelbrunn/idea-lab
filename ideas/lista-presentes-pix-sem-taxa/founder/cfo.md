# Unit economics: Lista de presentes de casamento com Pix direto, sem taxa (plano Essencial, pagamento único)

Every number below comes from the input file. Nothing is looked up or guessed.

## Nota do CFO

Valores em reais: o script imprime o símbolo `$`, mas todas as entradas do `numbers.json` estão em R$.

- **Margem:** cada casal deixa R$ 90,25 (91%) depois de Stripe, imposto e armazenamento. No plano de 2 casais por dia, a margem de lucro é de 89%.
- **Ponto de equilíbrio:** o script arredonda para 1 casal por dia. Em casais por mês, o custo fixo de R$ 122 dividido pela contribuição de R$ 90,25 dá 1,4 casal por mês. O custo fixo quase todo é a Vercel Pro.
- **A linha a vigiar:** o volume, que depende de SEO de cauda longa e de confiança numa marca nova. Com metade do volume (`--volume 0.5`), o ano 1 cai de R$ 27.502 para R$ 13.017 de lucro operacional, e a margem continua em 87%. Preço e custo unitário mexem pouco: preço -10% custa R$ 3.178 no ano, custos +15% custam R$ 421.
- **Caixa:** R$ 340 antes de se pagar (domínio e um teste de pré-venda), recuperados no mês 2. O tempo de construção não entra como caixa.
- **Três jeitos de melhorar a margem:**
  1. Plano Completo a R$ 149 ao lado do Essencial: a R$ 114 de preço médio (30% no Completo), o ano 1 vai a R$ 32.317 (`--price 114`).
  2. Empurrar o Pix no checkout da Stripe: só Pix, a taxa cai de R$ 2,76 para R$ 1,18 por casal, cerca de R$ 1,58 a mais por venda, o que pesa pouco perto do volume.
  3. Dividir a Vercel Pro com o segundo app do portfólio, quando houver: o custo fixo cai para cerca de R$ 65.
- **Condições de dinheiro do conselho (`board.md`):** a margem por venda é positiva e o CAC pode ir até cerca de R$ 90 sem prejuízo por venda, abaixo dos R$ 99 que o conselho pediu. A pré-venda a R$ 99 com casais reais ainda não foi feita.

Não é orientação contábil: um contador deve conferir o enquadramento no Simples, a alíquota e a emissão de nota antes de cobrar.

## One casal (compra única)

| line | per casal (compra única) |
| --- | ---: |
| Price | $99.00 |
| Stripe, mistura 50% Pix (1,19%) e 50% cartão nacional (3,99% + R$ 0,39) | -$2.76 |
| Imposto, Simples Nacional anexo III, alíquota inicial de 6% (estimativa) | -$5.94 |
| Armazenamento das fotos do casal no Firebase Storage (estimativa) | -$0.05 |
| **Contribution** (what each casal (compra única) leaves to pay the fixed costs) | **$90.25** (91%) |

## The margin that matters

Fixed costs: $122 a month (Vercel Pro, US$ 20 a R$ 5,70 $114, Domínio .com.br, R$ 40 por ano (estimativa) $3, Firebase Blaze, uso de MVP (estimativa) $5, Resend, plano grátis (3.000 e-mails por mês) $0).

- **Break-even: 1 casal (compra única)s a day.** Below that you lose money every month.
- **Profit margin at your plan** (2 a day): **89%** of every sale, after every cost.

## Year 1, month by month

| month | casal (compra única)s a day | revenue | profit | cumulative (after $340 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $297 | $148 | -$192 |
| 2 | 0 | $594 | $419 | $228 |
| 3 | 0 | $891 | $690 | $918 |
| 4 | 0 | $1,188 | $961 | $1,878 |
| 5 | 0 | $1,485 | $1,231 | $3,110 |
| 6 | 1 | $2,079 | $1,773 | $4,883 |
| 7 | 1 | $2,673 | $2,314 | $7,197 |
| 8 | 1 | $3,267 | $2,856 | $10,053 |
| 9 | 1 | $3,861 | $3,397 | $13,450 |
| 10 | 2 | $4,455 | $3,939 | $17,389 |
| 11 | 2 | $5,049 | $4,480 | $21,870 |
| 12 | 2 | $5,940 | $5,293 | $27,162 |

- **Year 1 operating profit: $27,502** on $31,779 of revenue.
- After the $340 startup spend: $27,162.
- Startup money earned back: month 2.
- Cash you need before it pays for itself: **$340**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 89% | 1 | $27,502 |
| Price -10% | 88% | 1 | $24,324 |
| Volume -20% | 89% | 1 | $21,708 |
| Unit costs +15% | 88% | 1 | $27,081 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
