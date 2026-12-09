---
id: garantia-guardada
title: Garantia Guardada
status: proposed
etapa: idea
veredito: continue
data: 2026-12-05
---

# Garantia Guardada

> Para famílias que compram eletrodoméstico, celular e móvel e perdem a nota: guarda a nota e o prazo de
> garantia de cada produto, avisa antes de vencer e diz o que fazer quando algo quebra.

"Garantia Guardada" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

A geladeira para de gelar com dez meses de uso. A pessoa não acha a nota fiscal, não lembra se a garantia
era de um ano ou de dois, nem se comprou garantia estendida. Na dúvida, paga o conserto. O mesmo acontece
com celular, notebook, ar-condicionado e sofá.

O CDC dá 90 dias para reclamar de defeito em produto durável, e a garantia contratual do fabricante soma a
esse prazo ([Idec](https://idec.org.br/dicas-e-direitos/garantia-de-loja-ou-fabricante),
[TJDFT](https://www.tjdft.jus.br/institucional/imprensa/campanhas-e-produtos/direito-facil/edicao-semanal/garantia-de-produtos),
consulta em 2026-12-05). A garantia legal não depende da nota, mas é a nota que prova a data da compra, e o
Idec recomenda guardá-la pelo menos até o fim da garantia. A regra existe. Falta a pessoa ter a nota e o
prazo na mão quando precisa.

O custo é um conserto ou uma troca que a garantia cobriria, de centenas a alguns milhares de reais. Quantas
vezes isso acontece por ano numa casa é hipótese; a triagem procura o número.

## Público

Adultos que cuidam das compras da casa, com foco em famílias e em quem acabou de mobiliar um apartamento.
Quem usa é quem paga. Idioma de partida: português, com o Brasil como primeiro país, porque os prazos e o
roteiro de reclamação seguem o CDC.

## Solução

O menor produto:

- cadastro de um produto com foto ou PDF da nota, loja, data da compra e prazo de garantia do fabricante,
  com sugestão de prazo para as categorias mais comuns;
- garantia estendida, quando houver, com o próprio prazo;
- linha do tempo da casa com o que ainda está na garantia;
- e-mail 30 dias antes de cada garantia acabar, para a pessoa testar o produto e reclamar a tempo;
- botão "deu defeito" que mostra o roteiro: a quem reclamar, em que prazo, e um texto pronto para a loja,
  o fabricante ou o consumidor.gov.br.

Fica de fora no MVP: leitura automática da nota por OCR, importação da NF-e pelo e-mail ou pela Receita,
app nativo e compartilhamento com mais de uma pessoa da família.

## Por que agora

A compra de bem durável migrou para a internet, e toda compra online chega com nota eletrônica. O
e-commerce brasileiro fechou 2025 com R$ 235,5 bilhões de faturamento, alta de 15,3% sobre 2024, e a
associação do setor contou 191 milhões de pedidos só no primeiro semestre, com ticket médio de R$ 540
([Mercado & Consumo](https://mercadoeconsumo.com.br/22/08/2025/ecommerce/e-commerce-brasileiro-movimenta-r-1005-bilhoes-no-1o-semestre/),
[Mercado & Consumo, 2026-02-16](https://mercadoeconsumo.com.br/16/02/2026/ecommerce/e-commerce-cresce-15-no-brasil-e-se-aproxima-de-r-260-bilhoes-em-2026/amp/),
consulta em 2026-12-05). A nota existe em PDF, mas fica perdida entre centenas de e-mails de loja.

Em 2026 o Ajuste SINIEF 13/2026 criou o DANFE Simplificado Tipo 2 para NF-e com consumidor final, e a
identificação com nome e endereço passou a ser exigida nas vendas não presenciais
([Tecnospeed, NT 2026.003](https://blog.tecnospeed.com.br/?p=35340),
[Totvs](https://www.totvs.com/blog/fiscal-clientes/danfe-simplificado-tipo-2-vendas-presenciais-e-nao-presenciais/),
consulta em 2026-12-05). Mais compras ficam ligadas ao nome do comprador num documento padronizado, o que
facilita importar a nota numa versão futura.

Modelos de linguagem baratos permitem gerar, para cada caso, o texto de reclamação com o prazo e o artigo
certos do CDC, coisa que antes exigia um advogado ou uma consulta ao Procon.

## Monetização hipotética

Grátis até 10 produtos. Plano da casa por volta de R$ 3,90 por mês ou R$ 29 por ano, com produtos
ilimitados, garantia estendida e o texto de reclamação. É hipótese; o `/monetize` valida.

Risco claro: o valor aparece só quando algo quebra. O uso é esporádico e a renovação anual pode cair.
