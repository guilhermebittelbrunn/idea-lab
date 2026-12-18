---
etapa: market
veredito: continue
data: 2026-12-17
resumo: "Aprovada com ressalva: o lançamento é só o Brasil, para quem aluga de 2 a 20 apartamentos em prédio com portaria. O painel de 100 compradores simulados teve 2 compras (4% no Brasil, 0% na Espanha), então o porteiro aceitar a lista e o anfitrião pagar por ela seguem sem prova."
---

# Mercado: Guia do Hóspede

> **Etapa:** Mercado (`/market`) · **Resultado:** Aprovada com ressalva · 2026-12-17
>
> Aprovada com ressalva: o lançamento é só o Brasil, para quem aluga de 2 a 20 apartamentos em prédio com portaria. O
> painel de 100 compradores simulados teve 2 compras (4% no Brasil, 0% na Espanha), então o porteiro aceitar a lista e
> o anfitrião pagar por ela seguem sem prova.
>
> **Próximo passo:** a Monetização testa cobrança por reserva contra a mensalidade de R$ 19 e decide o que o plano
> grátis inclui, porque 6 dos 50 compradores brasileiros pediram teste ou cobrança só com reserva.

## Nicho
O menor grupo que sente o problema forte é o **anfitrião de 2 a 20 apartamentos de temporada em prédio com portaria,
que anuncia no Airbnb ou no Booking e não usa PMS**. É o único segmento do painel brasileiro em que houve compra: dos
15 donos de 2 ou 3 imóveis, 2 compraram (13%). Dos 20 donos de 1 imóvel e dos 15 gestores de 4 a 20 imóveis, ninguém
comprou. O dono de 1 imóvel segue como base do plano grátis, que alimenta o rodapé, e não como cliente pago. O
gestor de 4 a 20 imóveis segue na tabela de preço (R$ 15 por imóvel), mas o painel não deu nenhum comprador nesse grupo.

Alcançável sem anúncio pago: grupos de anfitriões no Facebook e no WhatsApp, onde a pergunta "como mando a lista ao
porteiro" aparece, e o link do guia que cada hóspede abre. Os dois compradores que disseram sim têm o mesmo
gatilho: a portaria já ligou por causa de um nome faltando na lista.

## Persona
**Dono de 2 ou 3 apartamentos de temporada em capital ou cidade de praia, entre 30 e 55 anos, que responde hóspede
no chat do Airbnb entre uma tarefa e outra.** O gatilho de compra é a portaria barrar ou ligar por causa de um nome
ou de uma placa que faltou, e a avaliação ruim que vem depois. Ele decide e paga sozinho, com cartão. Quem aprova na
prática é o porteiro ou o síndico, que aceita ou recusa o formato da lista. Ele já resolve com WhatsApp e Google
Forms e só troca se a lista sair pronta, no formato do prédio, sem ele digitar.

## Objeções
Contagem sobre as 50 respostas do painel brasileiro, pelo texto da objeção principal (uma resposta pode citar mais de
uma). O painel é simulado e o número é teto, não previsão.

| Objeção | Quantos no painel | Resposta do produto |
| --- | --- | --- |
| O hóspede subir documento e placa num site que não conhece, com medo de LGPD | 22 | O link vem do anfitrião que o hóspede escolheu. O produto pede só nome, número do documento e placa, mostra o aviso de LGPD, diz onde os dados ficam e apaga depois da estadia. Dá para responder no MVP, e 8 compradores pediram essa explicação escrita |
| O hóspede não preencher o link e o anfitrião ter que cobrar pelo WhatsApp | 22 | Dá a metade da resposta: o produto não cobra o hóspede por conta própria. O anfitrião reenvia o link, e o `/screens` desenha o lembrete. Não dá para prometer taxa de preenchimento |
| O porteiro ou o síndico aceitar o formato da lista | 20 (45 de 50 citam a portaria como condição para mudar de ideia) | Não dá para provar por fonte pública. O modelo por prédio (campos e ordem) existe para isso, mas só um teste com um porteiro responde. Fica como risco aberto |
| Já pagar um sistema ou achar que o Airbnb ou o PMS fazem de graça | 13 | Só responde em parte: o produto faz a lista da portaria, que os sistemas lidos não mencionam. Quem já paga R$ 39 a R$ 99 tem pouco motivo para pagar mais, e o produto não tenta trocá-los |
| Preço e mensalidade pesam para quem aluga pouco | 7 (6 pedem teste, cobrança só com reserva ou por reserva) | Em aberto: o `/monetize` compara mensalidade com cobrança por reserva |
| Já resolve de graça com WhatsApp e Forms | 6 como objeção principal, 29 como motivo de recusa | A lista pronta no formato do prédio e o código liberado só no dia são o que o Forms não faz. Quem tem 1 imóvel e aluga pouco fica no grátis |

