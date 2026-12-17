---
id: lance-certo
title: Lance Certo
status: proposed
etapa: idea
veredito: continue
data: 2026-12-17
resumo: "Rascunho pronto, com alerta forte: alerta de imóveis da Caixa e de leilão, conta do lance máximo e checklist do edital a R$ 39,90 por mês. Achei 8 serviços pagos no Brasil e 7 na Espanha; o Arrematou já faz alerta, conta e Caixa de graça, e lê o edital com IA por R$ 47."
---

# Lance Certo

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem · 2026-12-17
>
> Rascunho pronto, com alerta forte: alerta de imóveis da Caixa e de leilão, conta do lance máximo e checklist do
> edital a R$ 39,90 por mês. Achei 8 serviços pagos no Brasil e 7 na Espanha; o Arrematou já faz alerta, conta e
> Caixa de graça, e lê o edital com IA por R$ 47.
>
> **Próximo passo:** a Triagem decide se sobra alguma diferença contra o Arrematou grátis e o Aqui Leilão a
> R$ 29,90; sem ela, Disposição a pagar fica em 2 e a ideia repete a Marca Vigiada.

> Para quem vai comprar o primeiro ou o segundo imóvel de leilão ou da venda direta da Caixa: um alerta por e-mail
> quando entra um imóvel que bate com o filtro, com a conta do lance máximo e o resumo do edital em linguagem
> simples.

"Lance Certo" é nome de trabalho. O nome visível sai da Marca (`/brand`) e precisa funcionar em espanhol.

## Problema

