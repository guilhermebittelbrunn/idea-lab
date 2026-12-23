# Unit economics: Música de Presente, EUA (US$ 19,99 por música)

## Nota do CFO

- **Margem:** cada música vendida a US$ 19,99 deixa US$ 15,60 (78%). Com 5 vendas por dia, a margem de lucro fica
  em 77%. O equilíbrio é de 2 músicas por mês (US$ 28 / US$ 15,60); a tabela arredonda para 1 por dia.
- **A linha a vigiar:** o volume, não o custo. A US$ 14,99 a contribuição ainda é US$ 10,60; o risco é vender
  pouco num mercado com CustomSong, FlowSong e GiftSong cobrando US$ 17,99 a US$ 24,99.
- **Caixa:** US$ 48, recuperados no mês 1.
- **Três jeitos de subir a margem:** (1) extras no checkout (versão instrumental, outro estilo), que não custam
  mais que US$ 0,45 cada; (2) pacote de 3 músicas depois da primeira compra; (3) prévia curta, como no Brasil.
- Sales tax dos EUA não está incluído: depende do estado e de nexo; um contador confere antes de cobrar.

Every number below comes from the input file. Nothing is looked up or guessed.

## One música vendida

| line | per música vendida |
| --- | ---: |
| Price | $19.99 |
| Duas versões de 3 min na API de música (6 min x US$ 0,15) | -$0.90 |
| Prévias de quem não compra (3 por venda, 3 min x US$ 0,15) | -$1.35 |
| Letra por modelo de linguagem (estimativa, 5 rascunhos) | -$0.10 |
| Stripe cartão nos EUA (2,9% + US$ 0,30) | -$0.88 |
| Garantia: refazer em 15% das vendas (US$ 0,90 x 0,15) | -$0.14 |
| Garantia: devolver em 5% das vendas | -$1.00 |
| Armazenamento de áudio e fotos e e-mails (estimativa) | -$0.02 |
| **Contribution** (what each música vendida leaves to pay the fixed costs) | **$15.60** (78%) |

## The margin that matters

Fixed costs: $28 a month (Vercel Pro $20, ElevenLabs Starter (licença comercial da API) $6, Firebase Blaze (Storage, estimativa) $1, Resend grátis (3.000 e-mails por mês) $0, Domínio (estimativa, US$ 12 por ano) $1).

- **Break-even: 1 música vendidas a day.** Below that you lose money every month.
- **Profit margin at your plan** (5 a day): **77%** of every sale, after every cost.

## Year 1, month by month

| month | música vendidas a day | revenue | profit | cumulative (after $48 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $180 | $112 | $64 |
| 2 | 0 | $300 | $206 | $270 |
| 3 | 1 | $480 | $346 | $617 |
| 4 | 1 | $600 | $440 | $1,057 |
| 5 | 2 | $1,499 | $1,142 | $2,199 |
| 6 | 2 | $1,499 | $1,142 | $3,341 |
| 7 | 2 | $900 | $674 | $4,015 |
| 8 | 2 | $900 | $674 | $4,689 |
| 9 | 2 | $900 | $674 | $5,363 |
| 10 | 2 | $1,199 | $908 | $6,271 |
| 11 | 2 | $1,499 | $1,142 | $7,413 |
| 12 | 4 | $2,699 | $2,078 | $9,491 |

- **Year 1 operating profit: $9,539** on $12,654 of revenue.
- After the $48 startup spend: $9,491.
- Startup money earned back: month 1.
- Cash you need before it pays for itself: **$48**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 77% | 1 | $9,539 |
| Price -10% | 75% | 1 | $8,273 |
| Volume -20% | 77% | 1 | $7,564 |
| Unit costs +15% | 74% | 1 | $9,122 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
