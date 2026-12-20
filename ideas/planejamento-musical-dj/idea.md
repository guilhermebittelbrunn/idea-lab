---
id: planejamento-musical-dj
title: Roteiro Musical
status: proposed
etapa: idea
veredito: continue
data: 2026-12-20
resumo: "Rascunho pronto: o DJ de casamento e 15 anos planeja as músicas com o cliente por link e recebe os pedidos dos convidados por QR, por US$ 12 (R$ 59) por mês, em espanhol e português. Vibo e EMP DJ cobram de US$ 67 a US$ 179; o SongBoard dá o planejamento de graça, em inglês."
---

# Roteiro Musical

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a triagem · 2026-12-20
>
> Rascunho pronto: o DJ de casamento e 15 anos planeja as músicas com o cliente por link e recebe os pedidos dos convidados por QR, por US$ 12 (R$ 59) por mês, em espanhol e português. Vibo e EMP DJ cobram de US$ 67 a US$ 179; o SongBoard dá o planejamento de graça, em inglês.
>
> **Próximo passo:** a Triagem confere se o SongBoard grátis e os apps de pedido por QR já atendem em espanhol e português; se atenderem, Disposição a pagar fica em 2.

Para DJs autônomos de casamento, 15 anos e festas de família: um link onde o cliente monta as músicas de cada
momento da festa e um QR onde os convidados pedem música, tudo num roteiro só, em espanhol e português.

"Roteiro Musical" é nome de trabalho; o nome visível sai da Marca (`/brand`) e precisa funcionar em espanhol. A
ideia vem do item 4 de uma lista anterior ("Lista de músicas pra festa de família", R$ 19 em PDF). A lista vendia
uma vez e concorria com playlists grátis. Aqui quem paga é o DJ contratado, que trabalha com festa toda semana.

## Problema

