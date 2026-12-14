---
etapa: monetize
veredito: continue
data: 2026-12-14
resumo: Aprovada. Assinatura por empresa a € 29 por mês na Espanha (US$ 31,61) e R$ 149 no Brasil, com anual de 10 meses. Cada empresa deixa US$ 20,56 por mês já pagando 25% ao consultor; 2 empresas cobrem a infra. Modelo escolhido no board.
---

# Monetização: Documentos da Qualidade

> **Etapa:** Monetização (`/monetize`) · **Resultado:** Aprovada · 2026-12-14
>
> Aprovada. Assinatura por empresa a € 29 por mês na Espanha (US$ 31,61) e R$ 149 no Brasil, com anual de 10
> meses. Cada empresa deixa US$ 20,56 por mês já pagando 25% ao consultor; 2 empresas cobrem a infra. Modelo
> escolhido no board.
>
> **Próximo passo:** o `/seo` usa o preço de € 29 e a margem de US$ 20,56 por mês para calcular o CAC máximo.

## Modelo de cobrança

Recomendado pelos números: **assinatura por empresa, mensal ou anual**. A empresa paga € 29 por mês ou € 290 por
ano (dois meses de desconto), com leitores e aprovadores ilimitados. O consultor que indicou recebe 25% enquanto a
empresa pagar, ou troca a comissão por 20% de desconto para o cliente.

É o modelo com a maior receita por cliente no primeiro ano (US$ 379, ou US$ 284 depois da comissão), e o anual
responde a quem tem medo de cancelar depois da auditoria. O passe de auditoria responde melhor à objeção de pagar o
ano inteiro, mas rende um terço e põe o Potencial de receita em 4.

**Escolhido no board em 2026-12-14:** assinatura mensal ou anual, a recomendação. Os planos abaixo ficam fechados
assim, e a cobrança no app usa assinatura recorrente da Stripe nos dois intervalos (`product.mode: subscription`,
`features.payments: true` no `kickoff.json`).

## Modelos comparados

Valores do primeiro ano, supondo 12 meses de assinatura sem cancelamento. Câmbio: € 1 ≈ US$ 1,09 e US$ 1 = R$ 5,71
(`founder/cfo-sources.md`).

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| Assinatura mensal por empresa, € 29 / R$ 149 (o do rascunho, com preço novo) | a PME | Espanha: US$ 379 (R$ 2.166), US$ 284 (R$ 1.624) com comissão. Brasil: US$ 313 (R$ 1.788), US$ 235 com comissão | Portal ISO e Isodoc cobram R$ 283 e R$ 290 por mês; Kawak a partir de US$ 238 por mês (`market.md`) |
| Assinatura anual, € 290 / R$ 1.490 | a PME, adiantado | Espanha: US$ 316 (R$ 1.805). Brasil: US$ 261 (R$ 1.490) | o 1factory só vende anual, US$ 20 por usuário com mínimo de 10 (`idea.md`) |
| Passe de auditoria, € 99 / R$ 490 por 90 dias, uma vez por ciclo | a PME, na época da auditoria | Espanha: US$ 108 (R$ 616). Brasil: US$ 86 (R$ 490) | nenhum concorrente achado vende assim; responde aos 20 de 100 que não querem pagar o ano inteiro |
| Atacado para o consultor, € 19 / R$ 99 por empresa e mês | o consultor, que revende no próprio pacote | Espanha: US$ 249 (R$ 1.419) por empresa; um consultor com 10 empresas, US$ 2.485. Brasil: US$ 208 (R$ 1.188) | o QMS2GO e o MyActiv pagam comissão ao consultor, mas não vendem no atacado (`market.md`) |

O Potencial de receita segue em 5 (mais de US$ 200 por cliente no primeiro ano) com a assinatura mensal ou anual, na
Espanha e no Brasil, mesmo depois da comissão. Com o passe de auditoria, cai para 4.

## Planos

Detalhe em `founder/offer.md`.

