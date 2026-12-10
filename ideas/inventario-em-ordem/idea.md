---
id: inventario-em-ordem
title: Inventário em Ordem
status: proposed
etapa: idea
veredito: continue
data: 2026-12-10
resumo: "Organizador do inventário para a família: prazo e multa do ITCMD por estado, lista de documentos pelo caso, coleta por link com cada herdeiro e custo estimado. Compra única de cerca de R$ 297 (US$ 55); MVP estimado em 13,5 dias."
---

# Inventário em Ordem

> **Etapa:** Rascunhos (`/idea`) · **Veredito:** continue · 2026-12-10
>
> Organizador do inventário para a família: prazo e multa do ITCMD por estado, lista de documentos pelo caso,
> coleta por link com cada herdeiro e custo estimado. Compra única de cerca de R$ 297 (US$ 55); MVP estimado em
> 13,5 dias.
>
> **Próximo passo:** a Triagem precisa provar que a família paga por isso além do advogado, e que a lista
> montada pelo caso não cruza a linha da orientação jurídica.

Para o filho, o cônjuge ou o parente que ficou com o inventário de alguém: o app mostra o prazo e a multa do
estado, monta a lista de documentos do caso, cobra cada herdeiro por link e entrega ao advogado a pasta
completa, com uma estimativa do que tudo vai custar.

"Inventário em Ordem" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

