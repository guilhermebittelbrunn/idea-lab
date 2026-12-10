# Unit economics: Obra na Planta, variante evento-carta: pagamento único de R$ 179 quando a tolerância acaba (Brasil, câmbio PTAX de 2026-12-04, R$ 5,6934)

Every number below comes from the input file. Nothing is looked up or guessed.


## Nota do CFO

- **Margem:** a R$ 179 (US$ 31,44), cada carta deixa US$ 26,85 (85%) depois da taxa da Stripe e da reserva da garantia. Na rampa do plano, a margem fica em 81% e o ano 1 fecha com US$ 2.169 de lucro operacional (US$ 1.906 depois da revisão jurídica). A R$ 149, a contribuição cai para US$ 22,33 e o ano 1 para US$ 1.763 (`cfo-149.md`).
- **Ponto de equilíbrio:** o script arredonda para "1 por dia". Com os números dele, US$ 21 de custo fixo por mês dividido por US$ 26,85 dá menos de uma carta por mês.
- **A linha que mais pesa:** a rampa. Ela é estimativa (0 a 15 cartas por mês), e o painel deu 0 de 100 compras, porque nenhum comprador simulado estava em atraso. Com volume 20% menor, o ano 1 cai para US$ 1.686, ainda positivo. O risco é o volume não existir, não a margem.
- **Caixa:** US$ 284 antes de se pagar (revisão da carta e o primeiro mês da Vercel), recuperados no 6º mês do plano.
- **Três formas de melhorar:** (1) preço R$ 179 em vez de R$ 149: +US$ 4,52 por venda e +US$ 406 no ano 1 (comparar `cfo.md` com `cfo-149.md`); (2) Pix em vez de cartão, a 1,19%: a taxa cai de US$ 1,32 para cerca de US$ 0,37 por venda, se a Stripe liberar o Pix na conta (o `market.md` registrou o Pix como "invite only"); (3) garantia com reembolso real abaixo de 10%: cada ponto a menos devolve US$ 0,31 por venda.
- **Condições do conselho sobre dinheiro (`variant-evento-carta/board.md`):** a garantia de devolução entra no plano; o teste de preço com compradores reais continua aberto.
- Isto não é orientação contábil ou tributária. Um contador confere impostos (Simples Nacional sobre a receita) e a estrutura antes de cobrar.

## One carta de indenização vendida (pagamento único)

| line | per carta de indenização vendida (pagamento único) |
| --- | ---: |
| Price | $31.44 |
| Stripe, cartão nacional (3,99% + R$ 0,39) | -$1.32 |
| Reserva da garantia de devolução (10% das vendas, estimativa) | -$3.14 |
| Taxa Stripe não devolvida no reembolso (10% das vendas) | -$0.13 |
| E-mails (Resend, plano grátis) e PDF gerado no servidor | -$0.00 |
| **Contribution** (what each carta de indenização vendida (pagamento único) leaves to pay the fixed costs) | **$26.85** (85%) |

## The margin that matters

Fixed costs: $21 a month (Vercel Pro (exigido para uso comercial e para o Cron) $20, Domínio .com.br (R$ 40 por ano) $1, Firebase Spark e Resend grátis $0).

- **Break-even: 1 carta de indenização vendida (pagamento único)s a day.** Below that you lose money every month.
- **Profit margin at your plan** (0 a day): **81%** of every sale, after every cost.

## Year 1, month by month

| month | carta de indenização vendida (pagamento único)s a day | revenue | profit | cumulative (after $263 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$21 | -$284 |
| 2 | 0 | $31 | $6 | -$278 |
| 3 | 0 | $63 | $33 | -$245 |
| 4 | 0 | $94 | $60 | -$185 |
| 5 | 0 | $125 | $87 | -$98 |
| 6 | 0 | $189 | $141 | $42 |
| 7 | 0 | $252 | $194 | $237 |
| 8 | 0 | $314 | $248 | $484 |
| 9 | 0 | $377 | $302 | $786 |
| 10 | 0 | $440 | $356 | $1,142 |
| 11 | 0 | $472 | $382 | $1,524 |
| 12 | 0 | $472 | $382 | $1,906 |

- **Year 1 operating profit: $2,169** on $2,830 of revenue.
- After the $263 startup spend: $1,906.
- Startup money earned back: month 6.
- Cash you need before it pays for itself: **$284**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 81% | 1 | $2,169 |
| Price -10% | 79% | 1 | $1,886 |
| Volume -20% | 80% | 1 | $1,686 |
| Unit costs +15% | 79% | 1 | $2,107 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
