---
etapa: market
veredito: continue
data: 2026-12-11
resumo: "Aprovada: o nicho é o filho adulto que presenteia a mãe ou o pai. Lançamento no Brasil e nos EUA. 26 de 100 compradores simulados comprariam, no teto; a maior trava é a confiança num site novo, não o preço."
---

# Mercado: Música de Presente

> **Etapa:** Mercado (`/market`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: o nicho é o filho adulto que presenteia a mãe ou o pai. Lançamento no Brasil e nos EUA. 26 de 100
> compradores simulados comprariam, no teto; a maior trava é a confiança num site novo, não o preço.
>
> **Próximo passo:** a Monetização define o preço em reais e em dólar (a faixa de R$ 39,90 a R$ 49,90 e de US$ 19,99
> a US$ 24,99 saiu do painel) e responde como o produto ganha a confiança de quem nunca ouviu falar dele.

## Nicho

**Filho ou filha adulta, de 28 a 45 anos, que quer dar à mãe ou ao pai um presente que emocione** (Dia das Mães,
Dia dos Pais, aniversário), e não sabe o que dar de novo. É o menor grupo em que a ideia pega: no painel completo,
11 de 30 compradores desse perfil comprariam (37%), contra 26 de 100 no total. No Brasil são 7 de 15 (47%); nos EUA,
4 de 15 (27%). A amostra por grupo é pequena, então vale como direção, não como medida.

O canal sem anúncio pago é o vídeo da reação de quem recebe, mostrado em stories e TikTok, e a busca de cauda longa
na semana anterior à data ("música personalizada para mãe", "custom song for mom"). O convite "crie uma para
alguém" na página do presente fecha o ciclo; a conversão dele continua sendo hipótese.

Fora do primeiro corte: o casal jovem (3 de 18 no Brasil, 1 de 18 nos EUA) paga menos e compara mais, e o amigo
ou colega no casamento tem a melhor taxa nos EUA (6 de 12), mas com 12 pessoas não dá para apostar nisso. Os dois
ficam para depois.

## Persona

**Camila, 34 anos, analista de marketing em São Paulo.** Mora longe da mãe, que faz 60 anos em maio. Já deu
flores, perfume e jantar. Procura "presente diferente" no Instagram e no Google uma semana antes da data, e foi isso
que a levou a ler guias de presente com IA. Quem aprova a compra é ela mesma; o irmão só divide o valor se ela
pedir. O gatilho é a data na agenda, e o que a faz pagar é ouvir, antes, uma prévia com o nome da mãe e uma
lembrança que só a família conhece.

A mesma pessoa nos EUA é o **Daniel, 36 anos, que compra para o pai no aniversário de 65**: a diferença é o dólar, o
cartão e a concorrência em inglês. A persona é composta a partir do painel e do `customer.json`; não vem de
entrevista com cliente real.

## Objeções

Contadas nas respostas do painel completo (100 compradores simulados, 50 por país), por palavra-chave: uma resposta
pode entrar em mais de uma linha.

| Objeção | Quantos no painel | Resposta do produto |
| --- | ---: | --- |
| Não conheço o site, não sei se a música chega a tempo e se a cobrança é séria | 37 | Prazo escrito na página ("pronta em minutos, agendada para o dia"), refazer ou devolver o dinheiro, empresa identificada e, antes do lançamento, músicas de exemplo reais. Sem avaliações de clientes de verdade, esta objeção não some: cerca de 60 dos 100 pediriam avaliações ou exemplos reais. |
| Música de IA é "presente sem esforço" | 18 | O comprador escreve a história e edita a letra; a música só é gerada depois. O produto não esconde a IA: quem entrevista e revisa é a pessoa. Quanto a parecer preguiça, só a prévia com a história dela convence. |
| Faço de graça no Suno com o ChatGPT | 17 | O produto não impede isso. Entrega a entrevista no lugar do prompt, a pronúncia do nome e o presente pronto para abrir. Segue como hipótese até o teste lado a lado da Monetização. |
| Medo de mandar fotos e histórias da família a um site novo | 16 | Política de retenção em linguagem simples, botão para apagar tudo depois da entrega e nada de dado do comprador para treinar modelo. 12 pediriam exatamente isso. |
| A letra sai genérica ou o nome vem errado | 14 | Campo "como se fala" nos nomes, letra editável e prévia de 30 segundos com a história antes de pagar. 55 dos 100 dizem que o que os faria comprar é uma prévia com a história certa. |

Preço aparece em sexto lugar como objeção escrita (14 respostas) e como motivo declarado de recusa em 20 das 74
recusas, três quartos delas nos EUA (15 de 20). No Brasil, a recusa é sobretudo confiança (23 de 37).

## Mercados

Câmbio aproximado de R$ 5,5 por dólar, sem fonte consultada; a Monetização confere.

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt-br | Innovario (R$ 89); músicos no Hotmart e no Casamentos.com.br; CustomSong e musicmake.ai com página em pt, cobrando em dólar | R$ 89 (cerca de US$ 16); painel aceita até cerca de R$ 50 como "caro mas compraria" (mediana R$ 49,90); oferta testada R$ 39,90 | Cartão; Pix na Stripe só por convite para conta brasileira | **Lançamento** | 13 de 50 comprariam (26%) e 7 de 15 no nicho; só um concorrente local com preço público, mais caro que a oferta; Dia dos Namorados (12/06) e Dia das Mães movimentam gasto de R$ 185 a R$ 271 por pessoa. Limite: R$ 39,90 rende cerca de US$ 7 por venda | [Asaas](https://www.asaas.com/000/c/n53itcfvlk9266d3), [CNN Brasil](https://www.cnnbrasil.com.br/economia/financas/metade-das-pessoas-pretende-gastar-ate-r-300-no-dia-dos-namorados/), [Stripe Pix](https://docs.stripe.com/payments/pix) |
| EUA | en | Songfinch (US$ 179 a US$ 300; Instant Song US$ 29,99), CustomSong e FlowSong (US$ 24,99), GiftSong (a partir de US$ 17,99), musicmake.ai (US$ 9,99), Songifted (US$ 49) | US$ 9,99 a US$ 49 por IA; painel: mediana "caro mas compraria" US$ 24,99, "não compraria" US$ 35 | Cartão | **Lançamento** | 13 de 50 comprariam (26%); é onde há prova de demanda (Songfinch, 23.606 avaliações; mais de 350 mil músicas vendidas, número da empresa) e o maior ticket em dólar. Concorrência alta e a busca em inglês já é ocupada; recusa por preço é 15 de 37 | [Trustpilot](https://uk.trustpilot.com/review/songfinch.com?page=4), [SimilarLabs](https://similarlabs.com/pt/p/customsong-ai-music-generator), [Songfinch](https://play.songfinch.com/custom-song-for-any-occasion) |
| Portugal | pt-pt | Os mesmos de língua portuguesa; nenhum com preço em euro achado | sem preço local achado; a Monetização propõe em euro, perto do preço do Brasil convertido | Cartão; MB Way na Stripe (euro) | **Expansão 1** | Não exige idioma novo: reaproveita o pt-br do lançamento, com ajuste de vocabulário. Mercado pequeno | [Stripe, métodos](https://docs.stripe.com/payments/payment-methods/payment-method-support) |
| México | es | CustomSong, GiftSong e musicmake.ai com página em es; vendedor no Hotmart | cerca de € 25 (US$ 27) em euro; nenhum preço em peso achado | Cartão; OXXO na Stripe (peso, de MX$ 10 a MX$ 10.000) | **Expansão 2** | Idioma novo no produto, mas a concorrência é a mesma dos EUA com páginas traduzidas; o substituto grátis aparece na imprensa como primeira resposta. Sem painel de compradores neste mercado | [UnoTV](https://www.unotv.com/estilo-de-vida/cancion-personalizada-para-mama-usando-ia-gratis-y-hecha-con-amor/), [Stripe OXXO](https://docs.stripe.com/payments/oxxo), [Jotform](https://form.jotform.com/260822225382049) |
| Espanha | es | Os mesmos do México | € 25 (US$ 27) | Cartão; Bizum na Stripe (euro, de € 0,50 a € 5.000) | **Expansão 2** | Entra junto com o México: mesma tradução, meio de pagamento local e preço em euro | [Stripe Bizum](https://docs.stripe.com/payments/bizum) |
| Reino Unido, Canadá, Austrália | en | Os mesmos dos EUA | Preço em dólar do lançamento, convertido para libra e dólares locais | Cartão | **Expansão 3** | O mesmo produto e a mesma copy dos EUA, só com a moeda; o Songfinch já vende ali. Entra depois de provar o loop nos EUA | [Trustpilot](https://uk.trustpilot.com/review/songfinch.com?page=4) |
| Colômbia, Argentina, Chile | es | Os mesmos do México | sem preço local achado | Não conferido na Stripe | **Expansão 4** | Mesma tradução do México, mas sem método de pagamento local conferido e sem dado de demanda. Argentina tem câmbio instável: confira antes de abrir | nenhuma achada nesta etapa |

Nenhum mercado-alvo saiu. O espanhol não foi para o lançamento porque o painel não o cobriu (50 compradores
brasileiros e 50 americanos) e porque a decisão de abrir um terceiro idioma pode esperar o primeiro dado real do
Brasil e dos EUA.

## O que o painel completo mudou em relação à triagem

- **Compra:** 26 de 100 (26%) contra 3 de 20 (15%) no painel rápido. A diferença não prova melhora: o painel
  completo viu preço local, prévia, garantia de reembolso e Pix no texto, e o painel rápido, não. Em ambos, é o teto,
  porque modelo de linguagem tende a concordar.
- **A trava principal mudou de preço para confiança.** Na triagem, as objeções mais repetidas eram preço e "faço
  de graça". Agora, entre as recusas, 40 de 74 são confiança (23 no Brasil, 17 nos EUA) e 20 são preço (15 nos EUA e 5
  no Brasil). O preço de R$ 39,90 não afastou o brasileiro; o site desconhecido, sim.
- **O que traria o comprador de volta:** avaliações ou exemplos reais (61 de 100), prévia com a história certa
  (55), prazo garantido (21) e privacidade com opção de apagar (12). A Monetização e a marca precisam resolver
  isso antes de tentar preço.
- **Preço por mercado:** o brasileiro tem mediana de "caro mas compraria" em R$ 49,90 e de "não compraria" em
  R$ 79,45; o americano, US$ 24,99 e US$ 35. A oferta de US$ 19,99 está no limite do "caro" nos EUA. Algumas
  respostas de personas brasileiras vieram em dólar, então as medianas por país são aproximadas.
- **Compra repetida:** nenhum comprador simulado disse que compraria mais de uma vez no primeiro mês. A pergunta
  "por que pagar de novo no ano" continua sem fonte e fica para a Monetização.

## Perguntas em aberto

Nenhuma para quem acompanha. Dois mercados de lançamento (Brasil e EUA) e a ordem de expansão saíram dos números
acima, sem empate. Registrado como decisão: Brasil primeiro por ter um só concorrente local com preço e a menor
disputa de busca; EUA em paralelo por ter o maior ticket em dólar.