## Mercados
Os preços em dólar usam o câmbio de R$ 5,30 por dólar do `idea.md` e € 1 = US$ 1,17 (o mesmo que a Triagem usou para o
Chekin); nenhum dos dois foi conferido nesta rodada.

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt-br | HotelGestão, Hospeda, Hospedei, Hostfully, Smoobu, Stays com Igoove; nenhum monta a lista da portaria | R$ 19 por imóvel por mês (US$ 3,60) proposto; sistemas brasileiros R$ 39 a R$ 99 por mês (US$ 7,50 a US$ 18,70); no painel, o preço "caro" mediano é R$ 25 (US$ 4,70) e o teto aceito é R$ 25 | Cartão pela Stripe; o Pix tem a ressalva de elegibilidade do `PAYMENTS.md` | **Lançamento** | A lista da portaria é uma necessidade do condomínio brasileiro, o Airbnb recomenda a lista aos anfitriões, e ninguém que li a monta. Única compra do painel veio daqui | [Airbnb, guia de anfitriões 2026](https://news.airbnb.com/wp-content/uploads/sites/4/2026/08/2026_guia_anfitrioes.pdf), [HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada), consulta em 2026-12-17 |
| Espanha | es | Chekin, Check-in Scan, Lodgify, Smoobu | Chekin € 3,95 por imóvel por mês (US$ 4,60); no painel, a oferta de € 5 (US$ 5,85) ficou acima do teto aceito, que é € 8 no máximo e cerca de € 3 no ponto de menor resistência | Cartão pela Stripe em euros; Bizum é o equivalente do Pix e fica para depois de a cobrança por cartão provar | **Expansão, 1ª** | Demanda forte por obrigação: o registro de viajeiros no SES.Hospedajes vale desde 2 de dezembro de 2024, com prazo de 24 horas ([Smoobu](https://www.smoobu.com/es/?p=87057), [Chekin](https://chekin.com/blog/registro-de-viajeros-ses-hospedajes-2025/)), e a Espanha tem 341.001 viviendas turísticas em maio de 2026 ([INE, via Forbes](https://forbes.es/forbestravel/964774/la-vivienda-turistica-cae-un-107-y-marca-uno-de-los-mayores-retrocesos-historicos/)). Fica fora do lançamento por quatro motivos: 0 de 50 compradores comprariam, 39 de 50 pedem que o produto **envie** ao SES (o MVP só ordena os dados, o envio automático ficou fora), 10 já usam Chekin, e o preço de € 3 a € 4 é o do Chekin, que já resolve o envio. A busca de 2026-12-17 não achou preço do Check-in Scan nem do Chekin além do que a Triagem já tinha |
| Portugal | pt-pt | Chekin, Check-in Scan, Guesty, Lodgify | € 3,95 no Chekin (US$ 4,60) | Cartão em euros; MB Way é o equivalente local do Pix | **Expansão, 2ª** | Obrigação de comunicar ao SIBA, com o mesmo problema da Espanha: o produto só ordena os dados e o mercado de registro está ocupado. Não rodei painel em Portugal; entra depois da Espanha porque o idioma de interface é o mesmo do Brasil. Fonte da Triagem: [GuestReady](https://www.guestready.com/pt/blog/siba-comunicacao-boletim-sef-aima/) |
| México, Argentina, Chile, Colômbia | es | não pesquisado a fundo | sem preço | Cartão em moeda local; SPEI e CoDi no México | **Fora** | A Triagem não achou regra de portaria nem hábito de lista de hóspedes nesses países. Sem o diferencial local, sobra só o guia da casa, que Hostfully e Touch Stay já vendem. Volta se um deles mostrar condomínio com portaria exigindo lista |
| EUA, Reino Unido, Canadá, Austrália | en | Touch Stay, Hostfully, Guesty, Hospitable | Touch Stay US$ 99 por ano por imóvel; Hostfully a partir de US$ 19 por mês | Cartão em dólar; Venmo e Zelle não entram em assinatura | **Fora** | O diferencial é a lista da portaria do condomínio brasileiro, e não achei equivalente nesses mercados. Sem ele, o produto é um guia da casa em mercado cheio, com o plano grátis do Hostfully. Fonte: [Touch Stay](https://touchstay.com/pricing-page?hsLang=en), consulta em 2026-12-17 |

Idiomas: o link do hóspede sai em pt-br, en e es, porque o core já traz os três e o hóspede estrangeiro de um
apartamento no Brasil lê inglês ou espanhol. O guia da casa fica no idioma do anfitrião. O painel de compradores
foi em pt-br e es, na moeda de cada país.

Achado desta rodada: o Supremo Tribunal da Espanha anulou em maio de 2026 o registro único de aluguéis de curta
duração ([OCU](https://www.ocu.org/fincas-y-casas/gestion/alquiler/analisis-gratis/2026/01/obligacion-anual-alquileres-temporales),
[Idealista](https://www.idealista.com/news/node/883479), resumo da busca, não li a sentença). Isso é outro registro, o
da licença do imóvel, e não o do SES.Hospedajes, que o painel citou. A situação pode mudar para quem expande.

## O que o painel completo mudou em relação à triagem
- **Compra:** 2 de 50 no Brasil (4%), contra 0 de 20 na triagem; 0 de 50 na Espanha. Os dois compradores têm o gatilho
  "a portaria já me ligou por causa de um nome faltando". Continua sendo teto, e os dois são o mesmo perfil
  (dono de 2 ou 3 imóveis, "precisa" como motivo).
- **Motivos de recusa no Brasil:** hábito 29, confiança 14, preço 5, necessidade 2 (compraram). A triagem tinha hábito
  15, preço 4 e necessidade 1. A confiança (documento no link de terceiro) sobe de peso com 50 respostas.
- **Preço no Brasil:** a faixa aceitável vai de R$ 6,10 a R$ 25, com o ponto de menor resistência em R$ 9,10 e o
  de indiferença em R$ 12,10. R$ 19 fica **acima do ponto de indiferença e abaixo do teto**, ou seja, na zona de
  "começando a pesar". A Triagem tinha achado "caro" em R$ 23,50; agora a mediana é R$ 25. A curva fala em "$" no
  arquivo, mas os valores são reais (`founder/pricing-curve.md`).
- **Preço na Espanha:** faixa aceitável de € 1 a € 8, ponto de indiferença em € 3. A oferta de € 5 fica no meio, e a
  recusa não é por preço, é porque o produto não envia ao SES (`founder/pricing-curve-es.md`).
- **O que mudaria a resposta:** no Brasil, 45 de 50 citam a portaria aceitar a lista, 28 pedem a lista sem digitar
  nada e 8 pedem explicação clara dos dados. Na Espanha, 31 de 50 pedem envio automático ao SES, 33 pedem explicação
  de dados e RGPD e 14 pedem integração com Chekin, PMS ou gestor.
- **Nenhum critério do scorecard caiu por causa do mercado.** Demanda, concorrência e canal continuam como na
  Triagem. A nota 25 de 35 segue no mínimo, e o `/decide` revisa. Por isso o veredito é `continue`, com as duas
  provas abaixo no topo dos riscos.

## Perguntas em aberto
Nenhuma para quem acompanha: só um país no lançamento, sem empate. Riscos que as próximas etapas testam:
- Um porteiro ou síndico aceita o formato da lista (45 de 50 compradores põem isso como condição).
- Alguém paga R$ 19 por imóvel todo mês, ou a cobrança por reserva funciona melhor (`/monetize`).
- O hóspede preenche o link sem o anfitrião cobrar (22 de 50 duvidam).
- A Espanha só volta se o produto passar a **enviar** ao SES.Hospedajes; isso é integração fora do core e decisão de
  uma rodada futura.
- Hospeda aparece na Capterra a R$ 199 (período não confirmado), contra R$ 39,90 do resumo da Triagem. O preço do
  concorrente mais próximo continua não confirmado.
