---
id: coloracao-pessoal-online
title: Cor Certa
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Rascunho pronto para a Triagem. App web que dá a estação de coloração pessoal por selfies calibradas, prova as cores no rosto e confere peças antes da compra. Mercado cheio: mais de 15 apps já cobram, vários com checagem de peça.
---

# Cor Certa

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** Rascunho pronto · 2026-12-11
>
> App web que dá a estação de coloração pessoal por selfies calibradas, prova as cores no rosto e confere peças antes da compra. Mercado cheio: mais de 15 apps já cobram, vários com checagem de peça.
>
> **Próximo passo:** a Triagem precisa dizer se a calibração dá um resultado estável que os apps e o chatbot não dão, porque é a única diferença que sobra.

Para mulheres que compram roupa online e querem saber as próprias cores sem pagar uma consultora: três selfies com
uma folha branca de referência dão a estação (12 estações), a pessoa vê as cores sobre o próprio rosto e, depois,
cola a foto ou o link de uma peça para saber se ela entra na cartela.

"Cor Certa" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

Quem quer saber as próprias cores tem duas saídas. A consultoria presencial leva de 1h30 a 2 horas e custa de
R$ 300 a R$ 800 em cidades médias, e passa de R$ 1.500 quando vem junto com estilo e guarda-roupa
([Catraca Livre](https://catracalivre.com.br/noticias/o-valor-real-da-consultoria-de-imagem-entre-o-pacote-basico-e-o-premio/);
[Cronoshare](https://www.cronoshare.com.br/quanto-custa/personal-stylist), consultados em 2026-12-11). Nos EUA, a
análise com especialista vai de US$ 100 a mais de US$ 450
([Yahoo Lifestyle](https://au.lifestyle.yahoo.com/apparently-ai-color-analysis-free-173250283.html), 2026-12-11).

A outra saída é um app de IA ou um chatbot, barato ou grátis, mas a resposta muda com a foto. A luz e a câmera
mudam o tom da pele, o cabelo tingido engana a análise, e as reportagens sobre a moda do "color analysis" no
ChatGPT trazem gente que recebeu "outono" e depois se convenceu de que era "inverno"
([BuzzFeed](https://www.buzzfeed.com/alanavalko/chatgpt-ai-color-analysis);
[Newsweek](https://europe.newsweek.com/can-chatgpt-accurately-color-match-put-test-1892741);
[Kettlewell Colours](https://kettlewellcolours.com/blogs/the-colour-blog/does-ai-colour-analysis-work), 2026-12-11).
Sem confiar no resultado, a pessoa não usa a cartela quando vai comprar, e a peça na cor errada fica no armário ou
volta pela troca.

## Público

Mulheres de 20 a 45 anos interessadas em moda e maquiagem, que compram roupa online. Quem usa é quem paga.

## Mercados-alvo

Os três idiomas do core, com o português primeiro, porque o pedido veio em português.

- **Português (Brasil e Portugal).** O "Colorimetria Coloração Pessoal" (Dressika) já atende o Brasil em português,
  com planos de R$ 22,90 a R$ 199,90 ([App Store BR](https://apps.apple.com/BR/app/id1536745174), 2026-12-11). Pix
  e cartão pela Stripe. A busca "coloração pessoal online" é o termo de entrada.
- **Espanhol (México, Espanha, Colômbia, Argentina e Chile).** Vários apps em inglês trazem página em espanhol na
  loja, mas a triagem precisa conferir se algum atende bem em espanhol, com análise e cartela traduzidas. É o
  mercado com mais chance de estar menos ocupado.
- **Inglês (EUA, Reino Unido, Canadá e Austrália).** O mais cheio: a maioria dos apps da lista abaixo nasceu ali e
  cobra em dólar. É também onde o preço por cliente é maior.

O problema é o mesmo nos três: a teoria das 12 estações e a moda do TikTok são as mesmas. Muda o concorrente local e
o preço que o mercado aceita.

## Solução

O menor produto que resolve:

1. **Captura guiada:** três selfies com uma folha branca no quadro, conferência de luz (exposição, sombra no rosto,
   luz colorida) e de filtro antes de aceitar a foto. A folha serve de referência para corrigir o branco.
2. **Análise:** uma chamada a um modelo de visão com as fotos corrigidas e as amostras de pele, olhos e cabelo,
   que devolve a estação entre as 12 e o motivo.
3. **Prova das cores no rosto:** a "drapeada" virtual, feita em canvas no navegador sobre a foto, comparando as
   cores da estação com as da estação vizinha. Sem custo de IA.
4. **Página do resultado e cartão para compartilhar** ("sou Outono Suave"), com link para o teste.
5. **Antes de comprar:** a pessoa cola a foto ou o link de uma peça, o app tira a cor dominante e diz se ela está
   na cartela, perto ou longe.

Fica de fora no MVP: app nativo, maquiagem com prova realista em vídeo, cor de cabelo simulada, extensão de
navegador, integração com lojas, guarda-roupa digital e consultora humana.

As fotos são dado pessoal, e em alguns mercados a análise do rosto conta como dado biométrico. O MVP guarda só as
amostras de cor e apaga a foto depois da análise quando a pessoa pedir.

## Por que agora

- A moda do "color analysis" no TikTok e o uso do ChatGPT para isso viraram assunto de imprensa desde 2024
  ([The Edge](https://www.theedge.co.nz/home/whats-good/2024/03/a-clever-tiktoker-shares-easy-hack-on-how-you-can-do-the-viral-colour-analysis-trend-using-ai.html);
  [Axios](https://www.axios.com/2024/07/02/color-analysis-season-palette-why), 2026-12-11), e a App Store tem hoje
  mais de 15 apps da categoria (lista em "Quem já cobra").
- Os modelos de visão ficaram baratos o bastante para uma análise custar centavos, e o canvas do navegador faz a
  prova das cores sem servidor. Isso permite uma entrada de US$ 4,99 sem prejuízo, hipótese que o `/monetize` confere.
- O que não mudou: a câmera do celular e a luz da casa continuam mudando o tom da pele. A inconsistência que os
  usuários reclamam é a porta de entrada.

## Diferencial

O que o produto faz que o chatbot grátis não faz:

- **Calibração antes da análise.** O chatbot aceita qualquer selfie. Aqui a foto passa por conferência de luz e de
  filtro e é corrigida pela folha branca. O objetivo é a mesma pessoa receber a mesma estação em luzes diferentes.
  Os apps também não mostram isso: dizem "consistente" na página, sem teste independente.
- **Prova visual no próprio rosto**, que o chatbot não desenha.
- **Cartela guardada e usada em cada compra.** O chatbot responde uma vez e esquece.

O que **não** é diferencial, e precisa ser dito: a checagem de peça já existe em vários apps pagos. My Best Colors
aponta a câmera para a peça, Chroma, HueCheck e Palette dão uma nota de combinação, Color Match confere enquanto a
pessoa navega na loja e CHOOS! lê um print de site (links na tabela de "Quem já cobra"). O YouCam Makeup também faz análise e prova de cor por selfie, de graça
([Perfect Corp](https://www.perfectcorp.com/pt/consumer/blog/selfie-editing/personal-color-analysis-ai), 2026-12-11).

Sobra uma diferença de forma: é **web, sem instalar app e sem assinatura semanal**. Os apps da categoria vivem de
assinatura semanal de US$ 4,99 a US$ 7,99, com paywall antes do resultado, e as avaliações reclamam disso. Uma
página web também pega a busca orgânica, que app não pega. Isso ajuda na aquisição, mas sozinho é só forma de
cobrar, não produto.

## Primeiros clientes

- **Loop do produto:** o cartão do resultado é feito para postar no Instagram e no TikTok, onde a moda já acontece,
  com link para o teste. Quem posta mostra a estação aos amigos, e a pergunta "qual é a minha?" leva ao link.
- **Busca:** "coloração pessoal online", "teste de coloração pessoal", "análisis de color personal", "color
  analysis online". A triagem confere quem ocupa a primeira página em cada idioma.
- **Criadoras de moda e maquiagem** com link de afiliado (comissão sobre a venda), começando pelas que já falam de
  coloração em português e espanhol.

## Vantagem de quem faz

Nenhuma informada no pedido: não há acesso declarado a criadoras, a lojas ou a uma comunidade de moda.

## Quem já cobra

Consultado em 2026-12-11. Os preços variam por país e mudam com frequência.

| Produto | Quanto cobra | Observação |
| --- | --- | --- |
| [Dressika / Colorimetria Coloração Pessoal](https://apps.apple.com/us/app/id1536745174) | US$ 3,90 por semana a US$ 29,90 por 6 meses; no Brasil, R$ 22,90 a R$ 199,90 ([BR](https://apps.apple.com/BR/app/id1536745174)) | ~1,5 mil avaliações, nota ~4,5; usuários relatam estação diferente a cada tentativa. Já está em português |
| [Color Analysis (Drawanyone)](https://apps.apple.com/us/app/id6480532820) | US$ 12,99 nos EUA, € 9,99 na Letônia, US$ 9,99 no Uruguai | reclamação de cobrança de US$ 18,99 por resultado e de resultado inconsistente |
| [COLORS.ai](https://apps.apple.com/us/app/colors-ai/id6479496994) | US$ 2,99 por mês ou US$ 24,99 por ano | |
| [ColorAI](https://apps.apple.com/us/app/-/id6760141447) | US$ 6,99 por semana ou US$ 39,99 por ano | |
| [HueCheck AI](https://apps.apple.com/us/app/id6758113472) | US$ 4,99 por semana ou US$ 29,99 por ano | checagem de peça com nota; 3 grátis |
| [Palette](https://apps.apple.com/us/app/-/id6483686620) | assinatura, com relato de US$ 7,99 por semana | nota de combinação da peça; reclamação de paywall |
| [Beauty Coach](https://apps.apple.com/app/6739488058) | US$ 4,99 a US$ 29,99 | |
| [StyleIt AI](https://apps.apple.com/us/app/%EA%B0%9C%EC%9D%B8-%EC%8A%A4%ED%83%80%EC%9D%BC%EB%A6%AC%EC%8A%A4%ED%8A%B8-%EC%BB%AC%EB%9F%AC-%ED%8C%94%EB%A0%88%ED%8A%B8-styleit-ai/id6670424652?l=pt-BR) | US$ 5,99 | |
| [My Best Colors](https://apps.apple.com/au/app/my-best-colors/id1459421275) | paletas por compra única | câmera aponta para a peça e diz a estação dela |
| [Color Analysis – Chroma](https://apps.apple.com/app/id6689520376) | compras no app | foto da peça diz se combina com a cartela |
| [Color Match – Shop Your Palette](https://apps.apple.com/gb/app/id6745172966) | compras no app | confere a cor enquanto a pessoa navega na loja |
| [CHOOS!](https://apps.apple.com/us/app/id890431367) | US$ 1,99 | lê print de site para checar a cor |
| Consultora presencial | R$ 300 a R$ 800; US$ 100 a US$ 450 | fontes em "Problema" |

**De graça:** perguntar ao ChatGPT com uma selfie e os códigos de cor da pele, olhos e cabelo, como ensinam os
tutoriais ([Daily Vanity](https://dailyvanity.sg/beauty-tips/chatgpt-skin-tone-colour-analysis/);
[Apartment Therapy](https://www.apartmenttherapy.com/chatgpt-color-analysis-hack-37384007), 2026-12-11), e o YouCam
Makeup. Nenhum dos dois calibra a foto, e o chatbot não guarda a cartela.

Onde não atuam: todos os da tabela são apps de celular. Não achei um produto web com captura calibrada, nem um que
atenda bem em espanhol; a triagem confere os dois.

## Monetização hipotética

Entrada barata, com subida de plano e recorrência, como no pedido:

- **US$ 4,99:** estação e 12 cores principais.
- **US$ 19,99:** cartela completa (roupas, metais, estampas) e prova das cores no rosto.
- **US$ 29,99:** tudo isso, mais maquiagem, cor de cabelo e armação de óculos.
- **Extras no checkout:** análise para outra pessoa (US$ 4,99), guia de guarda-roupa cápsula (US$ 4,99), cartela em
  PDF para imprimir (US$ 2,99).
- **Recorrência:** "Antes de comprar" a US$ 2,99 por mês ou US$ 14,99 por ano.
- **Para quem desiste dos US$ 29,99:** a cartela de US$ 19,99 com a maquiagem inclusa.

No Brasil, o pedido usa os mesmos números em reais (R$ 4,99 a R$ 29,99). Com o câmbio perto de R$ 5,40 por dólar
(aproximado; o `/monetize` confere com fonte), isso dá de US$ 0,90 a US$ 5,50, e o Dressika cobra R$ 22,90 ou mais no
mesmo mercado. O preço por mercado fica para o `/monetize`.

A conta do melhor caso no mercado em inglês: US$ 29,99 mais o anual de US$ 14,99 dá cerca de US$ 45 (R$ 243) por
cliente no primeiro ano. Quem para nos US$ 4,99 fica abaixo de US$ 10. O que decide a nota é a mistura entre as
duas, que só o painel de compradores e o `/monetize` estimam.

## Avisos das lições

- **`mercado-cheio`** (Assinaturas em Dia, Aulas em Pacote, Fiado em Dia, Orçamento por Link, Marca Vigiada): há
  mais de 15 apps pagos, vários com boa nota, e o Dressika já está em português no Brasil. A Marca Vigiada reprovou
  porque o rascunho não contou os concorrentes; aqui eles estão contados. Para ter outro resultado, a Triagem precisa
  achar um mercado mal atendido (espanhol, ou web) ou uma diferença medida.
- **`substituto-gratis`** (as nove ideias do portfólio): o ChatGPT e o YouCam entregam a estação de graça. A
  diferença que sobra é a calibração. A ideia precisa mostrar, com um teste simples (a mesma pessoa em três luzes),
  que a calibração dá a mesma estação onde o chatbot dá estações diferentes. Sem esse teste, a diferença é promessa,
  e Disposição a pagar fica em 2.
- **`so-preco`** (Fiado em Dia, Orçamento por Link, Marca Vigiada): a checagem de peça, que o pedido trata como
  motivo da recorrência, já existe em Palette, HueCheck, Chroma, My Best Colors e Color Match. Se a calibração não
  segurar, a diferença vira só "web e sem assinatura semanal", que é forma de cobrar.
- **`ticket-baixo`** (Garantia Guardada e outras): a entrada é uma compra única de US$ 4,99. A recorrência depende
  de a pessoa voltar a cada compra, num recurso que os concorrentes já dão dentro da assinatura deles.
- **`copia-facil`**: a captura com folha branca é fácil de copiar por quem já tem base instalada. O que acumula é a
  cartela e o histórico de peças de cada pessoa, que ainda é pouco.
- **`confianca`** (Leitor de Cláusulas, Cápsula do Tempo, Controle de NR): a pessoa entrega fotos do rosto a uma
  marca nova. A triagem confere a regra de dado biométrico em cada mercado de lançamento (LGPD, GDPR, leis
  estaduais nos EUA) e o que o MVP precisa ter por causa disso.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O público está claro no pedido e o nome visível fica para o `/brand`.
