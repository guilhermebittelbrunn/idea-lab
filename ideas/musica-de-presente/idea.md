---
id: musica-de-presente
title: Música de Presente
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: "Rascunho pronto: canção personalizada a partir da história de quem recebe, com página do presente, em pt, es e en. Há quem cobre de US$ 10 a US$ 300; o risco é o mercado de geradores por IA já estar cheio e a compra ser única."
---

# Música de Presente

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** Rascunho pronto · 2026-12-11
>
> Rascunho pronto: canção personalizada a partir da história de quem recebe, com página do presente, em pt, es e
> en. Há quem cobre de US$ 10 a US$ 300; o risco é o mercado de geradores por IA já estar cheio e a compra ser
> única.
>
> **Próximo passo:** a Triagem confere quantos geradores já atendem português e espanhol com página de presente,
> e se existe motivo real para o cliente comprar uma segunda música no mesmo ano.

> Para quem quer dar um presente com significado: a pessoa conta a história de quem vai receber (nomes,
> apelidos, como se conheceram, piadas internas, a data) e recebe uma canção com essa história, em português,
> espanhol ou inglês, dentro de uma página do presente que se abre por link ou QR.

"Música de Presente" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

Quem quer dar um presente pessoal para o parceiro, a mãe, o pai ou um amigo tem duas saídas ruins. A música
feita por um compositor sob encomenda custa caro e demora: no Songfinch, cada artista define o preço, a partir
de US$ 179, e a entrega leva até uma semana ([Songfinch](https://get.songfinch.com/custom-songs), consulta em
2026-12-11). Avaliações no Trustpilot citam US$ 250 a US$ 300 por música e reclamam do formulário limitado
([Trustpilot](https://uk.trustpilot.com/review/songfinch.com?page=4), consulta em 2026-12-11).

A outra saída é um gerador de música por IA. Ele custa pouco, mas pede que a pessoa escreva o prompt e a letra,
erra a pronúncia de nomes e apelidos em português e espanhol e entrega um áudio solto, não um presente pronto
para abrir.

O problema aparece nas datas: aniversário, aniversário de namoro ou casamento, Dia dos Namorados, Dia das Mães e
dos Pais, Natal. Cada pessoa tem várias por ano. O custo de hoje é o preço do compositor ou algumas horas
tentando acertar a letra num gerador, com resultado incerto.

## Público

Pessoas de 20 a 45 anos comprando presente para parceiro, mãe, pai, amigo ou para um casamento. Quem paga é
quem dá o presente; quem recebe só abre a página, sem conta e sem pagar.

O público é um só: o comprador do presente. Não há uma segunda leitura plausível (casais que encomendam a música
para si caem no mesmo fluxo), então o público não vira pergunta.

## Mercados-alvo

Os três idiomas do core, com português primeiro, porque o pedido vem em português.

- **Português (Brasil e Portugal):** existem músicos que vendem canção sob encomenda em diretórios de casamento e
  no Hotmart, e a Innovario cobra R$ 89 por canção personalizada
  ([Asaas, página de cobrança da Innovario](https://www.asaas.com/000/c/n53itcfvlk9266d3), consulta em
  2026-12-11). Os geradores por IA têm páginas traduzidas para o português, mas o preço é em dólar e o checkout
  é com cartão. Pagamento local: Pix no Brasil (pela Stripe, só por convite para empresa no Brasil, segundo
  [`core/docs/PAYMENTS.md`](../../core/docs/PAYMENTS.md)) e MB Way em Portugal.
- **Inglês (EUA, Reino Unido, Canadá, Austrália):** é onde está o Songfinch e a maioria dos geradores por IA
  (CustomSong, FlowSong, GiftSong, musicmake.ai). Mercado com mais dinheiro e mais concorrência.
- **Espanhol (México, Espanha, Colômbia, Argentina, Chile):** os mesmos geradores já têm páginas em espanhol
  ([CustomSong em espanhol](https://similarlabs.com/es/p/customsong-ai-music-generator),
  [musci.io](https://musci.io/es/gift-song), consulta em 2026-12-11), e há vendedores no Fiverr que fazem
  canção por IA em espanhol por cerca de € 25. Pagamento local: OXXO no México e Bizum na Espanha, a conferir
  na Stripe pelo `/market`.

O problema é o mesmo nos três mercados. Muda o calendário das datas (Dia dos Namorados em 12/06 no Brasil e
14/02 nos outros; Dia das Mães em datas diferentes por país), o meio de pagamento e a concorrência, que é maior
em inglês. Nenhum mercado sai.

## Solução

O menor produto que resolve:

1. Entrevista guiada, em passos curtos: quem recebe, nomes e apelidos (com a grafia e um campo "como se fala"),
   como se conheceram, duas ou três memórias, piadas internas, a data e o estilo musical.
2. Letra gerada a partir da entrevista, que o comprador lê e edita antes de gerar a música.
3. Música gerada por um modelo licenciado para uso comercial, em duas versões para escolher.
4. Página do presente: a música, a letra sincronizada, fotos e a data, aberta por link ou QR, com entrega
   agendada para o dia.
5. Na página, um convite discreto para quem recebeu criar uma música para outra pessoa.

Fica de fora no MVP: voz de artista real ou pedido "na voz de" alguém (bloqueado), vídeo, gravação da voz do
cliente, músico humano no fluxo, app nativo e assinatura com várias músicas por mês.

## Por que agora

- **Modelos de música com licença comercial.** A ElevenLabs Music é treinada com dados licenciados e liberada
  para uso comercial a partir dos planos pagos ([ElevenLabs Music](https://elevenlabs.io/music),
  [termos do modelo](https://elevenlabs.io/eleven-music-model-specific-terms), consulta em 2026-12-11). Fontes de
  terceiros dão de US$ 0,15 a US$ 0,30 por minuto gerado pela API
  ([Stork, 2026-11](https://www.stork.ai/blog/elevenlabs-music-2026),
  [Puter, 2026-06](https://developer.puter.com/tutorials/elevenlabs-api-pricing/)). Duas versões de 3 minutos
  custariam de US$ 0,90 a US$ 1,80, o que cabe num preço de US$ 20. O preço oficial precisa ser conferido.
- **O substituto grátis ficou mais fechado.** Depois do acordo com a Warner em novembro de 2025, o Suno passou a
  usar modelos licenciados e o plano grátis deixou de baixar músicas a partir de 03/09/2026; a música feita no
  grátis só pode ser tocada e compartilhada por link, para uso pessoal
  ([Suno, preços](https://suno.com/pricing),
  [Billboard](https://billboard.com/pro/suno-warner-music-sign-ai-licensing-deal-settle-lawsuit/), consulta em
  2026-12-11).
- **O hábito já existe.** Portais e a própria Microsoft publicam guias de "como usar IA para criar presente de
  Dia dos Namorados" em português
  ([Microsoft LATAM](https://news.microsoft.com/source/latam/noticias-da-microsoft/como-usar-ia-para-criar-presentes-e-experiencias-personalizadas-para-o-dia-dos-namorados/?lang=pt-br),
  [Folha de Pernambuco](https://www.folhape.com.br/colunistas/tecnologia-e-games/dia-dos-namorados-veja-como-usar-a-ia-para-criar-presentes-personalizados-para-o-seu-parceiro/57820/),
  consulta em 2026-12-11).

## Diferencial

Contra o compositor humano (Songfinch, músicos de casamento): custa um décimo e chega em minutos, a tempo da data
que já está em cima.

Contra o substituto grátis (Suno grátis, ChatGPT para a letra): a pessoa não escreve prompt nem letra; a
entrevista faz isso. Os nomes e apelidos saem com a pronúncia que o comprador indicou, e o presente chega pronto,
com fotos, letra sincronizada e entrega agendada, em vez de um link do Suno com o crédito "feito com Suno".

Contra os geradores pagos (CustomSong, FlowSong, GiftSong), a diferença é menor do que o pedido supõe:

- o CustomSong já entrega página pessoal, link e QR por US$ 24,99
  ([SimilarLabs](https://similarlabs.com/pt/p/customsong-ai-music-generator), consulta em 2026-12-11), então
  "página do presente" sozinha não diferencia;
- vários já têm páginas em espanhol e em português.

O que sobra como hipótese de diferencial: letra e pronúncia de nomes que soam naturais em português e espanhol
(eles são feitos em inglês e traduzidos), preço e pagamento locais (Pix, MB Way, OXXO), entrega agendada para a
data e o calendário de datas da pessoa. A Triagem precisa comparar a qualidade da letra e da pronúncia em
português contra o CustomSong e o FlowSong com uma música de teste em cada um. Sem essa vantagem demonstrada, o
diferencial vira só preço e idioma.

## Primeiros clientes

- **Loop do produto:** cada presente é aberto por quem recebe e, muitas vezes, mostrado a outras pessoas (vídeo
  da reação, story). A página termina com "crie uma para alguém". É o canal mais forte da ideia, e a conversão
  desse convite é hipótese.
- **Datas de pico:** conteúdo curto nas redes com a reação de quem recebe, nas semanas antes do Dia dos
  Namorados (12/06 no Brasil, 14/02 nos outros mercados), Dia das Mães e Natal.
- **Busca de cauda longa por idioma:** "música personalizada para namorada", "canción personalizada para mi
  mamá", "custom song for anniversary". O `/seo` mede quem ocupa a primeira página; os geradores em inglês já
  disputam esses termos.
- **Diretórios de casamento** (Casamentos.com.br, Casamentos.pt, Bodas.net), onde músicos já anunciam a canção
  sob encomenda.

## Vantagem de quem faz

Nenhuma declarada no pedido. A proposta veio da aba Descobertas, sem acesso a um nicho, um canal ou uma base de
clientes.

## Quem já cobra

Consulta em 2026-12-11.

| Quem | Preço | Onde não atua |
| --- | --- | --- |
| [Songfinch](https://get.songfinch.com/custom-songs) (compositor humano) | a partir de US$ 179 por música (avaliações citam US$ 250 a US$ 300); "Instant Song" a partir de US$ 29,99 | só em inglês, entrega em até 7 dias |
| [CustomSong](https://similarlabs.com/pt/p/customsong-ai-music-generator) (IA) | US$ 24,99 por música, com página, link e QR | preço em dólar, sem meio de pagamento local |
| [FlowSong](https://similarlabs.com/pt/p/flowsong-ai-custom-song-generator) (IA) | US$ 24,99 por música; plano anual de US$ 299 com 100 músicas | preço em dólar |
| [GiftSong](https://similarlabs.com/es/p/giftsong-ai-custom-song-generator) (IA) | a partir de US$ 17,99 | preço em dólar |
| [musicmake.ai](https://musicmake.ai/pt/personalized-song-gift) (IA e humano) | US$ 9,99 por música por IA; US$ 99 por música feita por pessoa, em 7 dias | preço em dólar |
| [Innovario](https://www.asaas.com/000/c/n53itcfvlk9266d3) (Brasil) | R$ 89 por canção personalizada | só Brasil, não diz se usa IA |
| Músicos no [Hotmart](https://hotmart.com/pt-br/marketplace/produtos/memorias-em-musica-musica-personalizada-para-casamentos/G105785805K) e no [Casamentos.com.br](https://www.casamentos.com.br/lembrancas-de-casamento/cancoes-sob-medida--e478976) | sob consulta | produção à mão, prazo de dias |

De graça: o [Suno](https://suno.com/pricing) no plano grátis gera letra e música e compartilha por link, sem
download desde 03/09/2026 e só para uso pessoal; o ChatGPT e o Claude escrevem a letra. O substituto grátis
existe e entrega o núcleo para quem sabe usar, por isso o diferencial acima é o que a Triagem vai testar.

## Monetização hipotética

Quem paga é quem dá o presente, por música. Os preços são os do pedido, em dólar; o `/monetize` define o preço
na moeda de cada mercado (o pedido sugere R$ 19,99 e R$ 29,99, que é menos da metade do valor convertido).

- **US$ 4,99:** letra completa e prévia de 30 segundos.
- **US$ 19,99:** música completa, duas versões para escolher.
- **US$ 29,99:** música completa e página do presente, com fotos, letra sincronizada e QR.
- **Extras no checkout:** outro estilo musical (US$ 4,99), versão instrumental (US$ 2,99), entrega agendada na
  data (US$ 1,99), versão em outro idioma (US$ 4,99).
- **Para quem desiste no plano de US$ 29,99:** a música completa sem a página.
- **Recorrência:** "Calendário de datas", US$ 19,99 por ano, com três músicas nas datas que o cliente cadastra.

Conta do primeiro ano, no mercado em inglês: plano de US$ 29,99 mais cerca de US$ 8 em extras dá perto de US$ 38
na primeira compra. Com uma segunda música no ano (outra data ou outra pessoa), chega a cerca de US$ 55 a US$ 60.
Sem a segunda compra, fica em US$ 30 a US$ 38.

A compra principal é única e fica abaixo de US$ 30, então o rascunho precisa dizer por que o cliente paga de novo:
quem dá presente tem várias datas por ano e várias pessoas a presentear, e a página do presente lembra a data no
ano seguinte. Isso é hipótese, sem fonte de recompra em concorrentes. O plano anual do FlowSong (US$ 299 por 100
músicas) mostra que alguém vende volume, mas para outro público (criadores de conteúdo, provavelmente). O custo da
API (US$ 0,90 a US$ 1,80 por par de versões) pesa no plano de US$ 4,99 só se a prévia gerar a música inteira.

## Avisos das lições

- **`ticket-baixo`** (Cápsula do Tempo, Garantia Guardada, Leitor de Cláusulas): compra única abaixo de US$ 30
  derrubou o Potencial de receita dessas três. A Cápsula do Tempo é a mais parecida: presente emocional, compra
  única, página de entrega. Aqui a entrega é imediata, o que tira o problema de confiança que derrubou a Cápsula,
  mas a recompra continua sendo hipótese. Para não repetir o resultado, a Triagem precisa de sinal de recompra
  (concorrente com plano anual ou pacote vendido a quem dá presente) ou de um ticket médio acima de US$ 30 com
  fonte.
- **`substituto-gratis`** (todas as oito ideias do portfólio): o Suno grátis e o ChatGPT entregam letra e música.
  O que esta ideia faz a mais é a entrevista no lugar do prompt, a pronúncia dos nomes e o presente pronto com
  entrega agendada. Precisa aparecer num teste lado a lado, não só no texto.
- **`mercado-cheio`** (Assinaturas em Dia, Aulas em Pacote, Fiado em Dia, Orçamento por Link): há pelo menos cinco
  geradores por IA vendendo canção de presente, alguns já com página, QR e versão em espanhol. A Triagem confere
  quantos atendem bem português e espanhol, com pagamento local.
- **`copia-facil`** (seis ideias): qualquer gerador de canção de presente acrescenta entrevista guiada e página
  com fotos em semanas. O que se acumula com o uso é o calendário de datas e pessoas de cada cliente; é pouco, e
  a Triagem deve dizer se basta.

## Perguntas em aberto

Nenhuma para quem pediu. O nome visível fica para o `/brand`, e o público é um só.
