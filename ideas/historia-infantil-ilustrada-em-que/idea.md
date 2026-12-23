---
id: historia-infantil-ilustrada-em-que
title: Herói da Vez
status: proposed
etapa: idea
veredito: continue
data: 2026-12-22
resumo: "História ilustrada com a criança como protagonista, a partir de foto e interesses, em e-book e vídeo narrado. O KidBook já vende esse pacote a partir de US$ 5,98 e o Gemini faz o livro de graça; a diferença proposta, ainda sem prova, é a série sobre a vida real da criança."
---

# Herói da Vez

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** Aprovada · 2026-12-22
>
> História ilustrada com a criança como protagonista, a partir de foto e interesses, em e-book e vídeo narrado. O
> KidBook já vende esse pacote a partir de US$ 5,98 e o Gemini faz o livro de graça; a diferença proposta, ainda sem
> prova, é a série sobre a vida real da criança.
>
> **Próximo passo:** a Triagem confere se alguém paga pela série quando o Gemini é grátis, e se os termos da API de
> imagem permitem um produto feito para crianças.

Para pais de crianças de 2 a 8 anos: a família manda uma foto e conta do que a criança gosta e o que ela está
vivendo, e recebe uma história ilustrada em que ela é a protagonista, para ler (e-book) e para assistir (vídeo
narrado).

"Herói da Vez" é nome de trabalho. O nome visível sai do `/brand`, que precisa evitar semelhança com "Dentro da
História" e "Protagonizei", já em uso no Brasil.

## Problema

