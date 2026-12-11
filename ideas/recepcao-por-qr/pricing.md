---
etapa: monetize
veredito: continue
data: 2026-12-11
resumo: "Aprovada: assinatura mensal por sede, € 29 na Espanha (US$ 31,61) e R$ 149 no Brasil (US$ 26,09), com 30 dias de teste sem cartão. Cada sede deixa US$ 28 por mês (89%); 2 sedes pagam a infra. Falta escolher o modelo de cobrança."
---

# Monetização: Recepção por QR

> **Etapa:** Monetização (`/monetize`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: assinatura mensal por sede, € 29 na Espanha (US$ 31,61) e R$ 149 no Brasil (US$ 26,09), com 30 dias de teste sem cartão. Cada sede deixa US$ 28 por mês (89%); 2 sedes pagam a infra. Falta escolher o modelo de cobrança.
>
> **Próximo passo:** escolher o modelo de cobrança no board. Com a resposta, os planos fecham e o `/seo` calcula o custo máximo por cliente a partir destes números.

Câmbio: US$ 1 = R$ 5,71 em 2026-12-09 ([brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)); € 1 ≈ US$ 1,09, com o EUR/USD entre 1,082 e 1,093 em 2 e 3 de dezembro de 2026 ([OANDA](https://www.oanda.com/eu-pt/node/370359)).

## Modelo de cobrança

**Recomendado: assinatura mensal por sede, com 30 dias de teste sem cartão e plano anual com dois meses de desconto.** Fica para a pessoa confirmar no board.

Os números que sustentam a recomendação:

- Quem compra no painel paga no cartão e cancela quando quiser ("24 euros al mes, con cancelación libre, lo pruebo un mes", P004). O grupo "compra rápido pelo cartão" comprou 8 de 10.
- Cerca de três quartos dos 100 compradores simulados citam um teste grátis como o que os faria mudar de ideia, e o Villo já oferece 30 dias de teste (`founder/competitors.md`).
- Quem já usa plano grátis de concorrente comprou 0 de 8. Um plano grátis nosso disputaria esse grupo, que não converte, e convidaria quem usa o caderno a ficar no grátis.
- Todos os concorrentes conferidos cobram por sede e por mês, então o comprador já compara nessa unidade.

## Modelos comparados

Receita por cliente no primeiro ano, sem cancelamento, no preço deste arquivo.

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| **Assinatura mensal por sede, teste de 30 dias** (recomendado) | a empresa, no cartão | Espanha: 12 × € 29 = € 348, US$ 379 (R$ 2.166). Brasil: 12 × R$ 149 = R$ 1.788, US$ 313 | Vizito € 29,95 por sede; Villo US$ 15 a US$ 20 com 30 dias de teste; SwipedOn US$ 55 |
| Plano anual pago adiantado (só anual) | a empresa, no cartão | Espanha: € 290, US$ 316 (R$ 1.805). Brasil: R$ 1.490, US$ 261 | Vizito cobra € 29,95 por mês no anual; InstaCheckin US$ 49 no anual e US$ 59 no mensal |
| Plano grátis limitado + assinatura | a empresa, no cartão, ao sair do grátis | por cliente pagante, igual à assinatura; por cliente que entra, menos, porque parte fica no grátis. Quem usa plano grátis comprou 0 de 8 no painel | InstaCheckin grátis numa sede (termo e pré-registro no pago); Kisi Basic grátis |
| Pacote por visita (créditos) | a empresa, compra pacotes | a € 0,20 por visita e 100 visitas por mês: € 240, US$ 262 (R$ 1.494). Conta imprevisível para quem paga | nenhum concorrente conferido cobra por visita |
| Licença por coworking (atacado para quem revende ao residente) | o coworking | a € 79 por mês: € 948, US$ 1.033 (R$ 5.900) | Nexudus inclui visitante no pacote do coworking ([Nexudus](https://nexudus.com/visitor-management/)); o painel não separou o coworking do escritório pequeno |

**Potencial de receita continua em 5.** No melhor mercado, a Espanha, um cliente rende US$ 379 no primeiro ano, acima dos US$ 200 da nota 5. No Brasil, US$ 313. A nota da triagem (25 de 35) não muda com esta etapa.

## Planos

Provisórios até a resposta do board. O MVP tem um plano só; o que muda é a forma de pagar.

| Plano | O que inclui | Para quem |
| --- | --- | --- |
| Teste (30 dias, sem cartão) | tudo do Sede, para uma sede | quem precisa mostrar ao DPO ou ver se os visitantes usam antes de pagar |
| Sede, mensal | QR na entrada, formulário no celular, aviso ao anfitrião por e-mail, termo assinado na tela com cópia ao visitante, termos prontos em espanhol e português, pré-registro por link, preenchimento pela recepção, lista de quem está no prédio com saída, exportação para auditoria e evacuação, prazo de guarda com exclusão automática, modelo de DPA | escritório ou coworking de uma sede que decide no cartão |
| Sede, anual | o mesmo, com dois meses de desconto | quem já testou e quer pagar uma vez por ano |

A oferta completa (bônus, garantia e o que responde a cada objeção) está em [`founder/offer.md`](founder/offer.md).

## Preço por mercado

| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Espanha | EUR | € 29 por mês; € 290 por ano | US$ 31,61; US$ 316 | Vizito € 29,95 ([Capterra](https://www.capterra.com/p/147970/Vizito/pricing/)); Villo US$ 15 a US$ 20 ([Capterra España](https://www.capterra.es/software/205747/villo)) | cartão pela Stripe | Lançamento 1 |
| Brasil | BRL | R$ 149 por mês; R$ 1.490 por ano | US$ 26,09; US$ 261 | sem preço público para empresa pequena; grátis: TimeTec VMS, Visitor PASS ([Wise Offices](https://wiseoffices.com.br/en/modulos/gestao-de-visitantes/) para os de prédio) | cartão pela Stripe; Pix não renova assinatura sozinho | Lançamento 2 |
| México | MXN | em pesos, perto de US$ 30 por mês, a converter na data do lançamento | ≈ US$ 30 | Lobbipad a partir de € 41 ([Capterra MX](https://www.capterra.mx/software/152958/lobbipad)) | cartão pela Stripe | Expansão 1 |
| Portugal | EUR | € 29 por mês, como a Espanha | US$ 31,61 | Lobbipad a partir de € 41; VisitLog ([Capterra PT](https://www.capterra.pt/software/136157/visitlog)) | cartão pela Stripe | Expansão 2 |
| Colômbia, Chile e Argentina | moeda local | não definido; sem concorrente nem painel levantados | — | — | cartão pela Stripe | Expansão 3 |
| EUA, Reino Unido, Canadá e Austrália | USD, GBP, CAD, AUD | US$ 29 por mês, entre Villo e SwipedOn | US$ 29 | Villo US$ 15 a US$ 20; SwipedOn US$ 55 ([Capterra](https://www.capterra.com/p/134219/SwipedOn/pricing/)) | cartão pela Stripe | Expansão 4 |

O México e o inglês não têm painel: o preço sai só dos concorrentes e é para testar quando o mercado abrir.

## Faixa de preço

Os 100 compradores simulados responderam às quatro perguntas de preço na moeda do país. Separei as respostas por país e rodei o Van Westendorp de cada um (`founder/pricing-curve-es.md` e `founder/pricing-curve-br.md`):

| | Espanha (50) | Brasil (50) |
| --- | --- | --- |
| Faixa aceitável | € 8,32 a € 39,93 | R$ 40,36 a R$ 199,37 |
| Ponto em que tantos acham barato quanto caro | € 18,04 | R$ 89,87 |
| Mediana de "começa a ficar caro", todos | € 35 | R$ 150 |
| Mediana de "começa a ficar caro", só quem compra | € 40 (11 compradores) | R$ 200 (10 compradores) |
| Preço escolhido | **€ 29** | **R$ 149** |

**Espanha, € 29.** Fica dentro da faixa, abaixo do "começa a ficar caro" de todos (€ 35) e de quem compra (€ 40), e alinhado ao Vizito (€ 29,95), que tem termo e espanhol mas não apaga registros. Subir de € 24 para € 29 soma cerca de US$ 670 de receita no ano 1 (123 sedes-mês na rampa × US$ 5,45) sem sair da faixa. O Villo, a US$ 15 a US$ 20, é mais barato, mas é em inglês e sem o aviso no formato do RGPD; quem compra por preço vai para ele e não é o público.

**Brasil, R$ 149.** Fica no limite do "começa a ficar caro" de todos (R$ 150) e bem abaixo do de quem compra (R$ 200). Metade dos 50 acha caro, mas a metade que não acha inclui o nicho cobrado por DPO ou auditoria, que é quem compra. Abaixo de R$ 129 a conta da margem segue boa, mas a receita por cliente cai para US$ 271 no ano. Testar R$ 129 contra R$ 149 na pré-venda.

As respostas são de compradores simulados: escolhem o que testar, não provam o preço.

**O que testar com compradores reais:** € 25 contra € 29 na Espanha e R$ 129 contra R$ 149 no Brasil, em duas versões da página de preço, com a pré-venda ou o piloto pago que o conselho pede como condição.

## Unit economics

Do `founder/cfo.md` (Espanha) e do `founder/cfo-br.md` (Brasil), saídos do `unit_economics.py`. Unidade: uma sede paga por um mês.

| | Espanha (€ 29 = US$ 31,61) | Brasil (R$ 149 = US$ 26,09) |
| --- | ---: | ---: |
| Custo por sede e mês | US$ 3,32 | US$ 1,79 |
| Margem por venda | **US$ 28,29 (89%)** | **US$ 24,30 (93%)** |
| Custos fixos por mês | US$ 41 | US$ 41 |
| Ponto de equilíbrio | 2 sedes pagantes | 2 sedes pagantes |
| Rampa do ano 1 | 1 a 21 sedes | 1 a 15 sedes |
| Receita do ano 1 | US$ 3.888 | US$ 2.165 |
| Lucro operacional do ano 1 | US$ 2.988 | US$ 1.525 |
| Depois do gasto inicial (US$ 412) | US$ 2.576 | US$ 1.113 |
| Caixa necessário | US$ 425 | US$ 445 |
| Volta do gasto inicial | mês 6 | depois, com a rampa mais lenta |

Na Espanha, com volume 20% menor, o lucro do ano cai para US$ 2.292; com preço 10% menor, para US$ 2.599; com custos por venda 15% maiores, para US$ 2.926. A rampa é o que mais pesa. A margem fica positiva com a infra do portfólio em qualquer preço da faixa aceitável: a € 20 (US$ 21,80), cada sede ainda deixa US$ 18,48.

O maior custo por venda é a taxa da Stripe para cartão europeu numa conta brasileira, que estimei em US$ 2,60 por mês por sede (a Stripe Brasil não publica essa taxa nas fontes achadas). Numa conta da Stripe na UE, o cartão espanhol pagaria 1,5% + € 0,25, cerca de US$ 0,75.

Os custos fixos entram inteiros nas duas contas, porque nenhum app do portfólio está no ar (todos os `ideas/*/outcome.md` têm `lancamento: null`). Somar os dois países conta a infra duas vezes.

## Custos da infra

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês (exigido para uso comercial e para a exclusão agendada por Vercel Cron) | [`.claude/core-stack.md`](../../.claude/core-stack.md); [Vercel](https://vercel.com/pricing), 2026-12-11 |
| Resend | grátis até 3 mil e-mails por mês e 100 por dia, o que segura cerca de 5 sedes; Pro US$ 20 por mês para 50 mil, US$ 0,90 por mil a mais | [Resend](https://resend.com/pricing), 2026-12-11 |
| E-mails por sede | cerca de 440 por mês (10 visitas por dia útil, aviso ao anfitrião e cópia do termo), US$ 0,40 | estimativa, `founder/cfo-sources.md` |
| Firebase Blaze | cerca de US$ 0,10 por sede e mês; Blaze por causa da assinatura guardada como imagem | estimativa; [Firebase](https://firebase.google.com/pricing), 2026-12-11 |
| Stripe Billing | 0,7% do valor das assinaturas | [Stripe](https://stripe.com/billing/pricing), 2026-12-11 |
| Stripe, cartão nacional no Brasil | 3,99% + R$ 0,39 | [Stripe Brasil](https://stripe.com/br/payments/pricing); valor confirmado em [Parity Deals](https://www.paritydeals.com/blog/best-payment-gateways-brazil-2026/), 2026-12-11 |
| Stripe, cartão europeu | 1,5% + € 0,25 numa conta da UE; internacional 3,15% + € 0,25, + 2% com conversão | [Stripe Portugal](https://stripe.com/pt-pt/payments/pricing), 2026-12-11 |
| Domínio .com | cerca de US$ 12 por ano | estimativa; nada é registrado no idea-lab |
| Revisão jurídica do DPA e dos termos | cerca de US$ 400, uma vez | estimativa sem orçamento |

## Expansão

Fora do MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Sede extra com desconto, várias sedes num painel | empresa com duas ou mais sedes | SwipedOn cobra por sede nos planos maiores, US$ 109 e US$ 169 ([Capterra](https://www.capterra.com/p/134219/SwipedOn/pricing/)); há reclamação de cobrança extra por recurso em várias sedes ([GetApp](https://www.getapp.com/operations-management-software/a/swipedon/)) |
| Plano maior com aviso por Slack, Teams ou WhatsApp | escritório em que o anfitrião não olha e-mail | InstaCheckin e SwipedOn põem essas integrações nos planos pagos acima do de entrada ([G2](https://www.g2.com/products/instacheckin/pricing)) |
| Crachá impresso e integração com catraca | empresa média e portaria de prédio, sobretudo no Brasil | 15 do painel pediram; Envoy cobra a partir de US$ 131 com esses recursos ([Capterra](https://www.capterra.com/compare/134219-143721/SwipedOn-vs-Envoy)) |
| Licença por coworking, com cada empresa residente como anfitriã | coworking | Nexudus vende visitante dentro do pacote do coworking ([Nexudus](https://nexudus.com/visitor-management/)); o painel não mostrou que o coworking paga mais |

## Perguntas em aberto

1. **Modelo de cobrança** (pergunta no board): assinatura mensal com teste de 30 dias e anual com desconto (recomendado), só anual, plano grátis limitado ou pacote por visita.
2. **Conta da Stripe:** cobrar a Espanha de uma conta brasileira custa cerca de US$ 1,85 a mais por sede e mês do que de uma conta na UE. Fica para a Graduação, com um contador.
3. **Prova de pagamento:** a condição do conselho continua aberta. Uma pré-venda testando € 25 contra € 29 e R$ 129 contra R$ 149 fecharia a condição e o preço.
4. **Impostos:** IVA de 21% na Espanha e ISS, PIS e COFINS no Brasil não entram nos números; os preços são sem imposto.
