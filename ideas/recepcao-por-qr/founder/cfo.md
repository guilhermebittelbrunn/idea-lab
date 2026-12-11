# Unit economics: Recepção por QR — Espanha (lançamento 1), assinatura de € 29 por sede e mês, em dólar a US$ 1,09 por euro

## Nota do CFO

Unidade: uma sede paga por um mês. O script mede volume "por dia"; aqui `days_per_month` é 1, então onde o relatório diz "a day" leia "sedes pagantes no mês".

- **Margem:** cada sede deixa US$ 28,29 por mês (89%) depois da Stripe, do Resend e do Firebase. Com o plano de 30 sedes, a margem é de 85% depois dos custos fixos.
- **Ponto de equilíbrio:** 2 sedes pagantes cobrem os US$ 41 fixos (Vercel Pro, Resend Pro e domínio).
- **Linha a vigiar:** a rampa de clientes. Com volume 20% menor, o lucro do ano 1 cai de US$ 2.988 para US$ 2.292; com preço 10% menor, para US$ 2.599. Os custos por venda quase não pesam: +15% neles tira só US$ 62 do ano.
- **Caixa:** US$ 425 antes de se pagar, quase tudo a revisão jurídica do DPA e dos termos. Volta no mês 6.
- **Três formas de melhorar:** (1) cobrar por uma conta da Stripe na UE em vez da brasileira tira cerca de US$ 2 de taxa por sede (o custo estimado de cartão cai de US$ 2,60 para cerca de US$ 0,75); (2) o plano anual adianta 10 meses de caixa por cliente; (3) cada sede a mais no ano 1 soma cerca de US$ 28 por mês restante; preço em € 25 (US$ 27,25) baixa o lucro do ano para US$ 2.451.
- **Condição do conselho sobre dinheiro** (`board.md`: prova de pagamento antes de construir além do MVP): não cumprida ainda. Nada aqui é venda; é a pré-venda ou o piloto pago que fecha essa condição.

Brasil em `cfo-br.md`: R$ 149 (US$ 26,09), US$ 24,30 por sede (93%), equilíbrio em 2 sedes, ano 1 de US$ 1.525 com a rampa mais lenta.

Os números são simulações com custos públicos e estimativas marcadas; um contador deve conferir estrutura, impostos (IVA na Espanha, ISS e PIS/COFINS no Brasil) e a conta da Stripe antes de qualquer cobrança.


Every number below comes from the input file. Nothing is looked up or guessed.

## One sede-mês

| line | per sede-mês |
| --- | ---: |
| Price | $31.61 |
| Stripe, cartão europeu cobrado de conta brasileira (estimativa: 3,99% + 2% internacional + 2% conversão + R$ 0,39) | -$2.60 |
| Stripe Billing (0,7% do valor cobrado) | -$0.22 |
| Resend, ~440 e-mails por sede e mês a US$ 0,90 por mil | -$0.40 |
| Firebase Blaze, leituras, gravações e assinaturas guardadas (estimativa) | -$0.10 |
| **Contribution** (what each sede-mês leaves to pay the fixed costs) | **$28.29** (89%) |

## The margin that matters

Fixed costs: $41 a month (Vercel Pro $20, Resend Pro (50 mil e-mails) $20, Domínio .com (US$ 12 por ano) $1).

- **Break-even: 2 sede-mêss a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **85%** of every sale, after every cost.

## Year 1, month by month

| month | sede-mêss a day | revenue | profit | cumulative (after $412 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $32 | -$13 | -$425 |
| 2 | 2 | $63 | $16 | -$409 |
| 3 | 3 | $95 | $44 | -$365 |
| 4 | 5 | $158 | $100 | -$265 |
| 5 | 7 | $221 | $157 | -$108 |
| 6 | 9 | $284 | $214 | $106 |
| 7 | 11 | $348 | $270 | $376 |
| 8 | 13 | $411 | $327 | $703 |
| 9 | 15 | $474 | $383 | $1,086 |
| 10 | 17 | $537 | $440 | $1,526 |
| 11 | 19 | $601 | $497 | $2,023 |
| 12 | 21 | $664 | $553 | $2,576 |

- **Year 1 operating profit: $2,988** on $3,888 of revenue.
- After the $412 startup spend: $2,576.
- Startup money earned back: month 6.
- Cash you need before it pays for itself: **$425**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 85% | 2 | $2,988 |
| Price -10% | 84% | 2 | $2,599 |
| Volume -20% | 84% | 2 | $2,292 |
| Unit costs +15% | 84% | 2 | $2,926 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