Antes de cada casamento, 15 anos ou aniversário, o DJ precisa saber as músicas de cada momento (entrada, valsa,
bolo, abertura da pista), o que não pode tocar, a pronúncia dos nomes e o horário de cada parte. Hoje isso chega
por WhatsApp, áudio, print de playlist e formulário montado à mão. O Casamentos.com.br publica um guia só com as
perguntas que o casal deve fazer ao DJ, e o forms.app oferece um "Questionário para DJ de casamento" pronto em
português e em espanhol
([Casamentos.com.br](https://www.casamentos.com.br/artigos/tudo-o-que-voce-deve-perguntar-ao-dj-do-seu-casamento--c5999),
[forms.app pt](https://forms.app/pt/modelos/questionario-para-dj-de-casamento),
[forms.app es](https://forms.app/es/plantillas/cuestionario-para-dj-de-boda), consulta em 2026-12-20). Os dois
existem porque o processo é manual.

Na festa, os pedidos dos convidados chegam no ouvido do DJ, no meio do barulho, sem fila e sem como dizer "essa o
casal pediu para não tocar".

O custo é tempo e risco: cada evento pede uma ou duas conversas de alinhamento e uma lista montada à mão, e um erro
(a música errada na entrada, o nome da debutante pronunciado errado) cai na reputação do DJ, que vive de indicação.
Um evento rende de R$ 950 a R$ 20 mil a uma empresa de som e luz listada no Casamentos.com.br
([Soundplay](https://www.casamentos.com.br/musica-de-casamento/soundplay-som-e-luz--e422697), 2026-12-20).

## Público

- **Quem paga:** DJ autônomo ou pequena empresa de som e luz que faz casamentos, 15 anos e festas de família,
  com alguns eventos por mês.
- **Quem usa de graça:** o cliente (noivos, a família da debutante ou do aniversariante) e os convidados.

## Mercados-alvo

Espanhol e português no lançamento; inglês fica para a expansão.

- **Espanhol (México, Colômbia, Argentina, Espanha, Chile):** a festa de 15 anos e o casamento com DJ são o
  padrão, e os momentos mudam (vals, cambio de zapatos, brindis, hora loca). Cartão pela Stripe; no México a
  Stripe tem o OXXO, e a Triagem confere se ele vale para assinatura.
- **Português (Brasil e Portugal):** mesmo problema. Cartão pela Stripe nos dois; no Brasil, Pix Automático e
  Boleto, se a conta for elegível ([`core/docs/PAYMENTS.md`](../../core/docs/PAYMENTS.md)); em Portugal, o MB Way
  só se a Stripe aceitar em assinatura.
- **Inglês (EUA, Reino Unido, Canadá, Austrália):** fica para depois, não sai. Lá o Vibo, o EMP DJ, o DJ
  Intelligence e o SongBoard já atendem, e a entrada só vale com o produto provado em espanhol e português.

Nenhum dos concorrentes achados mostra interface em espanhol ou português. A loja do Vibo no México tem a página
traduzida, mas não diz se o app do cliente está em espanhol
([App Store MX](https://apps.apple.com/mx/app/vibo/id1021097851), 2026-12-20). A Triagem confere isso antes de
chamar os mercados de espanhol e português de vazios.

## Solução

O MVP:

- **Evento:** data, tipo e momentos-modelo por tipo (casamento, 15 anos, aniversário), em espanhol e português.
- **Link do cliente, sem login:** músicas por momento, "tem que tocar", "não pode tocar", nomes com pronúncia e
  horários. As músicas entram como texto (nome e artista), sem catálogo.
- **Sugestões do próprio DJ:** em cada momento, o link mostra as músicas que os clientes daquele DJ mais
  escolheram antes. A lista cresce a cada evento.
- **QR dos convidados:** página sem login para pedir música na festa. Ela avisa quando a música está na lista do
  "não pode tocar".
- **Fila no celular do DJ:** os pedidos aparecem por ordem, com pedidos repetidos somados. A tela recarrega a
  cada poucos segundos, sem tempo real.
- **Roteiro em PDF** para a equipe e o cerimonial, e **calendário do mês** com o que cada cliente ainda não
  preencheu.

Fica de fora: integração com Spotify e com software de DJ (Serato, rekordbox, VirtualDJ), app nativo, contrato,
orçamento e cobrança do cliente, e votação ao vivo.

## Por que agora

- **O líder subiu o piso.** Em 2025, o Vibo aposentou os planos menores e ficou em US$ 179 por mês, ou US$ 149 por
  mês no anual ([Vibo](https://help.vibodj.com/en/articles/10860850-introducing-vibo-pro), artigo de 2025-11-10,
  consulta em 2026-12-20). Quem faz poucos eventos por mês ficou sem opção paga barata entre as que planejam com o
  cliente.
- **O convidado já sabe usar QR para pedir.** Apps de pedido por QR sem download têm base grande: o Rekwest diz
  ter mais de 285 mil usuários na App Store
  ([Rekwest](https://apps.apple.com/us/app/rekwest-song-requests/id6468363286), 2026-12-20). Falta juntar o
  pedido da festa ao planejamento feito antes com o cliente.

## Diferencial

O que o DJ usa hoje e o que cada alternativa não faz:

- **WhatsApp, playlist colaborativa do Spotify e formulário (forms.app, Google Forms, Jotform):** grátis, mas não
  separam por momento, não têm lista do que não tocar, não juntam os pedidos dos convidados e não dão ao DJ a
  visão de todos os eventos do mês. O DJ remonta tudo à mão para cada festa.
- **SongBoard grátis:** é o substituto mais forte. Dá eventos e anfitriões ilimitados para um DJ, com músicas e
  cronograma ([SongBoard](https://songboard.app/pricing), 2026-12-20). A página não mostra pedido de convidados por
  QR nem outro idioma além do inglês, e o PDF do roteiro só vem no plano de US$ 49,99 por mês.
- **Apps de pedido por QR (Tell the DJ, Rekwest, nosongrequests, Song Requests do Wix):** resolvem só a festa.
  Não sabem o que o cliente pediu e o que vetou antes.
- **Vibo e EMP DJ:** fazem o planejamento completo, mas cobram de US$ 67 a US$ 179 por mês, sem plano grátis, e
  são feitos para empresas de DJ dos EUA.

O que este produto faz e nenhum dos achados faz junto: planejamento por momento com os momentos de cada país (a
valsa, o cambio de zapatos), o veto do cliente valendo na hora do pedido do convidado, e tudo em espanhol e
português. Com o uso, ele acumula as músicas que os clientes do DJ escolheram em cada momento, e isso vira
sugestão para o próximo cliente: um concorrente que traduza a interface não leva esse histórico.

Preço de autônomo sozinho não é diferencial. Se a Triagem achar o SongBoard ou o Vibo em espanhol, o que sobra é
o QR com o veto e os momentos locais, e a nota de Disposição a pagar cai.

## Primeiros clientes

- **Diretórios de fornecedores:** o Casamentos.com.br lista DJs de casamento com página e contato públicos
  ([exemplo](https://www.casamentos.com.br/musica-de-casamento/playdeejay--e186730), 2026-12-20). Bodas.com.mx,
  Bodas.net e Matrimonio.com.co são do mesmo grupo, com o mesmo formato. O GetNinjas tem a categoria de DJ para
  casamento ([GetNinjas](https://www.getninjas.com.br/eventos/djs/casamento), 2026-12-20). Hipótese: contato
  direto com 300 DJs dos diretórios, oferecendo o plano grátis, traz os primeiros 30.
- **Loop do produto:** cada evento leva o link ao cliente e o QR a dezenas ou centenas de convidados, com o nome
  do produto no rodapé. Parte dos convidados tem festa marcada e vai perguntar ao próprio DJ como ele faz.
- **Comunidades de DJs** no Instagram e no Facebook, com o roteiro em PDF como amostra.

## Vantagem de quem faz

Nenhuma informada no pedido. Sem acesso a uma associação de DJs ou a um cerimonialista que indique, a Aquisição
depende dos diretórios e do loop.

## Quem já cobra

| Produto | Preço | Onde não atua | Fonte (consulta em 2026-12-20) |
| --- | --- | --- | --- |
| Vibo | US$ 179/mês ou US$ 149/mês no anual; cliente usa de graça | sem plano grátis; interface em espanhol ou português não confirmada | [help.vibodj.com](https://help.vibodj.com/en/articles/10860850-introducing-vibo-pro), [cliente grátis](https://help.vibodj.com/en/articles/14659143-can-i-sign-up-for-vibo-if-i-m-not-a-dj) |
| EMP DJ | US$ 67/mês ou US$ 799/ano (outra fonte: a partir de US$ 79/mês) | sem plano grátis achado; idioma não informado | [Similar Labs](https://similarlabs.com/p/emp-dj), [Slashdot](https://slashdot.org/software/p/EMP-DJ/) |
| SongBoard | grátis com eventos ilimitados; Plus a US$ 49,99/mês, mais US$ 19,99 por DJ extra | sem pedido por QR na página de preços; só inglês | [songboard.app](https://songboard.app/pricing) |
| DJ Intelligence | assinatura; preço não conferido | tem pedido de convidados antes do evento | [djintelligence.com](https://djintelligence.com/) |
| djrequests | US$ 19 fixo, só pedidos por QR | sem planejamento com o cliente | [Capterra](https://www.capterra.co.uk/software/1238351/djrequests) |
| DJ Event Planner (DJEP) | a partir de US$ 10, por recurso | CRM de agenda e contrato, em inglês | [Capterra](https://www.capterra.com/p/128125/DJEP/) |

**De graça:**

- SongBoard grátis (planejamento com o cliente, sem QR e sem PDF), acima.
- Pedido por QR: Tell the DJ (grátis, com compras no app,
  [App Store BR](https://apps.apple.com/br/app/tell-the-dj/id1594097997)), nosongrequests (um QR e até 100 pedidos
  por mês de graça, segundo a busca; a página recusou a leitura direta, [site](https://nosongrequests.com)) e Song
  Requests do Wix (um evento e até 40 pedidos de graça,
  [Wix](https://pt.wix.com/app-market/18dae040-2ecd-45ba-b9bb-beec7198cddf)).
- Formulários: forms.app e Jotform ([modelo de pedidos para DJ](https://www.jotform.com/app-templates/dj-request-app)),
  e a playlist colaborativa do Spotify.

## Monetização hipotética

Assinatura do DJ:

- **Brasil:** R$ 59 por mês, US$ 11,80 pelo câmbio de R$ 5,008 por dólar
  ([Suno](https://www.suno.com.br/analitica/moedas), 2026-10-07).
- **Espanhol:** US$ 12 por mês, ou o equivalente em moeda local.
- **Grátis:** um evento ativo por vez, com o link do cliente e o QR. O PDF, o calendário do mês e as sugestões do
  histórico ficam no pago.

Doze meses dão cerca de US$ 140 (R$ 710) por cliente no primeiro ano. É menos de 6% do menor preço por evento
achado no Casamentos.com.br (R$ 950), e é pago por quem trabalha com festa toda semana, então o motivo para pagar
de novo é o evento seguinte. O plano grátis deste produto é mais apertado que o do SongBoard (um evento contra
ilimitados): o pago precisa se justificar pelo QR com o veto, pelo PDF e pelo idioma. O `/monetize` valida.

## Avisos das lições

- **`substituto-gratis` (as 19 ideias do portfólio):** aqui há três substitutos grátis, e o SongBoard é o mais
  perigoso, porque dá o planejamento com o cliente sem limite de eventos. A lição do Lance Certo manda conferir o
  plano grátis dos três maiores concorrentes antes de escrever a diferença: o rascunho conferiu o Vibo (sem
  grátis), o EMP DJ (sem grátis achado) e o SongBoard (grátis). Para não repetir o resultado, a Triagem precisa
  confirmar que o SongBoard e os apps de QR não atendem em espanhol e português e que nenhum deles junta o
  planejamento ao pedido do convidado.
- **`mercado-cheio` (11 ideias, como Frota em Dia e APPCC Digital):** em inglês o mercado está cheio (Vibo, EMP DJ,
  DJ Intelligence, SongBoard, Rekwest). A ideia só tem chance se o mercado de espanhol e português estiver de fato
  vazio, conferido por país e idioma (política, seção 10).
- **`so-preco` (6 ideias, como Marca Vigiada e Obra em Fotos):** "preço de autônomo" sozinho repete o padrão. O
  diferencial que sustenta a ideia é o veto do cliente valendo no QR, os momentos locais e o histórico de músicas
  do DJ.
- **`copia-facil` (13 ideias):** o SongBoard pode traduzir a interface em semanas. O que se acumula é o histórico
  de escolhas por momento de cada DJ e os clientes dele já cadastrados; a Triagem julga se isso pesa.
- **APPCC Digital:** passar no limite com Disposição a pagar 2 não sustentou as etapas seguintes. Se a nota desta
  ideia depender do idioma e o idioma não se confirmar, é melhor reprovar na Triagem.
- **"Nichado":** o board já descartou ideias por esse motivo (Frota em Dia). DJ de evento é nicho, mas paga por
  mês, tem diretório público e tem loop pelo convidado; a Triagem diz se isso basta.
