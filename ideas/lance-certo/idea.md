---
id: lance-certo
title: Lance Certo
status: proposed
etapa: idea
veredito: continue
data: 2026-12-18
resumo: "Versão lapidada: em vez do comprador, quem assina é o assessor de leilão (R$ 99 por mês), que entrega ao cliente um relatório com a conta do lance máximo e o checklist do edital, num link público e em PDF com a marca dele. Achei 8 serviços pagos para o comprador no Brasil; para o assessor, nenhum com a marca dele."
---

# Lance Certo

> **Etapa:** Rascunhos (`/idea`), versão lapidada na Triagem · **Resultado:** rascunho pronto para a triagem · 2026-12-18
>
> Versão lapidada: em vez do comprador, quem assina é o assessor de leilão (R$ 99 por mês), que entrega ao cliente um relatório com a conta do lance máximo e o checklist do edital, num link público e em PDF com a marca dele. Achei 8 serviços pagos para o comprador no Brasil; para o assessor, nenhum com a marca dele.
>
> **Próximo passo:** a Triagem confere se o assessor paga e se há canal até ele; a versão anterior (comprador a R$ 39,90) ficou em 22 de 35.

Versão vinda da lapidação (`refine.md`, versão A, variante `assessor-relatorio` da triagem anterior). O rascunho original está no git (commit `64cb257`).

"Lance Certo" é nome de trabalho. O nome visível sai da Marca (`/brand`) e precisa funcionar em espanhol.

## Problema

