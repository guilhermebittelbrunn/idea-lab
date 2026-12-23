# Unit economics: Portfólio com Créditos

Every number below comes from the input file. Nothing is looked up or guessed.

## Nota do CFO

Leitura da tabela: o script conta por dia, e aqui cada "dia" é um mês inteiro. "4 client-months a day" quer dizer 4 assinantes ativos no mês. Valores em dólar, a US$ 1 = R$ 5,66.

- **Margem:** cada mensalidade de R$ 39,90 (US$ 7,05) deixa US$ 5,25 (R$ 29,72), ou 74%.
- **O que mais pesa:** o número de assinantes. A subida de 0 a 25 no primeiro ano é uma suposição, e nenhum comprador simulado pagou.
- **Caixa:** US$ 318 (R$ 1.800) até o projeto se pagar.
- **Fora da conta:** horas de trabalho, contador, abertura de empresa e anúncio. Um contador deve confirmar o imposto.

## One client-month

| line | per client-month |
| --- | ---: |
| Price | $7.05 |
| Stripe: card 3.99% + R$ 0.39, Billing 0.7% | -$0.40 |
| Tax: Simples Nacional, Anexo V, 15.5% (conservative estimate) | -$1.09 |
| Photo storage and download (estimate) | -$0.15 |
| Share of free accounts (estimate) | -$0.10 |
| 30-day refunds (estimate) | -$0.06 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$5.25** (74%) |

## The margin that matters

Fixed costs: $21 a month (Vercel Pro $20, Domain (estimate, US$ 12 a year) $1, Resend free plan $0).

- **Break-even: 4 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (25 a day): **63%** of every sale, after every cost.

## Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $265 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$21 | -$286 |
| 2 | 1 | $7 | -$16 | -$302 |
| 3 | 2 | $14 | -$10 | -$312 |
| 4 | 3 | $21 | -$5 | -$318 |
| 5 | 5 | $35 | $5 | -$312 |
| 6 | 7 | $49 | $16 | -$296 |
| 7 | 9 | $63 | $26 | -$270 |
| 8 | 12 | $85 | $42 | -$228 |
| 9 | 15 | $106 | $58 | -$170 |
| 10 | 18 | $127 | $73 | -$97 |
| 11 | 21 | $148 | $89 | -$8 |
| 12 | 25 | $176 | $110 | $102 |

- **Year 1 operating profit: $367** on $832 of revenue.
- After the $265 startup spend: $102.
- Startup money earned back: month 12.
- Cash you need before it pays for itself: **$318**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 63% | 4 | $367 |
| Price -10% | 58% | 5 | $284 |
| Volume -20% | 60% | 4 | $244 |
| Unit costs +15% | 59% | 5 | $336 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
