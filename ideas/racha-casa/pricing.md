---
etapa: monetize
veredito: continue
data: 2026-12-09
resumo: Plano Casa a R$ 9,90 (US$ 1,74) por mês, rachado no rateio, só no Brasil no lançamento. Margem de 91% por casa, equilíbrio em 13 casas e ano 1 de US$ 54 (R$ 307), que vira prejuízo com 20% menos casas. Fora do Brasil, preços de hipótese.
---

# Monetização: Racha Casa

> **Etapa:** Monetização (`/monetize`) · **Veredito:** continue · 2026-12-09
>
> Plano Casa a R$ 9,90 (US$ 1,74) por mês, rachado no rateio, só no Brasil no lançamento. Margem de 91% por casa, equilíbrio em 13 casas e ano 1 de US$ 54 (R$ 307), que vira prejuízo com 20% menos casas. Fora do Brasil, preços de hipótese.
>
> **Próximo passo:** o SEO, a Marca e as Telas seguem com o plano Casa em reais. Antes do `/decide`, uma pré-venda a R$ 7,90 e R$ 9,90 e a tarifa da Stripe conferida na conta.

A margem por venda é positiva nos quatro modelos testados, então o veredito segue `continue` e não houve variante nova. O que a etapa não resolve é a falta de comprador: o painel completo teve 0 compras em 100, e toda a conta de ano 1 abaixo depende de uma rampa estimada.

Esta versão refaz a etapa depois que o `/market` passou a olhar todos os mercados-alvo (política, seção 10). Mudaram três coisas: os números agora saem em dólar, com reais ao lado; o câmbio subiu de R$ 5,01 para R$ 5,68, o que encareceu a Vercel em reais e baixou o ano 1 de R$ 467 para R$ 307; e há um preço para cada mercado de expansão. O modelo de cobrança escolhido no board em 2026-12-08 continua o mesmo, porque segue sendo o único com ano 1 positivo na mesma rampa.

## Modelo de cobrança

**Escolhido: plano da casa, R$ 9,90 (US$ 1,74) por mês, assinado por quem organiza e rachado no próprio rateio.** O organizador paga a Stripe, e o app lança o plano como mais uma conta fixa da casa: numa casa de quatro, cada morador devolve R$ 2,48 no mesmo Pix do mês.

Por que este modelo:

- É o único dos quatro com ano 1 positivo pela mesma rampa: US$ 54 (R$ 307) de lucro, contra prejuízo de US$ 41 (R$ 234) no plano do organizador, US$ 27 (R$ 153) no fechamento avulso e US$ 63 (R$ 360) no anual (`founder/models/`).
- Responde à objeção de quem organiza. Em 15 das 100 respostas do painel, a condição para pagar era que o plano não saísse só do bolso dela. Rachado entre quatro, o custo por pessoa fica em R$ 2,48, perto do "pechincha" do painel (mediana R$ 2).
- R$ 9,90 é o menor preço do Splitwise Pro na App Store BR. O plano não fica acima do líder.

O board escolheu este modelo em 2026-12-08, entre as quatro opções da tabela abaixo. Os números novos não mudam a ordem entre elas, então a pergunta não foi refeita.

## Modelos comparados

Mercado de lançamento: Brasil. A receita por cliente no primeiro ano supõe 12 meses pagos, sem cancelamento, a R$ 5,68 por dólar. O ano 1 de cada modelo sai do `unit_economics.py` sobre `founder/models/<modelo>.json`.

