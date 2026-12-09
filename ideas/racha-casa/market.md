---
etapa: market
veredito: continue
data: 2026-12-09
resumo: Nicho é o organizador de casa dividida com 3+ pessoas. Lança só no Brasil (pt-br), único mercado com código de pagamento instantâneo que o app pode gerar; expansão em es (Espanha, México), depois en e Portugal. 0 de 100 compras no painel (só Brasil).
---

# Mercado: Racha Casa

> **Etapa:** Mercado (`/market`) · **Veredito:** continue · 2026-12-09
>
> Nicho é o organizador de casa dividida com 3+ pessoas. Lança só no Brasil (pt-br), único mercado com código de pagamento instantâneo que o app pode gerar; expansão em es (Espanha, México), depois en e Portugal. 0 de 100 compras no painel (só Brasil).
>
> **Próximo passo:** o `/monetize` já rodou sobre este mercado; a Marca e as Telas seguem em pt-br com en e es na interface. Falta o teste de preço fora do Brasil antes de abrir a expansão.

O mercado não derrubou nenhum critério novo do scorecard, então o veredito segue `continue`. A triagem ficou em 24 de 35 e foi liberada por quem arrastou o card; esta etapa não muda essa nota. Esta versão refaz a seção de mercados pela política da seção 10 (todos os mercados-alvo, com o equivalente local do Pix); o painel completo da rodada anterior foi mantido.

## Nicho

Quem organiza as contas de uma casa dividida no Brasil: república ou apartamento com 3 a 6 pessoas, onde uma pessoa monta a conta todo mês e cobra o resto no grupo do WhatsApp. É o menor grupo com o problema forte que dá para alcançar sem anúncio, porque o convite por link leva o produto ao resto da casa.

Casal que mora junto fica de fora do nicho de lançamento. No painel, os 20 casais passaram pelos mesmos motivos dos outros (hábito, "somos só dois", Pix resolvido numa conversa), e com duas pessoas o link do organizador não alcança ninguém novo. O MVP continua aceitando casal, mas a mensagem, a landing e o canal falam com quem divide casa com três ou mais.

Evidência do tamanho: o Brasil tinha 79,3 milhões de domicílios particulares permanentes em 2025, com média de 2,7 moradores, e os alugados cresceram mais de 50% desde 2016 ([IBGE, domicílios alugados](https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/46449-domicilios-alugados-cresceram-mais-de-50-desde-2016.html?lang=pt-BR), consulta em 2026-12-08). Não achei número público de pessoas de 18 a 34 anos que dividem casa com não parentes; o IBGE não separa essa categoria nas páginas que li. O nicho continua sem tamanho medido.

## Persona

**Bruna, 24 anos**, analista júnior, divide um apartamento alugado com três pessoas.

- **Quem é:** fez a primeira planilha da casa quando o grupo se formou, e desde então é quem lança aluguel, internet e luz e manda o total no grupo. Paga tudo por Pix, no celular.
- **Gatilho de compra:** a conta de luz vem diferente, um morador viaja e pede para não pagar o mercado, e alguém atrasa o aluguel pela terceira vez. É o dia em que ela tem de refazer a conta e cobrar de novo.
- **Quem aprova:** ela mesma, desde que o plano não saia só do bolso dela. O painel repete isso: "se o plano fosse rachado entre a casa" aparece como condição em 15 das 100 respostas de "o que me faria mudar de ideia".
- **O que ela quer do produto:** parar de cobrar. O problema que ela descreve não é o cálculo, é o pagamento em dia.

## Objeções

Contagem sobre as 100 respostas do painel completo, por tema na objeção ou no motivo (uma resposta pode contar em mais de um tema):