Quando alguém morre deixando bens, a família tem prazo para abrir o inventário. Na maioria dos estados são 60
dias contados do óbito, e o atraso gera multa sobre o ITCMD: em São Paulo, 10% do imposto, que sobe para 20%
depois de 180 dias; em Santa Catarina, 20%
([CNB/SP, 2021](https://cnbsp.org.br/2021/12/20/floripa-news-inventario-fora-do-prazo-preve-multas/),
[NSC Total](https://www.nsctotal.com.br/economia/inventario-atrasado-multa-itcmd-prazos),
[CNB/SP, 2025-11-10](https://cnbsp.org.br/2025/11/10/artigo-perdi-o-prazo-do-inventario-o-que-fazer-agora-por-joao-valenca/),
consulta em 2026-12-10). A família costuma descobrir isso no meio do luto.

O inventário pede dezenas de documentos de pessoas diferentes: certidão de óbito, documentos e certidões de
cada herdeiro e do cônjuge, matrícula e IPTU dos imóveis, documento do carro, extratos, previdência, dívidas. Os
herdeiros moram em cidades diferentes. Quem organiza cobra os irmãos pelo WhatsApp, recebe foto torta, perde
arquivo e não sabe o que ainda falta. Também não sabe quanto vai gastar entre imposto, cartório e honorários,
nem se o caso cabe em cartório ou precisa ir à Justiça. O advogado cobra pelas horas que passa correndo atrás
de papel.

O custo é a multa sobre o imposto (10% a 20% do ITCMD, que pode ser de alguns milhares de reais num imóvel
médio), as semanas de atraso e o desgaste entre os herdeiros. Acontece uma vez por falecimento, mas cada
família passa por isso mais de uma vez na vida.

## Público

Quem paga é a pessoa que organiza o inventário: em geral um filho adulto ou o cônjuge, às vezes já nomeado
inventariante. Quem usa sem pagar são os outros herdeiros, que só abrem o link e mandam os próprios documentos,
e o advogado, que recebe a pasta pronta.

Funerárias, planos funerários e advogados de família e sucessões são parceiros de distribuição, não
compradores. Não há duas leituras plausíveis do público: o pedido define quem paga, e a variante "o advogado
paga" fica para a Triagem testar no eixo quem paga.

## Mercados-alvo

- **Português, Brasil (lançamento).** É onde o prazo e a multa por estado criam a urgência, e a busca em
  português só devolve artigos jurídicos, sem app que organize o inventário (busca registrada no pedido do card
  em 2026-12-10). Cobrança pela Stripe com cartão e Pix.
- **Português, Portugal.** A regra é outra: a habilitação de herdeiros é feita em cartório ou conservatória, e o
  imposto do selo sobre a herança tem prazo próprio de participação às Finanças, com isenção para cônjuge,
  descendentes e ascendentes. O pedido marcou como "a conferir"; o `/market` confirma o prazo e a multa antes de
  manter Portugal.
- **Espanhol, Espanha (expansão).** O imposto de sucessões tem prazo de 6 meses contados do óbito, com recargo
  por atraso, e cada comunidade autônoma tem regras e bonificações próprias. É o mercado mais parecido com o
  Brasil: prazo, multa e documentos de vários herdeiros. Preço do pedido: € 49 a € 69 por herança.
- **Espanhol, México.** Não há imposto federal sobre herança, então some o prazo com multa, que é metade do
  diferencial. Sobra a coleta de documentos e o roteiro do juízo sucessório ou da via notarial. Entra como
  expansão com diferencial menor; o `/market` decide se fica.
- **Inglês, EUA (terceiro).** O problema existe (probate e as tarefas depois de uma morte), mas já há
  concorrentes pagos e um bem financiado: Atticus cobra de US$ 175 a US$ 499, EstateExec cobra por espólio,
  SwiftProbate cobra US$ 39, e a Empathy captou US$ 72 milhões em 2025
  ([SwiftProbate](https://www.swiftprobate.com/compare/empathy),
  [EstateExec](https://www.estateexec.com/pricing.html),
  [Fortune](https://fortune.com/2025/05/29/exclusive-empathy-raises-72-million-series-c-to-tackle-the-agonizing-logistics-of-death/),
  consulta em 2026-12-10). Serve de prova de que alguém paga pelo problema; como mercado de entrada, está
  cheio.

## Solução

O menor produto que resolve:

1. **O caso.** O organizador informa a data e o estado do óbito, se havia cônjuge, se há testamento, se há
   herdeiro menor e marca o que existe: imóvel, carro, conta, investimento, previdência, empresa, dívida. Cadastra
   os herdeiros com nome e e-mail.
2. **Prazo e multa.** O app conta o prazo do estado a partir do óbito, mostra a multa que corre em cada faixa de
   atraso e manda e-mail ao organizador antes de cada marco.
3. **Lista de documentos montada pelo caso.** Cada item tem o responsável (o organizador, um herdeiro, o
   cartório) e onde se tira a certidão. A lista sai das regras gerais publicadas pelos cartórios para cada tipo
   de bem e de herdeiro.
4. **Link do herdeiro.** Cada herdeiro recebe um link, sem cadastro, com só os documentos dele, e envia foto ou
   PDF. O organizador vê o que chegou e o que falta, e reenvia o pedido com um clique.
5. **Estimativa de custos.** ITCMD pela alíquota do estado, emolumentos de cartório pela tabela estadual e a
   faixa de honorários publicada pela seccional da OAB, para a família conversar com o advogado sobre cartório
   ou Justiça com números na mão. É estimativa, com a fonte de cada valor, e não um cálculo para recolher o
   imposto.
6. **Pasta para o advogado.** Um link de leitura com todos os documentos organizados por bem e por herdeiro, e
   a lista do que ainda falta.

Fica de fora do MVP: leitura do documento por foto (OCR), avisos por WhatsApp pela API, consulta automática de
bens em órgãos públicos, emissão de guia de ITCMD, indicação de advogado, Portugal, Espanha e México (as regras
de prazo e de custo são por país e entram depois do lançamento).

Conta do tamanho pela [`core-stack.md`](../../.claude/core-stack.md): caso, bens e herdeiros como recursos (3
dias) + lista de documentos pelo caso (2) + prazo e multa por estado (1,5) + link do herdeiro com upload (1,5) +
estimativa de custos (2) + lembrete agendado do prazo (2,5) + link de leitura para o advogado (1) = 13,5 dias.
Dá nota 3 em Tamanho do MVP. A estimativa do pedido (7,5 dias) não contava o agendador nem os recursos de
domínio. Cortar a estimativa de custos para só o ITCMD levaria a conta perto de 12 dias.

## Por que agora

O inventário saiu da Justiça e foi para o cartório, e a família passou a conduzir mais do processo. O Colégio
Notarial contou 1,3 milhão de atos de partilha em tabelionatos entre 2020 e 2024, com crescimento de 49,7% no
período, e 142,9 mil inventários só no primeiro semestre de 2025
([CNB/SP, citando o Valor Econômico, 2025-09-22](https://cnbsp.org.br/2025/09/22/valor-economico-volume-de-inventarios-digitais-cresce-no-pais/),
consulta em 2026-12-10). Em São Paulo, foram cerca de 95,4 mil inventários em cartório em 2025, 5,7% a mais que
em 2024, segundo a Anoreg-SP
([Portal DORI, 2026-03-10](https://portaldori.com.br/2026/03/10/anoreg-sp-sao-paulo-agiliza-inventarios-de-menores-e-simplifica-envio-ao-mp/),
consulta em 2026-12-10).

Em 2024, a Resolução CNJ 571 passou a permitir inventário em cartório mesmo com herdeiro menor ou incapaz e com
testamento, desde que haja manifestação do Ministério Público e advogado
([CNJ](https://atos.cnj.jus.br/atos/detalhar/5705),
[CNB/SP, 2024-09-03](https://cnbsp.org.br/2024/09/03/cnb-cf-resolucao-no-571-24-autoriza-inventarios-partilhas-divorcios-e-separacoes-em-tabelionatos-de-notas-mesmo-com-herdeiro-menor-ou-incapaz/),
consulta em 2026-12-10). Mais famílias podem escolher o cartório, e a escolha depende de ter os documentos e os
números a tempo.

Em janeiro de 2026, a Lei Complementar 227 tornou o ITCMD progressivo obrigatório em todos os estados, com
faixas por quinhão e base de cálculo no valor de mercado do bem, e os estados que ainda cobram alíquota fixa
precisam aprovar leis novas
([CNB/SP, 2026-02-25](https://cnbsp.org.br/2026/02/25/imposto-de-heranca-o-que-muda-com-a-reforma-tributaria-e-como-2026-afeta-seu-planejamento/),
[Conjur](https://www.conjur.com.br/?p=883803),
consulta em 2026-12-10). A conta do imposto ficou mais difícil para a família fazer sozinha e muda de estado
para estado ao longo de 2026 e 2027.

## Diferencial

A alternativa de hoje é uma pasta no Google Drive, o grupo de WhatsApp da família, um checklist de blog e o
advogado cobrando para juntar os papéis. O produto faz quatro coisas que essa combinação não faz:

- conta o prazo do estado a partir da data do óbito e avisa antes da multa, o que nem o blog nem o Drive fazem;
- monta a lista pelo caso da família (com imóvel e sem carro, com cônjuge, com herdeiro menor), em vez da lista
  genérica de 40 itens;
- dá a cada herdeiro um link com só os documentos dele e mostra ao organizador quem ainda não mandou, o
  trabalho de cobrança que hoje é feito no WhatsApp;
- estima o custo total com a fonte de cada número, antes da primeira reunião com o advogado.

O chatbot geral responde "quais documentos preciso para o inventário", mas não guarda os arquivos, não cobra os
herdeiros e não avisa o prazo. Para o advogado, a pasta pronta reduz as horas de coleta; ele é parceiro, não
concorrente.

## Primeiros clientes

- **Loop do produto.** Cada inventário tem em média alguns herdeiros, e cada um abre o link e vê o produto num
  momento em que outro parente pode precisar dele. O link de leitura leva o produto também ao advogado.
- **Funerárias e planos funerários.** Entregam o acesso no atendimento, logo depois do óbito, quando o prazo
  começa a correr. A Triagem precisa achar uma funerária ou um plano que aceite o acordo sem comissão por
  indicação de advogado.
- **Advogados de família e sucessões.** Mandam o link ao cliente para receber a pasta pronta. Não há pagamento
  por indicação nos dois sentidos.
- **Busca.** "documentos para inventário", "prazo inventário multa ITCMD", "como fazer inventário em cartório" e
  as versões por estado ("prazo inventário SP"). A primeira página é de escritórios e portais jurídicos, que
  respondem com texto e não com ferramenta. A calculadora de prazo e multa por estado pode ser a página grátis
  que entra nessas buscas.

## Monetização hipotética

Pagamento único por inventário, cerca de R$ 297 (cerca de US$ 55, câmbio aproximado do pedido), com 12 meses de
acesso para o organizador e links ilimitados para os herdeiros. Na Espanha, € 49 a € 69 por herança. A
calculadora de prazo e multa fica grátis, como porta de entrada. É hipótese; o `/monetize` valida o preço, o
câmbio e se cabe um plano para advogados.

Na régua da política, US$ 55 por cliente no primeiro ano fica na faixa da nota 3 em Potencial de receita.

## Avisos das lições

- **`ticket-baixo`** (Cápsula do Tempo, Garantia Guardada, Leitor de Cláusulas): compra única sem recompra. Aqui
  o ticket fica acima de R$ 150 e cai num evento em que a família já gasta milhares de reais com imposto,
  cartório e advogado. A Triagem precisa de evidência de que a família paga esse valor por organização, e não só
  ao advogado.
- **`substituto-gratis`** (as oito ideias do portfólio): checklist de blog, pasta no Drive, WhatsApp e chatbot
  são grátis. A ideia precisa mostrar que o prazo contado, a lista pelo caso e a cobrança por link a cada
  herdeiro são o trabalho que esses substitutos não fazem. A lição da Garantia Guardada pede procurar app grátis
  na loja antes de pontuar.
- **`confianca`** (Leitor de Cláusulas, Cápsula do Tempo, vencimentos de SST): o Leitor de Cláusulas perdeu 9 de
  20 compradores do painel por desconfiança de mandar documento com CPF a um site novo. Aqui são documentos de
  vários herdeiros. A página precisa dizer onde os arquivos ficam, quem vê e quando são apagados (no fim dos 12
  meses ou a pedido).
- **`area-regulada`** (nenhuma ideia reprovou por ele ainda, mas o Leitor de Cláusulas teve a variante
  `pequeno-locador-b2b` reprovada porque o relatório chegava perto de consultoria jurídica): inventário em
  cartório exige advogado. O produto não pode indicar advogado em troca de comissão (captação de clientela),
  prometer resultado nem dizer à família qual via escolher. A lista de documentos e a estimativa precisam vir de
  regras públicas, com fonte, e a Triagem confere se isso fica do lado da informação e não da consultoria.
- **`operacao-manual`**: prazos, multas, alíquotas e emolumentos mudam por estado, e a LC 227/2026 vai fazer
  vários estados mudarem a tabela do ITCMD. Manter 27 tabelas em dia é curadoria recorrente, que pesa em
  Operação enxuta.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O nome visível sai do `/brand` e o público está definido no pedido. Ficam
para a Triagem: se a família paga além do advogado, se uma funerária aceita distribuir o acesso e se a lista
montada pelo caso é informação ou consultoria jurídica.