| Plano | O que inclui | Para quem |
| --- | --- | --- |
| Teste, 30 dias grátis | Tudo do plano Empresa, começando pela importação da planilha da lista mestra | quem quer ver os próprios documentos antes de pagar |
| Empresa, € 29 por mês ou € 290 por ano (R$ 149 ou R$ 1.490) | Documentos e versões ilimitados, leitores e aprovadores ilimitados, até 3 editores, revisão agendada, relatório de evidências, 10 GB de arquivos, garantia de 3 meses se o auditor recusar o registro | a pyme ou PME com ISO 9001 em manutenção |
| Arquivo, grátis por 12 meses depois de cancelar | Só leitura e exportação completa | quem cancelou e não quer perder o histórico |
| Parceiro, grátis | Link de indicação, lista das empresas indicadas, 25% de comissão ou 20% de desconto para o cliente | o consultor de ISO |

## Preço por mercado

| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Espanha | EUR | € 29 por mês, € 290 por ano | US$ 31,61 e US$ 316 | Kawak a partir de US$ 238 por mês, Isolución a partir de US$ 280 | Cartão; SEPA só com uma conta da Stripe na UE (`market.md`) | Lançamento |
| Brasil | BRL | R$ 149 por mês, R$ 1.490 por ano | US$ 26,09 e US$ 261 | Portal ISO R$ 283, Isodoc R$ 290 | Cartão e Boleto; Pix só por convite (`core/docs/PAYMENTS.md`) | Expansão 1 |
| México, Colômbia, Argentina e Chile | USD | US$ 29 por mês, US$ 290 por ano | US$ 29 | Kawak a partir de US$ 238 | Cartão em dólar | Expansão 2 |
| Portugal | EUR | € 29 por mês, mesmo preço da Espanha | US$ 31,61 | não pesquisado | Cartão; MB WAY não faz cobrança recorrente | Expansão 3 |

O preço da América Latina hispânica é proposta sem painel daquele mercado: o painel só teve Espanha e Brasil.

## Faixa de preço

Do painel de 100 compradores do `/market`, separado por moeda (`founder/price-answers-es.csv`,
`founder/price-answers-br.csv`) e passado pelo `van_westendorp.py`:

- **Espanha (49):** faixa aceitável de € 9,91 a € 39,97, ponto de indiferença em € 20,02. Medianas: "começa a ficar
  caro" € 30, "caro demais" € 45 (`founder/pricing-curve-es.md`).
- **Brasil (51):** faixa aceitável de R$ 50,40 a R$ 180,13, ponto de indiferença em R$ 120,12. Medianas: "caro"
  R$ 180, "caro demais" R$ 250 (`founder/pricing-curve-br.md`).

Os € 36 que o `/market` sugeria ficam perto do teto da faixa e acima da mediana de "caro". Escolhi **€ 29**: abaixo
dessa mediana, dentro da faixa e ainda oito vezes abaixo do Kawak. No Brasil, os R$ 223 do rascunho ficam **acima**
do teto da faixa (R$ 180), e 24 de 51 achavam "caro demais". Escolhi **R$ 149**, entre o ponto de indiferença e o
teto, e cerca de metade do Portal ISO. As respostas são de compradores simulados: a faixa diz o que testar, não o
que vai vender.

## Unit economics

Copiado de `founder/cfo.md` (Espanha) e `founder/cfo-br.md` (Brasil). A conta põe a comissão de 25% em todas as
empresas, o que é o pior caso.

| | Espanha (€ 29) | Brasil (R$ 149) |
| --- | --- | --- |
| Preço por empresa e mês | US$ 31,61 | US$ 26,09 |
| Margem por venda | US$ 20,56 (65%) | US$ 17,95 (69%) |
| Maior custo por venda | comissão, US$ 7,90 | comissão, US$ 6,52 |
| Custos fixos | US$ 41 por mês | US$ 41 por mês |
| Ponto de equilíbrio | 2 empresas pagantes | 3 empresas pagantes |
| Rampa no ano 1 | 1 a 14 empresas | 1 a 10 empresas |
| Lucro operacional no ano 1 | US$ 1.009 sobre US$ 2.308 de receita | US$ 406 sobre US$ 1.304 |
| Gasto inicial e retorno | US$ 412; volta no mês 10 | US$ 412; não volta no ano 1 |
| Preço 10% menor | ano 1 de US$ 778 | ano 1 de US$ 275 |