| Objeção | Quantos no painel | Resposta do produto |
| --- | --- | --- |
| O app não confirma quem pagou, então eu continuo cobrando | 62 | Não responde hoje. Pelo gate A, confirmar o Pix sozinho exige PSP e fica fora do core. O que o produto pode dar é "marcar como pago" manual na página de cada morador, que é a variante `cobranca-fechada` da triagem. O `/monetize` testa se isso sustenta cobrança. |
| O Tricount já faz de graça, e a planilha e o WhatsApp funcionam | 82 citam grátis ou Tricount; 73, planilha ou WhatsApp | Não responde. O diferencial é o Pix copia e cola pronto por morador e o rateio refeito sozinho todo mês; nada disso é difícil de copiar. |
| Meus colegas não vão entrar em mais um app | 32 | Responde: o morador abre um link e vê o valor e o Pix, sem cadastro nem instalação. A tela de cada morador precisa funcionar sem conta. |
| Não pago assinatura por algo que a casa usa uma vez por mês | 33 | Responde em parte: grupo grátis com tudo do mês corrente, e o plano só para quem quer histórico e lembrete. O preço aceito é baixo (ver abaixo). |
| Não quero pôr chave Pix e renda num app que não conheço | 16 | Responde: rateio igual ou por porcentagem sem informar renda, renda visível só ao organizador, política de privacidade, e chave Pix só de quem recebe. |

## Mercados

