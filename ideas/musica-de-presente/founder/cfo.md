# Unit economics: Música de Presente, Brasil (R$ 39,90 por música, câmbio R$ 5,68 por US$ em 2026-12-07)

## Nota do CFO

- **Margem:** cada música vendida a R$ 39,90 (US$ 7,02) deixa US$ 3,81 (54%) depois dos custos dela. Com 5 vendas
  por dia, a margem de lucro fica em 52%. O equilíbrio é de cerca de 7 músicas por mês (US$ 28 de custo fixo dividido
  por US$ 3,81); a tabela arredonda para 1 por dia.
- **A linha a vigiar:** as prévias de quem não compra. Cada prévia gera uma versão inteira (US$ 0,45), e a conta
  supõe 3 prévias sem compra para cada venda. Com 9 prévias sem compra por venda (10% de conversão), a contribuição
  cai para cerca de US$ 1,11. O preço vem logo atrás: a R$ 29,90 (US$ 5,26) a contribuição cai para US$ 2,05; a
  R$ 49,90 (US$ 8,79), sobe para US$ 5,58 (o script muda só o preço, sem recalcular a taxa da Stripe e a devolução).
- **Caixa:** US$ 48 antes de pagar a si mesmo (músicas de exemplo e testes de pronúncia), recuperados no mês 3.
- **Três jeitos de subir a margem:** (1) gerar a prévia com 30 a 45 segundos em vez da versão inteira, o que tira
  cerca de US$ 1 por venda; (2) limitar a duas prévias grátis por e-mail; (3) subir para R$ 49,90, ainda abaixo da
  mediana de "caro, mas compraria" do painel brasileiro, e acima disso só com prova de qualidade.
- **Condições do conselho sobre dinheiro** (`board.md`): licença comercial e preço do modelo conferidos na página
  da ElevenLabs (US$ 0,15 por minuto; uso comercial a partir do Starter, US$ 6 por mês). A garantia de refazer ou
  devolver está na conta (US$ 0,49 por venda). Imposto sobre a venda no Brasil não está incluído: um contador
  confere a estrutura antes de cobrar.

Every number below comes from the input file. Nothing is looked up or guessed.

## One música vendida

| line | per música vendida |
| --- | ---: |
| Price | $7.02 |
| Duas versões de 3 min na API de música (6 min x US$ 0,15) | -$0.90 |
| Prévias de quem não compra (3 por venda, 3 min x US$ 0,15) | -$1.35 |
| Letra por modelo de linguagem (estimativa, 5 rascunhos) | -$0.10 |
| Stripe cartão nacional (3,99% + R$ 0,39 = R$ 1,98) | -$0.35 |
| Garantia: refazer em 15% das vendas (US$ 0,90 x 0,15) | -$0.14 |
| Garantia: devolver em 5% das vendas | -$0.35 |
| Armazenamento de áudio e fotos e e-mails (estimativa) | -$0.02 |
| **Contribution** (what each música vendida leaves to pay the fixed costs) | **$3.81** (54%) |

## The margin that matters

Fixed costs: $28 a month (Vercel Pro $20, ElevenLabs Starter (licença comercial da API) $6, Firebase Blaze (Storage, estimativa) $1, Resend grátis (3.000 e-mails por mês) $0, Domínio (estimativa, US$ 12 por ano) $1).

- **Break-even: 1 música vendidas a day.** Below that you lose money every month.
- **Profit margin at your plan** (5 a day): **52%** of every sale, after every cost.

## Year 1, month by month

| month | música vendidas a day | revenue | profit | cumulative (after $48 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $63 | $6 | -$42 |
| 2 | 0 | $105 | $29 | -$13 |
| 3 | 1 | $168 | $63 | $51 |
| 4 | 1 | $211 | $86 | $137 |
| 5 | 3 | $632 | $315 | $452 |
| 6 | 2 | $316 | $143 | $596 |
| 7 | 2 | $316 | $143 | $739 |
| 8 | 2 | $421 | $201 | $940 |
| 9 | 2 | $421 | $201 | $1,140 |
| 10 | 2 | $526 | $258 | $1,398 |
| 11 | 3 | $632 | $315 | $1,713 |
| 12 | 4 | $948 | $486 | $2,199 |

- **Year 1 operating profit: $2,247** on $4,760 of revenue.
- After the $48 startup spend: $2,199.
- Startup money earned back: month 3.
- Cash you need before it pays for itself: **$48**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 52% | 1 | $2,247 |
| Price -10% | 46% | 1 | $1,771 |
| Volume -20% | 51% | 1 | $1,731 |
| Unit costs +15% | 45% | 1 | $1,921 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