O comprador de imóvel de leilão ou da venda direta da Caixa erra a conta: o desconto de 50% a 70% encolhe com a comissão do leiloeiro (em geral 5%), o ITBI (2% a 3%, às vezes sobre a avaliação), cartório e registro, o condomínio e o IPTU atrasados que o edital põe por conta dele e a desocupação. A recomendação comum é reservar de 10% a 15% do lance para esses extras
([Itatiaia](https://www.itatiaia.com.br/economia/negocios/custos-extras-alem-do-lance-no-leilao-de-imoveis-comissao-itbi-e-taxas/),
consulta em 2026-12-17). A Caixa soltou rodadas de 220 e de mais de 900 imóveis
([Suno](https://www.suno.com.br/noticias/caixa-leilao-220-imoveis-descontos-70/),
[Jornal Contábil](https://jornalcontabil.com.br/noticia/casa-a-venda-a-partir-de-r-35-mil-mais-de-900-imoveis-liberados-na-caixa/)).

Quem já resolve isso hoje é o assessor: o corretor autônomo, o consultor de leilão e a pequena assessoria que atendem de 3 a 20 compradores por ano. Ele faz a conta numa planilha e lê o edital à mão, para cada imóvel de cada cliente, e entrega o resultado em mensagem de WhatsApp ou PDF improvisado. A frequência é a dele: vários imóveis por cliente, todo mês.

## Público

Quem paga é o **assessor de compra de imóvel de leilão**: corretor autônomo, consultor ou pequena assessoria, com 3 a 20 compradores pessoa física por ano. O cliente final (o comprador) não paga e não precisa de conta: abre o link do relatório.

Fica fora o investidor profissional que compra o próprio volume e a assessoria jurídica que emite parecer (ela é cliente possível, mas o produto não substitui o parecer).

## Mercados-alvo

- **Português, primeiro o Brasil.** A lista da Caixa é pública e diária. Cobrança por cartão e Pix pela Stripe.
- **Português de Portugal, expansão.** O e-leilões e o Portal das Finanças vendem imóveis penhorados, sem agregador pago com alerta achado em 2026-12-18; o volume caiu de cerca de 10 mil imóveis em 2019 para pouco mais de 5 mil em 2024
  ([DN](https://www.dn.pt/economia/número-de-imóveis-leiloados-caiu-para-metade-desde-2019-mas-preço-médio-disparou-para-118-mil-euros)).
- **Espanhol, expansão.** O BOE e a Agencia Tributaria avisam de graça e há pelo menos sete serviços pagos
  ([AEAT](https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2022/diciembre/1/nuevos-servicios-subastas-aeat-buscador-telefonica.html)); o ITP (6% a 10% por comunidade) entra no lugar do ITBI.
- **Inglês, por último.** Foreclosure.com a cerca de US$ 39,80 por mês e PropertyRadar a partir de US$ 119 já atendem o investidor.

## Solução

O menor produto que resolve:

1. importação diária da lista pública de imóveis da Caixa;
2. o assessor cadastra o cliente e o filtro dele (cidade, tipo, faixa de preço, desconto mínimo, financiamento ou FGTS) e recebe alerta por e-mail por cliente;
3. página do imóvel com a conta do lance máximo: preço de mercado que o assessor informa, menos ITBI da cidade, registro, comissão, dívidas do edital e desocupação, até a margem do cliente;
4. checklist do edital em linguagem simples (ocupado ou não, quem paga as dívidas, forma de pagamento, prazos);
5. o relatório do imóvel sai em **página pública por link, sem login**, e em PDF, com o nome e o logo do assessor e, no rodapé, o nome do produto.

Fica de fora: parecer jurídico, análise de matrícula, avaliação automática de preço de mercado, WhatsApp por API, lance automático e app nativo.

Conta do Tamanho do MVP, pela [`core-stack.md`](../../.claude/core-stack.md): importação diária 2 + tarefa agendada 2,5 + cliente e filtros com alerta por e-mail 2,5 + conta do lance 2 + checklist do edital 1 + página pública por link 1,5 + PDF 1,5 = 13 dias. Nota 3.

## Por que agora

O volume da Caixa subiu e o assunto saiu do nicho (as rodadas citadas acima). Ler um edital em PDF com modelo de linguagem ficou barato, mas o produto não depende disso. Os concorrentes de comprador (Arrematou, Aqui Leilão, Leilão Index) já cobrem alerta e conta; nenhum dos achados entrega o relatório com a marca de quem assessora.

## Diferencial

O pedido original apostava em alerta, conta e checklist para o comprador, e a triagem mostrou que o Arrematou grátis entrega isso (alerta por e-mail, calculadora com teto de lance, Caixa em todas as modalidades) e o Aqui Leilão cobra R$ 29,90
([arrematou.com](https://arrematou.com/), [aquileilao.com.br](https://aquileilao.com.br/assine), consulta em 2026-12-17).

Para o assessor, a diferença proposta é trabalho que ele deixa de fazer: a conta e o checklist por imóvel por cliente, no formato e com a marca dele. Os serviços para investidor (Auket R$ 89,90 a R$ 179,80, Auctio R$ 89,90 a R$ 150, Leilancer R$ 79 a R$ 499) provam que há quem pague de R$ 79 a R$ 180 por mês nessa faixa, mas entregam ROI e TIR para o investidor, sem relatório com a marca do assessor, até onde as páginas de venda mostram. Não achei preço público de assessoria para pessoa física; achei oferta para investidor profissional
([Premium Leilões](https://hotmart.com/pt-br/marketplace/produtos/premium-leiloes-consultoria-e-assessoria-em-leiloes-investidor-profissional/R67222947H))
e reclamação de curso e acompanhamento "insatisfatório e caro"
([Reclame Aqui](https://www.reclameaqui.com.br/smart-leiloes/servico-de-curso-e-acompanhamento-de-leilao-insatisfatorio-e-caro_uTKwVH6BSfzVYYLW/), consulta em 2026-12-18).

O que o produto ainda não prova: que um assessor troque a planilha por R$ 99 por mês, e que o cliente final abra o link.

## Primeiros clientes

- Assessores e corretores que vendem consultoria de leilão no Instagram, no YouTube e na Hotmart: o produto entra como ferramenta deles, não como radar concorrente.
- Indicação entre assessores e o rodapé do relatório, que mostra o produto a cada cliente final. Não é loop de aquisição provado: o cliente final é comprador, não assessor.
- Páginas por cidade geradas da lista pública. A primeira página de "imóveis da Caixa em Curitiba" é do leilaoimovel.com.br, que tem páginas de bairro com "0 imóveis" (consulta em 2026-12-18).

Meta antes de construir: dez assessores que topem testar por um mês.

## Vantagem de quem faz

Nenhuma informada. Sem acesso a assessores de leilão, a Aquisição depende de conteúdo e de indicação.

## Quem já cobra

Preços do rascunho original, consultados em 2026-12-17 nas páginas de venda; a lista inteira está no git.

| Produto | Preço | Para quem |
| --- | --- | --- |
| [Arrematou](https://arrematou.com/) | Grátis; Pro R$ 47/mês | Comprador |
| [Aqui Leilão](https://aquileilao.com.br/assine) | R$ 29,90/mês ou R$ 197/ano | Comprador |
| [Leilão Index](https://www.leilaoindex.com.br/) | Grátis (3 alertas); R$ 39 a R$ 79/mês | Comprador |
| [Auctio](https://auctio.com.br/en-US) | R$ 89,90 a R$ 150/mês | Investidor |
| [Auket](https://auket.com.br/) | R$ 89,90 a R$ 179,80/mês | Investidor |
| [Leilancer](https://crisleao.com/leilancer-planos-3/) | R$ 79 a R$ 499/mês | Investidor |
| [Leilão Ninja](https://leilaoninja.com/) | R$ 97/mês ou R$ 797/ano | Investidor |
| [Leilão Imóvel](https://www.leilaoimovel.com.br/hotsite/venda-relatorio-juridico/imovel/2911586) | R$ 499,90 por relatório jurídico | Comprador |

Câmbio: US$ 1 = R$ 5,71 em 2026-12-09 ([brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)); a Triagem confere o do dia.

## Monetização hipotética

Paga o assessor: R$ 99 por mês (US$ 17,34) com alertas por cliente, a conta, o checklist e relatórios com a marca dele; relatório extra acima de 10 por mês a R$ 9. Em 12 meses são R$ 1.188 (US$ 208). Um mês grátis para testar com um cliente real.

## Área regulada

O checklist resume o edital e não é parecer jurídico (OAB): o produto não diz se vale comprar e indica advogado para a análise da matrícula. A conta é estimativa com os números que o assessor informa. O relatório leva o aviso e a fonte de cada alíquota. A Triagem confere se a lista da Caixa pode ser importada pelos termos de uso dela.

## Avisos das lições

- **`substituto-gratis`:** o Arrematou grátis serve ao comprador; para o assessor, o substituto é a planilha dele, e a Triagem precisa dizer o que o produto faz que a planilha não faz (alerta por cliente, tabela de ITBI, relatório pronto).
- **`copia-facil`:** Arrematou ou Auket podem acrescentar o relatório com marca em semanas.
- **`sem-canal`:** sem assessores comprometidos, Aquisição fica em 2.

## Perguntas em aberto

Nenhuma para esta etapa.
