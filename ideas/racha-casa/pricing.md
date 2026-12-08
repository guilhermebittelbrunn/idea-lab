---
etapa: monetize
veredito: continue
data: 2026-12-08
---

# Monetização: Racha Casa

A margem por venda é positiva nos quatro modelos testados, então o veredito segue `continue` e não houve variante nova. O que a etapa não resolve é a falta de comprador: o painel completo teve 0 compras em 100, e toda a conta de ano 1 abaixo depende de uma rampa estimada. A escolha do modelo foi para o board como pergunta; enquanto ela não volta, este arquivo e o `kickoff.json` trazem o modelo recomendado.

## Modelo de cobrança

**Recomendado: plano da casa, R$ 9,90 por mês, assinado por quem organiza e rachado no próprio rateio.** O organizador paga a Stripe, e o app lança o plano como mais uma conta fixa da casa: numa casa de quatro, cada morador devolve R$ 2,48 no mesmo Pix do mês.

Por que este modelo:

- É o único dos quatro com ano 1 positivo pela mesma rampa: R$ 467 de lucro, contra prejuízo de R$ 73 no plano do organizador a R$ 6,90 e de R$ 199 no anual (`founder/models/`).
- Responde à objeção de quem organiza. Em 15 das 100 respostas do painel, a condição para pagar era que o plano não saísse só do bolso dela. Rachado entre quatro, o custo por pessoa fica em R$ 2,48, perto do "pechincha" do painel (mediana R$ 2).
- R$ 9,90 é o menor preço do Splitwise Pro na App Store BR. O plano não fica acima do líder.

Escolha pendente no board. Com outra resposta, a próxima rodada troca os planos e o `kickoff.json`.

## Modelos comparados

