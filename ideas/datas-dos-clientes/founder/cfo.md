# Unit economics: Datas dos Clientes (nome de trabalho): aviso de renovação de apólice para corretor autônomo, Brasil, R$ 49 por mês (US$ 8,49 a R$ 5,77)

Every number below comes from the input file. Nothing is looked up or guessed.

## Nota do CFO

Leitura: a unidade é um cliente pagante num mês. O script conta volume "por dia"; aqui `days_per_month` é 1, então "a day" na tabela quer dizer **clientes pagantes no mês**.

- **Margem:** cada corretor a R$ 49 (US$ 8,49) deixa US$ 7,37 depois de Stripe, imposto e envio, 87% do preço. Com 30 pagantes no mês 12, a margem depois dos custos fixos é 71%.
- **Ponto de equilíbrio:** 6 corretores pagantes cobrem os US$ 40 fixos (Vercel Pro e Resend Pro).
- **O que mais mexe no resultado:** a rampa de clientes. Volume 20% menor tira US$ 238 do lucro do ano 1; preço 10% menor tira US$ 137. A rampa supõe 30 pagantes em 12 meses, sem canal testado: com 4% de compra no painel, são uns 750 corretores alcançados.
- **Caixa:** US$ 91 antes de se pagar, recuperado no mês 7.
- **Três formas de melhorar a margem**, rodadas no script: plano anual pago à vista (uma taxa de cartão por ano no lugar de doze, e menos cancelamento); preço de R$ 79 (US$ 13,69), que o Offers do conselho pediu para testar, leva o lucro do ano 1 a US$ 1.544, mas fica acima do "caro demais" do painel (R$ 59); começar no plano grátis do Resend (3 mil e-mails por mês, 100 por dia) até uns 25 corretores, o que tira US$ 20 do fixo nos primeiros meses.
- **Condições do conselho:** o Offers pediu testar R$ 79 a R$ 99 e uma garantia. O painel não sustenta R$ 79; a garantia entra como teste grátis de 30 dias.

Os testes de preço com `--price` mantêm os custos variáveis em valor fixo; a taxa da Stripe e o imposto, que são percentuais, mudam um pouco com o preço. Imposto e enquadramento precisam ser conferidos por um contador antes de cobrar.

## One client-month

| line | per client-month |
| --- | ---: |
| Price | $8.49 |
| Stripe, cartão nacional 3,99% + R$ 0,39 sobre R$ 49 | -$0.41 |
| Stripe Billing 0,7% do volume de assinaturas | -$0.06 |
| Imposto Simples Nacional, estimativa de 6% da receita | -$0.51 |
| Resend, ~100 e-mails por corretor por mês acima da franquia (US$ 0,90 por mil) | -$0.09 |
| Firebase Blaze (Firestore e logo no Storage), estimativa | -$0.05 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$7.37** (87%) |

## The margin that matters

Fixed costs: $40 a month (Vercel Pro (uso comercial e Cron) $20, Resend Pro (50 mil e-mails, sem limite diário) $20).

- **Break-even: 6 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **71%** of every sale, after every cost.

## Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $15 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$40 | -$55 |
| 2 | 2 | $17 | -$25 | -$80 |
| 3 | 4 | $34 | -$11 | -$91 |
| 4 | 6 | $51 | $4 | -$87 |
| 5 | 8 | $68 | $19 | -$68 |
| 6 | 11 | $93 | $41 | -$27 |
| 7 | 14 | $119 | $63 | $37 |
| 8 | 17 | $144 | $85 | $122 |
| 9 | 20 | $170 | $107 | $229 |
| 10 | 23 | $195 | $130 | $359 |
| 11 | 26 | $221 | $152 | $510 |
| 12 | 30 | $255 | $181 | $692 |

- **Year 1 operating profit: $707** on $1,367 of revenue.
- After the $15 startup spend: $692.
- Startup money earned back: month 7.
- Cash you need before it pays for itself: **$91**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 71% | 6 | $707 |
| Price -10% | 68% | 7 | $570 |
| Volume -20% | 67% | 6 | $469 |
| Unit costs +15% | 69% | 6 | $680 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
