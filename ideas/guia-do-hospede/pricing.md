---
etapa: monetize
veredito: continue
data: 2026-12-18
resumo: "Aprovada, com o modelo de cobrança em aberto. Recomendo assinatura por faixa de imóveis (R$ 19 por 1 imóvel, R$ 39 até 3): cada cliente deixa 94% depois da Stripe, 3 pagantes cobrem a infra de US$ 21 por mês, e o core já faz esse modelo."
---

# Monetização: Guia do Hóspede

> **Etapa:** Monetização (`/monetize`) · **Resultado:** Aprovada · 2026-12-18
>
> Aprovada, com o modelo de cobrança em aberto. Recomendo assinatura por faixa de imóveis (R$ 19 por 1 imóvel, R$ 39
> até 3): cada cliente deixa 94% depois da Stripe, 3 pagantes cobrem a infra de US$ 21 por mês, e o core já faz esse
> modelo.
>
> **Próximo passo:** escolher o modelo de cobrança no card. Com a resposta, os planos fecham aqui e no
> `kickoff.json`, e o SEO calcula o custo máximo de aquisição a partir deles.

Valores em dólar com R$ 5,00 por dólar ([Suno](https://www.suno.com.br/analitica/moedas), cotação de 2026-10-07; não
achei cotação de dezembro). O dossiê vinha usando R$ 5,30 sem fonte, por isso os valores em dólar daqui saem um pouco
maiores que os do `market.md`.

## Modelo de cobrança

**Recomendado: assinatura mensal por faixa de imóveis**, com teste grátis de 30 dias e opção anual. A escolha final é
de quem acompanha o board (pergunta aberta no card).

Os números que decidem:

- **Margem:** R$ 39 por mês deixa US$ 7,36 (94%) por cliente depois da Stripe e do Firebase (`founder/cfo.md`).
- **Cabe no core sem construir nada:** o core cobra planos de assinatura com preço fixo, teste grátis por plano, preço
  anual e cupom (`core/docs/PAYMENTS.md`). Ele não cobra por quantidade, por uso nem por créditos, e a compra avulsa
  recusa comprar o mesmo produto duas vezes. Cobrar por imóvel ou por reserva soma de 1 a 2 dias ao MVP, que está em
  9,5 dias, e passa do limite da nota 4 em Tamanho do MVP (10 dias). Com nota 3 ali, a ideia cai de 25 para 24 e fica
  abaixo do corte.
- **Bate com quem comprou no painel:** as 2 compras vieram de donos de 2 ou 3 imóveis. Para eles, R$ 39 pelo pacote
  sai a R$ 13 a R$ 19,50 por imóvel, dentro da faixa aceitável do painel (R$ 6,10 a R$ 25,
  `founder/pricing-curve.md`).
- **Responde ao pedido de testar antes:** 6 dos 50 compradores brasileiros pediram teste ou cobrança só com reserva.
  O teste de 30 dias com cartão já vem no core; o teste sem cartão não vem.

## Modelos comparados

Receita por cliente no 1º ano é preço vezes 12 meses, sem churn, para o cliente típico de cada modelo. Reservas por
imóvel por mês (4) é estimativa, sem fonte: apartamento de temporada com cerca de metade das noites ocupadas e estadia
média de 3 a 4 noites.

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| **Assinatura por faixa de imóveis** (recomendado) | anfitrião ou gestor, por cartão | Anfitrião, até 3 imóveis: R$ 468, US$ 94. Essencial, 1 imóvel: R$ 228, US$ 46. Gestor, até 10: R$ 1.188, US$ 238 | Hospeda cobra R$ 39,90 por mês até 3 imóveis (resumo da busca, não confirmado), e o HotelGestão R$ 99 até 3 e R$ 249 até 10 ([HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada), 2026-12-17). Cabe no core, MVP fica em 9,5 dias |
| Assinatura por imóvel (R$ 19, R$ 15 a partir do 4º) | anfitrião ou gestor, por cartão | 2,5 imóveis: R$ 570, US$ 114. 1 imóvel: R$ 228, US$ 46 | Touch Stay, US$ 99 por imóvel por ano ([Touch Stay](https://touchstay.com/pricing-page?hsLang=en)); Chekin, € 3,95 por imóvel por mês ([Chekin](https://chekin.com/pt/preco/)). Precisa de quantidade no Checkout e de ajuste proporcional quando o número de imóveis muda: cerca de 1 dia, MVP em 10,5 dias |
| Pacote de créditos por reserva (10 reservas por R$ 29) | anfitrião, por cartão, quando acaba o pacote | 2,5 imóveis com 4 reservas por mês: R$ 348, US$ 70 | Guesty Lite cobra US$ 9 por anúncio por mês mais 1% por reserva ([Capterra](https://www.capterra.com/resources/vacation-rental-software-pricing-models/), 2026-12-18); não achei ferramenta brasileira que cobre por reserva. Créditos estão fora do core: cerca de 2 dias, MVP em 11,5 dias. A tarifa fixa da Stripe (R$ 0,39) torna inviável cobrar reserva por reserva |
| Licença para o condomínio | síndico ou administradora, por prédio | sem preço público para comparar | A Igoove é contratada pelo condomínio e integrada à Stays ([Stays](https://stays.net/blog/integracao-igoove-e-stays/)). Muda o comprador, pede venda com reunião e cobrança por organização, que o core não faz. Fica para a Expansão |

O critério Potencial de receita da Triagem fica em **4**: antes ele dependia do gestor com 5 imóveis (US$ 170 por
ano), que o painel não comprou; agora o cliente típico do grupo que comprou, no plano Anfitrião, rende US$ 94 no
primeiro ano. Continua entre US$ 80 e US$ 200.

## Planos

Oferta montada a partir das objeções do painel (`founder/panel/results.md`). Cada item extra responde a uma delas e
não custa infra por cliente.

| Plano | O que inclui | Para quem |
| --- | --- | --- |
| Grátis | 1 imóvel, guia da casa por link com rótulos em pt, en e es, rodapé "feito com <nome>". Sem pré-check-in | quem tem 1 imóvel e aluga pouco; alimenta o rodapé |
| Essencial, R$ 19 por mês | 1 imóvel, pré-check-in por reserva, lista da portaria no modelo do prédio com envio por `wa.me` e página para imprimir, Wi-Fi e código liberados só no dia, apagamento dos dados, sem rodapé | dono de 1 imóvel em prédio com portaria |
| Anfitrião, R$ 39 por mês | o mesmo do Essencial, para até 3 imóveis e prédios diferentes | dono de 2 ou 3 imóveis, o grupo que comprou no painel |
| Gestor, R$ 99 por mês | o mesmo, para até 10 imóveis; de 11 a 20 imóveis, R$ 179 por mês | gestor pequeno sem PMS |

Em todos os planos pagos:

- **Teste grátis de 30 dias**, com cartão (o core não faz teste sem cartão). Responde a "testar um mês sem pagar".
- **Anual com dois meses de desconto:** Essencial R$ 190, Anfitrião R$ 390, Gestor R$ 990 por ano.
- **Página "onde ficam os dados"**, mostrada ao hóspede no link: o que se pede, quem vê, quando apaga. Responde à
  objeção mais citada (22 de 50) e aos 8 compradores que pediram isso por escrito.
- **Modelo de mensagem ao síndico**, para apresentar a lista padronizada. Responde à condição de 45 de 50 compradores
  (a portaria aceitar o formato), sem prometer que ela aceita.
- **Garantia:** cancelamento pelo portal da Stripe a qualquer hora, e reembolso integral nos 7 primeiros dias depois da
  primeira cobrança, pelo painel da Stripe (reembolso pela tela fica fora do core). Com 40 clientes, um pedido por
  mês custaria R$ 39.

## Preço por mercado

| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Brasil | BRL | R$ 19 (1 imóvel), R$ 39 (até 3), R$ 99 (até 10), R$ 179 (até 20) por mês | US$ 3,80, US$ 7,80, US$ 19,80, US$ 35,80 | Hospeda R$ 39,90 até 3 imóveis (a confirmar); HotelGestão R$ 99 até 3 e R$ 249 até 10 | Cartão pela Stripe (3,99% + R$ 0,39); Pix só por convite, Boleto como opção depois | Lançamento |
| Espanha | EUR | € 4 por imóvel por mês, só se o produto passar a enviar ao SES.Hospedajes | US$ 4,70 (€ 1 = US$ 1,17, câmbio do `market.md`) | Chekin € 3,95 por imóvel por mês | Cartão em euros; Bizum depois | Expansão, 1ª |
| Portugal | EUR | € 4 por imóvel por mês, com a mesma condição (envio ao SIBA) | US$ 4,70 | Chekin € 3,95 | Cartão em euros; MB Way depois | Expansão, 2ª |

Na Espanha e em Portugal o preço é por imóvel porque é assim que o Chekin cobra, e a faixa aceitável do painel espanhol
vai de € 1 a € 8, com ponto de indiferença em € 3 (`founder/pricing-curve-es.md`). Não rodei o CFO para esses
mercados: nenhum deles é de lançamento, e o produto só entra lá com o envio automático, que é outra conta de custo.

## Faixa de preço

- **Painel brasileiro** (49 respostas válidas): faixa aceitável de R$ 6,10 a R$ 25 por imóvel, menor resistência em
  R$ 9,10, indiferença em R$ 12,10. Mediana de "caro" em R$ 25 e de "caro demais" em R$ 35.
- **Concorrentes brasileiros:** R$ 39 a R$ 99 por mês para até 3 imóveis, com calendário e financeiro junto. Nenhum
  monta a lista da portaria.
- **Escolha:** R$ 19 para 1 imóvel fica acima da indiferença e abaixo do teto do painel, no ponto em que "começa a
  pesar", e é o preço que os 2 compradores aceitaram. R$ 39 até 3 imóveis empata com o Hospeda (preço a confirmar), que faz mais coisa e
  não faz a lista. O plano Gestor fica abaixo do HotelGestão (R$ 99 contra R$ 249 até 10).

## Unit economics

Do `founder/cfo.md`, plano Anfitrião, em dólar:

- **Margem por venda:** US$ 7,36 por cliente-mês, 94% do preço, depois de Stripe (US$ 0,39) e Firebase (US$ 0,05,
  estimativa).
- **Ponto de equilíbrio:** 3 clientes pagantes por mês cobrem a infra fixa de US$ 21. Só com o Essencial, 7.
- **Ano 1:** com 2 clientes no mês 1 e 40 no mês 12 (estimativa), receita de US$ 1.739 (R$ 8.695) e lucro operacional de
  US$ 1.389 (R$ 6.945). Recupera o gasto inicial de US$ 12 no mês 3.
- **O que mais pesa:** a rampa. Com 20% menos clientes, o lucro do ano cai para US$ 1.061; com preço 10% menor, para
  US$ 1.215.

A conta é antes de impostos e não inclui o tempo de construção.

## Custos da infra

Nenhum app do portfólio está no ar (todos os `outcome.md` têm `lancamento: null`), então a infra fixa é toda desta
ideia.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês, exigido para uso comercial | [Vercel](https://vercel.com/docs/plans/pro-plan), 2026-12-18 |
| Firebase Blaze | pago por uso, perto de zero no MVP; estimativa de US$ 0,05 por cliente-mês. Blaze por causa do upload de documento, quando o prédio exige | [Firebase](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans), 2026-12-18 |
| Stripe, cartão nacional | 3,99% + R$ 0,39 por cobrança: R$ 1,15 no Essencial, R$ 1,95 no Anfitrião, R$ 4,34 no Gestor | [Checkout Page](https://checkoutpage.com/blog/stripe-international-fees), 2026-12-18; a [página da Stripe Brasil](https://stripe.com/br/payments/pricing) não mostrou a tabela, conferir no painel da conta |
| Stripe, Pix | 1,19%, só por convite | [quasa.io](https://quasa.io/pt/media/stripe-ou-mercado-pago-o-prazo-de-recebimento-vira-parte-da-taxa), 2026-12-18 |
| Resend | grátis até 3.000 e-mails por mês e 100 por dia; Pro a US$ 20 por mês depois disso | [Resend](https://resend.com/docs/knowledge-base/what-is-resend-pricing), 2026-12-18 |
| Domínio | cerca de US$ 12 por ano, estimativa | registrado só depois da graduação |

O MVP não usa API do WhatsApp (o envio é por `wa.me`) nem modelo de IA, então não há custo por mensagem nem por uso.

## Expansão

Nada daqui entra no MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Envio automático ao SES.Hospedajes e ao SIBA, a € 4 por imóvel | anfitrião na Espanha e em Portugal | o Chekin cobra € 3,95 por imóvel por mês por isso ([Chekin](https://chekin.com/pt/preco/)); 31 de 50 compradores espanhóis pediram o envio |
| Licença para o condomínio ou a administradora: todos os anfitriões do prédio no mesmo formato | síndico, administradora | a Igoove é contratada pelo condomínio para a portaria ([Stays](https://stays.net/blog/integracao-igoove-e-stays/)); o Airbnb fechou protocolo com a Lello, administradora de condomínios ([Airbnb](https://news.airbnb.com/br/airbnb-e-lello-se-unem-para-aprimorar-gestao-e-seguranca-em-condominios/)) |
| Guia traduzido por IA para o idioma do hóspede | anfitrião com hóspede estrangeiro | evidência fraca: o Touch Stay cobra US$ 99 por ano pelo guia digital ([Touch Stay](https://touchstay.com/pricing-page?hsLang=en)), e não conferi se a tradução é cobrada à parte; traz custo por uso, que precisa entrar no preço |
| Plano acima de 20 imóveis | gestor que cresce | o HotelGestão vende planos de até 30 e 80 imóveis ([HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada)) |
| Importar a reserva do Airbnb pelo calendário (iCal) | quem cansa de criar reserva à mão | os sistemas brasileiros de R$ 39 a R$ 99 vendem calendário integrado; integração fica fora do core |

## Perguntas em aberto

- **Modelo de cobrança** (pergunta no card): assinatura por faixa de imóveis (recomendado), por imóvel, pacote de
  créditos por reserva ou licença para o condomínio.
- A taxa da Stripe no Brasil veio de fontes de terceiros; conferir no painel da conta antes de publicar preço.
- Ninguém pagou ainda: os dois compradores do painel são simulados. A lista de espera com preço, condição do conselho,
  pode usar os planos daqui.
