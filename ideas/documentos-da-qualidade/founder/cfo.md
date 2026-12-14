# Unit economics: Documentos da Qualidade — Espanha (lançamento), assinatura de € 29 por empresa e mês, em dólar a US$ 1,09 por euro

## Nota do CFO

Unidade: uma empresa paga por um mês. O script mede volume "por dia"; aqui `days_per_month` é 1, então onde o relatório diz "a day" leia "empresas pagantes no mês".

- **Margem:** cada empresa deixa US$ 20,56 por mês (65%) depois da comissão de 25% ao consultor, da Stripe, do Resend e do Firebase. A comissão é a maior linha de custo (US$ 7,90), e a conta supõe que toda empresa chega por indicação. Sem comissão, a margem por empresa passa de US$ 28.
- **Ponto de equilíbrio:** 2 empresas pagantes cobrem os US$ 41 fixos (Vercel Pro, Resend Pro e domínio).
- **Linha a vigiar:** o preço. Com preço 10% menor, o lucro do ano 1 cai de US$ 1.009 para US$ 778; com volume 20% menor, para US$ 709.
- **Caixa:** US$ 453 antes de se pagar, quase tudo a revisão jurídica dos termos, do DPA e do contrato de parceria. Volta no mês 10.
- **Três formas de melhorar:** (1) uma conta da Stripe na UE tira cerca de US$ 2 de taxa por empresa e abre o débito SEPA; (2) o plano anual de € 290 adianta 10 meses de caixa e tira o risco de cancelamento depois da auditoria; (3) pagar a comissão só nos primeiros 12 meses de cada empresa, e não para sempre, devolve US$ 7,90 por mês a partir do segundo ano.
- **Rampa:** 1 a 14 empresas em 12 meses. É chute conservador: no painel de 100, ninguém comprou, e o canal do consultor não tem prova.

Brasil em `cfo-br.md`: R$ 149 (US$ 26,09), US$ 17,95 por empresa (69%), equilíbrio em 3 empresas, ano 1 de US$ 406 com rampa mais lenta, e o gasto inicial não volta no ano 1.

Os números são simulações com custos públicos e estimativas marcadas (fontes em `cfo-sources.md`). Um contador deve conferir impostos (IVA na Espanha, ISS e PIS/COFINS no Brasil) e a conta da Stripe antes de qualquer cobrança.


Every number below comes from the input file. Nothing is looked up or guessed.

## One empresa-mês

| line | per empresa-mês |
| --- | ---: |
| Price | $31.61 |
| Comissão de 25% ao consultor que indicou (conservador: toda empresa indicada) | -$7.90 |
| Stripe, cartão europeu cobrado de conta brasileira (estimativa: 3,99% + 2% internacional + 2% conversão + R$ 0,39) | -$2.60 |
| Stripe Billing (0,7% do valor cobrado) | -$0.22 |
| Resend, ~200 e-mails por empresa e mês a US$ 0,90 por mil | -$0.18 |
| Firebase Blaze, Firestore e Storage de ~2 GB de documentos (estimativa) | -$0.15 |
| **Contribution** (what each empresa-mês leaves to pay the fixed costs) | **$20.56** (65%) |

## The margin that matters

Fixed costs: $41 a month (Vercel Pro $20, Resend Pro (50 mil e-mails) $20, Domínio .com (US$ 12 por ano) $1).

- **Break-even: 2 empresa-mêss a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **61%** of every sale, after every cost.

## Year 1, month by month

| month | empresa-mêss a day | revenue | profit | cumulative (after $412 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $32 | -$20 | -$432 |
| 2 | 1 | $32 | -$20 | -$453 |
| 3 | 2 | $63 | $0 | -$453 |
| 4 | 3 | $95 | $21 | -$432 |
| 5 | 4 | $126 | $41 | -$391 |
| 6 | 5 | $158 | $62 | -$329 |
| 7 | 6 | $190 | $82 | -$247 |
| 8 | 7 | $221 | $103 | -$144 |
| 9 | 8 | $253 | $123 | -$20 |
| 10 | 10 | $316 | $165 | $144 |
| 11 | 12 | $379 | $206 | $350 |
| 12 | 14 | $443 | $247 | $597 |

- **Year 1 operating profit: $1,009** on $2,308 of revenue.
- After the $412 startup spend: $597.
- Startup money earned back: month 10.
- Cash you need before it pays for itself: **$453**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 61% | 2 | $1,009 |
| Price -10% | 56% | 3 | $778 |
| Volume -20% | 60% | 2 | $709 |
| Unit costs +15% | 55% | 3 | $888 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