Pais procuram histórias que prendam a criança na hora de dormir ou que ajudem numa fase: o primeiro dia de aula, a
chegada de um irmão, o medo de dentista. O livro da livraria fala de outra criança. O livro personalizado
tradicional troca nome e avatar numa história fixa e chega pelo correio. No Reclame Aqui, as queixas mais comuns da
Dentro da História são atraso e livro não entregue
([lista de reclamações](https://www.reclameaqui.com.br/empresa/dentro-da-historia/lista-reclamacoes/)).

É um desejo, não uma perda que dá para medir. Não resolver custa pouco: a família lê outro livro ou inventa a
história. A frequência também é incerta. O presente acontece uma ou duas vezes por ano; a hora de dormir é todo dia,
mas nenhuma fonte encontrada mostra que os pais voltam a comprar.

## Público

- **Quem usa:** crianças de 2 a 8 anos. As menores assistem ou ouvem; as maiores começam a ler.
- **Quem paga:** mãe, pai ou responsável legal, que também envia a foto e autoriza o uso.
- **Quem compra de presente:** avós, tios e padrinhos. A Xataka relata que na Espanha são os avós que mais compram
  esses livros, e que muitos pais não autorizaram o envio das fotos
  ([Xataka, 2026-08-02](https://www.xataka.com/magnet/hay-guerra-padres-millennials-abuelos-boomers-motivo-libros-infantiles-personalizados-hechos-ia)).
  Por isso, no MVP só compra quem declara ser o responsável. O presente de terceiros fica para depois.

Escola, terapeuta e editora são outros compradores possíveis. O pedido fala da criança e da família, então eles
ficam como versões alternativas para a Triagem.

## Mercados-alvo

O desejo é o mesmo nos três idiomas. Mudam o preço, o pagamento e a lei sobre dados de crianças.

- **Português (Brasil e Portugal), o idioma do pedido.** No Brasil, preço em real e Pix; nenhum dos cinco sites
  conferidos cita Pix. Valem a LGPD (art. 14) e o ECA Digital. Em Portugal, O Meu Livro já vende por € 6,99 e aceita
  MB WAY.
- **Inglês (EUA, Reino Unido, Canadá e Austrália).** É onde se cobra mais e onde há mais concorrentes. Nos EUA, a
  regra da COPPA mudou, com prazo de adequação até 22 de abril de 2026, e passou a incluir identificadores
  biométricos ([Federal Register, 2025-04-22](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule)).
- **Espanhol (Espanha, México, Colômbia, Argentina e Chile).** O Libro Infantil Mágico cobra € 6,99 pelo e-book na
  Espanha, e La Cuentería cobra a partir de 9.990 pesos chilenos. Na Espanha vale o GDPR.

Nenhum idioma sai. O `/market` escolhe por onde começar.

## Solução

O menor produto que entrega o pedido, em web responsivo:

1. **Perfil da criança.** Nome ou apelido, idade, uma foto ou só a descrição (cabelo, pele, óculos), interesses e o
   que ela está vivendo. O responsável dá o consentimento em destaque antes do envio.
2. **Personagem aprovado antes de pagar.** O app gera o personagem ilustrado, a capa e duas páginas. O responsável
   aprova ou pede outro. A foto original é apagada quando o personagem é aprovado.
3. **História de 10 a 12 páginas**, com vocabulário da faixa etária e filtro de conteúdo. O responsável lê e corrige o
   texto antes de liberar.
4. **E-book em PDF e vídeo narrado de 2 a 3 minutos.** O vídeo usa as próprias ilustrações, com movimento de câmera e
   narração. Não é desenho animado gerado quadro a quadro, e a página de venda precisa dizer isso.
5. **Próxima história com o mesmo personagem.** O perfil fica salvo e o responsável conta o que aconteceu desde a
   última.
6. **Link privado** para ler e assistir, que a família pode mandar a avós e tios.

Fica de fora do MVP: livro impresso, animação completa com falas, voz clonada dos pais, app nativo, conta para a
criança, galeria pública e personagens de marcas conhecidas.

**Tamanho.** Conta pela [`core-stack.md`](../../.claude/core-stack.md): perfil e consentimento (1,5 dia), texto e
filtro (1,5), ilustrações com o mesmo personagem (2), fila de geração (2), narração (1,5), página de leitura (1,5),
PDF (1,5), montagem do vídeo (2,5), exclusão da foto (0,5) e e-mail de entrega (0,5) somam 15 dias. Vídeo está na
lista "fora do core". O contorno é um arquivo curto montado com imagens paradas, então a estimativa é 2 de 5. Se o
vídeo virar só uma página que toca a narração, sem arquivo para baixar, a conta cai para 12,5 dias e a nota pode ir
a 3.

**Custo por história.** A API do Google cobra cerca de US$ 0,034 por imagem e cerca de US$ 0,07 por segundo de vídeo
em 720p ([tabela de preços](https://aistudio.google.com/docs/pricing); valores a reconferir no `/monetize`). Doze
imagens custam cerca de US$ 0,40, ou US$ 0,80 se todas forem refeitas uma vez, e a narração custa centavos. Dois
minutos de vídeo gerado por IA custariam mais de US$ 8, acima do preço de venda. É por isso que o MVP monta o vídeo
com as ilustrações.

## Por que agora

- Um modelo de imagem barato já mantém o rosto da criança em várias cenas. Os produtos novos vendem justamente isso:
  o ToonyStory promete a criança reconhecível a partir de uma foto
  ([App Store](https://apps.apple.com/app/id6761269037)).
- O hábito está se formando. A Universidade Macquarie descreveu em maio de 2026 o crescimento dos livros infantis
  feitos com IA ([Lighthouse](https://lighthouse.mq.edu.au/article/2026/may-2026/ai-and-children-books)).
- O ECA Digital vale desde 17 de março de 2026
  ([Senado](https://www12.senado.leg.br/noticias/materias/2026/03/17/eca-digital-para-protecao-on-line-de-criancas-e-adolescentes-entra-em-vigor)).
  Cuidado com foto de criança virou argumento de venda e também obrigação.

A mesma tecnologia baixou a barreira para todo mundo, o que explica a quantidade de concorrentes.

## Diferencial

O pacote do pedido (foto, interesses, e-book e vídeo) não é diferencial. O KidBook já entrega os quatro. O que esta
ideia propõe a mais:

- **Uma série sobre a vida da criança, não um livro solto.** O personagem e o que já aconteceu ficam guardados, e a
  próxima história parte de um fato novo: caiu o primeiro dente, mudou de escola. É também o único motivo claro
  para pagar de novo.
- **Ver a própria criança antes de pagar.** KidBook, Booklydoo e O Meu Livro cobram antes de mostrar o resultado, e a
  página da Protagonizei não mostra prévia. A semelhança é uma queixa real: um cliente do Magical Children's Book
  disse que a imagem não parecia em nada com a foto enviada
  ([Trustpilot](https://au.trustpilot.com/review/magicalchildrensbook.co.uk)). No Chile, La Cuentería já deixa ler
  tudo antes de pagar, então isso não é inédito em espanhol.
- **Vídeo narrado em português do Brasil, com preço em real e Pix.** Não encontramos quem junte os três. É uma lacuna
  local e fácil de fechar.

**Contra o Gemini grátis:** ele cria o livro a partir de fotos e o salva em PDF pela impressão do navegador. As
páginas de ajuda não citam exportação do livro em vídeo, e a geração de vídeo comum exige plano pago em conta
pessoal. O que sobra para vender é o vídeo pronto, a continuidade entre histórias e não precisar escrever comandos.
Nada disso tem prova de que alguém pague.

## Primeiros clientes

- **O link que a família manda.** A criança assiste, os pais mandam aos avós e aos grupos da família, e a última tela
  convida a criar a próxima história. É o canal mais promissor, porque quem recebe costuma ter criança por perto.
- **Busca por momento.** "História para criança com medo de dentista", "livro sobre a chegada do irmão", "presente
  personalizado para criança de 4 anos" e os equivalentes em inglês e espanhol. O volume não foi medido.
- **Grupos de pais e perfis de maternidade**, com um vídeo de exemplo de criança fictícia. Nunca com foto de cliente.

Os picos esperados são Dia das Crianças, Natal e aniversário.

## Vantagem de quem faz

Nenhuma informada no pedido. Um perfil de maternidade, uma escola ou um autor infantil parceiro seria uma vantagem e
se verifica com um acordo de divulgação ou uma pré-venda.

## Quem já cobra

Consultas em 2026-12-22.

| Produto | O que entrega | Preço | Onde não atua ou falha |
| --- | --- | --- | --- |
| [KidBook](https://kidbook.online/pt/pricing) | foto, interesses, PDF e vídeo narrado opcional | US$ 3,99 a US$ 8,99 por livro, mais US$ 1,99 a US$ 3,99 pelo vídeo | sem teste grátis; o site se contradiz sobre os idiomas; cobra em dólar |
| [Protagonizei](https://protagonizei.com/) (Brasil) | foto, nome e idade; PDF por e-mail | R$ 49,99 (cerca de US$ 9) | não cita vídeo nem prévia |
| [O Meu Livro](https://omeulivro.com/pt/precos) (Portugal) | foto; digital e capa dura | € 6,99 digital; mais € 27,99 pela capa dura | não cita vídeo; digital pago antes de ver |
| [Booklydoo](https://booklydoo.com/pt) | foto; e-book e capa dura | € 6,99 e-book; € 27,99 capa dura | não cita vídeo; pagamento antes de ver |
| [La Cuentería](https://www.lacuenteria.cl/) (Chile) | foto; digital e impresso | a partir de 9.990 pesos chilenos no digital | vídeo da história não confirmado |
| [Fable](https://apps.apple.com/us/app/-/id6497625686) | foto, vídeo narrado e livro impresso | US$ 19,99 por mês no plano Pro | um cliente reclama do limite de créditos |
| [TaleMe](https://apps.apple.com/app/id6767680709) | foto e vídeo com a criança animada | US$ 4,99 por mês ou US$ 29,99 por ano | sem avaliações ainda; preço lido no resultado da busca, a página não abriu |
| [ClipyToons](https://clipytoons.com/pt/pricing) | desenho animado com vozes, a partir da foto | a partir de US$ 19,99 por mês | não cita e-book |
| [Magic Story](https://www.magicstory.com/) | foto; livro de capa dura | US$ 44,99 avulso ou US$ 24,99 por mês | a página inicial não cita vídeo |
| [Dentro da História](https://www.dentrodahistoria.com.br/) (Brasil) | nome e avatar; livro impresso e clube mensal | coleções de R$ 239,76 a R$ 447,60 com desconto | não usa foto; queixas de atraso |

**O que resolve de graça:**

- **[Gemini Storybook](https://gemini.google/br/overview/storybook/), do Google.** Aceita fotos da família, gera cerca
  de 10 páginas ilustradas em mais de 45 idiomas, narra em alguns deles e
  [salva em PDF](https://support.google.com/gemini/answer/16434396?hl=pt-BR) pela impressão. O
  [La Nación](https://www.lanacion.com.ar/cultura/la-ia-de-google-permite-generar-cuentos-infantiles-ilustrados-y-con-audio-nid09082025)
  noticiou o lançamento como gratuito. A página do Google não informa limite nem se a narração funciona em português.
- **ChatGPT**, com a história e as imagens feitas por comando
  ([guia oficial](https://chatgpt.com/pt-BR/ask/images/create-a-personalized-storybook/770355584584/)).

## Monetização hipotética

- **Primeira história avulsa:** R$ 39,90 no Brasil (cerca de US$ 7) e US$ 9,99 em inglês, com e-book e vídeo.
- **Série, o plano principal:** uma história por mês, por US$ 59 ao ano em inglês e R$ 199 ao ano no Brasil (cerca de
  US$ 35).

O câmbio é de R$ 5,66 por dólar, a
[PTAX de 2026-12-22](https://www.piranot.com.br/2026/12/22/noticias/economia/dolar-ptax-fecha-em-r-56635-nesta-terca-feira-22-12-2026-veja-a/).

Só com a venda avulsa, o cliente rende menos de US$ 10 no primeiro ano, faixa em que Potencial de receita fica em 1 e
a ideia reprova. Tudo depende da série. O cliente pagaria de novo porque a criança cresce, muda de fase e pede a
continuação, mas isso é hipótese: não encontramos dado de recompra ou de cancelamento. O preço anual em inglês
também fica acima dos US$ 29,99 do TaleMe.

## Avisos das lições

- **`substituto-gratis`** (as 21 ideias já julgadas): o Gemini faz o núcleo. Sem prova de que a série ou o vídeo valem
  dinheiro, Disposição a pagar fica em 2 no máximo. A ideia precisa de um teste cego em que pais prefiram este
  resultado ao do Gemini, ou de pré-venda.
- **`ticket-baixo`** (Prova de Cidadania, Cápsula do Tempo, Leitor de Cláusulas): história avulsa é compra única
  barata. A ideia precisa mostrar famílias pagando a segunda história.
- **`mercado-cheio` e `copia-facil`** (Roteiro Musical, Lance Certo): a tabela tem dez produtos, e a busca mostrou
  outros. O concorrente mais barato já faz o pacote inteiro. Só o histórico de cada criança se acumula com o uso.
- **`so-preco`** (Orçamento por Link, Fiado em Dia): Pix e real ajudam a vender, mas não seguram a ideia sozinhos.
- **`confianca`** (Inventário em Ordem, Guarda em Dia): aqui o dado sensível é o rosto de uma criança, enviado a uma
  marca nova. O caminho sem foto e a exclusão automática precisam aparecer antes do envio.
- **`area-regulada`** (Sono em 6 Semanas): a Triagem precisa fechar três pontos.
  - **Fornecedor de IA.** Os [termos da API do Gemini](https://aistudio.google.com/docs/terms) proíbem apps dirigidos a
    menores de 18 anos ou que eles provavelmente acessem. Um desenvolvedor
    [perguntou sobre um serviço de histórias operado pelos pais](https://discuss.ai.google.dev/t/policy-clarification-gemini-api-in-a-parent-operated-children-s-story-service/196128)
    e não há resposta visível. A
    [orientação da OpenAI](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance) trata de
    produtos que atendem menores e pede cuidado reforçado. É preciso um fornecedor cujos termos aceitem este uso.
  - **Dados da criança.** Quando a base legal é o consentimento, a LGPD (art. 14) pede consentimento específico e em
    destaque de um dos pais ou do responsável, no melhor interesse da criança
    ([texto comentado](https://www.aurum.com.br/blog/lgpd-comentada/art-14-lgpd/)). COPPA e GDPR precisam da mesma
    checagem.
  - **Conteúdo.** O filtro precisa barrar imagem imprópria de criança, e o produto não pode prometer efeito
    terapêutico ou de aprendizagem.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O pedido não sugere nome, e o público é a família. Ficam para a Triagem: se
alguém paga pela série com o Gemini grátis ao lado, qual fornecedor de IA aceita o uso e se o vídeo montado com
ilustrações atende a quem espera um desenho animado.