| Modelo | Quem paga | Receita por cliente no 1º ano | Ano 1 do negócio | Referência |
| --- | --- | --- | --- | --- |
| Plano do organizador, R$ 6,90 por mês (o do rascunho) | quem faz a conta, sozinho | US$ 14,58 (R$ 82,80) | prejuízo de US$ 41 (R$ 234) | Splitwise Pro a partir de R$ 9,90 ([App Store BR](https://apps.apple.com/br/app/splitwise/id458023433)) |
| Plano da casa, R$ 9,90 por mês, rachado no rateio (escolhido) | o organizador paga e a casa devolve no Pix do mês | US$ 20,92 (R$ 118,80) | lucro de US$ 54 (R$ 307) | o mesmo preço de entrada do Splitwise Pro |
| Plano da casa anual, R$ 69,90 por ano | o organizador, uma vez por ano | US$ 12,31 (R$ 69,90) | prejuízo de US$ 63 (R$ 360) | Settle Up Premium R$ 129,90 por ano ([App Store BR](https://apps.apple.com/br/app/settle-up-dividir-despesas/id737534985)) |
| Fechamento avulso, R$ 4,90 por mês fechado, por Pix | quem fecha o mês, só no mês que quer | cerca de US$ 5,18 (R$ 29,40, 6 fechamentos) | prejuízo de US$ 27 (R$ 153) | sem concorrente que cobre assim; uma resposta do painel pede "pago só nos meses que eu precisar" |

Revisão do critério Potencial de receita: US$ 20,92 (R$ 118,80) por cliente no primeiro ano, ainda até R$ 150, então a nota fica em **2**, a mesma da triagem. O anual e o avulso cairiam para 2 e 1.

## Planos

| Plano | Preço no Brasil | O que inclui | Para quem |
| --- | --- | --- | --- |
| Grátis | R$ 0 | um grupo, contas fixas e variáveis, rateio igual, por porcentagem ou por renda, exceção por morador, fechamento do mês corrente, Pix copia e cola de cada morador, página do morador por link sem cadastro | casais e casas que só querem a conta do mês |
| Casa | R$ 9,90 (US$ 1,74) por mês, lançado no rateio | tudo do grátis, mais: marcar quem já pagou, lembrete com mensagem pronta para o WhatsApp (link `wa.me`) e lembrete por e-mail na data combinada, histórico de todos os meses, exportação em CSV, mais de um grupo | quem organiza a casa de 3 a 6 pessoas e cansou de cobrar |

O plano pago vende o que o painel pediu para mudar de ideia: 56 das 100 respostas querem ver quem já pagou e 26 querem o lembrete. Confirmar o Pix sozinho fica fora, porque exige um PSP ([`core-stack.md`](../../.claude/core-stack.md)); o plano entrega a marcação manual. Garantia: 30 dias para cancelar e receber de volta, pelo portal da Stripe que o core já tem.

Fora do Brasil, o plano tem o mesmo conteúdo, menos o Pix copia e cola: o morador vê o valor e para quem pagar, e paga pelo meio do país.

## Preço por mercado

Câmbio de 7 de dezembro de 2026: R$ 5,68 e MX$ 19,74 por dólar, US$ 1,0865 por euro ([`founder/cfo-sources.md`](founder/cfo-sources.md)). Só o Brasil tem preço testado contra o painel; os outros saem do que o concorrente cobra lá e são hipótese, a testar numa landing antes de abrir o mercado (ver [`market.md`](market.md)).

| Mercado | Moeda | Preço do plano Casa | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Brasil | BRL | R$ 9,90 por mês | 1,74 | Splitwise Pro a partir de R$ 9,90; Settle Up R$ 24,90 por mês; Tricount grátis | cartão pela Stripe; Pix pela Stripe só por convite ([`PAYMENTS.md`](../../core/docs/PAYMENTS.md)) | Lançamento |
| Espanha | EUR | 2,99 € por mês | 3,25 | Splitwise Pro com compras de 2,99 € a 47,99 € na App Store espanhola ([finantres](https://finantres.com/?p=526988)); Tricount e Splid grátis | cartão e SEPA; Bizum na Stripe, sem confirmação para assinatura | Expansão 1 |
| México | MXN | MX$ 49 por mês | 2,48 | Splitwise Pro com opção de US$ 2,99 ([App Store MX](https://apps.apple.com/MX/app/id458023433)); Tricount grátis | cartão; OXXO e SPEI na Stripe, sem confirmação para assinatura | Expansão 2 |
| EUA | USD | US$ 3,99 por mês | 3,99 | Splitwise Pro US$ 4,99 por mês ([Money Crashers](https://www.moneycrashers.com/splitwise-review/)); Venmo grátis | cartão e ACH | Expansão 3 |
| Reino Unido | GBP | sem preço | n/d | Monzo Split e Revolut dividem as contas da casa de graça no banco | cartão e débito direto | Expansão 4 |
| Portugal | EUR | 2,99 € por mês, o mesmo da Espanha | 3,25 | MB Way "Dividir Conta" e Tricount grátis | cartão; MB Way não achei na Stripe | Expansão 5 |
| Canadá, Austrália, Colômbia, Argentina, Chile | local | sem preço | n/d | não pesquisados no `/market` | não verificado | Expansão tardia |

Por que esses preços:

- **Brasil:** é o preço escolhido no board. Em dólar, US$ 1,74 por casa é menos da metade do que a casa pagaria em qualquer outro mercado. Isso é o real fraco, não um preço baixo por escolha.
- **Espanha e Portugal:** 2,99 € é o menor preço do Splitwise Pro nas lojas europeias. O plano não fica acima do líder, como no Brasil. Rachado num piso de quatro, sai a 0,75 € por pessoa. Sem o Pix, o diferencial lá é só o rateio que se refaz sozinho, contra o Tricount grátis: esse preço só vale se uma landing em euros mostrar cliques em assinar.
- **México:** MX$ 49 fica abaixo da opção de US$ 2,99 do Splitwise e é um número redondo de preço de app no país. Não achei reclamação nem preço local de concorrente; é o preço com menos base da tabela.
- **EUA:** US$ 3,99, um dólar abaixo do Splitwise Pro. É o maior preço da tabela e mais que o dobro do Brasil por casa, mas o Splitwise é de lá e o Venmo liquida no próprio app.
- **Reino Unido e os outros:** sem preço porque o `/market` não achou espaço (Reino Unido) ou não pesquisou (os demais). Um preço inventado sem concorrente nem painel não ajuda ninguém a decidir.

Quando um mercado de expansão entrar, ele ganha um `founder/numbers-<país>.json` e um `founder/cfo-<país>.md` com a taxa da Stripe de lá. Nenhum foi rodado agora: nenhum desses países é de lançamento, e a margem sai do script, não de conta à mão.

## Faixa de preço

Painel completo, Van Westendorp sobre 99 respostas válidas, só no Brasil ([`founder/pricing-curve.md`](founder/pricing-curve.md)): faixa aceitável de R$ 1,53 a R$ 8,00 (US$ 0,27 a 1,41), menor resistência em R$ 2,02 (US$ 0,36), "caro demais" com mediana de R$ 9 (US$ 1,58).

Concorrentes no Brasil ([`founder/competitors.md`](founder/competitors.md)): Splitwise Pro de R$ 9,90 em diante e Settle Up a R$ 24,90 por mês. Tricount, Splid e planilha são grátis.

O painel respondeu ao preço como se uma pessoa pagasse tudo. O plano da casa cobra R$ 9,90, acima da faixa, mas cada morador paga R$ 2,48 numa casa de quatro e R$ 3,30 numa de três, dentro da faixa e perto da menor resistência. O preço escolhido depende de a casa aceitar o plano como mais uma linha do rateio, e isso só uma pré-venda mostra.

O que testar com gente de verdade: R$ 7,90 e R$ 9,90 por casa, em duas landings com o mesmo botão de assinar. A R$ 7,90 (US$ 1,39) o equilíbrio sobe para 17 casas e o ano 1 vira prejuízo de US$ 13 (R$ 71) (`unit_economics.py --price 1.391`). Com o câmbio de hoje, R$ 7,90 só se paga com uma rampa maior que a estimada.

## Unit economics

Do [`founder/cfo.md`](founder/cfo.md), em dólar a R$ 5,68, mercado Brasil:

- **Margem por venda:** US$ 1,59 (R$ 9,05) por casa pagante no mês, 91%, depois de US$ 0,15 (R$ 0,85) de Stripe.
- **Ponto de equilíbrio:** 13 casas pagantes por mês, com custo fixo de US$ 20,59 (R$ 117).
- **Ano 1:** receita de US$ 329 (R$ 1.871), lucro operacional de US$ 54 (R$ 307), US$ 47 (R$ 267) depois do domínio. O dinheiro investido volta no mês 11, e o caixa necessário é de US$ 65 (R$ 371).
- **O que mais pesa:** o volume. Com 20% menos casas, o ano 1 vira prejuízo de US$ 6 (R$ 35); com metade, prejuízo de US$ 97 (R$ 548). A rampa (1 casa no mês 1, 32 no mês 12) é estimativa, porque o painel não teve comprador.
- **O câmbio também pesa.** O custo fixo é quase todo a Vercel em dólar, e a receita é em reais. De outubro para dezembro o dólar subiu de R$ 5,01 para R$ 5,68, e o lucro do ano 1 caiu um terço.

## Custos da infra

Consultas em 2026-12-08, câmbio de 2026-12-09. Nenhum app do portfólio está no ar (nenhum `ideas/*/outcome.md` com `lancamento`), então o custo fixo é todo desta ideia.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês (R$ 114); exigido para uso comercial e para o Vercel Cron do lembrete | [Vercel Pro](https://vercel.com/docs/plans/pro-plan), [Vercel Hobby](https://vercel.com/docs/plans/hobby) |
| Firebase | US$ 0 no plano Spark; o MVP não usa upload | [`core-stack.md`](../../.claude/core-stack.md) |
| Stripe, cartão nacional (Brasil) | 3,99% + R$ 0,39 (US$ 0,07) por cobrança | [AbacatePay](https://www.abacatepay.com/blog/taxas-da-stripe), [heropay](https://heropay.ai/guias/taxas-de-pagamento); não consegui abrir a página oficial |
| Stripe, Pix (Brasil) | 1,19%, mínimo R$ 0,50 (US$ 0,09), só por convite | os mesmos; [Stripe, Pix](https://docs.stripe.com/payments/pix) |
| Stripe Billing | 0,7% do valor da assinatura (estimativa pela tarifa padrão) | conferir na conta Stripe |
| Stripe nos mercados de expansão | não levantada; entra no `cfo-<país>.md` quando o país entrar | [Stripe, preços por país](https://stripe.com/pricing) |
| Resend | US$ 0 até 100 e-mails por dia e 3.000 por mês | [Resend](https://resend.com/docs/knowledge-base/resend-sending-limits) |
| Domínio .com.br | R$ 40 por ano (US$ 7, estimativa) | Registro.br, conferir antes de registrar |
| Câmbio | R$ 5,68 por dólar, 7 de dezembro de 2026 | [Brasil 61](https://brasil61.com/n/dolar-fecha-em-queda-de-0-43-e-e-cotado-a-r-5-68-bras2617580.amp) |

As fontes de cada número estão também em [`founder/cfo-sources.md`](founder/cfo-sources.md).

## Expansão

Nada aqui entra no MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Plano Casa em euros e dólares (Espanha, México, EUA), na ordem do `market.md` | quem divide piso ou apartamento fora do Brasil | o Splitwise Pro vende de 2,99 € a US$ 4,99 por mês nesses países ([finantres](https://finantres.com/?p=526988), [Money Crashers](https://www.moneycrashers.com/splitwise-review/)); nenhuma evidência de que paguem por um app sem o código de pagamento pronto |
| Plano anual da casa, ao lado do mensal | casas que já pagaram alguns meses | o Settle Up vende anual a R$ 129,90 ([App Store BR](https://apps.apple.com/br/app/settle-up-dividir-despesas/id737534985)); nenhuma do público deste produto |
| Grupos de viagem e eventos dentro do mesmo plano | quem já assina pela casa | é o uso principal de Splitwise e Tricount ([Money Crashers](https://www.moneycrashers.com/splitwise-review/)); o Tricount faz de graça, então a evidência de pagamento é fraca |
| Plano para quem aluga quartos e rateia luz e água entre inquilinos | locador de kitnet ou república | variante `locador-quartos` da triagem (20 de 35); não achei preço de ferramenta do segmento |

## Perguntas em aberto

- A casa aceita pagar o plano como mais uma linha do rateio? É a hipótese que sustenta o preço de R$ 9,90; uma pré-venda com R$ 7,90 e R$ 9,90 responde.
- A taxa da Stripe no Brasil saiu de páginas de terceiros. Conferir na conta antes do `/decide`, junto com o acesso ao Pix, que é só por convite.
- A rampa de 32 casas pagantes no mês 12 não tem base no painel. Sem uma venda real, o ano 1 positivo é hipótese, e uma queda de 20% no volume já o leva a prejuízo.
- Os preços fora do Brasil não passaram por painel nem por landing. Cada mercado de expansão precisa do próprio teste de preço antes de entrar.