Receita por cliente no primeiro ano supõe 12 meses pagos, sem cancelamento.

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| Plano do organizador, R$ 6,90 por mês (o do rascunho) | quem faz a conta, sozinho | R$ 82,80 | Splitwise Pro a partir de R$ 9,90 ([App Store BR](https://apps.apple.com/br/app/splitwise/id458023433)) |
| Plano da casa, R$ 9,90 por mês, rachado no rateio (recomendado) | o organizador paga e a casa devolve no Pix do mês | R$ 118,80 | o mesmo preço de entrada do Splitwise Pro |
| Plano da casa anual, R$ 69,90 por ano | o organizador, uma vez por ano | R$ 69,90 | Settle Up Premium R$ 129,90 por ano ([App Store BR](https://apps.apple.com/br/app/settle-up-dividir-despesas/id737534985)) |
| Fechamento avulso, R$ 4,90 por mês fechado, por Pix | quem fecha o mês, só no mês que quer | cerca de R$ 29,40 (6 fechamentos) | sem concorrente que cobre assim; uma resposta do painel pede "pago só nos meses que eu precisar" |

Revisão do critério Potencial de receita: R$ 118,80 por cliente no primeiro ano, ainda até R$ 150, então a nota fica em **2**, a mesma da triagem. O anual e o avulso cairiam para 2 e 1.

## Planos

| Plano | Preço | O que inclui | Para quem |
| --- | --- | --- | --- |
| Grátis | R$ 0 | um grupo, contas fixas e variáveis, rateio igual, por porcentagem ou por renda, exceção por morador, fechamento do mês corrente, Pix copia e cola de cada morador, página do morador por link sem cadastro | casais e casas que só querem a conta do mês |
| Casa | R$ 9,90 por mês, lançado no rateio | tudo do grátis, mais: marcar quem já pagou, lembrete com mensagem pronta para o WhatsApp (link `wa.me`) e lembrete por e-mail na data combinada, histórico de todos os meses, exportação em CSV, mais de um grupo | quem organiza a casa de 3 a 6 pessoas e cansou de cobrar |

O plano pago vende o que o painel pediu para mudar de ideia: 56 das 100 respostas querem ver quem já pagou e 26 querem o lembrete. Confirmar o Pix sozinho fica fora, porque exige um PSP ([`core-stack.md`](../../.claude/core-stack.md)); o plano entrega a marcação manual. Garantia: 30 dias para cancelar e receber de volta, pelo portal da Stripe que o core já tem.

## Faixa de preço

Painel completo, Van Westendorp sobre 99 respostas válidas ([`founder/pricing-curve.md`](founder/pricing-curve.md)): faixa aceitável de R$ 1,53 a R$ 8,00, menor resistência em R$ 2,02, "caro demais" com mediana de R$ 9.

Concorrentes ([`founder/competitors.md`](founder/competitors.md)): Splitwise Pro de R$ 9,90 em diante e Settle Up a R$ 24,90 por mês. Tricount, Splid e planilha são grátis.

O painel respondeu ao preço como se uma pessoa pagasse tudo. O plano da casa cobra R$ 9,90, acima da faixa, mas cada morador paga R$ 2,48 numa casa de quatro e R$ 3,30 numa de três, dentro da faixa e perto da menor resistência. O preço escolhido depende de a casa aceitar o plano como mais uma linha do rateio, e isso só uma pré-venda mostra.

O que testar com gente de verdade: R$ 7,90 e R$ 9,90 por casa, em duas landings com o mesmo botão de assinar. A R$ 7,90 o equilíbrio sobe para 15 casas e o ano 1 cai para R$ 89 (`unit_economics.py --price 7.90`).

## Unit economics

Do [`founder/cfo.md`](founder/cfo.md), em reais (o script imprime "$"):

- **Margem por venda:** R$ 9,05 por casa pagante no mês (91%), depois de R$ 0,85 de Stripe.
- **Ponto de equilíbrio:** 12 casas pagantes por mês, com custo fixo de R$ 104.
- **Ano 1:** receita de R$ 1.871, lucro operacional de R$ 467, R$ 427 depois do domínio. O dinheiro investido volta no mês 10, e o caixa necessário é de R$ 304.
- **O que mais pesa:** o volume. Com 20% menos casas, o lucro cai para R$ 125; com metade, vira prejuízo de R$ 387. A rampa (1 casa no mês 1, 32 no mês 12) é estimativa, porque o painel não teve comprador.

## Custos da infra

Consultas em 2026-12-08. Nenhum app do portfólio está no ar ([`PORTFOLIO.md`](../PORTFOLIO.md)), então o custo fixo é todo desta ideia.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês, R$ 100,20 a R$ 5,01 por dólar; exigido para uso comercial e para o Vercel Cron do lembrete | [Vercel Pro](https://vercel.com/docs/plans/pro-plan), [Vercel Hobby](https://vercel.com/docs/plans/hobby), câmbio de 7 de outubro de 2026 no [Suno](https://www.suno.com.br/analitica/moedas) |
| Firebase | R$ 0 no plano Spark; o MVP não usa upload | [`core-stack.md`](../../.claude/core-stack.md) |
| Stripe, cartão nacional | 3,99% + R$ 0,39 por cobrança | [AbacatePay](https://www.abacatepay.com/blog/taxas-da-stripe), [heropay](https://heropay.ai/guias/taxas-de-pagamento); não consegui abrir a página oficial |
| Stripe, Pix | 1,19%, mínimo R$ 0,50, só por convite | os mesmos; [Stripe, Pix](https://docs.stripe.com/payments/pix) |
| Stripe Billing | 0,7% do valor da assinatura (estimativa pela tarifa padrão) | conferir na conta Stripe |
| Resend | R$ 0 até 100 e-mails por dia e 3.000 por mês | [Resend](https://resend.com/docs/knowledge-base/resend-sending-limits) |
| Domínio .com.br | R$ 40 por ano (estimativa) | Registro.br, conferir antes de registrar |

As fontes de cada número estão também em [`founder/cfo-sources.md`](founder/cfo-sources.md).

## Expansão

Nada aqui entra no MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Plano anual da casa, ao lado do mensal | casas que já pagaram alguns meses | o Settle Up vende anual a R$ 129,90 ([App Store BR](https://apps.apple.com/br/app/settle-up-dividir-despesas/id737534985)); nenhuma do público deste produto |
| Grupos de viagem e eventos dentro do mesmo plano | quem já assina pela casa | é o uso principal de Splitwise e Tricount ([Money Crashers](https://www.moneycrashers.com/splitwise-review/)); o Tricount faz de graça, então a evidência de pagamento é fraca |
| Plano para quem aluga quartos e rateia luz e água entre inquilinos | locador de kitnet ou república | variante `locador-quartos` da triagem (20 de 35); não achei preço de ferramenta do segmento |

## Perguntas em aberto

- Qual modelo de cobrança segue: a pergunta está no board, com o plano da casa rachado no rateio como recomendação.
- A casa aceita pagar o plano como mais uma linha do rateio? É a hipótese que sustenta o preço de R$ 9,90; uma pré-venda com R$ 7,90 e R$ 9,90 responde.
- A taxa da Stripe no Brasil saiu de páginas de terceiros. Conferir na conta antes do `/decide`, junto com o acesso ao Pix, que é só por convite.
- A rampa de 32 casas pagantes no mês 12 não tem base no painel. Sem uma venda real, o ano 1 positivo é hipótese.
