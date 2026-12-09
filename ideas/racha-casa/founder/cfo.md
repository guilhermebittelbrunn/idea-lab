# Nota do CFO: Racha Casa

Leitura do relatório abaixo. Os valores estão em dólar, convertidos de reais a R$ 5,68 por dólar (fechamento de 7 de dezembro de 2026); os reais vão entre parênteses aqui na nota. A unidade é uma casa pagante num mês e o arquivo usa `days_per_month: 1`, então onde o relatório diz "a day", leia "por mês". Mercado: Brasil, o único de lançamento.

- **A margem:** cada casa pagante deixa US$ 1,59 (R$ 9,05) dos US$ 1,74 (R$ 9,90), 91%, depois da taxa da Stripe. Com 32 casas pagantes no mês 12, a margem depois da infra é de 54%.
- **O câmbio piorou a conta.** A Vercel Pro custa US$ 20; a R$ 5,68 ela pesa R$ 114 por mês, contra R$ 100 na rodada anterior (R$ 5,01). O ponto de equilíbrio subiu de 12 para 13 casas e o ano 1 caiu de R$ 467 para US$ 54 (R$ 307).
- **A linha que manda:** o volume. Com 20% menos casas (`--volume 0.8`), o ano 1 vira prejuízo de US$ 6 (R$ 35); com metade, prejuízo de US$ 97 (R$ 548). A rampa é estimativa: o painel completo teve 0 compradores em 100.
- **Caixa:** US$ 65 (R$ 371) antes de se pagar, quase tudo a Vercel Pro dos primeiros cinco meses. O investimento volta no mês 11.
- **Três jeitos de melhorar a margem:** preço de R$ 12,90 (`--price 2.271`) leva o ano 1 a US$ 154 (R$ 873) e o equilíbrio a 10 casas, mas cada morador de uma casa de quatro pagaria R$ 3,23, acima da "pechincha" do painel; dividir a Vercel Pro com um segundo app do portfólio corta o custo fixo pela metade; vender a casa fora do Brasil a US$ 3,99 ou 2,99 € mais que dobra a receita por casa, mas sem o diferencial do Pix (ver `pricing.md`).
- **Condições do conselho sobre dinheiro:** a triagem pediu que a cobrança sustentasse margem com a infra do portfólio. Sustenta com 13 casas pagantes; o que não está provado é que 13 casas paguem.

Não é parecer contábil nem fiscal: um contador confere a estrutura (MEI ou ME), o imposto sobre a receita e a emissão de nota antes de cobrar.

---

# Unit economics: Racha Casa: plano da casa, R$ 9,90 por mes, em US$ a R$ 5,68, rachado no rateio

Every number below comes from the input file. Nothing is looked up or guessed.

## One casa pagante no mes

| line | per casa pagante no mes |
| --- | ---: |
| Price | $1.74 |
| Stripe cartao nacional (3,99% + R$ 0,39) | -$0.14 |
| Stripe Billing (0,7%) | -$0.01 |
| **Contribution** (what each casa pagante no mes leaves to pay the fixed costs) | **$1.59** (91%) |

## The margin that matters

Fixed costs: $21 a month (Vercel Pro (US$ 20) $20, Dominio .com.br (R$ 40 por ano / 12) $1, Firebase Spark $0, Resend gratis (3.000 e-mails/mes) $0).

- **Break-even: 13 casa pagante no mess a day.** Below that you lose money every month.
- **Profit margin at your plan** (32 a day): **54%** of every sale, after every cost.

## Year 1, month by month

| month | casa pagante no mess a day | revenue | profit | cumulative (after $7 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $2 | -$19 | -$26 |
| 2 | 3 | $5 | -$16 | -$42 |
| 3 | 5 | $9 | -$13 | -$54 |
| 4 | 8 | $14 | -$8 | -$62 |
| 5 | 11 | $19 | -$3 | -$65 |
| 6 | 14 | $24 | $2 | -$64 |
| 7 | 17 | $30 | $6 | -$57 |
| 8 | 20 | $35 | $11 | -$46 |
| 9 | 23 | $40 | $16 | -$30 |
| 10 | 26 | $45 | $21 | -$9 |
| 11 | 29 | $51 | $26 | $17 |
| 12 | 32 | $56 | $30 | $47 |

- **Year 1 operating profit: $54** on $329 of revenue.
- After the $7 startup spend: $47.
- Startup money earned back: month 11.
- Cash you need before it pays for itself: **$65**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 54% | 13 | $54 |
| Price -10% | 49% | 15 | $21 |
| Volume -20% | 45% | 13 | -$6 |
| Unit costs +15% | 53% | 14 | $50 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
