# Nota do CFO: Livro de Memórias (Brasil)

- **Margem:** cada presente de R$ 219 (US$ 38,56) deixa US$ 31,38 (R$ 178) depois da taxa da Stripe, da reserva de reembolso e do imposto estimado: 81% de contribuição. No ritmo do plano, a margem de lucro fica em 74%.
- **Ponto de equilíbrio:** a infra custa US$ 42 por mês (R$ 239), então bastam 1,34 presentes por mês para cobri-la (42 ÷ 31,38). O script arredonda para "1 por dia", mas a conta por mês é essa.
- **A linha que mais pesa:** o volume. Com metade das vendas da rampa, o ano 1 cai de US$ 2.273 para US$ 885 de lucro, e continua positivo. Preço 10% menor tira US$ 341 do ano.
- **Caixa:** US$ 15 do domínio. O cartão nacional repassa em 30 dias, então o caixa do Natal chega em janeiro.
- **Três formas de melhorar a margem:** (1) Pix, se a Stripe liberar a conta: a taxa cai de US$ 1,61 para US$ 0,46 por venda (1,19%); (2) reembolso só em crédito de troca de contador, em vez de dinheiro, que zera a reserva de US$ 3,26; (3) livro impresso como extra pago, que soma receita sem mexer na infra (seção Expansão do `pricing.md`).
- **Condições do conselho:** "margem por cliente com custo real de Stripe, Pix e e-mail" está atendida (fontes em `cfo-sources.md`). "Regra para o contador que cala" está atendida pela cobrança depois da terceira resposta e pelo reembolso proporcional até a semana 12. O piloto com famílias reais continua aberto: a rampa abaixo supõe que o pai responde, e nenhum número desta página mede isso.

Receita antes de imposto; o imposto entra como custo estimado de 6% (Simples Nacional, Anexo III). Isso não é orientação contábil: um contador precisa conferir o enquadramento e o imposto antes de o dinheiro circular.

---

# Unit economics: Livro de Memórias, Brasil (presente anual cobrado depois da 3a resposta do contador; R$ 219 a R$ 5,68 por US$)

Every number below comes from the input file. Nothing is looked up or guessed.

## One presente

| line | per presente |
| --- | ---: |
| Price | $38.56 |
| Stripe, cartão nacional (3,99% + R$ 0,39 sobre R$ 219) | -$1.61 |
| Reserva de reembolso proporcional até a semana 12 (estimativa: 10% pedem, em média na semana 8, 44/52 do preço) | -$3.26 |
| Imposto sobre a receita (estimativa: Simples Nacional, Anexo III, 6%) | -$2.31 |
| **Contribution** (what each presente leaves to pay the fixed costs) | **$31.38** (81%) |

## The margin that matters

Fixed costs: $42 a month (Vercel Pro (exigida para uso comercial e para o Vercel Cron) $20, Resend Pro (o plano grátis trava em 100 e-mails por dia) $20, Firebase Blaze (foto anexada à resposta; estimativa) $2).

- **Break-even: 1 presentes a day.** Below that you lose money every month.
- **Profit margin at your plan** (0 a day): **74%** of every sale, after every cost.

## Year 1, month by month

| month | presentes a day | revenue | profit | cumulative (after $15 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $58 | $5 | -$10 |
| 2 | 0 | $116 | $52 | $42 |
| 3 | 0 | $174 | $99 | $141 |
| 4 | 0 | $347 | $240 | $382 |
| 5 | 0 | $174 | $99 | $481 |
| 6 | 0 | $174 | $99 | $580 |
| 7 | 0 | $405 | $287 | $868 |
| 8 | 0 | $231 | $146 | $1,014 |
| 9 | 0 | $231 | $146 | $1,160 |
| 10 | 0 | $289 | $193 | $1,354 |
| 11 | 0 | $405 | $287 | $1,641 |
| 12 | 1 | $810 | $617 | $2,258 |

- **Year 1 operating profit: $2,273** on $3,413 of revenue.
- After the $15 startup spend: $2,258.
- Startup money earned back: month 2.
- Cash you need before it pays for itself: **$15**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 74% | 1 | $2,273 |
| Price -10% | 71% | 1 | $1,932 |
| Volume -20% | 72% | 1 | $1,718 |
| Unit costs +15% | 71% | 1 | $2,178 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