Mercados-alvo: os padrões do core, porque o `idea.md` não restringe (pt: Brasil e Portugal; en: EUA, Reino Unido, Canadá, Austrália; es: México, Espanha, Colômbia, Argentina, Chile). O diferencial do produto é gerar, para cada morador, um código de pagamento instantâneo pronto. No Brasil esse código é o Pix copia e cola (BR Code, texto aberto, sem integração com banco). Nos outros países procurei o equivalente: o que importa é se um app de terceiros consegue gerar o código ou o link, ou se o pagamento só nasce dentro do app do banco.

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt-br | Splitwise, Tricount, Settle Up, Splid, DivideAe (corridas), planilha e WhatsApp | Splitwise Pro a partir de R$ 9,90 (cerca de US$ 2); Settle Up R$ 24,90 por mês (cerca de US$ 5); plano Casa deste produto R$ 9,90 | Pix e cartão; a Stripe cobra em reais, com Boleto e Pix, e o Pix para empresa é "invite only" ([`PAYMENTS.md`](../../core/docs/PAYMENTS.md)) | **Lançamento** | Único mercado onde o app gera o código de pagamento sozinho (Pix copia e cola) e onde o grupo já combina tudo no WhatsApp. Nenhum concorrente cobra por isso. | [triagem](triage.md), [Mercado Pago](https://www.mercadopago.com.br/blog/dividir-contas-republica-sem-brigas), consultas em 2026-12-08 |
| Espanha | es | Tricount (grátis, sem anúncio, sem limite), Splid (sem conta), Settle Up, Kittysplit, Splitwise; BBVA e Revolut dividem gasto dentro do banco; Flatify e OurFlat (tarefas e compras do piso) | Splitwise Pro US$ 4,99 por mês; os outros, grátis; preço em euros não achei | Cartão, SEPA e Bizum; a Stripe lista o Bizum para a Espanha, mas não confirmei se vale para assinatura | **Expansão 1** | É o mercado com mais cultura de piso compartilhado e o equivalente mais próximo do Pix (Bizum, instantâneo, por telefone). Mas o Bizum cobra só dentro do app do banco, com limite de 1.000 € por operação, e o app não gera um link de Bizum a partir de fora. O que o produto entrega lá é o rateio e o saldo, sem código pronto; o Tricount grátis cobre isso. Entra quando houver prova de cobrança no Brasil e um teste de preço em euros. | [BBVA](https://www.bbva.com/es/salud-financiera/como-compartir-los-gastos-en-grupo-con-las-mejores-aplicaciones-del-mercado/), [OCU](https://www.ocu.org/vivienda-y-energia/comprar-vender-alquilar/noticias/apps-para-pisos-compartidos), [dineo](https://www.dineo.es/blog/mejores-app-compartir-gastos/), [Stripe Bizum](https://stripe.com/es/payment-method/bizum), consultas em 2026-12-09 |
| México | es | Splitwise (ficha mexicana fala em "compañeros de cuarto"), Tricount, Splid, Settle Up; Revolut chegou ao país; Mercado Pago tem divisão de gastos na Argentina | Splitwise Pro US$ 4,99 (opção de US$ 2,99 na ficha de outros países); em pesos não achei | Cartão, SPEI e OXXO; a Stripe lista OXXO e SPEI para o México, e não confirmei assinatura por eles | **Expansão 2** | O app pode mostrar a CLABE e o valor de cada morador (texto, como no Pix), o que dá uma versão parcial do diferencial; falta o código que abre o app do banco. Não achei concorrente local forte nem dado de preço ou reclamação. Fica atrás da Espanha porque não há sinal de demanda além das fichas das lojas. | [App Store MX](https://apps.apple.com/MX/app/id458023433), [BBVA](https://www.bbva.com/es/salud-financiera/como-compartir-los-gastos-en-grupo-con-las-mejores-aplicaciones-del-mercado/), [Stripe](https://docs.stripe.com/payments/payment-methods/payment-method-support), consultas em 2026-12-09 |
| EUA | en | Splitwise (origem), Venmo Groups, Zelle, Tricount, Settle Up | Splitwise Pro US$ 4,99 por mês ou cerca de US$ 40 por ano; grátis com limite de 3 a 5 despesas por dia | Cartão e ACH | **Expansão 3** | A maior base de pagantes e o maior preço aceito (US$ 4,99 contra R$ 9,90), então a receita por casa é cerca de 2,5 vezes a do Brasil. Mas o Splitwise joga em casa e o Venmo liquida no próprio app; o app não gera pagamento que o Venmo ou o Zelle aceitem, e não confirmei se há link de pagamento do Venmo com valor. Sem diferencial, é concorrência de frente. | [Money Crashers](https://www.moneycrashers.com/splitwise-review/), [getfinny](https://getfinny.app/blog/splitwise-pricing-2026), consultas em 2026-12-09 |
| Reino Unido | en | Splitwise, Tricount, Settle Up, acasa (contas da casa), Housemate (NatWest), Monzo Split e Revolut | Grátis em quase tudo; Splitwise em libras não achei | Cartão e débito direto | **Expansão 4** | Mercado de "house share" grande, mas o banco resolve: o Monzo Split tem modo contínuo para contas da casa com lembrete, e o Revolut divide no app. O app de terceiros perde para o que o morador já tem no banco. | [Which?](https://www.which.co.uk/news/article/monzo-launches-bill-splitting-feature-aHhw80T1YDyN), [finder](https://finder.com/uk/bill-splitting-apps), [lovemoney](https://www.lovemoney.com/news/85624/best-free-bill-splitting-apps-tricount-splid-settle-up-acasa-splitwise), consultas em 2026-12-09 |
| Portugal | pt (pt-PT fora do core) | MB Way "Dividir Conta" (grátis, parte igual, sem acerto de saldos, até cerca de 15 pessoas), Revolut, Tricount | Tudo grátis | Cartão; MB Way não achei na Stripe | **Expansão 5** | O equivalente existe (MB Way), mas o próprio MB Way já divide a conta, e o idioma pt-PT não está no core. Já pontuou 17 de 35 como variante na triagem. | [Cofidis](https://contasconnosco.cofidis.pt/dinheiro/mb-way-pedir-dinheiro-ou-dividir-a-conta-do-almoco-pela-app), [4gnews](https://4gnews.pt/o-revolut-e-muito-superior-ao-mb-way-neste-aspeto-importante/), [variants.md](variants.md), consultas em 2026-12-09 |
| Canadá, Austrália | en | Não pesquisei concorrente local | Não pesquisei | Cartão; os equivalentes seriam Interac e PayID, que não verifiquei | Expansão tardia (junto do en) | Entram sem custo extra de idioma quando os EUA entrarem, mas não tenho dado de demanda, concorrência nem preço. Não é recusa, é falta de pesquisa. | n/d |
| Colômbia, Argentina, Chile | es | Não pesquisei concorrente local; uma matéria de [iProfesional](https://www.iprofesional.com/actualidad/346971-cuentas-claras-6-aplicaciones-para-dividir-gastos) diz que o Mercado Pago passou a dividir gastos no app | Não pesquisei | A Stripe não apareceu para Argentina e Chile na busca; não confirmei | Expansão tardia (junto do es) | O Mercado Pago pode já cobrir a Argentina; sem dado de Colômbia e Chile. Mesmo motivo: pesquisa a fazer só se a Espanha ou o México funcionarem. | [iProfesional](https://www.iprofesional.com/actualidad/346971-cuentas-claras-6-aplicaciones-para-dividir-gastos), consulta em 2026-12-09 |

**Lançamento: Brasil, em pt-br.** Não houve empate, então não há pergunta. O Brasil não ganhou por ser o país de origem: ganhou porque é o único onde o diferencial existe de ponta a ponta. Nos outros países o app só rateia, e o rateio grátis já existe (Tricount, Splid, banco). Um segundo país no lançamento não tem evidência.

**O que isso significa para a interface.** O core entrega pt-br, en e es de graça, então o fork já sai com as três línguas, sem vender fora. Em en e es o texto troca "Pix" por "pago" (ver [`brand.md`](brand.md)).

**O preço lá fora é a hipótese mais fraca.** O ganho de expandir está no preço em dólar: o Splitwise Pro cobra US$ 4,99, e o plano Casa custa R$ 9,90 (cerca de US$ 2). Mas quem cobra isso lá oferece o que o grátis não faz, e o painel completo, só no Brasil, já mostrou 0 compras a R$ 6,90. Antes de abrir qualquer mercado fora, o teste é o mesmo do Brasil: uma landing com preço em euros ou dólares e a contagem de quem clica em assinar.

## O que o painel completo mudou em relação à triagem

- **Resultado:** 0 compras em 100 compradores simulados (seed 233957), contra 0 em 20 na triagem. Por segmento, 0% nos três (40 jovens adultos, 40 estudantes, 20 casais). É um teto: modelos de linguagem tendem a concordar, e mesmo assim ninguém comprou. O painel não define nota, mas a falta de um único comprador pesa contra a Disposição a pagar.
- **Motivos para não comprar:** hábito 66, necessidade 14, confiança 10, preço 10. Quase todos dizem que usariam o plano grátis; o que recusam é pagar R$ 6,90.
- **A objeção dominante é a mesma da triagem, só que maior:** "o app não confirma quem pagou" aparece em 62 das 100 respostas, contra 10 de 20 na triagem. Nas respostas de "o que me faria mudar de ideia", 56 pedem confirmação ou visibilidade de quem pagou, 26 pedem lembrete e 17 pedem que o colega só abra um link, sem cadastro.
- **Preço (Van Westendorp, mediana das respostas):** barato demais R$ 1, pechincha R$ 2, começa a ficar caro R$ 5, caro demais R$ 9. O plano de R$ 6,90 fica entre "caro" e "caro demais". O cálculo completo é do `/monetize`.
- **O que a persona ganhou:** o comprador de verdade é quem cobra, não quem calcula, e o produto precisa tratar o pagamento em dia, não só o rateio.

Nada disso é demanda medida. Quem decide se há compra é uma pré-venda ou uma landing com preço, e o `/monetize` e o `/seo` não substituem isso.

## Perguntas em aberto

- O painel de 100 compradores foi todo no Brasil. A etapa pede dividir entre os dois mercados mais promissores, mas só há um com o diferencial, então não rodei um painel em espanhol. Se a Espanha ou o México entrar, o painel dele vem antes do preço.
- Um plano que só marca "pago" à mão e manda a cobrança por link do WhatsApp convence alguém a pagar mais que R$ 5 por mês? É o teste da variante `cobranca-fechada`, e é a primeira coisa a validar no `/monetize`.
- O organizador paga sozinho ou a casa divide o plano? 15 respostas pedem que outro morador pague, e a escolha muda o preço aceitável e a tela de cobrança.
- Quantas pessoas de 18 a 34 anos dividem casa com não parentes no Brasil. Sem esse número, o tamanho do nicho segue em aberto; o Censo 2022 (microdados) ou a PNAD Contínua podem responder.