Imóvel de leilão e da venda direta da Caixa virou assunto de curso, vídeo e notícia, com descontos de 50% a 70%
sobre a avaliação. A Caixa soltou rodadas com 220 imóveis e até 70% de desconto
([Suno](https://www.suno.com.br/noticias/caixa-leilao-220-imoveis-descontos-70/)) e com mais de 900 imóveis
([Jornal Contábil](https://jornalcontabil.com.br/noticia/casa-a-venda-a-partir-de-r-35-mil-mais-de-900-imoveis-liberados-na-caixa/)),
consultas em 2026-12-17.

Quem tenta a primeira compra passa horas na lista da Caixa e nos sites dos leiloeiros e erra a conta. O desconto
encolhe quando entram a comissão do leiloeiro (em geral 5%, às vezes até 10%), o ITBI (de 2% a 3%, e há prefeitura
que cobra sobre a avaliação e não sobre o lance), cartório e registro, o condomínio e o IPTU atrasados que o edital
põe por conta do comprador e o custo de desocupar um imóvel ocupado. A recomendação comum é reservar de 10% a 15%
do lance para esses extras ([Itatiaia](https://www.itatiaia.com.br/economia/negocios/custos-extras-alem-do-lance-no-leilao-de-imoveis-comissao-itbi-e-taxas/);
[Monitor do Mercado](https://monitordomercado.com.br/noticias/imoveis/341239-o-desconto-do-edital-engana-quem-nao-calcula-todos-os-custos-antes-do-lance/),
consulta em 2026-12-17). O erro custa dinheiro que dá para medir: num imóvel de R$ 200 mil, 10% são R$ 20 mil.

A frequência é a da procura: quem está comprando olha a lista várias vezes por semana durante meses, e cada imóvel
que interessa pede uma conta nova e a leitura de um edital.

## Público

Pessoa física que quer comprar o primeiro ou o segundo imóvel de leilão ou de venda direta da Caixa, para morar ou
para investir. Quem paga é o próprio comprador.

O investidor profissional, que compra vários imóveis por ano, fica fora do foco: ele já é o cliente de Auket,
Leilancer e Leilão Ninja, que vendem ROI, TIR e cap rate. O público aqui é quem ainda não sabe ler um edital.

## Mercados-alvo

- **Português, primeiro o Brasil.** É onde o pedido nasceu e onde a lista da Caixa é pública e diária. Pagamento por
  cartão e Pix pela Stripe. O mercado está cheio (ver "Quem já cobra"). Portugal também tem leilões de imóveis
  penhorados no e-leilões, da Ordem dos Solicitadores e dos Agentes de Execução, e nas Finanças
  ([Santander](https://www.santander.pt/salto/como-comprar-no-e-leiloes-guia);
  [Doutor Finanças](https://www.doutorfinancas.pt/imobiliario/e-leiloes/), consulta em 2026-12-17). Na busca de
  hoje não apareceu agregador pago com alerta em Portugal, mas o número de imóveis leiloados caiu para metade
  desde 2019 ([DN](https://www.dn.pt/economia/número-de-imóveis-leiloados-caiu-para-metade-desde-2019-mas-preço-médio-disparou-para-118-mil-euros)).
  Fica para a Triagem conferir se é uma brecha ou um mercado pequeno demais.
- **Espanhol, a Espanha como o pedido propõe.** O Portal de Subastas do BOE e a Agencia Tributaria já mandam
  alerta grátis por e-mail ou SMS para buscas salvas
  ([AEAT](https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2022/diciembre/1/nuevos-servicios-subastas-aeat-buscador-telefonica.html);
  [InversorBOE](https://www.inversorboe.com/blog/021-alertas-oficiales-portal-boe/), consulta em 2026-12-17), e há
  pelo menos sete serviços pagos, um deles com "precio máximo de puja". O imposto muda (ITP de 6% a 10% por
  comunidade autônoma, no lugar do ITBI) e as cargas do registro entram no lugar da matrícula. México, Colômbia,
  Argentina e Chile têm remates bancários e judiciais, sem pesquisa nesta etapa.
- **Inglês, por último.** Nos EUA o leilão de execução hipotecária já tem serviços pagos com alerta: Foreclosure.com
  a cerca de US$ 39,80 por mês e PropertyRadar a partir de US$ 119 por mês
  ([PropertyRadar](https://www.propertyradar.com/pricing);
  [Spark Rental](https://sparkrental.com/?p=24336), consulta em 2026-12-17). O idioma não sai, mas só entra com
  uma diferença que esses não têm.

O que muda em cada país: a fonte pública de imóveis, os impostos e custos da conta, o que o edital põe por conta do
comprador e o meio de pagamento.

## Solução

O menor produto que resolve:

1. importação diária da lista pública de imóveis da Caixa (venda direta, venda online, licitação e leilão) e, se a
   Triagem achar fonte aberta, de leiloeiros;
2. busca salva com cidade, bairro, tipo, faixa de preço, desconto mínimo e se aceita financiamento ou FGTS, com
   alerta por e-mail quando entra um imóvel que bate;
3. página do imóvel com a conta do lance máximo: preço de mercado que o comprador informa, menos ITBI da cidade,
   registro, comissão, dívidas que o edital põe por conta dele e custo de desocupação, até a margem que ele quer;
4. checklist do edital em linguagem simples: ocupado ou não, quem paga as dívidas, forma de pagamento, prazos.

Fica de fora: parecer jurídico, análise de matrícula, avaliação automática do preço de mercado, alerta por
WhatsApp, lance automático e app nativo.

Conta do pedido para o Tamanho do MVP, que a Triagem confere com a [`core-stack.md`](../../.claude/core-stack.md):
importação diária 2 dias, tarefa agendada 2,5 (o core não tem agendador), filtros e alerta por e-mail 1,5, página do
imóvel com a conta 2, checklist do edital 1. São 9 dias. Se o checklist sair do edital em PDF por modelo de
linguagem, o item cresce e a Triagem refaz a conta.

## Por que agora

O volume da Caixa subiu (as rodadas de 220 e de mais de 900 imóveis citadas acima) e o assunto saiu do nicho:
reportagem de 2026 fala no crescimento de plataformas de inteligência de mercado para investidor de leilão
([Itatiaia](https://www.itatiaia.com.br/economia/negocios/mercado-de-leiloes-online-cresce-em-2026-e-garante-praticidade/),
consulta em 2026-12-17). Ler um edital em PDF com modelo de linguagem também ficou barato.

As duas razões valem para qualquer concorrente, e por isso o mercado encheu em 2026: o Deu Lance foi notícia em
abril ([Estado de Minas](https://www.em.com.br/economia/economia-digital/2026/04/7398278-deu-lance-reune-leiloes-e-guia-usuario-na-compra-de-imoveis-mais-baratos.html)),
e Arrematou, Auctio e Leilão Ninja já anunciam leitura de edital com IA.

## Diferencial

O pedido dizia que "a busca da Caixa filtra, mas não avisa, não faz a conta e não explica o edital". Isso é verdade
para a busca da Caixa, mas não para o mercado. As páginas de venda consultadas em 2026-12-17 mostram:

- o **Arrematou** cobre a Caixa em todas as modalidades, tem calculadora grátis com teto de lance (comissão, ITBI,
  registro, dívidas, reforma) e alerta por e-mail no plano grátis, e o Pro, a R$ 47 por mês, lê edital e matrícula
  com IA ([arrematou.com](https://arrematou.com/));
- o **Aqui Leilão** cobre a Caixa, manda alerta por e-mail e WhatsApp e tem calculadora com comissão e impostos, por
  R$ 29,90 por mês ou R$ 197 por ano ([aquileilao.com.br](https://aquileilao.com.br/assine));
- o **Leilão Index** é só Caixa, com 3 alertas por e-mail grátis
  ([leilaoindex.com.br](https://www.leilaoindex.com.br/)).

O núcleo do pedido (alerta, conta do lance máximo e resumo do edital) já existe, inclusive de graça. Preço menor não
resolve: o pedido cobra R$ 39,90, acima do Aqui Leilão e perto do Arrematou Pro.

O que ainda pode ser diferença, como hipótese para a Triagem testar:

- **Escrito para quem nunca comprou.** Os concorrentes falam com o investidor (ROI, TIR, cap rate, "oportunidades").
  O checklist aqui diria, imóvel por imóvel, o que acontece com quem compra: "está ocupado, a desocupação pode levar
  meses e custa em torno de X", "o condomínio atrasado é seu", "não aceita FGTS". Não achei prova de que o comprador
  pague por esse tom, e o Arrematou pode mudar o texto em semanas.
- **Portugal.** Na busca de hoje não apareceu agregador pago com alerta e conta para o e-leilões e as Finanças. É uma
  versão alternativa de mercado, não a ideia do pedido.

Contra o substituto grátis (a busca da Caixa e o Arrematou grátis), o produto hoje não mostra o que faz a mais. Sem
isso, a política limita Disposição a pagar a 2.

## Primeiros clientes

- Páginas por cidade ("imóveis da Caixa em Curitiba"), geradas da lista pública e atualizadas todo dia. O
  leilaoimovel.com.br já tem páginas por cidade da Caixa
  ([exemplo](https://www.leilaoimovel.com.br/caixa/imoveis-caixa-em-monte-alegre-de-minas-mg)), e a Triagem precisa
  ver quem ocupa a primeira página dessas buscas.
- Comunidades de investidores de leilão no Instagram e no YouTube, com plano de afiliado. Muitas delas já vendem o
  próprio radar ou curso na Hotmart ([Radar Leilão](https://hotmart.com/pt-br/marketplace/produtos/radar-leilao-basic-mapa-agenda/O103846905L);
  [Leilão Ninja](https://leilaoninja.com/)), o que reduz o interesse em indicar outro.
- A conta do lance máximo como calculadora grátis, que leva ao alerta pago. O Arrematou já usa a mesma isca.

Não há loop do produto: o comprador não manda nada a quem ainda não usa.

## Vantagem de quem faz

Nenhuma informada no pedido. Sem acesso a uma comunidade de compradores de leilão, a Aquisição barata depende só da
busca.

## Quem já cobra

Consulta em 2026-12-17, nas páginas de venda de cada serviço. Câmbio: US$ 1 = R$ 5,71 em 2026-12-09
([brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)); € 1 = US$ 1,145 pela
razão entre o euro (R$ 5,84) e o dólar (R$ 5,10) de 2026-09-22
([Brasil 61](https://brasil61.com/n/dolar-fecha-o-ultimo-pregao-cotado-a-r-5-10-bras2617159.amp)). A Triagem
confere o câmbio do dia.

**Brasil**

| Produto | Preço | O que tem | Caixa? |
| --- | --- | --- | --- |
| [Arrematou](https://arrematou.com/) | Grátis; Pro R$ 47/mês (US$ 8,23) | Grátis: busca, calculadora com teto de lance, alerta por e-mail. Pro: filtros salvos, IA no edital e na matrícula | Sim, todas as modalidades |
| [Aqui Leilão](https://aquileilao.com.br/assine) | R$ 29,90/mês (US$ 5,24) ou R$ 197/ano (US$ 34,50) | Alerta por e-mail e WhatsApp, calculadora com comissão e impostos, ITBI de SP e RJ | Sim |
| [Leilão Index](https://www.leilaoindex.com.br/) | Grátis (3 alertas); Investidor R$ 39/mês; Profissional R$ 79/mês | Alerta por e-mail, nota do imóvel; sem calculadora e sem edital | Só Caixa |
| [Auctio](https://auctio.com.br/en-US) | Plus R$ 89,90/mês; Pro R$ 150/mês | Alertas, calculadora de ROI, IA em edital e matrícula | Não citada |
| [Auket](https://auket.com.br/) | Solo R$ 89,90/mês; Plus R$ 179,80/mês | Alerta por e-mail e WhatsApp, ROI, TIR, análise jurídica por especialistas | Não citada |
| [Leilancer](https://crisleao.com/leilancer-planos-3/) | R$ 79 a R$ 499/mês | Alerta no app, calculadora, relatório de ônus | Não citada |
| [Leilão Ninja](https://leilaoninja.com/) | R$ 97/mês ou R$ 797/ano | Custos com ITBI, comissão, registro e desocupação, IA no edital | Não listada |
| Monitor Leilão | R$ 64,50/mês ou R$ 450/ano (segundo a busca; a página recusou a leitura) | Robô de alertas e calculadora de viabilidade | Não conferido |
| [Leilão Imóvel](https://www.leilaoimovel.com.br/hotsite/venda-relatorio-juridico/imovel/2911586) | Relatório jurídico R$ 499,90 por imóvel | Risco jurídico alto, médio ou baixo, sem análise financeira; o site tem "Avise-me" grátis | Sim |

Também cobram: [Radar Leilão](https://hotmart.com/pt-br/marketplace/produtos/radar-leilao-basic-mapa-agenda/O103846905L)
e [Radar de Leilões Caixa](https://hotmart.com/pt-br/marketplace/produtos/radar-de-leiloes-caixa/G104773867S), na
Hotmart, com mapa e agenda.

**De graça:** a busca da [Caixa](https://www.caixa.gov.br/imoveiscaixa), o Arrematou grátis, o Leilão Index grátis,
o "Avise-me" do leilaoimovel.com.br e o [Deu Lance](https://www.em.com.br/economia/economia-digital/2026/04/7398278-deu-lance-reune-leiloes-e-guia-usuario-na-compra-de-imoveis-mais-baratos.html),
que filtra de graça e cobra pela análise jurídica.

**Espanha** (preços anunciados pelos próprios serviços, segundo
[SubastasIA](https://subastasia.com/mejores-webs-subastas-boe)): [Subastas.ai](https://subastas.ai/) 9 €/mês
(US$ 10,31) e 29 €/mês; [AutoBastas](https://autobastas.es/) de 4,99 a 30 €/mês, com relatório por IA;
[lexSubasta](https://www.lexsubasta.com/precios) 8,99 €/mês; [Cazasubastas](https://www.cazasubastasboe.com/)
18,90 €/mês e 150 € por análise jurídica; [Subastados](https://subastados.es/), "con precio máximo de puja",
45 €/mês (US$ 51,53); [SubastaAlerta](https://subastasalerta.es/) 29 €/mês;
[Subastech](https://www.subastech.com/blog/cuanto-cuesta-subastech/) de 149 a 1.499 €/mês. De graça: os alertas do
Portal de Subastas do BOE e da Agencia Tributaria.

**EUA:** Foreclosure.com cerca de US$ 39,80/mês; PropertyRadar Solo US$ 119/mês; Auction.com e Auxelerate a partir
de US$ 30/mês, segundo as fontes citadas em "Mercados-alvo".

## Monetização hipotética

Paga o comprador. Calculadora e uma busca salva grátis; alertas ilimitados, conta completa e checklist do edital por
R$ 39,90 por mês (US$ 6,99) ou R$ 299 por ano (US$ 52,36). Quem procura imóvel fica pago de 6 a 12 meses: de
R$ 239,40 a R$ 478,80 (US$ 41,93 a US$ 83,85) no primeiro ano no mensal, ou R$ 299 no anual. A receita acaba quando
a compra acontece; quem compra para investir pode voltar.

O preço fica acima do Aqui Leilão e abaixo de Auket, Auctio e Leilancer. O `/monetize` valida. Na Espanha a faixa
paga vai de 5 a 45 € por mês.

## Área regulada

O checklist resume o edital e não é parecer jurídico (OAB): o produto não diz se vale comprar e indica advogado para
a análise da matrícula. A conta é uma estimativa com os números que o comprador informa. Indicar advogado mediante
pagamento pode ser captação de clientela, e a Triagem confere. A Triagem também confere se a lista da Caixa pode ser
importada e republicada pelos termos de uso dela, e o que o importador faz se o formato mudar. Os concorrentes
fazem isso há anos (há até um robô público no [Apify](https://apify.com/leadercorp/caixa-leiloes-scraper.md)), o que
sugere que a lista é usada, mas não prova que os termos permitem.

## Avisos das lições

- **`mercado-cheio` e `so-preco`** (`vigilancia-de-marca`, reprovada com 22 de 35): o rascunho daquela ideia não
  achou preço, e a Triagem achou seis concorrentes de R$ 8 a R$ 30. Aqui a busca deste rascunho já achou oito
  serviços pagos no Brasil e sete na Espanha, um deles (Aqui Leilão) mais barato que o preço proposto. Para ter
  outro resultado, a ideia precisa de uma diferença de produto sobre Arrematou e Aqui Leilão, não de preço.
- **`substituto-gratis`** (`obra-em-fotos` e `certificados-verificaveis`, reprovadas com 24 de 35): o plano grátis de
  um concorrente entregava o núcleo. É o caso aqui: o Arrematou grátis tem alerta por e-mail e calculadora com teto
  de lance, e cobre a Caixa. A Triagem precisa mostrar o que o produto faz que o Arrematou grátis não faz; sem isso,
  Disposição a pagar fica em 2 e a nota estimada de 25 do pedido cai para 24 ou menos.
- **`copia-facil`** (11 ideias): o tom para o comprador iniciante e o checklist em linguagem simples são texto, e um
  concorrente com base instalada copia em semanas. O pedido não traz nada que se acumule com o uso.
- **`sem-canal`** (`inventario-em-ordem`, `vigilancia-de-marca`): as comunidades de leilão no Instagram e no YouTube
  vendem os próprios radares e cursos; o afiliado delas é concorrente. Resta a busca por cidade, onde o
  leilaoimovel.com.br já tem páginas.
- **`ticket-baixo`** fica fora pela conta (US$ 42 a US$ 84 no primeiro ano), mas a assinatura dura só enquanto a
  pessoa procura.
- **Frota em Dia** (`manutencao-de-frota`): passou na Triagem por 1 ponto e foi descartada em seguida por quem
  decide. A nota estimada deste pedido também estava no corte (25), e o público de comprador de leilão pode parecer
  nichado.

## Perguntas em aberto

Nenhuma para esta etapa. "Lance Certo" segue como nome de trabalho, e o nome visível sai da Marca (`/brand`). O
público tem uma leitura: quem paga é a pessoa física que compra o imóvel, para morar ou investir, sem ser
investidor profissional.