A margem por venda é positiva nos dois mercados, inclusive com a comissão (gate C). A rampa é chute conservador: no
painel de 100, ninguém comprou.

## Custos da infra

Nenhum app do portfólio está no ar (`ideas/*/outcome.md` com `lancamento: null`), então os custos fixos são todos
desta ideia.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês, exigido para uso comercial e para a revisão agendada por Vercel Cron | [`.claude/core-stack.md`](../../.claude/core-stack.md); [Vercel](https://vercel.com/pricing), 2026-12-11 |
| Resend | grátis até 3 mil e-mails por mês, o que segura cerca de 15 empresas; Pro US$ 20 por mês para 50 mil, US$ 0,90 por mil a mais | [Resend](https://resend.com/pricing), 2026-12-11 |
| E-mails por empresa | cerca de 200 por mês (avisos de leitura, lembretes, aprovações e revisões), US$ 0,18 | estimativa, `founder/cfo-sources.md` |
| Firebase Blaze | cerca de US$ 0,15 por empresa e mês; Blaze por causa do upload dos documentos | estimativa; [Firebase](https://firebase.google.com/pricing), 2026-12-11 |
| Stripe Billing | 0,7% do valor das assinaturas | [Stripe](https://stripe.com/billing/pricing), 2026-12-11 |
| Stripe, cartão nacional no Brasil | 3,99% + R$ 0,39 | [Stripe Brasil](https://stripe.com/br/payments/pricing), 2026-12-11 |
| Stripe, cartão europeu | 1,5% + € 0,25 numa conta da UE; internacional 3,15% + € 0,25, mais 2% com conversão. Numa conta brasileira, estimo US$ 2,60 por cobrança de € 29 | [Stripe Portugal](https://stripe.com/pt-pt/payments/pricing), 2026-12-11 |
| Comissão do consultor | 25% do valor pago enquanto a empresa assinar; pagamento manual por mês, porque o core não tem Stripe Connect | [QMS2GO](https://qms2go.com/partners), 2026-12-14 |
| Domínio .com | cerca de US$ 12 por ano | estimativa; nada é registrado no idea-lab |
| Revisão jurídica dos termos, do DPA e do contrato de parceria | cerca de US$ 400, uma vez | estimativa sem orçamento |

## Expansão

Nada disso entra no MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Plano do consultor, com as pendências de aprovação, leitura e revisão de todas as empresas num painel | o consultor de ISO | QMS2GO, ISO4docs e Conformio vendem painel de vários clientes em inglês (`idea.md`); preço não conferido |
| Módulo de não conformidades e ações corretivas | a PME que quer um sistema só | 28 de 100 no painel pedem; o Portal ISO cobra R$ 283 por seis módulos (`market.md`) |
| Plano com várias plantas e mais editores | a empresa com mais de um site certificado | isoTracker e 1factory cobram por usuário (`idea.md`); sem pedido no painel |
| Importação assistida da pasta inteira, paga uma vez | quem tem centenas de documentos | 31 de 100 citam a migração como trabalho (`market.md`); ninguém disse quanto pagaria |
| Pacote da transição para a ISO 9001:2026 (modelos dos procedimentos que mudam) | quem migra até setembro de 2029 | prazo da transição (`triage.md`); sem preço de referência |

## Perguntas em aberto

- Para a Decisão, as mesmas do `/market`: um consultor real aceita indicar por US$ 7,90 por mês por empresa, e um
  auditor aceita o registro por link. A garantia de 3 meses só faz sentido se o auditor aceitar.
- Conta da Stripe na UE ou no Brasil: muda cerca de US$ 2 por cobrança e a oferta do SEPA. Fica para o `/graduate`.
