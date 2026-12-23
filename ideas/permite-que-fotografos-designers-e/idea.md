---
id: permite-que-fotografos-designers-e
title: Aprovação por Link
status: proposed
etapa: idea
veredito: continue
data: 2026-12-22
resumo: Rascunho sem nota; a nota sai na Triagem. Aprovar foto, vídeo e PDF por link sem login já existe de graça (Frame.io, Aligno) e por R$ 24,90 em português (FRISO). A aposta é a rodada extra com preço aceito no próprio link.
---

# Aprovação por Link

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem, ainda sem nota · 2026-12-22
>
> Rascunho sem nota; a nota sai na Triagem. Aprovar foto, vídeo e PDF por link sem login já existe de graça
> (Frame.io, Aligno) e por R$ 24,90 em português (FRISO). A aposta é a rodada extra com preço aceito no próprio
> link.
>
> **Próximo passo:** a Triagem testa se designer, fotógrafo e social media pagam por esse controle de rodadas, já que
> o link de aprovação sozinho não se sustenta como produto pago.

> Para designers, fotógrafos e social medias que perdem horas com alteração sem fim: o cliente abre um link sem
> login, comenta, aprova ou recusa a peça, e a rodada que passa do combinado aparece com o preço antes de começar.

## Problema

Quem cria peças para clientes manda a prévia pelo WhatsApp, por e-mail ou por uma pasta do Drive. A resposta volta
em áudio, em print rabiscado e em mensagens soltas. Daí saem três perdas:

- **Alteração de graça.** O contrato costuma prever um número de rodadas e um preço para as seguintes. Um modelo
  brasileiro de contrato para designer traz a cláusula "Rodadas adicionais serão cobradas a R$ [valor] cada"
  ([docspronto.com.br](https://docspronto.com.br/modelos/contrato-para-designer/), 2026-12-22). No dia a dia, ninguém
  conta as rodadas, e cobrar a quarta vira uma conversa desconfortável.
- **Aprovação sem registro.** O cliente diz "pode ir" numa conversa e depois nega, ou aprovou a versão anterior.
- **Projeto parado.** O cliente não responde, e a entrega e o pagamento final esperam.

O custo é hora trabalhada sem receber. Não há número medido para esse custo. O panorama da mLabs com
freelancers de social media lista os maiores desafios deles e não cita aprovação nem alteração: conquistar clientes
(56,8%) e gerar resultado (45,3%) lideram, com 470 respostas
([mlabs.com.br](https://www.mlabs.com.br/estudos/panorama-profissionais-midias-sociais-2026/freelancers-e-autonomos/desafios/),
2026-12-22). Isso é um sinal contra a ideia nesse público.

## Público

Paga o profissional que entrega peças a clientes: designer, fotógrafo e social media, sozinho ou em estúdio de até
cinco pessoas. O cliente dele usa o link e não paga nem cria conta.

O pedido traz as três profissões, e o rascunho mantém as três. Elas não têm a mesma dor nem os mesmos concorrentes:

| Público | O que aprova | O que já usa |
| --- | --- | --- |
| Designer e editor de vídeo | Logo, identidade, peça avulsa e vídeo, com rodadas em contrato | WhatsApp, Frame.io, FRISO, Briproof |
| Social media | Lote de posts do mês, que depois precisa ser agendado | Aprova.ai, mLabs, Aproov, Reportei Flux |
| Fotógrafo | Seleção de fotos e prova de álbum | Pixieset, Picdrop, Alboom Proof |

A venda começa por designers e editores de vídeo, porque são eles que combinam rodadas por projeto. Social media e
fotógrafo podem usar o mesmo link, mas o produto não agenda posts nem monta galeria de venda.

## Mercados-alvo

Os três idiomas do padrão, com o português primeiro. O problema existe igual em todos; mudam o concorrente e o jeito
de receber a rodada extra.

- **Português (Brasil e Portugal).** Pix copia e cola no Brasil e MB Way em Portugal, sempre direto para o
  profissional. A FRISO já atende em português; as ferramentas de social media cobram a partir de R$ 19,90 por
  cliente.
- **Inglês (EUA, Reino Unido, Canadá e Austrália).** Melhor preço em dólar e mercado mais cheio: Frame.io, Aligno,
  ClientOkay, Approval Studio e Ziflow. O pagamento da rodada sai por um link que o profissional já usa.
- **Espanhol (México, Espanha, Colômbia, Argentina e Chile).** Briproof, Aproova e FRISO têm versão em espanhol.
  Bizum na Espanha e SPEI no México fazem o papel do Pix.

Nenhum idioma sai agora. A Triagem deve verificar se sobra espaço em algum deles.

## Solução

O menor produto que resolve:

- **Peça e versões.** O profissional cria a peça, sobe imagem, PDF ou vídeo e diz quantas rodadas estão incluídas e
  quanto custa a extra.
- **Link sem login.** O cliente informa o nome, vê o arquivo no celular, comenta num ponto da imagem, numa página do
  PDF ou num momento do vídeo, e escolhe Aprovar, Pedir alteração ou Recusar.
- **Contador de rodadas.** Os comentários vão todos de uma vez, e cada envio conta como uma rodada. O cliente vê
  "rodada 2 de 3".
- **Rodada extra com preço.** Esgotadas as incluídas, o botão mostra o valor. O cliente aceita antes de enviar o
  pedido e recebe a chave Pix ou o link de pagamento do profissional. O app registra o aceite e não toca no dinheiro.
- **Comprovante.** Um PDF com versão, nome, data e hora de cada decisão.
- **Lembrete** por e-mail ao cliente que não respondeu até a data combinada, e botão `wa.me` com a mensagem pronta.

**Vídeo tem limite.** Guardar vídeo grande está fora do core ([`core-stack.md`](../../.claude/core-stack.md)). O MVP
aceita MP4 de até 100 MB, sem conversão, e link do YouTube ou do Vimeo para o que passar disso. O limite é igual ao
do Aligno. A Triagem decide se esse contorno basta para a nota de Tamanho do MVP.

Fica de fora: agendamento de posts, galeria e venda de fotos, contrato assinado, cobrança pelo app, envio automático
por WhatsApp, edição da arte, app nativo e arquivo final bloqueado até o pagamento.

## Por que agora

- O link sem login virou padrão, e o cliente já sabe usar: a FAQ do Frame.io diz que quem recebe o link não precisa
  se cadastrar nem entrar ([frame.io](https://frame.io/pricing), 2026-12-22).
- A IA entrou na rotina de quem produz: 72,4% dos freelancers de social media ouvidos pela mLabs usam todo dia
  ([mlabs.com.br](https://www.mlabs.com.br/estudos/panorama-profissionais-midias-sociais-2026/freelancers-e-autonomos/ferramentas/),
  2026-12-22). A hipótese, sem fonte, é que o cliente passe a achar que toda alteração é rápida e peça mais.
- Há produtos novos nesse espaço cobrando de profissional solo, como FRISO e ClientOkay. Isso mostra interesse e
  também que a janela está se fechando.

## Diferencial

O link de aprovação sem login **não é diferencial**. Nove dos doze concorrentes da tabela abaixo dizem ter isso na
própria página: FRISO, ClientOkay, Briproof, Aligno, Aproova, Frame.io, Approval Studio, Aprova.ai e Aproov.

O que nenhuma das páginas lidas mostra é a rodada extra com o **preço na tela do cliente**, aceita por ele antes de o
trabalho começar e seguida do Pix do profissional. Os mais próximos param antes:

- a **ClientOkay** conta as rodadas e avisa que a extra "may be billable", sem mostrar valor nem aceite
  ([clientokay.com](https://clientokay.com/), 2026-12-22);
- a **Briproof** conta as rodadas, e o cliente confirma o trabalho adicional; a página não diz se o preço aparece, e
  não há versão em português ([briproof.com](https://briproof.com/es), 2026-12-22);
- a **FRISO** separa o pedido fora do combinado só para a equipe e declara que não cobra
  ([friso.id](https://friso.id/pt/loop), 2026-12-22).

Contra o WhatsApp, que é o substituto mais forte: ele não conta rodadas, não prende a aprovação a uma versão e deixa
para o profissional a conversa sobre cobrar a mais.

A diferença é estreita. A Briproof ou a FRISO podem copiá-la em pouco tempo, e a leitura foi das páginas de venda, não
dos produtos por dentro. A Triagem precisa abrir uma conta nas duas antes de aceitar esse argumento.

## Primeiros clientes

- **Loop do link.** Cada peça leva a página do produto ao cliente do profissional, com um rodapé discreto no plano
  grátis. O limite do loop é que esse cliente costuma ser um negócio local, não outro designer. O caminho mais
  provável é a empresa que contrata vários criadores e pede a todos o mesmo link. Falta medir.
- **Busca de cauda longa.** Termos como "contrato designer rodadas de alteração" e "como cobrar alteração extra", com
  um gerador grátis de cláusula de rodadas como entrada. O DocsPronto já ocupa parte desses termos com modelos de
  contrato.
- **Comunidades de designers e editores de vídeo** no Discord, no Facebook e no Reddit, com a cláusula e o contador
  como conteúdo útil. Nenhuma foi contatada.

## Vantagem de quem faz

Nenhuma informada no pedido. Acesso a um grupo de designers, a uma escola de edição ou a uma agência que terceiriza
criação mudaria a nota de Aquisição barata, e se verifica com nomes e uma primeira conversa.

## Quem já cobra

Consulta em 2026-12-22. Preços como aparecem em cada página, salvo indicação.

| Produto | Preço | O que entrega e onde não atua |
| --- | --- | --- |
| [FRISO](https://friso.id/pt/loop) | R$ 24,90 por mês, preço de lançamento até 14 de janeiro; US$ 7,90 em espanhol | Português, espanhol e inglês; comentário no segundo do vídeo, rodadas e aprovação sem conta. Não cobra o cliente. A página em espanhol ainda diz "muy pronto" |
| [ClientOkay](https://clientokay.com/pricing) | US$ 19 por mês; estúdio US$ 49 | Imagem, PDF e vídeo, contador de rodadas, comprovante em PDF, lembrete e aprovação automática. Site em inglês |
| [Briproof](https://briproof.com/es) | Grátis com 1 projeto; Pro US$ 19 por mês; Studio US$ 79 | Contador de rodadas, trabalho adicional confirmado, lembrete. Sem português; vídeo não citado |
| [Aligno](https://aligno.io/) | Grátis com 1 arquivo; Pro US$ 24 por mês no plano anual | Imagem, PDF e vídeo de até 100 MB. Sem contador de rodadas na página |
| [Aproova](https://aproova.co/es) | Grátis com 5 revisões por mês; de € 79 a € 269 | Imagem, PDF e vídeo, registro com pessoa, data e versão. Preço de equipe |
| [Frame.io](https://frame.io/pricing) | Grátis com 2 pessoas, 2 projetos e 2 GB; Pro US$ 15 por pessoa | Forte em vídeo; sem controle de rodadas na página |
| [Ziflow](https://www.ziflow.com/pricing) | Grátis com 2 pessoas e 2 GB; de US$ 199 por mês, no anual | Vários formatos. Feito para equipe de marketing |
| [Approval Studio Express](https://approval.studio/express/) | Grátis com 1 arquivo; US$ 9,99 por mês | Imagem e PDF. Vídeo só nos planos a partir de US$ 60 |
| [Aprova.ai](https://aprova.ai/) | R$ 19,90 por cliente por mês | Social media, com agendamento. Não cita designer nem fotógrafo |
| [Aproov](https://aproov.com.br/) | R$ 49 por mês | Social media e marcas, com publicação. Não cita contagem de rodadas |
| [Pixieset](https://pixieset.com/pricing/) | Grátis com 3 GB; de US$ 8 a US$ 40 por mês, no anual | Galeria de fotógrafo, com versão em português |
| [Picdrop](https://www.picdrop.com/web/en/pricing) | Grátis com 1 GB e 3 galerias; planos pagos em euro | Galeria com comentário e votação. Sem português |

**De graça:** WhatsApp, Google Drive e os planos grátis de Frame.io, Aligno, Ziflow, Briproof e Aproova. No Canva, o
convidado precisa entrar numa conta para comentar
([canva.com](https://www.canva.com/pt_br/help/collaborate-with-anyone/), 2026-12-22). O Freela Studio, grátis durante
o beta, já faz proposta com aceite por link e Pix copia e cola para designer, fotógrafo e social media, mas trata do
orçamento, não da peça ([freelastudio.com.br](https://freelastudio.com.br/), 2026-12-22).

Há concorrente cobrando pelo mesmo problema, mas o núcleo do pedido sai de graça. Se a rodada extra com preço não se
confirmar como diferença, Disposição a pagar fica limitada a 2.

## Monetização hipotética

Assinatura mensal do profissional, com cliente ilimitado e sem custo para quem aprova.

- **Grátis:** 1 projeto ativo, com o rodapé do produto.
- **Pago:** R$ 39 por mês no Brasil (US$ 6,89) e US$ 15 por mês em inglês e espanhol, com projetos ilimitados, marca
  própria, rodada extra com preço, comprovante e lembrete.
- **Primeiro ano, sem cancelamento:** US$ 180 (R$ 1.019) em inglês ou espanhol; R$ 468 (US$ 83) no Brasil. Câmbio:
  US$ 1 = R$ 5,6592 no fechamento de 2026-12-18
  ([boca.com.br](https://boca.com.br/economia/dolar/cotacao-dolar-fechamento-18-dezembro-2026), 2026-12-22).

O argumento de venda é que uma rodada extra cobrada paga o mês. No Brasil, o preço fica acima dos R$ 24,90 da FRISO,
que entrega mais coisas, e só se sustenta se o profissional receber por rodadas que hoje faz de graça. O tamanho do
cliente também pesa: 81,3% dos freelancers de social media atendem de 1 a 5 clientes
([mlabs.com.br](https://www.mlabs.com.br/estudos/panorama-profissionais-midias-sociais-2026/freelancers-e-autonomos/clientes/),
2026-12-22), e parte deles cabe no plano grátis. O armazenamento de vídeo é custo que cresce com o uso, e o
`/monetize` precisa pôr um teto por conta.

## Avisos das lições

- **`substituto-gratis`** (as 19 ideias do portfólio repetem este padrão). O
  [Certificados Verificáveis](../certificados-verificaveis/lesson.md) reprovou porque o plano grátis do concorrente já
  entregava o núcleo, e aqui acontece o mesmo com o link de aprovação. Para outro resultado, a rodada extra com preço
  precisa ser o motivo da compra, com compradores dizendo que pagariam por ela.
- **`mercado-cheio`** (11 ideias). São pelo menos 12 produtos, quatro deles com versão em português (FRISO, Aprova.ai,
  Aproov e Pixieset). A ideia precisa de
  um público em que os concorrentes diretos não estejam.
- **`copia-facil`** (13 ideias). O preço na rodada extra é uma tela a mais para quem já conta rodadas. O histórico de
  aprovações segura o cliente antigo, não impede a cópia.
- **`so-preco`** (6 ideias). O [Orçamento por Link](../orcamento-por-link/lesson.md) reprovou com público parecido, o
  mesmo formato de link e um concorrente grátis que fazia mais. Custar menos que a ClientOkay não vale como
  argumento.
- **`sem-canal`** (7 ideias). O loop chega ao cliente do profissional, que raramente é outro profissional. Falta um
  sinal de que o link traz cadastro, ou uma comunidade com acesso confirmado.
